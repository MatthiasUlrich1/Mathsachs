/**
 * Geschichte Klasse 9, LB3 „NS-Diktatur“ samt Wahlbereichen (Paket K9 P6):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p6.md.
 * Verfolgung und Völkermord: sachlich, ohne Spielelemente, ohne Opferzahlen in Aufgaben, keine Rollenübernahme.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { barChartTask, causeEffectTask, choicePickTask, multiSelectTask, sourceQuoteTask, textTask } from './taskHelpers'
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
    const dedupeKey = `ge:k9p6:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k9p6:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...wrong.slice(0, 1), ...correct, ...wrong.slice(1)], correct, solution: correct.join('; '), explanation })

const write = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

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

const quote = (
  question: string,
  text: string,
  attribution: string,
  correct: string,
  wrong: string[],
  explanation: string,
): Build => (rng) =>
  sourceQuoteTask({
    question,
    sourceText: text,
    attribution,
    choices: shuffleChoices(rng, [correct, ...wrong], correct),
    correct,
    solution: correct,
    explanation,
  })

const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string, year: number) => ({
  author: 'TaskTrophy',
  title,
  year,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

// ---------------------------------------------------------------------------
// Überblick: Ideologie – Herrschaft – Krieg – Verbrechen
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ueberblick', 'Zeit des Nationalsozialismus', [
  [
    'zeitstrahl',
    'Die Diktatur entstand, festigte sich und endete in einem Krieg, den das Regime selbst begonnen hatte. Innere Verfolgung und Krieg nach außen hingen dabei eng zusammen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Einschnitte der Jahre 1933 bis 1945 auf den Zeitstrahl.',
      axis: { min: 1930, max: 1948, step: 1, tickStep: 5 },
      events: [
        { label: 'Hitler wird Reichskanzler', year: 1933, tolerance: 0 },
        { label: 'Nürnberger Gesetze', year: 1935, tolerance: 0 },
        { label: 'Überfall auf Polen', year: 1939, tolerance: 0 },
        { label: 'Bedingungslose Kapitulation', year: 1945, tolerance: 0 },
      ],
      solution: '1933, 1935, 1939, 1945',
      explanation: 'Ernennung 1933, Nürnberger Gesetze 1935, Kriegsbeginn 1939 und Kapitulation der Wehrmacht 1945 gliedern die Zeit der Diktatur.',
    }),
    'kriegsbeginn',
  ],
  [
    'dauer',
    'Das Regime selbst sprach von einem „Tausendjährigen Reich“. Tatsächlich endete es mit der militärischen Niederlage.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre lagen zwischen der Ernennung Hitlers und dem Kriegsende in Europa?',
      axis: { min: 1925, max: 1955, step: 1, tickStep: 5 },
      from: 1933,
      to: 1945,
      label: 'NS-Herrschaft',
      solution: '12 Jahre',
      explanation: 'Von Januar 1933 bis Mai 1945 vergingen gut zwölf Jahre.',
    }),
  ],
  [
    'drei-felder',
    'Die Verbrechen des Regimes lassen sich nicht auf einen Bereich begrenzen. Gesetze, Polizeigewalt und Militär wirkten zusammen.',
    classify(
      'Ordne jede Maßnahme der NS-Herrschaft dem passenden Bereich zu.',
      ['Herrschaft sichern', 'Ausgrenzen und verfolgen', 'Krieg und Eroberung'],
      [
        ['Grundrechte werden im Februar 1933 außer Kraft gesetzt', 0],
        ['Alle anderen Parteien werden verboten', 0],
        ['Jüdische Geschäfte werden boykottiert', 1],
        ['Ehen zwischen jüdischen und nicht-jüdischen Deutschen werden verboten', 1],
        ['Die Wehrmacht überfällt Polen', 2],
        ['Die Wehrmacht überfällt die Sowjetunion', 2],
      ],
      'Die Diktatur schaltete zuerst Kontrolle aus, grenzte dann immer mehr Menschen aus und führte schließlich Eroberungskriege.',
    ),
    'kriegsbeginn',
  ],
  [
    'ursache-wirkung',
    'In den Jahren 1933 und 1934 beseitigte die Regierung Schritt für Schritt alle Gegengewichte. Vieles geschah mit dem Anschein von Recht.',
    cause(
      'Verbinde jeden Schritt auf dem Weg in die NS-Diktatur mit seiner Folge.',
      [
        ['Die Reichstagsbrandverordnung wird erlassen', 'Menschen können ohne Richter eingesperrt werden'],
        ['Das Ermächtigungsgesetz wird beschlossen', 'Die Regierung erlässt Gesetze ohne den Reichstag'],
        ['Ein Gesetz verbietet neue Parteien', 'Nur noch die NSDAP darf bestehen'],
        ['Reichspräsident Hindenburg stirbt 1934', 'Hitler vereinigt das höchste Staatsamt mit dem Kanzleramt'],
      ],
      'Am Ende dieser Schritte gab es weder eine freie Opposition noch eine unabhängige Spitze des Staates.',
    ),
    'gesetze-1933',
  ],
  [
    'grundgesetz-zuordnen',
    'Die Mütter und Väter des Grundgesetzes hatten die Erfahrung der Diktatur vor Augen. Sie schrieben 1949 Schutzrechte fest, die der Staat nicht beliebig aufheben soll.',
    match(
      'Auf welche Erfahrung antwortet jede Regel des Grundgesetzes? Ordne zu.',
      [
        ['Art. 1: Die Würde des Menschen ist unantastbar', 'Menschen wurden entrechtet und wie Sachen behandelt'],
        ['Art. 5: Eine Zensur findet nicht statt', 'Zeitungen, Bücher und Rundfunk wurden gelenkt'],
        ['Art. 16a: Politisch Verfolgte genießen Asyl', 'Verfolgte fanden oft kein Land, das sie aufnahm'],
        ['Art. 102: Die Todesstrafe ist abgeschafft', 'Gerichte verhängten massenhaft Todesurteile'],
      ],
      'Der Staat durfte vor 1933 keine Steuern erheben',
      'Das Grundgesetz versteht sich in vielen Punkten als Gegenentwurf zur Diktatur.',
    ),
    'grundgesetz',
  ],
  [
    'grundgesetz-belege',
    'Der erste Artikel des Grundgesetzes steht bewusst am Anfang. Er richtet sich zuerst an den Staat selbst.',
    source({
      mode: 'evidence',
      question: 'Markiere, wo Artikel 1 des Grundgesetzes den Staat selbst verpflichtet.',
      statement: 'Auch Regierung, Parlament und Gerichte sind an diese Rechte gebunden.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Artikel 1', 1949, 'Bundesgesetzblatt 1949, S. 1'),
      segments: [
        { text: 'Die Würde des Menschen ist unantastbar.' },
        { text: 'Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt.', evidence: true },
        {
          text: 'Das Deutsche Volk bekennt sich darum zu unverletzlichen und unveräußerlichen Menschenrechten als Grundlage jeder menschlichen Gemeinschaft, des Friedens und der Gerechtigkeit in der Welt.',
        },
        {
          text: 'Die nachfolgenden Grundrechte binden Gesetzgebung, vollziehende Gewalt und Rechtsprechung als unmittelbar geltendes Recht.',
          evidence: true,
        },
      ],
      solution: 'Der zweite und der vierte Satz.',
      explanation: 'Beide Sätze nennen ausdrücklich die staatliche Gewalt als verpflichtet. Unter der Diktatur gab es diese Bindung nicht.',
    }),
    'grundgesetz',
  ],
  [
    'vorrang',
    'Der Parlamentarische Rat beriet 1948 und 1949 über die neue Verfassung. Er stellte die Grundrechte an den Anfang und nicht, wie in Weimar, in den hinteren Teil.',
    quote(
      'Warum steht dieser Satz ganz am Anfang der Verfassung von 1949?',
      'Die Würde des Menschen ist unantastbar.',
      'Grundgesetz, Artikel 1 Absatz 1',
      'Nach der Diktatur soll der Mensch Vorrang vor der Macht des Staates haben',
      [
        'Die Diktatur hatte die Menschenwürde ausdrücklich in ihre Verfassung geschrieben',
        'Der Satz regelt, wie oft in der neuen Republik Wahlen stattfinden müssen',
        'Er sollte die Zuständigkeiten von Bund und Ländern voneinander abgrenzen',
      ],
      'Die Stellung am Anfang zeigt: Der Staat ist für die Menschen da, nicht umgekehrt.',
    ),
    'grundgesetz',
  ],
  [
    'merkmale',
    'In einem „Führerstaat“ sollte der Wille eines Einzelnen über allem stehen. Ämter von Partei und Staat überschnitten sich häufig.',
    multi(
      'Was kennzeichnete die NS-Herrschaft? Wähle alle zutreffenden.',
      [
        'Wahlen boten keine echte Auswahl mehr',
        'Befehle der Führung konnten über Gesetzen stehen',
        'Gegner konnten ohne Gerichtsurteil eingesperrt werden',
      ],
      [
        'Freie Zeitungen kritisierten regelmäßig die Regierung',
        'Unabhängige Gerichte hoben Befehle der Führung auf',
        'Gewerkschaften handelten die Löhne frei aus',
      ],
      'Ohne freie Wahlen, ohne Bindung an das Recht und ohne Schutz durch Gerichte konnte die Führung nahezu unbegrenzt handeln.',
    ),
    'merkmale',
  ],
  [
    'nicht-nur-einer',
    'Behörden, Polizei, Wehrmacht, Unternehmen und viele Einzelne wirkten an Verfolgung und Krieg mit. Andere sahen zu oder profitierten.',
    mc(
      'Warum reicht die Erklärung „Hitler hat alles allein getan“ nicht aus?',
      'Verbrechen dieses Ausmaßes brauchten sehr viele Mitwirkende',
      [
        'Hitler besaß in der Diktatur kaum politischen Einfluss',
        'Die Entscheidungen traf stets ein frei gewählter Reichstag',
        'Die Verbrechen wurden erst nach Kriegsende begangen',
      ],
      'Hitler trug eine zentrale Verantwortung. Ausgeführt wurden die Verbrechen aber von vielen Menschen, die Handlungsspielräume hatten.',
    ),
    'mitwirkung',
  ],
  [
    'beteiligung',
    'Menschen verhielten sich in der Diktatur sehr verschieden. Zwischen aktiver Mittäterschaft und Widerstand gab es viele Abstufungen.',
    classify(
      'Wie verhielten sich Menschen in der NS-Diktatur? Ordne die erfundenen Beispiele ein.',
      ['mitwirken', 'wegsehen', 'helfen oder widersprechen'],
      [
        ['Ein Beamter erstellt Listen für eine Deportation', 0],
        ['Ein Polizist bewacht den Transport zum Bahnhof', 0],
        ['Nachbarn hören die Verhaftung und schließen die Fensterläden', 1],
        ['Kollegen fragen nicht nach, als jemand plötzlich fehlt', 1],
        ['Eine Familie versteckt eine verfolgte Frau', 2],
        ['Ein Pfarrer kritisiert den Krankenmord von der Kanzel', 2],
      ],
      'Wer mitwirkt, macht das Verbrechen möglich. Wegsehen lässt es geschehen. Hilfe und Widerspruch waren möglich, aber oft gefährlich.',
    ),
    'mitwirkung',
  ],
  [
    'fuehrerprinzip',
    'In Partei, Betrieben und Verbänden sollten Vorgesetzte nicht mehr gewählt, sondern eingesetzt werden. Befehle liefen von oben nach unten.',
    write(
      'Wie heißt der Grundsatz im NS-Staat, nach dem eine Spitze allein entscheidet und alle darunter gehorchen sollen?',
      ['Führerprinzip', 'das Führerprinzip', '„Führerprinzip“'],
      'Das „Führerprinzip“ ersetzte Abstimmung und Kontrolle durch Befehl und Gehorsam.',
    ),
  ],
  [
    'ablauf',
    'Zwischen den ersten Maßnahmen und dem Kriegsende liegen wenige Jahre. Die Gewalt steigerte sich in dieser Zeit erheblich.',
    sort(
      'Ordne die Ereignisse der NS-Zeit chronologisch (ältestes zuerst).',
      [
        'Boykott jüdischer Geschäfte',
        'Die Wehrpflicht wird wieder eingeführt',
        'Gewalttaten der Novemberpogrome',
        'Überfall auf die Sowjetunion',
        'Kapitulation der Wehrmacht',
      ],
      'April 1933, März 1935, November 1938, Juni 1941, Mai 1945.',
    ),
  ],
  [
    'ideologie',
    'Die Weltanschauung des Regimes verband mehrere Feindbilder und Ziele. Aus ihr wurden politische Maßnahmen abgeleitet.',
    match(
      'Ordne jeder Vorstellung der NS-Ideologie zu, was aus ihr folgte.',
      [
        ['Antisemitismus', 'Entrechtung und Ermordung der Juden'],
        ['Antibolschewismus', 'Verfolgung der Kommunisten, Kampf gegen die Sowjetunion'],
        ['„Lebensraum“-Denken', 'Eroberung und Besiedlung von Gebieten im Osten'],
        ['„Rassenhygiene“', 'Zwangssterilisationen und Krankenmorde'],
      ],
      'Gleiche Rechte für alle Minderheiten',
      'Die Vorstellungen waren nicht bloß Parolen, sie bestimmten Gesetze, Polizeihandeln und Kriegsführung.',
    ),
  ],
  [
    'verbrecherisch',
    'Auch Diktaturen erlassen Gesetze und unterhalten Behörden. Für das Urteil über einen Staat zählt, wozu er diese Mittel einsetzt.',
    mc(
      'Warum nennt man den NS-Staat verbrecherisch?',
      'Der Staat selbst plante und organisierte Massenmorde',
      [
        'Der Staat hatte den Versailler Vertrag selbst unterzeichnet',
        'Der Staat war von einer Besatzungsmacht eingesetzt worden',
        'Der Staat hatte seine Grenzen seit 1919 nie verändert',
      ],
      'Die schwersten Verbrechen waren keine Übergriffe Einzelner, sondern wurden von staatlichen Stellen geplant, befohlen und verwaltet.',
    ),
  ],
  [
    'ende',
    'Die Diktatur wurde nicht durch einen Aufstand im Inneren beendet. Alliierte Armeen besetzten das Land und befreiten die Lager.',
    write(
      'An welchem Tag im Mai 1945 endete der Krieg in Europa mit der Kapitulation der Wehrmacht? Schreibe Tag und Monat.',
      ['8. Mai', '8.5.', '8.5', '8. Mai 1945', '8.5.1945', '08.05.1945', '08.05.'],
      'Am 8. Mai 1945 trat die bedingungslose Kapitulation in Kraft. Der Tag wird heute als Tag der Befreiung erinnert.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// „Volksgemeinschaft“: Ein- und Ausschluss, Verlockung und Zwang
// ---------------------------------------------------------------------------
const VOLKSGEMEINSCHAFT = topic('volksgemeinschaft', 'Volksgemeinschaft', [
  [
    'wer-dazu',
    'Das Schlagwort „Volksgemeinschaft“ klang nach Zusammenhalt über alle Schichten hinweg. Die Forschung untersucht, wie weit es Verheißung blieb und wen es ausschloss.',
    mc(
      'Wer sollte nach dem Willen des NS-Regimes zur „Volksgemeinschaft“ gehören?',
      'Nur wer den rassistischen und politischen Vorgaben des Regimes entsprach',
      [
        'Alle Menschen, die in Deutschland lebten und dort Steuern zahlten',
        'Jede Person, die aus eigenem Entschluss einen Antrag darauf stellte',
        'Nur Personen, die früher einer Gewerkschaft oder Kirche angehört hatten',
      ],
      'Die Zugehörigkeit bestimmte das Regime. Wen es ausschloss, der verlor Rechte, Schutz und am Ende oft das Leben.',
    ),
    'ausschluss',
  ],
  [
    'versprechen',
    'Die Werbung des Regimes versprach Gleichheit, Aufstieg und Wohlstand. Ob ein Versprechen eingelöst wurde, muss man am Handeln prüfen.',
    classify(
      '„Volksgemeinschaft“ im NS-Staat: War das ein Versprechen oder die Wirklichkeit?',
      ['Versprechen', 'Wirklichkeit'],
      [
        ['Standesunterschiede sollen bald keine Rolle mehr spielen', 0],
        ['Arbeiterfamilien sollen wie Wohlhabende verreisen können', 0],
        ['Sparer sollen bald im eigenen Auto fahren', 0],
        ['Freie Gewerkschaften sind zerschlagen, Streiks sind unmöglich', 1],
        ['Die KdF-Sparer erhalten für ihr Geld kein privates Auto', 1],
        ['Jüdische Menschen werden aus Beruf und Verein gedrängt', 1],
      ],
      'Freizeitangebote gab es wirklich, doch Unterschiede blieben, Mitbestimmung fehlte und viele Menschen wurden ausgegrenzt.',
    ),
  ],
  [
    'organisationen',
    'Das Regime gründete große Organisationen für Arbeit, Freizeit und Spenden. Sie sollten Menschen an den Staat binden und zugleich erfassen.',
    match(
      'Ordne jeder Organisation aus der NS-Zeit ihre Aufgabe zu.',
      [
        ['Deutsche Arbeitsfront (DAF)', 'Einheitsverband anstelle der Gewerkschaften'],
        ['Kraft durch Freude (KdF)', 'Verbilligte Reisen und Kultur in der Freizeit'],
        ['Winterhilfswerk', 'Sammlungen für Bedürftige mit viel Propaganda'],
        ['Reichsarbeitsdienst', 'Pflichteinsatz junger Menschen vor allem auf dem Land'],
      ],
      'Freie Vertretung der Belegschaft mit Streikrecht',
      'Die DAF ersetzte 1933 die Gewerkschaften, KdF war ihr Freizeitwerk. Der Arbeitsdienst wurde 1935 zur Pflicht.',
    ),
    'kdf',
  ],
  [
    'ablauf',
    'Nach der Zerschlagung der Gewerkschaften entstanden neue Angebote unter Aufsicht der Partei. Der Krieg veränderte sie später stark.',
    sort(
      'Ordne die Ereignisse rund um Arbeit und Freizeit im NS-Staat chronologisch (ältestes zuerst).',
      [
        'SA und SS besetzen die Gewerkschaftshäuser',
        'Hitler eröffnet das erste nationalsozialistische Winterhilfswerk',
        'Die Organisation „Kraft durch Freude“ wird gegründet',
        'Der Arbeitsdienst wird gesetzlich zur Pflicht',
        'KdF verlegt sich mit Kriegsbeginn auf die Truppenbetreuung',
      ],
      'Mai 1933, September 1933, November 1933, Juni 1935, September 1939.',
    ),
  ],
  [
    'arbeitslose',
    'Der Rückgang der Arbeitslosigkeit brachte dem Regime viel Zustimmung. Die Weltwirtschaft erholte sich allerdings schon seit 1932, und die Statistik erfasste nicht alle.',
    bars({
      question: 'Gemeldete Arbeitslose: 1933 etwa 4,8 Millionen, 1934 etwa 2,7 Millionen, 1936 etwa 1,6 Millionen. Runde auf halbe Millionen und stelle die Werte als Säulen dar.',
      categories: ['1933', '1934', '1936'],
      data: [5, 2.5, 1.5],
      yMax: 6,
      step: 0.5,
      yLabel: 'Millionen',
      solution: '5 – 2,5 – 1,5 Millionen (gerundet)',
      explanation: 'Die Zahl sank stark. Ursachen waren Konjunktur, staatliche Programme, Aufrüstung und auch Maßnahmen, die Menschen aus der Statistik nahmen.',
    }),
    'arbeit',
  ],
  [
    'statistik',
    'Junge Männer mussten ab 1935 Arbeitsdienst und Wehrdienst leisten. Ehestandsdarlehen waren anfangs daran geknüpft, dass die Frau ihre Stelle aufgab.',
    mc(
      'Warum zeigt die sinkende Arbeitslosenzahl nach 1933 nur einen Teil der Wirklichkeit?',
      'Dienstpflichten und Verdrängung von Frauen entlasteten die Statistik',
      [
        'Arbeitslose wurden in diesen Jahren überhaupt nicht mehr gezählt',
        'Alle neuen Stellen entstanden ausschließlich in der Landwirtschaft',
        'Die Zahlen stammen aus der Zeit vor der Weltwirtschaftskrise',
      ],
      'Wer im Arbeits- oder Wehrdienst stand oder die Stelle aufgab, erschien nicht als arbeitslos.',
    ),
    'arbeit',
  ],
  [
    'ruestung',
    'Die Aufrüstung wurde zunächst verschleiert und zum großen Teil auf Kredit bezahlt. Dazu dienten besondere Wechsel, die die Reichsbank annahm.',
    cause(
      'Verbinde jede Maßnahme der NS-Aufrüstung mit ihrer Wirkung.',
      [
        ['Bezahlung von Rüstung mit „Mefo-Wechseln“', 'Hohe Ausgaben bleiben lange verdeckt'],
        ['Große Aufträge für Waffen und Gerät', 'In der Industrie entstehen Arbeitsplätze'],
        ['Einführung der Wehrpflicht 1935', 'Hunderttausende Männer stehen in Uniform'],
        ['Schulden für die Aufrüstung wachsen', 'Der Staatshaushalt gerät 1938 in eine Krise'],
      ],
      'Der wirtschaftliche Aufschwung war eng mit der Vorbereitung eines Krieges verbunden.',
    ),
  ],
  [
    'eintopf-beleg',
    'Beim monatlichen „Eintopfsonntag“ sollte man einfach essen und das gesparte Geld spenden. Sammler kamen dafür an die Wohnungstür.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen belegen, dass die Spende nicht wirklich freiwillig war?',
      statement: 'Wer nicht spendete, musste mit Nachteilen oder Druck rechnen.',
      source: example('Bericht einer Hausfrau', 1936),
      segments: [
        { text: 'Am Sonntag gab es bei uns Erbsensuppe.' },
        { text: 'Der Sammler schrieb genau auf, wie viel jede Familie in die Liste eintrug.', evidence: true },
        { text: 'Unsere Kinder fanden das Abzeichen hübsch.' },
        { text: 'Frau Lehmann gab nichts, danach fragte der Blockleiter ihren Mann nach seiner Gesinnung.', evidence: true },
        { text: 'Am Abend war das Wetter mild.' },
      ],
      solution: 'Die Sätze über die Spendenliste und über die Nachfrage des Blockleiters.',
      explanation: 'Listen und Nachfragen erzeugten sozialen Druck. Spenden galt als Zeichen der Zustimmung.',
    }),
  ],
  [
    'verlockung-zwang',
    'Viele erlebten die Diktatur nicht nur als Zwang. Angebote, Anerkennung und Gemeinschaftserlebnisse wirkten anziehend.',
    source({
      mode: 'text',
      question: 'Markiere in diesem erfundenen Brief aus der NS-Zeit, was lockt und was zwingt.',
      source: example('Brief einer jungen Angestellten', 1937),
      categories: ['Verlockung', 'Zwang'],
      segments: [
        { text: 'Im Sommer durfte ich für wenig Geld mit KdF an die Ostsee.', category: 'Verlockung' },
        { text: 'Der Beitrag zur Arbeitsfront wird gleich vom Lohn abgezogen, ob ich will oder nicht.', category: 'Zwang' },
        { text: 'Unsere Abteilung hat neue Schreibtische.' },
        { text: 'Beim Betriebsfest saß der Direktor neben uns, das war etwas Besonderes.', category: 'Verlockung' },
        { text: 'Wer beim Aufmarsch fehlt, wird dem Obmann gemeldet.', category: 'Zwang' },
      ],
      solution: 'Verlockung: Reise, Betriebsfest. Zwang: Lohnabzug, Meldung beim Fehlen.',
      explanation: 'Angebote und Druck wirkten nebeneinander. Gerade diese Mischung band viele an das Regime.',
    }),
  ],
  [
    'zustimmung',
    'Zustimmung zum Regime hatte unterschiedliche Gründe. Sie lässt sich für die Zeit ohne freie Wahlen und Umfragen schwer messen.',
    multi(
      'Was brachte dem NS-Regime vor 1939 bei vielen Zustimmung ein? Wähle alle zutreffenden.',
      ['Rückgang der Arbeitslosigkeit', 'Angebote für Freizeit und Erholung', 'Außenpolitische Erfolge ohne Krieg'],
      ['Freie Wahl zwischen mehreren Parteien', 'Ein neues Streikrecht für die Belegschaften', 'Gleiche Rechte für alle Einwohner'],
      'Arbeit, Freizeitangebote und außenpolitische Erfolge überdeckten für viele den Verlust der Freiheit und das Unrecht an anderen.',
    ),
  ],
  [
    'kdf-name',
    'Das Freizeitwerk der Arbeitsfront war in der Zeit des Nationalsozialismus der größte Reiseveranstalter. Es bot auch Theater, Sport und Kurse an.',
    write(
      'Wie hieß die NS-Organisation, die billige Urlaubsreisen und Freizeitangebote organisierte? Schreibe den Namen oder die Abkürzung.',
      ['Kraft durch Freude', 'KdF', '„Kraft durch Freude“'],
      '„Kraft durch Freude“ (KdF) gehörte zur Deutschen Arbeitsfront.',
    ),
    'kdf',
  ],
  [
    'kehrseite',
    'Ein gemeinsames „Wir“ entsteht oft dadurch, dass andere abgegrenzt werden. Im NS-Staat hatte diese Abgrenzung rechtliche und gewaltsame Folgen.',
    mc(
      'Die NS-Propaganda warb mit der „Volksgemeinschaft“, zugleich wurden viele Menschen verfolgt. Warum gehört beides zusammen?',
      'Das Zugehörigkeitsgefühl beruhte darauf, andere auszuschließen',
      [
        'Ausgeschlossene durften jederzeit freiwillig wieder eintreten',
        'Ausgrenzung begann erst, nachdem die Diktatur beendet war',
        'Gemeinschaftsangebote standen vor allem den Verfolgten offen',
      ],
      'Vorteile für die Dazugehörenden gingen mit Entrechtung für die Ausgeschlossenen einher, etwa bei frei gewordenen Stellen, Wohnungen und Geschäften.',
    ),
    'ausschluss',
  ],
  [
    'drinnen-draussen',
    'Ein- und Ausschluss zeigten sich im Alltag an vielen Stellen. Manche Maßnahmen warben, andere raubten Rechte.',
    classify(
      'NS-„Volksgemeinschaft“: Dient das Beispiel dem Einschluss oder dem Ausschluss?',
      ['Einschluss', 'Ausschluss'],
      [
        ['Gemeinsames Eintopfessen auf dem Marktplatz', 0],
        ['Verbilligte Theaterkarten für Belegschaften', 0],
        ['Ein Betriebsausflug mit Chefs und Arbeitern', 0],
        ['Berufsverbote für jüdische Ärztinnen und Ärzte', 1],
        ['Haft für Menschen, die das Regime „gemeinschaftsfremd“ nannte', 1],
        ['Ein Sportverein streicht jüdische Mitglieder', 1],
      ],
      'Die Angebote sollten Zusammengehörigkeit erzeugen. Zugleich wurden Menschen aus Beruf, Verein und Freiheit verdrängt.',
    ),
  ],
  [
    'gemeinschaftsfremd',
    'Die Polizei nahm seit den 1930er Jahren auch Wohnungslose, Bettler und andere Menschen am Rand der Gesellschaft fest. Viele kamen ohne Urteil in Konzentrationslager.',
    mc(
      'Was zeigt das NS-Schlagwort „gemeinschaftsfremd“?',
      'Das Regime sprach Menschen ab, überhaupt dazuzugehören',
      [
        'Das Regime meinte damit nur Reisende aus dem Ausland',
        'Das Regime bot diesen Menschen besondere Fürsorge an',
        'Das Regime bezeichnete so alle neu Zugezogenen einer Stadt',
      ],
      'Mit solchen Etiketten rechtfertigte das Regime Verfolgung. Diese Opfergruppen wurden erst sehr spät anerkannt.',
    ),
  ],
  [
    'sopade',
    'Die Exil-Führung der SPD sammelte heimlich Berichte über die Stimmung in Deutschland. Sie erschienen von 1934 bis 1940.',
    write(
      'Die SPD-Führung im Exil gab während der NS-Zeit „Deutschland-Berichte“ heraus. Unter welchem Kurznamen ist dieser Exilvorstand bekannt?',
      ['Sopade', 'SoPaDe', 'die Sopade', 'SOPADE'],
      'Die Berichte der Sopade sind eine wichtige Quelle dafür, wie Menschen auf Angebote und Druck reagierten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Terror und Verfolgung 1934–1945 (nicht der Völkermord an den Juden)
// ---------------------------------------------------------------------------
const SS_SCHEMA = {
  title: 'SS und Polizei',
  year: 'ab Herbst 1939',
  boxes: [
    { id: 'hitler', label: 'Hitler', row: 0, col: 1 },
    { id: 'himmler', label: 'Himmler', row: 1, col: 1 },
    { id: 'rsha', label: 'Reichssicher-|heitshauptamt', row: 2, col: 1 },
    { id: 'sd', label: 'SD', row: 3, col: 0 },
    { id: 'gestapo', label: 'Gestapo', row: 3, col: 1 },
    { id: 'kripo', label: 'Kriminal-|polizei', row: 3, col: 2 },
  ],
  relations: [
    { from: 'hitler', to: 'himmler', kind: 'ernennt' as const },
    { from: 'himmler', to: 'rsha', kind: 'weist' as const },
    { from: 'rsha', to: 'sd', kind: 'weist' as const },
    { from: 'rsha', to: 'gestapo', kind: 'weist' as const },
    { from: 'rsha', to: 'kripo', kind: 'weist' as const },
  ],
}

const TERROR = topic('terror', 'Reichssicherheitshauptamt', [
  [
    'schema-spitze',
    'SS und Polizei wurden seit 1936 eng miteinander verschmolzen. An der Spitze stand ein Mann, der zugleich Parteiführer und Polizeichef war.',
    scheme({
      mode: 'place',
      question: 'SS und Polizei im NS-Staat: Wer steht wo? Setze die Begriffe in die leeren Kästen.',
      scheme: SS_SCHEMA,
      blanks: ['himmler', 'rsha'],
      distractors: ['Reichstag', 'Reichswehr'],
      solution: 'Himmler; Reichssicherheitshauptamt',
      explanation: 'Heinrich Himmler war Reichsführer SS und Chef der deutschen Polizei. Ihm unterstand ab 1939 das Reichssicherheitshauptamt unter Reinhard Heydrich.',
    }),
    'rsha',
  ],
  [
    'schema-partei-staat',
    'Im Reichssicherheitshauptamt wurden staatliche Polizei und ein Nachrichtendienst der Partei zusammengefasst. So verwischte die Grenze zwischen beiden.',
    scheme({
      mode: 'classify',
      question: 'NS-Herrschaftsapparat: Ordne die drei unteren Kästen nach ihrer Herkunft zu. Alle Kästen darüber erhalten „keine“.',
      scheme: SS_SCHEMA,
      categories: ['staatliche Polizei', 'Einrichtung der SS'],
      answers: { sd: 'Einrichtung der SS', gestapo: 'staatliche Polizei', kripo: 'staatliche Polizei', hitler: 'keine', himmler: 'keine', rsha: 'keine' },
      solution: 'Staat: Gestapo, Kriminalpolizei; SS: SD',
      explanation: 'Gestapo und Kriminalpolizei waren staatliche Behörden, der Sicherheitsdienst (SD) gehörte zur SS.',
    }),
    'rsha',
  ],
  [
    'zeitstrahl',
    'Die Verfolgung traf nacheinander und gleichzeitig verschiedene Gruppen. Im Krieg nahm die tödliche Gewalt stark zu.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen des NS-Terrors auf den Zeitstrahl.',
      axis: { min: 1930, max: 1946, step: 1, tickStep: 4 },
      events: [
        { label: 'Das Lager Dachau wird eingerichtet', year: 1933, tolerance: 0 },
        { label: 'Himmler wird Chef der Polizei', year: 1936, tolerance: 0 },
        { label: 'Krankenmorde auf dem Sonnenstein', year: 1940, tolerance: 0 },
        { label: 'Sinti und Roma nach Auschwitz', year: 1943, tolerance: 0 },
      ],
      solution: '1933, 1936, 1940, 1943',
      explanation: 'Dachau wurde im März 1933 eingerichtet, Himmler 1936 Polizeichef, die Gasmorde in Pirna begannen 1940, die Deportationen nach Auschwitz-Birkenau Anfang 1943.',
    }),
  ],
  [
    'karte-sonnenstein',
    'Die Gedenkstätte erinnert an Menschen aus Heil- und Pflegeanstalten und an Häftlinge aus Konzentrationslagern. Die Anstalt lag in einem Schloss über der Elbe, südöstlich der sächsischen Hauptstadt.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher Stadt wurden 1940/41 auf dem Sonnenstein Tausende kranke und behinderte Menschen ermordet?',
      places: ['pirna', 'leipzig', 'chemnitz', 'zwickau', 'goerlitz', 'torgau'],
      targets: ['pirna'],
      names: true,
      solution: 'Pirna',
      explanation: 'In der Tötungsanstalt Pirna-Sonnenstein wurden mindestens 14 751 Menschen ermordet. Heute besteht dort eine Gedenkstätte.',
    }),
    'sonnenstein',
  ],
  [
    'galen-beleg',
    'Der katholische Bischof von Münster sprach im August 1941 öffentlich von der Kanzel über den Abtransport von Kranken. Abschriften seiner Predigt wurden heimlich weitergegeben.',
    source({
      mode: 'evidence',
      question: 'Bischof von Galen predigte 1941 gegen die Krankenmorde. Welche Stellen zeigen, dass er auf dem Menschsein der Kranken besteht?',
      statement: 'Die Kranken sind Menschen und dürfen nicht wie nutzlose Dinge behandelt werden.',
      source: original('Clemens August Graf von Galen', 'Predigt in St. Lamberti, Münster', 1941, 'Predigt vom 3. August 1941'),
      segments: [
        { text: 'Es handelt sich hier ja nicht um Maschinen, es handelt sich nicht um Pferd oder Kuh, […]', evidence: true },
        { text: 'Nein, hier handelt es sich um Menschen, unsere Mitmenschen, unsere Brüder und Schwestern.', evidence: true },
        { text: 'Arme Menschen, kranke Menschen, unproduktive Menschen meinetwegen.' },
        { text: 'Aber haben sie damit das Recht auf das Leben verwirkt?' },
      ],
      solution: 'Der erste und der zweite Satz.',
      explanation: 'Galen stellt klar, dass es nicht um Sachen oder Nutztiere geht, sondern um Mitmenschen.',
    }),
    'galen',
  ],
  [
    'galen-folge',
    'Die Ermordung der Kranken sollte geheim bleiben. Angehörige erhielten falsche Todesursachen mitgeteilt.',
    mc(
      'Was geschah, nachdem im August 1941 öffentlich gegen die Krankenmorde protestiert worden war?',
      'Die zentralen Gasmorde wurden gestoppt, anderswo ging das Töten weiter',
      [
        'Alle Krankenmorde endeten und die Verantwortlichen wurden verhaftet',
        'Die Regierung entschuldigte sich und entschädigte die Angehörigen',
        'Der Reichstag verbot die Tötung von Kranken durch ein neues Gesetz',
      ],
      'Am 24. August 1941 stoppte Hitler die Gasmorde in ihrer bisherigen Form. In vielen Anstalten starben Menschen weiter durch Hunger und Medikamente.',
    ),
    'galen',
  ],
  [
    'menschen',
    'Hinter den Sammelbegriffen der Verfolgung stehen einzelne Lebensgeschichten. Gedenkstätten und Forschung haben viele von ihnen rekonstruiert.',
    match(
      'Ordne jedem Menschen seine Geschichte aus der NS-Zeit zu.',
      [
        ['Johann „Rukeli“ Trollmann', 'Sinto und Boxer, dem 1933 der Meistertitel aberkannt wurde'],
        ['August Dickmann', 'Zeuge Jehovas, 1939 wegen Verweigerung des Wehrdienstes erschossen'],
        ['Martin Gauger', 'Jurist, der den Eid auf Hitler verweigerte, 1941 in Pirna ermordet'],
        ['Max Sachs', 'SPD-Journalist aus jüdischer Familie, 1935 in Sachsenburg ermordet'],
      ],
      'Studentin, die 1943 Flugblätter in München verteilte',
      'Die SS erschoss Dickmann im KZ Sachsenhausen. Gauger wurde in der Mordanstalt Pirna-Sonnenstein vergast. Sachs wurde im KZ Sachsenburg ermordet, Trollmann als Häftling des KZ Neuengamme.',
    ),
    'sonnenstein',
  ],
  [
    'gruende',
    'Das Regime verfolgte Menschen aus verschiedenen Gründen. Manche Betroffene waren aus mehreren Gründen zugleich bedroht.',
    classify(
      'Weshalb verfolgte das NS-Regime Menschen? Ordne die erfundenen Beispiele zu.',
      ['politische Gegnerschaft', 'Rassismus', 'Glaubenshaltung', 'Krankheit oder Behinderung'],
      [
        ['Ein Gewerkschafter wird nach einem Treffen verhaftet', 0],
        ['Eine Kommunistin druckt verbotene Flugblätter', 0],
        ['Eine Sinti-Familie wird erfasst und deportiert', 1],
        ['Ein Zeuge Jehovas verweigert den Wehrdienst', 2],
        ['Eine Patientin wird aus der Pflegeanstalt abgeholt', 3],
      ],
      'Politische Gegner, als „fremdrassig“ Verfolgte, Gläubige und kranke Menschen gerieten auf unterschiedliche Weise in die Gewalt von Polizei und Lagern.',
    ),
  ],
  [
    'euthanasie-wort',
    'Das Regime gab seinen Krankenmorden einen Namen, der nach Hilfe für Sterbende klingen sollte. Man setzt ihn deshalb in Anführungszeichen.',
    write(
      'Mit welchem beschönigenden Fremdwort bezeichneten die Nationalsozialisten die Morde an kranken und behinderten Menschen?',
      ['Euthanasie', '„Euthanasie“'],
      '„Euthanasie“ bedeutet wörtlich „guter Tod“. Tatsächlich handelte es sich um Mord.',
    ),
  ],
  [
    'ablauf-kranke',
    'Die Krankenmorde wurden von Berlin aus organisiert. Die Zentrale lag in der Tiergartenstraße 4, daher die spätere Bezeichnung „Aktion T4“.',
    sort(
      'Ordne die Stationen der NS-Krankenmorde chronologisch (ältestes zuerst).',
      [
        'Anstalten müssen Patienten auf Meldebögen erfassen',
        'Auf dem Sonnenstein beginnen die Gasmorde',
        'Bischof von Galen predigt gegen die Tötungen',
        'Die zentralen Gasmorde werden gestoppt',
      ],
      'Herbst 1939, Juni 1940, 3. August 1941, 24. August 1941.',
    ),
  ],
  [
    'taeter',
    'In Pirna-Sonnenstein arbeiteten in den Jahren 1940 und 1941 insgesamt mehr als hundert Menschen. Ein Teil von ihnen wurde später in Vernichtungslagern eingesetzt.',
    multi(
      'Wer wirkte an den Morden in Pirna-Sonnenstein mit? Wähle alle zutreffenden.',
      ['Ärzte, die über Leben und Tod entschieden', 'Pflegepersonal, das die Opfer zur Gaskammer führte', 'Fahrer und Bürokräfte der Anstalt'],
      ['Der frei gewählte sächsische Landtag', 'Alliierte Beobachter in der Anstalt', 'Ein unabhängiges Gericht zur Prüfung jedes Falls'],
      'Die Morde waren arbeitsteilig organisiert. Viele Beteiligte mit ganz normalen Berufen machten sie möglich.',
    ),
    'sonnenstein',
  ],
  [
    'mittel',
    'Polizei und Justiz arbeiteten dem Terror auf verschiedene Weise zu. Auch Anzeigen aus der Bevölkerung spielten eine Rolle.',
    cause(
      'Verbinde jedes Mittel des NS-Terrors mit seiner Wirkung.',
      [
        ['Jemand zeigt eine Nachbarin an', 'Die Gestapo beginnt zu ermitteln'],
        ['„Schutzhaft“ wird angeordnet', 'Ein Mensch wird ohne Urteil eingesperrt'],
        ['Die Polizei holt Freigelassene erneut ab', 'Gerichtsurteile verlieren ihre schützende Grenze'],
        ['Der § 175 wird 1935 verschärft', 'Weit mehr homosexuelle Männer werden verurteilt'],
      ],
      'Das Zusammenspiel aus Anzeigen, Polizeihaft und verschärften Strafgesetzen machte den Terror unberechenbar.',
    ),
  ],
  [
    'paragraf175',
    'Der Paragraf 175 des Strafgesetzbuchs stammte aus dem Kaiserreich. Er richtete sich gegen sexuelle Handlungen zwischen Männern.',
    multi(
      'Was gilt für die Verfolgung nach § 175? Wähle alle zutreffenden.',
      [
        'Die Nationalsozialisten verschärften die Vorschrift 1935',
        'Tausende Männer wurden in Konzentrationslager verschleppt',
        'In der Bundesrepublik galt die NS-Fassung bis 1969 weiter',
      ],
      [
        'Die Vorschrift wurde 1933 sofort ersatzlos gestrichen',
        'Verurteilte wurden noch 1945 alle voll entschädigt',
        'Die Vorschrift richtete sich ausschließlich gegen Ausländer',
      ],
      'Rudolf Brazda, der das KZ Buchenwald überlebte, ist ein bekanntes Beispiel. Die Urteile aus der NS-Zeit wurden erst 2002 aufgehoben.',
    ),
    'paragraf175',
  ],
  [
    'porajmos',
    'Sinti und Roma wurden erfasst, entrechtet, verschleppt und ermordet. Überlebende und ihre Kinder mussten lange um Anerkennung kämpfen.',
    mc(
      'Was erreichte die Bürgerrechtsbewegung der Sinti und Roma im März 1982?',
      'Die Bundesregierung erkannte den Völkermord erstmals an',
      [
        'Die Vereinten Nationen führten die Täter vor ein Gericht',
        'Der Bundestag gründete einen eigenen Staat für die Minderheit',
        'Die Alliierten gaben ihnen erstmals das Wahlrecht zurück',
      ],
      'Bundeskanzler Helmut Schmidt erkannte am 17. März 1982 gegenüber dem Zentralrat den Völkermord und seine rassistische Begründung an.',
    ),
    'porajmos',
  ],
  [
    'porajmos-wort',
    'Für den Völkermord an den europäischen Juden ist das hebräische Wort „Shoah“ gebräuchlich. Auch für den Völkermord an den Sinti und Roma gibt es eine eigene Bezeichnung aus ihrer Sprache.',
    write(
      'Wie lautet das Wort aus dem Romanes für den Völkermord an Sinti und Roma?',
      ['Porajmos', 'Porrajmos', 'Samudaripen', 'der Porajmos'],
      '„Porajmos“ bedeutet „das Verschlingen“. Verwendet wird auch „Samudaripen“, „Mord an allen“.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Holocaust: Entrechtung – Deportation – Völkermord; Menschen und Belege
// ---------------------------------------------------------------------------
const HOLOCAUST = topic('holocaust', 'Holocaust', [
  [
    'zeitstrahl',
    'Die Verfolgung der Juden steigerte sich über Jahre. Sie führte von Gesetzen über offene Gewalt zum staatlich organisierten Massenmord.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Judenverfolgung auf den Zeitstrahl.',
      axis: { min: 1931, max: 1947, step: 1, tickStep: 4 },
      events: [
        { label: 'Nürnberger Gesetze', year: 1935, tolerance: 0 },
        { label: 'Novemberpogrome', year: 1938, tolerance: 0 },
        { label: 'Wannseekonferenz', year: 1942, tolerance: 0 },
        { label: 'Befreiung von Auschwitz', year: 1945, tolerance: 0 },
      ],
      solution: '1935, 1938, 1942, 1945',
      explanation: 'Auf die Entrechtung 1935 folgten die Pogrome 1938. 1942 stimmten Behörden auf der Wannseekonferenz die Deportationen ab, im Januar 1945 befreite die Rote Armee Auschwitz.',
    }),
    'pogrom',
  ],
  [
    'ablauf',
    'Die Schritte folgten nicht immer nach einem festen Plan. Trotzdem lässt sich erkennen, wie jede Stufe die nächste vorbereitete.',
    sort(
      'Ordne die Stationen der Judenverfolgung chronologisch (ältestes zuerst).',
      [
        'Boykott jüdischer Geschäfte',
        'Jüdische Deutsche verlieren die vollen Bürgerrechte',
        'Synagogen werden niedergebrannt',
        'Massenerschießungen hinter der Ostfront beginnen',
        'Behörden beraten am Wannsee über die Deportationen',
      ],
      'April 1933, September 1935, November 1938, Sommer 1941, Januar 1942.',
    ),
  ],
  [
    'stufen',
    'Historiker unterscheiden mehrere Formen der Verfolgung. Sie wirkten nacheinander und oft auch gleichzeitig.',
    classify(
      'Ordne jede Maßnahme gegen Juden einer Stufe der Verfolgung zu.',
      ['Entrechtung und Ausgrenzung', 'Offene Gewalt', 'Deportation und Mord'],
      [
        ['Jüdische Kinder dürfen keine deutschen Schulen mehr besuchen', 0],
        ['Jüdische Menschen müssen einen gelben Stern tragen', 0],
        ['SA-Männer verwüsten Wohnungen und Geschäfte', 1],
        ['Synagogen gehen in Flammen auf', 1],
        ['Züge bringen Menschen in Ghettos und Lager', 2],
        ['Mordkommandos erschießen ganze Gemeinden', 2],
      ],
      'Entrechtung nahm den Menschen den Schutz, Gewalt zeigte, dass niemand eingriff, Deportation und Mord zielten auf Vernichtung.',
    ),
  ],
  [
    'menschen',
    'Viele Verfolgte schrieben auf, was geschah, oder kümmerten sich um andere. Ihre Namen und Werke sind bis heute bekannt.',
    match(
      'Ordne jedem Menschen seine Geschichte aus der Zeit des Holocaust zu.',
      [
        ['Victor Klemperer', 'Romanist in Dresden, führte heimlich Tagebuch und überlebte'],
        ['Anne Frank', 'Mädchen, das in Amsterdam im Versteck Tagebuch schrieb'],
        ['Janusz Korczak', 'Arzt, der die Kinder seines Waisenhauses nach Treblinka begleitete'],
        ['Emanuel Ringelblum', 'Historiker, der im Warschauer Ghetto ein geheimes Archiv aufbaute'],
      ],
      'Fabrikant, der in Krakau jüdische Beschäftigte rettete',
      'Anne Frank starb 1945 im KZ Bergen-Belsen, Korczak wurde 1942 in Treblinka ermordet, Ringelblum 1944 in Warschau.',
    ),
  ],
  [
    'orte',
    'Deutsche Besatzer errichteten im besetzten Polen Lager, die vor allem dem Mord dienten. Konzentrationslager in Deutschland hatten zunächst andere Aufgaben, auch dort starben sehr viele Menschen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Welche drei Orte waren Vernichtungslager im besetzten Polen?',
      places: [
        { id: 'auschwitz', name: 'Auschwitz', lon: 19.18, lat: 50.03 },
        { id: 'treblinka', name: 'Treblinka', lon: 22.05, lat: 52.63 },
        { id: 'sobibor', name: 'Sobibor', lon: 23.59, lat: 51.45 },
        { id: 'dachau', name: 'Dachau', lon: 11.47, lat: 48.27 },
        { id: 'bergen-belsen', name: 'Bergen-Belsen', lon: 9.91, lat: 52.76 },
        { id: 'buchenwald', name: 'Buchenwald', lon: 11.25, lat: 51.02 },
      ],
      targets: ['auschwitz', 'treblinka', 'sobibor'],
      names: true,
      solution: 'Auschwitz, Treblinka, Sobibor',
      explanation: 'Auschwitz-Birkenau, Treblinka und Sobibor lagen im besetzten Polen. Dachau, Buchenwald und Bergen-Belsen waren Konzentrationslager im Deutschen Reich.',
    }),
  ],
  [
    'wannsee-quelle',
    'Am 20. Januar 1942 trafen sich leitende Beamte und SS-Führer in einer Villa am Berliner Wannsee. Das Protokoll verfasste Adolf Eichmann in verhüllender Sprache.',
    quote(
      'Was verbirgt sich im Protokoll der Wannseekonferenz hinter dem Wort „Evakuierung“?',
      '„nach entsprechender vorheriger Genehmigung durch den Führer die Evakuierung der Juden nach dem Osten“',
      'Protokoll der Wannseekonferenz, 1942 (Täterdokument)',
      'Deportationen, die auf die Ermordung der Menschen zielten',
      [
        'Eine Rettung der Menschen vor den Kämpfen an der Front',
        'Eine freiwillige Ausreise in ein Land der eigenen Wahl',
        'Ein vorübergehender Umzug bis zum Ende des Krieges',
      ],
      'Die Täter tarnten den Massenmord mit harmlos klingenden Wörtern. Das Protokoll zeigt, dass viele Behörden eingeweiht wurden.',
    ),
  ],
  [
    'amtssprache',
    'Behörden ordneten Deportationen in nüchternem Ton an. Für die Betroffenen bedeuteten solche Schreiben den Verlust von Heimat, Besitz und meist des Lebens.',
    source({
      mode: 'text',
      question: 'Trenne in diesem erfundenen Schreiben zu einer Deportation verhüllende Wörter von Eingriffen in das Leben der Betroffenen.',
      context: 'Nachgestaltetes Behördenschreiben; es zeigt die verschleiernde Sprache der Täter.',
      source: example('Schreiben an eine Familie', 1942),
      categories: ['verhüllende Sprache', 'Eingriff in das Leben'],
      segments: [
        { text: 'Sie sind zur „Wohnsitzverlegung“ vorgesehen.', category: 'verhüllende Sprache' },
        { text: 'Die Wohnung ist am Montag mit dem Schlüssel zu übergeben.', category: 'Eingriff in das Leben' },
        { text: 'Pro Person ist nur ein Koffer erlaubt.', category: 'Eingriff in das Leben' },
        { text: 'Wir bitten um reibungslose „Abwicklung“.', category: 'verhüllende Sprache' },
        { text: 'Aktenzeichen III/42.' },
      ],
      solution: 'Verhüllend: „Wohnsitzverlegung“, „Abwicklung“. Eingriff: Wohnungsabgabe, ein Koffer.',
      explanation: 'Harmlose Verwaltungswörter verbargen die Gewalt. Wer solche Schreiben bearbeitete, wirkte am Verbrechen mit.',
    }),
  ],
  [
    'ursache-wirkung',
    'Jede Stufe schuf die Voraussetzungen für die nächste. Der Krieg erweiterte den deutschen Machtbereich und damit den Zugriff auf Millionen Menschen.',
    cause(
      'Verbinde jedes Ereignis auf dem Weg zum Holocaust mit seiner Folge.',
      [
        ['Die Nürnberger Gesetze werden verkündet', 'Ehen mit nicht-jüdischen Deutschen sind verboten'],
        ['Die Novemberpogrome werden gelenkt', 'Zehntausende Männer kommen in Lagerhaft'],
        ['Deutschland besetzt Polen', 'Juden werden in abgeriegelte Ghettos gezwungen'],
        ['Die Wehrmacht greift die Sowjetunion an', 'Mobile Kommandos beginnen Massenerschießungen'],
      ],
      'Entrechtung, Gewalt und Krieg gingen ineinander über und führten zum Völkermord.',
    ),
    'pogrom',
  ],
  [
    'einsatzgruppen',
    'Sicherheitspolizei und SD stellten diese Einheiten auf. Polizei, Wehrmacht und örtliche Helfer unterstützten das Morden an Männern, Frauen und Kindern.',
    write(
      '1941 folgten der Wehrmacht in die Sowjetunion mobile Kommandos, die massenhaft Juden erschossen. Wie nennt man diese Mordkommandos?',
      ['Einsatzgruppen', 'die Einsatzgruppen', 'Einsatzgruppe'],
      'Die Einsatzgruppen und ihre Helfer erschossen weit mehr als eine halbe Million Menschen, meist Juden, etwa 1941 in der Schlucht Babyn Jar bei Kiew.',
    ),
  ],
  [
    'pogrom-wort',
    'Auch in Dresden, Leipzig und Chemnitz brannten damals jüdische Gotteshäuser. Die Aktionen wurden von Partei und Staat gelenkt, Tausende Männer kamen in Konzentrationslager.',
    write(
      'Im November 1938 wurden in ganz Deutschland Synagogen angezündet und jüdische Menschen angegriffen. Wie nennt man diese Gewalt heute, ohne den beschönigenden Ausdruck „Reichskristallnacht“?',
      ['Novemberpogrome', 'Novemberpogrom', 'Pogromnacht', 'Reichspogromnacht', 'Pogrom', 'Novemberpogrome 1938'],
      'Heute spricht man vom Novemberpogrom. „Pogrom“ bezeichnet gewalttätige Ausschreitungen gegen eine Minderheit.',
    ),
    'pogrom',
  ],
  [
    'dresden-synagoge',
    'Die Dresdner Synagoge nach einem Entwurf von Gottfried Semper wurde 1840 geweiht. Fast hundert Jahre lang war sie Mittelpunkt der jüdischen Gemeinde.',
    mc(
      'Was geschah mit der Dresdner Semper-Synagoge im November 1938?',
      'Sie wurde in Brand gesetzt und anschließend zerstört',
      [
        'Sie wurde unter Denkmalschutz gestellt und geschlossen',
        'Sie blieb als einzige in Sachsen völlig unbeschädigt',
        'Sie wurde in eine andere Stadt verlegt und neu geweiht',
      ],
      'Der Brand in Dresden zeigt, dass die Verfolgung vor Ort und vor aller Augen geschah.',
    ),
  ],
  [
    'beteiligte',
    'Eine Deportation war ein Verwaltungsvorgang, an dem viele Stellen mitarbeiteten. Nachbarn konnten sehen, wenn Menschen abgeholt und Wohnungen geräumt wurden.',
    multi(
      'Wer wirkte an den Deportationen jüdischer Menschen mit? Wähle alle zutreffenden.',
      ['Polizei, die Menschen abholte und bewachte', 'Reichsbahn, die die Züge bereitstellte', 'Finanzämter, die den Besitz einzogen'],
      [
        'Ein unabhängiges Gericht, das jeden Fall prüfte',
        'Gewählte Landtage, die Einspruch einlegen konnten',
        'Eine Schutzkommission des Völkerbunds in jeder Stadt',
      ],
      'Polizei, Bahn und Finanzverwaltung arbeiteten zusammen. Der Völkermord war ohne diese Mitwirkung nicht möglich.',
    ),
  ],
  [
    'belege',
    'Über den Völkermord gibt es sehr viele Quellen. Sie stammen von Tätern, von Verfolgten und von Befreiern.',
    classify(
      'Belege zum Holocaust: Von wem oder woher stammt jeder Beleg?',
      ['Akten der Täter', 'Zeugnisse Verfolgter', 'Spuren am Ort'],
      [
        ['Protokoll der Wannseekonferenz', 0],
        ['Fahrpläne und Transportlisten', 0],
        ['Klemperers Tagebuch', 1],
        ['Vergrabene Kisten aus dem Warschauer Ghetto', 1],
        ['Reste gesprengter Gaskammern', 2],
        ['Massengräber bei Erschießungsstätten', 2],
      ],
      'Täterakten, Berichte Verfolgter und Funde vor Ort stützen sich gegenseitig.',
    ),
  ],
  [
    'leugnung',
    'Wer den Holocaust leugnet, greift eine der am besten erforschten Tatsachen der Geschichte an. In Deutschland ist das öffentliche Leugnen strafbar.',
    mc(
      'Warum ist die Leugnung des Holocaust keine Meinung unter anderen?',
      'Die Verbrechen sind durch unzählige Belege bewiesen',
      [
        'Über die Ereignisse sind kaum Quellen erhalten',
        'Historiker halten beide Ansichten für gleich gut',
        'Die Frage wurde bisher noch nie untersucht',
      ],
      'Eine nachgewiesene Tatsache zu bestreiten verletzt die Opfer und ihre Angehörigen und dient oft dazu, neuen Hass zu schüren. Wer öffentlich leugnet und damit den öffentlichen Frieden stören kann, macht sich strafbar (§ 130 Strafgesetzbuch).',
    ),
  ],
  [
    'theresienstadt',
    'Die SS richtete 1941 in einer nordböhmischen Festungsstadt ein Ghetto ein. Vor einem Besuch des Roten Kreuzes 1944 ließ sie es „verschönern“.',
    write(
      'Welches Ghetto in Böhmen stellte das NS-Regime nach außen als Alterssitz dar, um über die Verfolgung zu täuschen?',
      ['Theresienstadt', 'Terezín', 'Terezin', 'Ghetto Theresienstadt'],
      'Theresienstadt war Sammel- und Durchgangslager. Viele Menschen starben dort, sehr viele wurden in Vernichtungslager weiter verschleppt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Widerstand: Personen und Gruppen (Systematik der Formen → lbw-widerstand-formen)
// ---------------------------------------------------------------------------
const WIDERSTAND = topic('widerstand', 'Widerstand gegen den Nationalsozialismus', [
  [
    'zeitstrahl',
    'Widerstand gab es von Beginn bis Ende der Diktatur. Er kam aus sehr verschiedenen Kreisen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse des Widerstands gegen den Nationalsozialismus auf den Zeitstrahl.',
      axis: { min: 1931, max: 1947, step: 1, tickStep: 4 },
      events: [
        { label: 'SPD: Nein zum Ermächtigungsgesetz', year: 1933, tolerance: 0 },
        { label: 'Elsers Bombe in München', year: 1939, tolerance: 0 },
        { label: 'Aufstand im Warschauer Ghetto', year: 1943, tolerance: 0 },
        { label: 'Attentat in der „Wolfsschanze“', year: 1944, tolerance: 0 },
      ],
      solution: '1933, 1939, 1943, 1944',
      explanation: 'Vom Nein der SPD 1933 über Georg Elser 1939 und den Ghettoaufstand 1943 bis zum Umsturzversuch 1944.',
    }),
  ],
  [
    'flugblatt-beleg',
    'Studierende in München um Hans und Sophie Scholl verteilten 1942 und 1943 Flugblätter. Das fünfte erschien Ende Januar 1943.',
    source({
      mode: 'evidence',
      question: 'Flugblatt der Weißen Rose: Welche Stelle zeigt, was nach der NS-Diktatur gelten soll?',
      statement: 'Die Gruppe fordert Grundrechte und Schutz vor staatlicher Willkür.',
      source: original('Weiße Rose', 'Flugblatt V, „Aufruf an alle Deutsche!“', 1943, 'Flugblatt vom Januar 1943'),
      segments: [
        { text: 'Der Krieg geht seinem sicheren Ende entgegen.' },
        { text: 'Hitler kann den Krieg nicht gewinnen, nur noch verlängern!' },
        {
          text: 'Freiheit der Rede, Freiheit des Bekenntnisses, Schutz des einzelnen Bürgers vor der Willkür verbrecherischer Gewaltstaaten, das sind die Grundlagen des neuen Europa.',
          evidence: true,
        },
        { text: 'Entscheidet Euch, eh’ es zu spät ist!' },
      ],
      solution: 'Der Satz über Freiheit der Rede und des Bekenntnisses.',
      explanation: 'Die Weiße Rose kritisierte nicht nur den Krieg, sie entwarf auch eine freiheitliche Ordnung.',
    }),
  ],
  [
    'personen',
    'Menschen mit ganz verschiedenen Berufen und Überzeugungen stellten sich dem Regime entgegen. Manche handelten allein, andere in Gruppen.',
    match(
      'Ordne jeder Person ihr Handeln gegen die NS-Herrschaft zu.',
      [
        ['Georg Elser', 'Schreiner, der allein eine Zeitbombe gegen Hitler baute'],
        ['Mordechaj Anielewicz', 'Führte im Warschauer Ghetto die Kampforganisation an'],
        ['Alexander Petscherski', 'Kriegsgefangener, der den Aufstand in Sobibor mitführte'],
        ['Georg Schumann', 'Kommunist aus Leipzig, Kopf einer Widerstandsgruppe'],
      ],
      'Bischof, der in Münster gegen Krankenmorde predigte',
      'Anielewicz fiel 1943 im Aufstand, Elser wurde 1945 im KZ Dachau ermordet, Schumann 1945 in Dresden hingerichtet.',
    ),
    ['aufstand', 'schumann'],
  ],
  [
    'elser-motiv',
    'Georg Elser plante seine Tat über viele Monate. Die Bombe explodierte am 8. November 1939 in einem Münchner Saal, kurz nachdem Hitler gegangen war.',
    mc(
      'Georg Elser verübte 1939 ein Attentat auf Hitler. Was wollte er nach eigener Aussage damit erreichen?',
      'Den Krieg verhindern und die Lage der Arbeiter verbessern',
      [
        'Selbst die Führung der Partei und des Staates übernehmen',
        'Die Monarchie mit einem Kaiser an der Spitze erneuern',
        'Einen noch schnelleren Feldzug nach Westen ermöglichen',
      ],
      'Elser nannte im Verhör die schlechtere Lage der Arbeiter und die Furcht vor dem Krieg als Gründe.',
    ),
  ],
  [
    'stauffenberg',
    'Am 20. Juli 1944 brachte ein Offizier eine Bombe in Hitlers Lagebesprechung in Ostpreußen. Er flog danach nach Berlin, um den Umsturz zu leiten.',
    write(
      'Wie hieß der Offizier, der am 20. Juli 1944 eine Bombe gegen Hitler zündete? Nenne den Nachnamen.',
      ['Stauffenberg', 'von Stauffenberg', 'Claus Schenk Graf von Stauffenberg', 'Graf von Stauffenberg'],
      'Claus Schenk Graf von Stauffenberg wurde noch in der Nacht zum 21. Juli in Berlin erschossen.',
    ),
  ],
  [
    'ziele',
    'Widerstand konnte sehr verschiedene Ziele haben. Oft verbanden sich mehrere Beweggründe.',
    classify(
      'Widerstand gegen das NS-Regime: Was war jeweils das wichtigste Ziel? Ordne zu.',
      ['Führung stürzen', 'aufklären', 'retten oder sich wehren'],
      [
        ['Offiziere planen den Anschlag vom 20. Juli', 0],
        ['Elser baut seine Zeitbombe', 0],
        ['Studierende verteilen Flugblätter in München', 1],
        ['Eine Gruppe verbreitet verbotene Nachrichten', 1],
        ['Häftlinge in Sobibor brechen aus', 2],
        ['Helfer verstecken eine verfolgte Familie', 2],
      ],
      'Widerstand war vielfältig. Unter Lagerhäftlingen und in Ghettos ging es oft um das nackte Überleben und um Würde.',
    ),
  ],
  [
    'ursache-folge',
    'Auch in Ghettos und Lagern wehrten sich Menschen. Ihre Aussichten waren dabei sehr gering.',
    cause(
      'Verbinde jede Lage in der NS-Zeit mit der Antwort der Betroffenen.',
      [
        ['Aus Warschau werden Menschen nach Treblinka deportiert', 'Junge Leute gründen eine Kampforganisation'],
        ['Häftlinge in Sobibor fürchten die Ermordung aller', 'Sie planen den gemeinsamen Ausbruch'],
        ['In Berlin werden jüdische Ehepartner festgehalten', 'Angehörige protestieren vor dem Gebäude'],
        ['Die Wehrmacht erleidet schwere Niederlagen', 'Offiziere drängen auf einen Umsturz'],
      ],
      'Bedrohung und Kriegslage bewegten Menschen zum Handeln, oft unter Einsatz ihres Lebens.',
    ),
  ],
  [
    'rosenstrasse',
    'Im Februar und März 1943 standen in Berlin Frauen und andere Angehörige tagelang vor einem Sammellager. Die Festgehaltenen kamen nach und nach frei.',
    mc(
      '1943 protestierten in Berlin vor allem Frauen gegen die Festnahme ihrer jüdischen Angehörigen. Wie bewertet die Forschung die Wirkung dieses Protests?',
      'Umstritten ist, wie weit er die Freilassungen bewirkte',
      [
        'Sicher ist, dass er alle Deportationen in Europa beendete',
        'Sicher ist, dass erst alliierte Truppen die Menschen befreiten',
        'Klar ist, dass das Regime ihn nicht einmal bemerkte',
      ],
      'Der Protest zeigte Mut. Einige Forscher meinen, die Freilassung sei schon vorher beschlossen gewesen, andere sehen den Druck als entscheidend.',
    ),
  ],
  [
    'rosenstrasse-name',
    'Der Berliner Protest vom Frühjahr 1943 ist nach dem Ort benannt, an dem die Menschen festgehalten wurden. Die Festgehaltenen waren meist mit nicht-jüdischen Partnern verheiratet.',
    write(
      '1943 protestierten in Berlin Frauen tagelang vor einem Sammellager für ihre festgenommenen jüdischen Angehörigen. In welcher Straße geschah das?',
      ['Rosenstraße', 'Rosenstrasse', 'in der Rosenstraße'],
      'Der Protest in der Rosenstraße ist ein seltenes Beispiel für offenen Widerspruch gegen Deportationen.',
    ),
  ],
  [
    'juli',
    'Zum Kreis des 20. Juli gehörten Offiziere, Beamte und Politiker verschiedener Richtungen. Viele von ihnen hatten dem Regime zuvor gedient.',
    multi(
      'Was gilt für den Umsturzversuch vom 20. Juli 1944? Wähle alle zutreffenden.',
      [
        'Hitler überlebte die Explosion nur leicht verletzt',
        'Manche Beteiligte hatten das Regime lange mitgetragen',
        'Nach dem Scheitern wurden viele Menschen hingerichtet',
      ],
      [
        'Die Verschwörer wollten den Krieg mit mehr Truppen ausweiten',
        'Eine Volksmehrheit unterstützte den Umsturz öffentlich',
        'Die Planung stammte allein von Studierenden aus München',
      ],
      'Der Versuch verdient Achtung und hatte zugleich Grenzen: Er kam spät, blieb auf wenige beschränkt und war in seinen Zielen nicht durchweg demokratisch.',
    ),
  ],
  [
    'rote-kapelle',
    'Ein Netz von Gruppen in Berlin um Harro Schulze-Boysen und Arvid Harnack half Verfolgten und verbreitete Flugschriften. Einige sammelten auch Informationen für die Gegner Deutschlands.',
    mc(
      'Warum wurde die „Rote Kapelle“ lange falsch dargestellt?',
      'Die Gestapo stempelte sie als gelenkten Spionagering ab',
      [
        'Die Gruppe nannte sich selbst eine Abteilung der SS',
        'Alle Mitglieder waren vor 1933 Anhänger Hitlers',
        'Sie hat niemals gegen das Regime etwas unternommen',
      ],
      'Der Name stammt von den Verfolgern. Die Gruppen waren weder zentral geführt noch bloß von außen gesteuert.',
    ),
  ],
  [
    'orte',
    'Im besetzten Polen erhoben sich 1943 jüdische Menschen gegen ihre Mörder. Sie besaßen nur wenige Waffen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'An welchen zwei Orten kam es 1943 zu bewaffneten Aufständen jüdischer Menschen?',
      places: [
        { id: 'warschau-ghetto', name: 'Warschau', lon: 21.0, lat: 52.23 },
        { id: 'sobibor', name: 'Sobibor', lon: 23.59, lat: 51.45 },
        'berlin',
        { id: 'muenchen-ort', name: 'München', lon: 11.58, lat: 48.14 },
        'hamburg',
        'koeln',
      ],
      targets: ['warschau-ghetto', 'sobibor'],
      names: true,
      solution: 'Warschau und Sobibor',
      explanation: 'Im April 1943 begann der Aufstand im Warschauer Ghetto, im Oktober 1943 der Ausbruch aus dem Lager Sobibor.',
    }),
    'aufstand',
  ],
  [
    'ablauf',
    'Zwischen 1933 und 1944 änderten sich die Möglichkeiten zum Widerstand stark. Im Krieg wurde jede Kritik lebensgefährlich.',
    sort(
      'Ordne die Stationen des Widerstands gegen den Nationalsozialismus chronologisch (ältestes zuerst).',
      [
        'Otto Wels begründet im Reichstag das Nein der SPD',
        'Elser versucht sein Attentat im Bürgerbräukeller',
        'Die Geschwister Scholl werden verhaftet',
        'Häftlinge in Sobibor erheben sich',
        'Im Führerhauptquartier explodiert eine Bombe',
      ],
      'März 1933, November 1939, Februar 1943, Oktober 1943, Juli 1944.',
    ),
  ],
  [
    'schumann-ort',
    'Der Leipziger Kommunist Georg Schumann organisierte im Krieg eine Widerstandsgruppe. 1944 wurde er verhaftet und zum Tode verurteilt.',
    write(
      'Der Kommunist Georg Schumann leitete eine Widerstandsgruppe gegen das NS-Regime. In welcher sächsischen Stadt wurde er im Januar 1945 hingerichtet?',
      ['Dresden', 'in Dresden'],
      'Die NS-Justiz ließ ihn am 11. Januar 1945 in Dresden hinrichten.',
    ),
    'schumann',
  ],
  [
    'sobibor-ausbruch',
    'Am 14. Oktober 1943 erhoben sich Häftlinge im Vernichtungslager Sobibor. Die SS schloss das Lager danach.',
    mc(
      '1943 erhoben sich Häftlinge im Vernichtungslager Sobibor. Was erreichten die Aufständischen?',
      'Viele konnten fliehen, ein Teil von ihnen überlebte den Krieg',
      [
        'Alle Häftlinge wurden kurz darauf von der Wehrmacht befreit',
        'Die Lagerleitung ließ die Häftlinge freiwillig nach Hause ziehen',
        'Niemand verließ das Lager, der Plan wurde vorher aufgegeben',
      ],
      'Der Ausbruch rettete Menschenleben. Ohne die Überlebenden wüsste man über dieses Lager viel weniger.',
    ),
    'aufstand',
  ],
])

// ---------------------------------------------------------------------------
// Zweiter Weltkrieg: Verlauf und Vernichtungskrieg im Osten
// ---------------------------------------------------------------------------
const KRIEG_VERLAUF = topic('krieg-verlauf', 'Zweiter Weltkrieg', [
  [
    'zeitstrahl',
    'Der Krieg begann in Europa und weitete sich zum Weltkrieg aus. Die Wende kam erst nach mehreren Jahren.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse des Zweiten Weltkriegs auf den Zeitstrahl.',
      axis: { min: 1937, max: 1947, step: 1, tickStep: 2 },
      events: [
        { label: 'Überfall auf Polen', year: 1939, tolerance: 0 },
        { label: 'Überfall auf die Sowjetunion', year: 1941, tolerance: 0 },
        { label: 'Niederlage in Stalingrad', year: 1943, tolerance: 0 },
        { label: 'Kapitulation der Wehrmacht', year: 1945, tolerance: 0 },
      ],
      solution: '1939, 1941, 1943, 1945',
      explanation: 'Kriegsbeginn 1939, Angriff auf die Sowjetunion 1941, Kapitulation der 6. Armee in Stalingrad Anfang 1943, Kriegsende in Europa 1945.',
    }),
    'dauer',
  ],
  [
    'dauer-europa',
    'Der Krieg in Europa dauerte mehrere Jahre. In Asien endete er erst später. Japan unterzeichnete die Kapitulation erst im September.',
    timeline({
      mode: 'span',
      question: 'Ziehe auf dem Zeitstrahl die Zeit auf, in der in Europa Krieg herrschte (vom Überfall auf Polen bis zur Kapitulation).',
      axis: { min: 1933, max: 1951, step: 1, tickStep: 3 },
      from: 1939,
      to: 1945,
      tolerance: 0,
      solution: '1939 bis 1945',
      explanation: 'Vom 1. September 1939 bis zum 8. Mai 1945.',
    }),
    'dauer',
  ],
  [
    'ablauf',
    'Zuerst errang die Wehrmacht rasche Erfolge. Später geriet sie an mehreren Fronten in die Defensive.',
    sort(
      'Ordne die Ereignisse rund um den Zweiten Weltkrieg chronologisch (ältestes zuerst).',
      [
        'Hitler und Stalin schließen einen Nichtangriffspakt',
        'Die Wehrmacht greift im Westen an',
        'Die USA treten in den Krieg ein',
        'Die Alliierten landen in der Normandie',
        'Japan kapituliert',
      ],
      'August 1939, Mai 1940, Dezember 1941, Juni 1944, September 1945.',
    ),
  ],
  [
    'angriff-west',
    'Im Frühjahr 1940 überfiel die Wehrmacht mehrere Länder in Nord- und Westeuropa. Manche davon hatten ihre Neutralität erklärt.',
    map({
      mode: 'select',
      map: 'europa-1929',
      question: 'Welche dieser Staaten überfiel die Wehrmacht im April und Mai 1940?',
      regions: ['daenemark', 'norwegen', 'niederlande', 'belgien', 'schweden', 'schweiz', 'spanien', 'irland'],
      targets: ['daenemark', 'norwegen', 'niederlande', 'belgien'],
      names: true,
      solution: 'Dänemark, Norwegen, Niederlande, Belgien',
      explanation: 'Dänemark und Norwegen wurden im April, die Niederlande und Belgien im Mai 1940 angegriffen. Schweden, die Schweiz, Spanien und Irland blieben außerhalb des Krieges.',
    }),
  ],
  [
    'teilung-polen',
    'Zum Nichtangriffspakt von 1939 gehörte ein geheimes Zusatzprotokoll. Es teilte Ostmitteleuropa in Einflussgebiete auf.',
    map({
      mode: 'select',
      map: 'europa-1929',
      question: 'Welche zwei Staaten griffen 1939 Polen an und teilten es unter sich auf?',
      regions: ['deutschland', 'sowjetunion', 'frankreich', 'italien', 'ungarn', 'rumaenien'],
      targets: ['deutschland', 'sowjetunion'],
      names: true,
      solution: 'Deutschland und Sowjetunion',
      explanation: 'Deutschland griff am 1. September, die Sowjetunion am 17. September 1939 an.',
    }),
  ],
  [
    'ursache-folge',
    'Jeder Feldzug veränderte die Lage der übrigen Mächte. Manche Folgen zeigten sich erst nach Jahren.',
    cause(
      'Verbinde jedes Ereignis des Zweiten Weltkriegs mit seiner Folge.',
      [
        ['Deutschland sichert sich durch den Pakt mit Stalin ab', 'Der Angriff auf Polen scheint ohne Zweifrontenkrieg möglich'],
        ['Die Wehrmacht überfällt Polen', 'Großbritannien und Frankreich erklären den Krieg'],
        ['Die 6. Armee kapituliert in Stalingrad', 'Die Initiative geht zunehmend an die Gegner über'],
        ['Die Alliierten landen in Frankreich', 'Deutschland muss auch im Westen eine Front halten'],
      ],
      'Der Pakt ermöglichte den Kriegsbeginn, Stalingrad und die Landung 1944 beschleunigten die Niederlage.',
    ),
  ],
  [
    'vernichtungskrieg',
    'Den Krieg gegen die Sowjetunion plante die Führung von Anfang an als Weltanschauungskrieg. Völkerrecht und Schutz der Zivilbevölkerung sollten nicht gelten.',
    mc(
      'Was unterscheidet einen „Vernichtungskrieg“ von anderen Kriegen?',
      'Er zielt auch auf die Ermordung ganzer Bevölkerungsgruppen',
      [
        'Er wird ausschließlich auf See und in der Luft geführt',
        'Er endet immer nach wenigen Wochen mit einem Vertrag',
        'Er richtet sich nur gegen Soldaten in ihren Stellungen',
      ],
      'Im Osten ging es um Eroberung von „Lebensraum“, um Ausbeutung und um die Ermordung von Menschen, die das Regime zu Feinden erklärt hatte.',
    ),
  ],
  [
    'befehle',
    'Schon vor dem Angriff auf die Sowjetunion entstanden Befehle und Pläne. Vieles davon verstieß offen gegen das Kriegsrecht.',
    match(
      'Ordne jedem Begriff zum deutschen Krieg im Osten die Erklärung zu.',
      [
        ['Kommissarbefehl', 'Gefangene politische Offiziere sollen erschossen werden'],
        ['Hungerplan', 'Lebensmittel werden entzogen, Hungertod wird eingeplant'],
        ['„Lebensraum“', 'Land im Osten soll erobert und besiedelt werden'],
        ['Einsatzgruppen', 'Kommandos erschießen hinter der Front Zivilisten'],
      ],
      'Schutzabkommen für Kriegsgefangene wird voll angewendet',
      'Diese Planungen und Taten gingen von Wehrmachtführung, Behörden und SS aus.',
    ),
  ],
  [
    'gewalt-wehrlose',
    'Kriege sind immer gewaltsam. Das Völkerrecht schützt aber Gefangene und Zivilisten.',
    classify(
      'Zweiter Weltkrieg: Kampf zwischen Armeen oder Gewalt gegen Wehrlose?',
      ['Kampf zwischen Armeen', 'Gewalt gegen Wehrlose'],
      [
        ['Panzerverbände kämpfen um eine Brücke', 0],
        ['Jagdflieger greifen Bomber an', 0],
        ['Kriegsgefangene lässt man ohne Nahrung und Unterkunft', 1],
        ['Ein Dorf wird als Vergeltung niedergebrannt', 1],
        ['Eine Stadt soll durch Hunger zerstört werden', 1],
      ],
      'Der Krieg im Osten war in großem Umfang Gewalt gegen Menschen, die sich nicht wehren konnten.',
    ),
  ],
  [
    'hunger-quelle',
    'Am 2. Mai 1941 berieten Staatssekretäre über die Versorgung des Heeres. Ihr Aktenvermerk ist ein Dokument der Täter.',
    source({
      mode: 'evidence',
      question: 'Welche Stelle belegt, dass beim Krieg gegen die Sowjetunion der Hungertod bewusst eingeplant wurde?',
      statement: 'Den Planenden war klar, dass sehr viele Menschen verhungern würden.',
      context: 'Sprache der Täter aus einem internen Aktenvermerk zur Kriegsplanung.',
      source: original('Besprechung der Staatssekretäre', 'Aktennotiz zum Krieg gegen die Sowjetunion', 1941, 'Nürnberger Dokument 2718-PS, 2. Mai 1941'),
      segments: [
        { text: '1.) Der Krieg ist nur weiter zu führen,' },
        { text: 'wenn die gesamte Wehrmacht im 3. Kriegsjahr aus Rußland ernährt wird.' },
        {
          text: '2.) Hierbei werden zweifellos zig Millionen Menschen verhungern, wenn von uns das für uns Notwendige aus dem Lande herausgeholt wird.',
          evidence: true,
        },
      ],
      solution: 'Der Satz mit dem Wort „zweifellos“.',
      explanation: 'Das Wort „zweifellos“ zeigt: Die Folgen waren bekannt und wurden hingenommen.',
    }),
  ],
  [
    'wehrmacht',
    'Lange hielt sich das Bild einer „sauberen Wehrmacht“, die nur gekämpft habe. Die Forschung hat es widerlegt.',
    multi(
      'Woran war die Wehrmacht im Krieg im Osten beteiligt? Wähle alle zutreffenden.',
      [
        'Sie gab verbrecherische Befehle weiter und führte sie aus',
        'Sie unterstützte Einsatzgruppen bei Massenerschießungen',
        'Sie ließ viele sowjetische Gefangene verhungern',
      ],
      [
        'Sie verweigerte geschlossen jeden Befehl der Führung',
        'Sie schützte überall die jüdische Bevölkerung',
        'Sie war an keinem Feldzug im Osten beteiligt',
      ],
      'Nicht jeder Soldat beging Verbrechen. Die Wehrmacht als Organisation war aber tief in sie verstrickt.',
    ),
  ],
  [
    'barbarossa',
    'Am 22. Juni 1941 überfiel die Wehrmacht die Sowjetunion. Beide Staaten hatten seit 1939 einen Nichtangriffspakt.',
    write(
      'Unter welchem Decknamen plante die deutsche Führung den Angriff auf die Sowjetunion 1941?',
      ['Barbarossa', 'Unternehmen Barbarossa', 'Fall Barbarossa'],
      'Der Deckname lautete „Unternehmen Barbarossa“.',
    ),
  ],
  [
    'leningrad',
    'Von September 1941 bis Januar 1944 war die zweitgrößte Stadt der Sowjetunion eingeschlossen. Sehr viele Einwohner starben an Hunger und Kälte.',
    write(
      'Die Wehrmacht belagerte von 1941 bis 1944 die Stadt, die heute Sankt Petersburg heißt. Wie hieß sie damals?',
      ['Leningrad'],
      'Die Blockade Leningrads dauerte fast 900 Tage. Sie sollte die Stadt aushungern.',
    ),
  ],
  [
    'stalingrad',
    'Anfang 1943 ergaben sich die eingeschlossenen deutschen Truppen an der Wolga. Zehntausende kamen in Gefangenschaft.',
    mc(
      'Warum gilt Stalingrad als Wendepunkt in der Wahrnehmung des Krieges?',
      'Die Niederlage zeigte, dass Deutschland den Krieg verlieren konnte',
      [
        'Danach herrschte an allen Fronten ein Waffenstillstand',
        'Die Sowjetunion schied kurz darauf aus dem Bündnis aus',
        'Damit endete der Krieg in Europa wenige Tage später',
      ],
      'Militärisch war es nicht die einzige Wende, für viele Menschen aber ein deutliches Zeichen.',
    ),
  ],
  [
    'ende-asien',
    'Mit der Kapitulation in Europa war der Weltkrieg noch nicht vorbei. Im August 1945 warfen die USA zwei Atombomben auf japanische Städte.',
    write(
      'In welchem Monat des Jahres 1945 unterzeichnete Japan die Kapitulation?',
      ['September', 'im September', 'September 1945', '2. September', '2. September 1945'],
      'Am 2. September 1945 unterzeichnete Japan die Kapitulation. Damit endete der Zweite Weltkrieg.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Kriegsfolgen: Bombenkrieg, Gefangenschaft, Flucht und Vertreibung
// ---------------------------------------------------------------------------
const KRIEG_FOLGEN = topic('krieg-folgen', 'Flucht und Vertreibung Deutscher aus Mittel- und Osteuropa 1945–1950', [
  [
    'ablauf-luftkrieg',
    'Bomben auf Städte trafen im Zweiten Weltkrieg Menschen in vielen Ländern. Die deutsche Luftwaffe griff schon in den ersten Kriegstagen Orte mit Zivilbevölkerung an.',
    sort(
      'Ordne die Luftangriffe und Entscheidungen chronologisch (ältestes zuerst).',
      [
        'Deutsche Bomber zerstören die polnische Stadt Wieluń',
        'Die deutsche Luftwaffe zerstört die Altstadt von Rotterdam',
        'Britische Weisung erlaubt Angriffe auf ganze Wohngebiete',
        'Britische und amerikanische Bomber zerstören Dresden',
      ],
      'September 1939, Mai 1940, Februar 1942, Februar 1945.',
    ),
    'luft',
  ],
  [
    'ursache-verantwortung',
    'Die Angriffe auf deutsche Städte werden bis heute diskutiert. Viele halten Teile der alliierten Strategie für unvereinbar mit dem Schutz der Zivilbevölkerung.',
    mc(
      'Alliierte Bomber zerstörten im Zweiten Weltkrieg viele deutsche Städte. Warum gehört zur Erklärung dieser Angriffe auch der Blick auf 1939 und 1940?',
      'Deutschland hatte den Krieg begonnen und zuerst Städte bombardiert',
      [
        'Vor 1942 hatte es nirgendwo Luftangriffe auf Städte gegeben',
        'Die Alliierten hatten 1939 gemeinsam mit Deutschland gekämpft',
        'Die ersten Angriffe des Krieges richteten sich gegen Dresden',
      ],
      'Wer Ursache und Verantwortung benennt, rechnet Leid nicht gegen Leid auf. Das Leid der Menschen in den bombardierten Städten bleibt davon unberührt.',
    ),
    'luft',
  ],
  [
    'dresden-mythen',
    'Eine Historikerkommission der Stadt Dresden hat die Angriffe vom Februar 1945 jahrelang erforscht. Um das Ereignis ranken sich bis heute falsche Behauptungen.',
    classify(
      'Belegt oder Geschichtsverfälschung? Ordne die Aussagen zu Dresden ein.',
      ['historisch belegt', 'Verfälschung'],
      [
        ['Große Teile der Innenstadt wurden zerstört', 0],
        ['Viele Flüchtlinge hielten sich in der Stadt auf', 0],
        ['Die Stadt hatte Rüstungsbetriebe und wichtige Verkehrswege', 0],
        ['Die NS-Propaganda verbreitete stark überhöhte Opferzahlen', 0],
        ['„Dresden hatte keinerlei militärische Bedeutung.“', 1],
        ['„Der Angriff hatte mit dem deutschen Krieg nichts zu tun.“', 1],
      ],
      'Trauer um die Toten ist berechtigt. Falsche Zahlen und das Ausblenden der Vorgeschichte werden dagegen bis heute politisch missbraucht.',
    ),
    'dresden',
  ],
  [
    'dresden-zahl',
    'Die NS-Propaganda verbreitete 1945 stark überhöhte Angaben zu den Toten von Dresden. Eine städtische Historikerkommission hat diese Angaben 2010 widerlegt.',
    mc(
      'Wie entstanden die stark überhöhten Angaben zu den Toten der Luftangriffe auf Dresden 1945, und wer nutzte sie später?',
      'NS-Stellen verzehnfachten die Zahl; Neonazis nutzen das Opferbild bis heute',
      [
        'Die Kommission erfand sie 2010, und Museen übernahmen sie ungeprüft',
        'Die Standesämter zählten 1945 genau, und Forscher bestätigten alles',
        'Die Alliierten meldeten sie, um ihre Angriffe besonders zu feiern',
      ],
      'Die Polizei erfasste im März 1945 etwa 20 000 Tote, NS-Stellen hängten eine Null an. Die Zahl wurde jahrzehntelang nachgesprochen, und Neonazis nutzen das Bild der „Opferstadt“ bis heute. Die Kommission nennt bis zu 25 000.',
    ),
    'dresden',
  ],
  [
    'foto-dresden',
    'Fotos von 1945 zeigen, wie die Innenstadt nach den Angriffen aussah. Ein Bild zeigt Folgen, erklärt aber weder die Vorgeschichte noch die Zahl der Toten.',
    source({
      mode: 'image',
      question: 'Dresden 1945: Was ist an den markierten Stellen zu sehen?',
      source: original('Unbekannt (Foto)', 'Dresden, zerstörtes Stadtzentrum', 1945, 'Bundesarchiv, Bild 146-1994-041-07'),
      image: {
        src: '/history/ge-k9p6-dresden-1945.jpg',
        alt: 'Schwarz-weiß-Foto von oben auf eine zerstörte Innenstadt mit Trümmern und Häuserresten',
        attribution: 'Bundesarchiv, Bild 146-1994-041-07 / CC BY-SA 3.0 de',
        width: 800,
        height: 527,
      },
      points: [
        { x: 39, y: 49, meaning: 'Trümmerberg der eingestürzten Frauenkirche' },
        { x: 17, y: 79, meaning: 'Ausgebrannte Häuser, von denen nur Mauern stehen' },
        { x: 9, y: 58, meaning: 'Freigeräumte Straßenfläche zwischen den Ruinen' },
      ],
      distractors: ['Neubauten aus der Zeit des Wiederaufbaus', 'Ein unbeschädigtes Wohnviertel'],
      solution: 'Trümmerberg der Frauenkirche, ausgebrannte Häuser, freigeräumte Straßenfläche',
      explanation: 'Das Foto belegt große Zerstörung. Zur Einordnung gehören auch die Vorgeschichte, also der von Deutschland begonnene Krieg, und geprüfte Angaben zu den Opfern.',
    }),
    'dresden',
  ],
  [
    'frauenkirche',
    'Nach dem Angriff blieb von einem berühmten Kuppelbau am Neumarkt jahrzehntelang ein Trümmerberg. Der Wiederaufbau wurde auch mit Spenden aus Großbritannien unterstützt.',
    write(
      'Welche Dresdner Kirche wurde 2005 nach dem Wiederaufbau geweiht?',
      ['Frauenkirche', 'die Frauenkirche', 'Dresdner Frauenkirche'],
      'Die Frauenkirche wurde am 30. Oktober 2005 geweiht. Sie gilt heute als Zeichen der Versöhnung.',
    ),
  ],
  [
    'alltag-bomben',
    'In den späteren Kriegsjahren gehörte der Fliegeralarm in vielen Städten zum Alltag. Auch Zwangsarbeiter und Häftlinge waren den Angriffen ausgesetzt, oft ohne Zugang zu Schutzräumen.',
    multi(
      'Wie veränderte der Bombenkrieg das Leben der Zivilbevölkerung? Wähle alle zutreffenden.',
      ['Nächte im Luftschutzkeller', 'Kinder wurden aufs Land verschickt', 'Viele Familien verloren ihre Wohnung'],
      ['Der Unterricht fiel nirgends jemals aus', 'Alle Städte wurden vorher vollständig geräumt', 'Die Versorgung verbesserte sich spürbar'],
      'Angst, Zerstörung und Trennung prägten den Alltag. Schutz war sehr ungleich verteilt.',
    ),
  ],
  [
    'karte-osten',
    'Die Siegermächte teilten Deutschland 1945 in Zonen. Ein Teil des früheren Reichsgebiets kam unter polnische oder sowjetische Verwaltung.',
    map({
      mode: 'select',
      map: 'deutschland-1945',
      question: 'Welche zwei Gebiete kamen 1945 unter sowjetische oder polnische Verwaltung und wurden keine Besatzungszone?',
      regions: ['koenigsberg', 'oestlich-polen', 'britisch', 'sowjetisch', 'franzoesisch', 'amerikanisch'],
      targets: ['koenigsberg', 'oestlich-polen'],
      solution: 'Gebiet um Königsberg und die Gebiete östlich von Oder und Neiße',
      explanation: 'Das Gebiet um Königsberg kam zur Sowjetunion, die übrigen Gebiete östlich von Oder und Neiße unter polnische Verwaltung. Die sowjetische Besatzungszone lag westlich davon.',
    }),
  ],
  [
    'zeitstrahl',
    'Die Folgen des Krieges endeten nicht 1945. Sie beschäftigten Familien und Politik noch viele Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen zu Kriegsende und Kriegsfolgen auf den Zeitstrahl.',
      axis: { min: 1942, max: 1958, step: 1, tickStep: 3 },
      events: [
        { label: 'Kapitulation in Stalingrad', year: 1943, tolerance: 0 },
        { label: 'Potsdamer Konferenz', year: 1945, tolerance: 0 },
        { label: 'Lastenausgleichsgesetz', year: 1952, tolerance: 0 },
        { label: 'Adenauer verhandelt in Moskau', year: 1955, tolerance: 0 },
      ],
      solution: '1943, 1945, 1952, 1955',
      explanation: 'Viele Soldaten kamen ab 1943 in Gefangenschaft. Nach Adenauers Moskaureise 1955 kehrten die letzten großen Gruppen zurück.',
    }),
    'heimkehr',
  ],
  [
    'potsdam-quelle',
    'Im Sommer 1945 berieten die USA, Großbritannien und die Sowjetunion in Potsdam. Sie beschlossen auch, wie mit den Deutschen in Polen, der Tschechoslowakei und Ungarn verfahren werden sollte.',
    quote(
      'Das Potsdamer Abkommen von 1945 regelte die Aussiedlung Deutscher. Wie passt diese Vorgabe zu dem, was viele Vertriebene erlebten?',
      '„… daß jede derartige Überführung, die stattfinden wird, in ordnungsgemäßer und humaner Weise erfolgen soll.“',
      'Potsdamer Abkommen, Abschnitt XIII, 1945',
      'Vielfach war die Wirklichkeit von Gewalt, Hunger und Kälte geprägt',
      [
        'Alle Betroffenen reisten in geordneten Zügen mit ihrem Besitz',
        'Die Vorgabe wurde verworfen, niemand musste seine Heimat verlassen',
        'Die Betroffenen durften frei wählen, ob sie gehen oder bleiben',
      ],
      'Schon vor und kurz nach der Konferenz gab es „wilde“ Vertreibungen. Auch die spätere Aussiedlung war für viele mit großem Leid verbunden.',
    ),
    'potsdam',
  ],
  [
    'fluchtbericht',
    'Als die Rote Armee 1945 vorrückte, flohen sehr viele Menschen aus den östlichen Gebieten, oft zu Fuß oder mit Pferdewagen im Winter. Viele Familien wurden dabei getrennt.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen belegen, dass die Flucht vor der Roten Armee 1945 lebensgefährlich war?',
      statement: 'Auf der Flucht war das Leben der Menschen in Gefahr.',
      source: example('Ausstellungstafel über einen Treck im Januar 1945', 2015),
      segments: [
        { text: 'Die Familien luden in der Nacht Betten und Brot auf die Wagen.' },
        { text: 'Bei starkem Frost erfroren unterwegs kleine Kinder.', evidence: true },
        { text: 'Das Dorf hatte etwa dreißig Höfe.' },
        { text: 'Auf dem Eis brachen Wagen ein, und Flugzeuge beschossen den Treck.', evidence: true },
        { text: 'Einige Familien nahmen auch Ziegen mit.' },
      ],
      solution: 'Die Sätze über den Frost und über das Eis und den Beschuss.',
      explanation: 'Kälte, Eis und Angriffe machten die Flucht für viele zu einem Kampf ums Überleben.',
    }),
  ],
  [
    'ursache-folge',
    'Flucht und Vertreibung hatten eine Vorgeschichte: den deutschen Angriffskrieg und die brutale Besatzungsherrschaft in Osteuropa. Getroffen wurden auch viele Menschen ohne persönliche Schuld.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge am Ende des Zweiten Weltkriegs.',
      [
        ['Deutschland führt im Osten einen Vernichtungskrieg', 'Hass und Wunsch nach Vergeltung wachsen'],
        ['Die Rote Armee rückt 1945 weit nach Westen vor', 'Menschen fliehen in großen Trecks'],
        ['Die Siegermächte verschieben Polens Grenzen', 'Deutsche aus diesen Gebieten werden ausgesiedelt'],
        ['Millionen kommen in zerstörte Gebiete', 'Wohnungen und Arbeit werden sehr knapp'],
      ],
      'Die Vorgeschichte erklärt die Gewalt, rechtfertigt aber nicht das Unrecht an Einzelnen.',
    ),
  ],
  [
    'begriffe',
    'Die Ereignisse am Kriegsende werden mit unterschiedlichen Begriffen beschrieben. Sie bezeichnen nicht dasselbe.',
    match(
      'Ordne jedem Begriff zu den Folgen des Zweiten Weltkriegs die Erklärung zu.',
      [
        ['Evakuierung', 'Von Behörden angeordnete Räumung aus Gefahrengebieten'],
        ['Flucht', 'Verlassen der Heimat aus Angst vor Gewalt und Krieg'],
        ['Vertreibung', 'Erzwungenes Verlassen der Heimat ohne Rückkehr'],
        ['Kriegsgefangenschaft', 'Festhalten von Soldaten durch den Gegner'],
      ],
      'Freiwilliger Umzug zu besseren Arbeitsplätzen',
      'Zusammen betrafen Flucht und Vertreibung etwa 12 bis 14 Millionen Deutsche.',
    ),
  ],
  [
    'phasen',
    'Flucht und Vertreibung verliefen nicht auf einmal. Historiker unterscheiden mehrere Abschnitte.',
    classify(
      'Flucht und Vertreibung der Deutschen: Ordne die erfundenen Beispiele dem Abschnitt zu.',
      ['Flucht vor der Front', '„wilde“ Vertreibung', 'geregelte Aussiedlung'],
      [
        ['Januar 1945: Ein Treck verlässt Ostpreußen', 0],
        ['Februar 1945: Familien drängen auf Schiffe an der Ostsee', 0],
        ['Juni 1945: Bewaffnete treiben Dorfbewohner über die Grenze', 1],
        ['Juli 1945: Eine Familie muss binnen Stunden ihr Haus räumen', 1],
        ['1946: Ein Transport fährt nach Listen in die britische Zone', 2],
        ['1946: Behörden verteilen Ankommende auf Gemeinden', 2],
      ],
      'Vor der Potsdamer Konferenz gab es kaum Regeln. Die späteren Transporte waren organisierter, für die Betroffenen aber ebenso ein Verlust der Heimat.',
    ),
    'potsdam',
  ],
  [
    'lastenausgleich',
    'Vertriebene hatten oft Haus, Hof und Hausrat verloren. In der Bundesrepublik sollten die Lasten des Krieges gerechter verteilt werden.',
    write(
      'Wie heißt das 1952 in der Bundesrepublik beschlossene Verfahren, mit dem Vertriebene und Kriegsgeschädigte Entschädigungen erhielten?',
      ['Lastenausgleich', 'der Lastenausgleich', 'Lastenausgleichsgesetz', 'das Lastenausgleichsgesetz'],
      'Wer noch Vermögen besaß, zahlte Abgaben. Daraus erhielten Geschädigte Leistungen.',
    ),
  ],
  [
    'heimkehr',
    'Deutsche Soldaten gerieten in großer Zahl in Gefangenschaft. Aus den westlichen Lagern kamen die meisten in den ersten Jahren nach dem Krieg zurück.',
    mc(
      'Warum wurde 1955 die Rückkehr deutscher Kriegsgefangener aus der Sowjetunion so gefeiert?',
      'Manche waren noch zehn Jahre nach Kriegsende in Gefangenschaft',
      [
        'Die Heimkehrer hatten freiwillig so lange dort gearbeitet',
        'Damit endete die Besetzung aller Zonen in Deutschland',
        'Die Sowjetunion trat damals den Vereinten Nationen bei',
      ],
      'Adenauer erreichte 1955 in Moskau die Zusage zur Freilassung. Viele Familien hatten jahrelang gewartet.',
    ),
    'heimkehr',
  ],
])

// ---------------------------------------------------------------------------
// Gedenkstättenarbeit: Ort, Quelle, Erinnerungsform
// ---------------------------------------------------------------------------
const GEDENKSTAETTE = topic('gedenkstaette', 'Stiftung Sächsische Gedenkstätten zur Erinnerung an die Opfer politischer Gewaltherrschaft', [
  [
    'karte-justiz',
    'In Sachsen erinnern mehrere Einrichtungen an Unrecht durch Gerichte. Dazu gehören eine frühere Hinrichtungsstätte und ein Ort der Wehrmachtjustiz mit Militärgefängnissen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welchen zwei Städten liegen die Gedenkstätte Münchner Platz und der Erinnerungsort zur Wehrmachtjustiz?',
      places: ['dresden', 'torgau', 'leipzig', 'zwickau', 'plauen', 'zittau'],
      targets: ['dresden', 'torgau'],
      names: true,
      solution: 'Dresden und Torgau',
      explanation: 'Die Gedenkstätte Münchner Platz liegt in Dresden. In Torgau erinnert der „Erinnerungsort Torgau“ an die Wehrmachtjustiz.',
    }),
    'muenchner',
  ],
  [
    'orte-themen',
    'Jeder Gedenkort hat seine eigene Geschichte. Wer ihn besucht, sollte wissen, was dort geschah.',
    match(
      'Ordne jedem Ort in Sachsen zu, woran er erinnert.',
      [
        ['Pirna-Sonnenstein', 'Morde an kranken und behinderten Menschen'],
        ['Zeithain', 'Tod sowjetischer Kriegsgefangener in einem Lager'],
        ['Sachsenburg', 'Ein frühes Konzentrationslager in einer Spinnerei'],
        ['Münchner Platz', 'Justizopfer und Hinrichtungen'],
      ],
      'Sitz der Wannseekonferenz',
      'Gedenkorte an Tatorten machen sichtbar, dass Verbrechen ganz in der Nähe geschahen.',
    ),
    'muenchner',
  ],
  [
    'bautzen',
    'Manche Orte dienten nacheinander verschiedenen Regimen. Die Gedenkstätte Bautzen erzählt von zwei Haftanstalten in drei Verfolgungszeiten.',
    classify(
      'In welche Zeit gehört das? Ordne die Angaben zu Haftorten in Bautzen und Dresden.',
      ['NS-Zeit', 'sowjetische Besatzung', 'DDR'],
      [
        ['Sondergerichte verurteilen Gegner des NS-Regimes', 0],
        ['Am Münchner Platz werden tschechische Widerstandskämpfer hingerichtet', 0],
        ['Die sowjetische Geheimpolizei betreibt ein Speziallager', 1],
        ['Militärgerichte der Besatzungsmacht verurteilen Deutsche', 1],
        ['Die Stasi hat besonderen Zugriff auf Bautzen II', 2],
        ['Regimekritiker und Fluchtwillige sitzen in Bautzen II ein', 2],
      ],
      'Die Zeiten werden getrennt dargestellt. So wird weder das eine Unrecht verharmlost noch das andere mit ihm gleichgesetzt.',
    ),
  ],
  [
    'zeitschichten',
    'Erinnerung hat selbst eine Geschichte. Viele Formen des Gedenkens entstanden erst lange nach dem Krieg.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Erinnerung an die NS-Verbrechen auf den Zeitstrahl.',
      axis: { min: 1940, max: 2010, step: 1, tickStep: 10 },
      events: [
        { label: 'Befreiung von Auschwitz', year: 1945, tolerance: 1 },
        { label: 'Erste Messingtafeln im Gehweg', year: 1992, tolerance: 1 },
        { label: 'Gedenktag für NS-Opfer entsteht', year: 1996, tolerance: 1 },
        { label: 'Holocaust-Mahnmal in Berlin', year: 2005, tolerance: 1 },
      ],
      solution: '1945, 1992, 1996, 2005',
      explanation: 'Zwischen dem Ereignis und vielen Gedenkformen liegen Jahrzehnte.',
    }),
    'gedenktag',
  ],
  [
    'gedenktag',
    'Roman Herzog führte 1996 als Bundespräsident einen nationalen Gedenktag ein. 2005 erklärten die Vereinten Nationen denselben Tag zum internationalen Gedenktag.',
    mc(
      'Warum wurde der 27. Januar als Tag des Gedenkens gewählt?',
      'An diesem Tag 1945 wurde das Lager Auschwitz befreit',
      [
        'An diesem Tag 1933 wurde Hitler zum Reichskanzler ernannt',
        'An diesem Tag 1945 endete der Krieg in ganz Europa',
        'An diesem Tag 1949 wurde das Grundgesetz verkündet',
      ],
      'Der Tag erinnert an alle Opfer des Nationalsozialismus.',
    ),
    'gedenktag',
  ],
  [
    'stolperstein-name',
    'Seit 1992 verlegt ein in Berlin geborener Künstler kleine Messingtafeln im Gehweg. Jede trägt den Namen eines einzelnen Menschen.',
    write(
      'Wie heißen die kleinen Gedenksteine mit Messingplatte im Gehweg, die an Verfolgte des Nationalsozialismus erinnern?',
      ['Stolpersteine', 'Stolperstein', 'die Stolpersteine'],
      'Die Stolpersteine von Gunter Demnig werden meist vor dem letzten frei gewählten Wohnhaus verlegt.',
    ),
    'stolper',
  ],
  [
    'inschrift',
    'Auf Stolpersteinen stehen nur wenige Angaben zum Leben und zum Weg der Verfolgung. Die Steine vor einem Haus in Dresden erinnern an die Familien Steinhart und Goldschmidt.',
    source({
      mode: 'image',
      question: 'Vier Stolpersteine aus Dresden: Was bedeutet die jeweils genannte Angabe?',
      context: 'Aufschriften: Stein 1 „Schutzhaft 1938 Buchenwald“, Stein 2 „Interniert 1942 Hellerberge“, Stein 3 „Deportiert 1943 Auschwitz“, Stein 4 „Jg. 1937 … ermordet 1943“.',
      source: original('Dr. Bernd Gross (Foto)', 'Stolpersteine, Bernhardstraße 39', 2024, 'Wikimedia Commons, Ausschnitt'),
      image: {
        src: '/history/ge-k9p6-stolpersteine-dresden.jpg',
        alt: 'Vier quadratische Messingtafeln im Pflaster, jede mit mehreren eingeprägten Zeilen',
        attribution: 'Dr. Bernd Gross / CC0 1.0 (Ausschnitt)',
        width: 720,
        height: 716,
      },
      points: [
        { x: 7, y: 7, meaning: 'Haft ohne Gerichtsurteil in einem Konzentrationslager' },
        { x: 57, y: 7, meaning: 'Zwangsweise Unterbringung in einem Lager in Dresden' },
        { x: 8, y: 57, meaning: 'Verschleppung in ein Vernichtungslager' },
        { x: 58, y: 57, meaning: 'Ein kleines Kind wurde ermordet' },
      ],
      distractors: ['Freiwillige Ausreise in ein Land der eigenen Wahl', 'Freispruch durch ein unabhängiges Gericht'],
      solution: '1: Haft ohne Urteil; 2: Lager in Dresden; 3: Vernichtungslager; 4: ein Kind',
      explanation: 'Jeder Stein steht für einen Menschen: Kurt, Sonja, Marion und Gert Steinhart. „Schutzhaft“ war Haft ohne Urteil, „Hellerberge“ meint das Lager am Hellerberg in Dresden. Marion und Gert waren noch Kinder.',
    }),
    'stolper',
  ],
  [
    'wohnort',
    'Gedenktafeln im Gehweg liegen mitten im Alltag, vor Haustüren und Geschäften. Wer dort entlanggeht, stößt ohne Absicht auf sie.',
    mc(
      'Stolpersteine liegen meist vor dem letzten selbst gewählten Wohnort der Verfolgten. Welche Wirkung hat diese Lage?',
      'Sie zeigt, dass Verfolgte mitten in der Nachbarschaft lebten',
      [
        'Sie zeigt, dass die Verbrechen nur weit entfernt stattfanden',
        'Sie ersetzt die Forschung in Archiven und Gedenkstätten',
        'Sie markiert die Stellen, an denen Gerichte Urteile fällten',
      ],
      'Wer stehen bleibt und liest, begegnet dem Schicksal eines Nachbarn an einem vertrauten Ort.',
    ),
  ],
  [
    'denkmal-kritik',
    'In Sachsenburg steht seit 1968 ein Mahnmal. Ein Gedenkstein nennt 2000 inhaftierte Antifaschisten, die Forschung kennt heute weit mehr Namen.',
    mc(
      'Was zeigt dieser Unterschied für den Umgang mit Denkmälern?',
      'Ein Denkmal spiegelt Wissen und Sichtweise seiner Entstehungszeit',
      [
        'Ein Denkmal ist stets genauer als jede spätere Forschungsarbeit',
        'Ein Denkmal darf nach seiner Errichtung nie untersucht werden',
        'Ein Denkmal belegt, dass es das Lager in Wahrheit nicht gab',
      ],
      'Das Mahnmal entstand in der DDR. Es ist selbst eine Quelle dafür, wie damals erinnert wurde.',
    ),
  ],
  [
    'aufgaben',
    'Gedenkstätten sind Orte der Trauer und zugleich Lern- und Forschungsorte. Ihre Teams arbeiten oft mit Angehörigen, Archiven und Schulen zusammen.',
    multi(
      'Was gehört zur Arbeit einer Gedenkstätte? Wähle alle zutreffenden.',
      ['Namen und Lebenswege erforschen', 'Quellen und Fundstücke bewahren', 'Besuchern Führungen und Gespräche anbieten'],
      ['Belastende Akten vernichten', 'Strafurteile über Täter sprechen', 'Besucher Häftlinge nachspielen lassen'],
      'Forschen, Bewahren und Vermitteln gehören zusammen. Nachspielen würde dem Leid nicht gerecht.',
    ),
  ],
  [
    'ursache-folge',
    'Was an Gedenkorten gezeigt wird, verändert sich. Politische Umbrüche und neue Forschung spielen dabei eine Rolle.',
    cause(
      'Erinnerung an die NS-Verbrechen: Verbinde jede Veränderung mit ihrer Folge.',
      [
        ['Die letzten Zeitzeugen sterben', 'Aufzeichnungen ihrer Berichte werden noch wichtiger'],
        ['Archive werden ausgewertet', 'Angehörige erfahren von Schicksalen'],
        ['Die alte Ausstellung in Sachsenburg schließt nach der DDR', 'Initiativen setzen sich für eine neue Gedenkstätte ein'],
        ['Der Bundespräsident proklamiert einen Gedenktag', 'Jedes Jahr wird bundesweit erinnert'],
      ],
      'Erinnern ist nie abgeschlossen. Jede Generation stellt neue Fragen.',
    ),
  ],
  [
    'verhalten',
    'An vielen Gedenkorten starben Menschen oder liegen Tote begraben. Angehörige kommen dorthin, um zu trauern.',
    mc(
      'Warum verhält man sich in einer Gedenkstätte zurückhaltend?',
      'Aus Achtung vor den Toten und ihren Angehörigen',
      [
        'Weil dort nur Erwachsene Fragen stellen dürfen',
        'Weil Lernen an diesem Ort nicht erwünscht ist',
        'Weil die Ausstellungen geheim bleiben sollen',
      ],
      'Zurückhaltung heißt nicht Schweigen: Fragen und Gespräche sind ausdrücklich Teil eines Besuchs.',
    ),
  ],
  [
    'quellen-ort',
    'Wer einen historischen Ort erschließt, nutzt verschiedene Arten von Zeugnissen. Nicht alle stammen aus derselben Zeit wie die Ereignisse.',
    classify(
      'Erinnerung an die NS-Zeit: Was ist ein Zeugnis aus der Zeit, was entstand zur Erinnerung?',
      ['aus der Zeit selbst', 'spätere Erinnerung'],
      [
        ['Zelle mit eingeritzten Zeichen eines Häftlings', 0],
        ['Aufnahmebuch eines Gefängnisses', 0],
        ['Heimlich geschriebener Brief aus der Haft', 0],
        ['Mahnmal aus den 1960er Jahren', 1],
        ['Interview mit einer Überlebenden Jahrzehnte später', 1],
        ['Gedenktafel an der Außenmauer', 1],
      ],
      'Beide Arten sind wertvoll, beantworten aber verschiedene Fragen.',
    ),
  ],
  [
    'denkmal-berlin',
    'Das 2005 eingeweihte Mahnmal in der Mitte Berlins besteht aus vielen Betonquadern auf welligem Boden. Darunter liegt ein Ort der Information.',
    write(
      'An welche Opfergruppe erinnert das Stelenfeld von Peter Eisenman in Berlin? Schreibe: die ermordeten …',
      ['Juden', 'Juden Europas', 'die Juden', 'die Juden Europas', 'die ermordeten Juden Europas', 'ermordeten Juden Europas', 'europäischen Juden', 'die europäischen Juden', 'die ermordeten Juden', 'ermordeten Juden', 'jüdischen Opfer'],
      'Es ist das Denkmal für die ermordeten Juden Europas. Anderen Opfergruppen sind eigene Denkmäler gewidmet.',
    ),
  ],
  [
    'ortsgeschichte',
    'Die Geschichte eines historischen Ortes endet nicht mit dem Ende seiner damaligen Nutzung. In Sachsenburg bei Frankenberg lässt sich das gut verfolgen.',
    sort(
      'Ordne die Geschichte des Ortes Sachsenburg chronologisch (ältestes zuerst).',
      [
        'In einer Spinnerei entsteht ein frühes Konzentrationslager',
        'Die SS löst das Lager wieder auf',
        'Ein Mahnmal mit vier Häftlingsfiguren wird aufgestellt',
        'Der Stadtrat beschließt eine neue Gedenkstätte',
      ],
      '1933, 1937, 1968, 2018.',
    ),
  ],
  [
    'ausstellungstext',
    'Ausstellungen über einzelne Menschen stützen sich auf Zeugnisse. Nicht jeder Satz eines Textes nennt jedoch eine Grundlage für das Wissen.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen nennen Quellen, aus denen man etwas über diesen Menschen erfährt?',
      statement: 'Das Wissen über diesen Menschen stammt aus überlieferten Zeugnissen.',
      source: example('Tafel in einer Gedenkausstellung', 2018),
      segments: [
        { text: 'Karl M. war Drucker.' },
        { text: 'Sein Name steht im Aufnahmebuch des Gefängnisses.', evidence: true },
        { text: 'Er soll ein ruhiger Mann gewesen sein.' },
        { text: 'Ein Brief an seine Schwester ist erhalten geblieben.', evidence: true },
        { text: 'Heute erinnert ein Raum an ihn.' },
      ],
      solution: 'Das Aufnahmebuch und der Brief.',
      explanation: 'Aufnahmebuch und Brief sind Zeugnisse aus der Zeit. Ein „er soll“ zeigt dagegen, dass etwas nicht gesichert ist.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Formen des Widerstands: Verweigerung bis Widerstand, neue Fälle
// ---------------------------------------------------------------------------
const WIDERSTAND_FORMEN = topic('widerstand-formen', 'Widerstand gegen den Nationalsozialismus', [
  [
    'stufen-sort',
    'Der Historiker Detlev Peukert beschrieb 1982 abweichendes Verhalten in Stufen. Sie unterscheiden sich darin, wie weit sich jemand gegen das Regime stellte.',
    sort(
      'Ordne Peukerts Formen abweichenden Verhaltens in der NS-Zeit vom begrenzten Abweichen bis zum umfassendsten Handeln.',
      ['Nonkonformität', 'Verweigerung', 'Protest', 'Widerstand'],
      'Nonkonformität weicht im Alltag ab, Verweigerung lehnt eine Forderung ab, Protest äußert Kritik, Widerstand richtet sich gegen das Regime als Ganzes.',
    ),
    'stufen',
  ],
  [
    'stufen-faelle',
    'Die Grenzen zwischen den Formen sind fließend. Dieselbe Tat konnte je nach Lage sehr verschiedene Folgen haben.',
    classify(
      'Welche Form abweichenden Verhaltens in der NS-Zeit passt am besten? Ordne die erfundenen Beispiele zu.',
      ['Nonkonformität', 'Verweigerung', 'Protest', 'Widerstand'],
      [
        ['Jugendliche tragen lange Haare und hören verbotene Musik', 0],
        ['Ein Vater schickt sein Kind trotz Pflicht nicht zur Hitlerjugend', 1],
        ['Eine Pfarrerin kritisiert eine Maßnahme offen in der Predigt', 2],
        ['Eine Gruppe plant den Sturz der Regierung', 3],
      ],
      'Das Modell hilft beim Unterscheiden. Es ist keine Rangliste über den Wert von Menschen.',
    ),
    'stufen',
  ],
  [
    'gruppen',
    'Abweichung und Widerstand gab es in sehr unterschiedlichen Gruppen. Ihre Gründe reichten von Lebensgefühl bis Glaube.',
    match(
      'Ordne jeder Gruppe oder Person ihr Verhalten in der NS-Zeit zu.',
      [
        ['Edelweißpiraten', 'Unangepasste Jugendgruppen, die sich der Hitlerjugend entzogen'],
        ['Swing-Jugend', 'Junge Leute, die sich mit Jazz und Tanz abgrenzten'],
        ['Helmuth Hübener', 'Lehrling, der Nachrichten der BBC auf Flugblättern verbreitete'],
        ['Martin Niemöller', 'Pfarrer, der 1933 den Pfarrernotbund gründete'],
      ],
      'Offizier, der die Bombe in der Wolfsschanze legte',
      'Hübener wurde mit 17 Jahren hingerichtet, Niemöller kam ab 1937 in Haft und Lager.',
    ),
    'huebener',
  ],
  [
    'swing',
    'Mit amerikanisch geprägter Musik, Kleidung und Sprache grenzten sich Jugendliche besonders in Hamburg und anderen Großstädten ab. Viele von ihnen wurden verhört, manche kamen in Haft oder in Jugendlager.',
    mc(
      'Die Swing-Jugend traf sich in der NS-Zeit zu amerikanischer Tanzmusik. Warum ging die Polizei gegen sie vor, obwohl sie kein politisches Programm hatte?',
      'Das Regime verlangte Anpassung auch in Freizeit und Geschmack',
      [
        'Tanzen war in Deutschland schon seit dem Kaiserreich verboten',
        'Die Jugendlichen hatten eine eigene Partei für Wahlen gegründet',
        'Ihre Musik stammte aus Ländern, die mit Deutschland verbündet waren',
      ],
      'In einer Diktatur, die alle Lebensbereiche beansprucht, kann schon ein eigener Lebensstil als Angriff gelten.',
    ),
  ],
  [
    'huebener-name',
    'Er arbeitete in der Hamburger Verwaltung und verteilte seine Zettel heimlich, teils mit Hilfe von Freunden. Das Todesurteil fällte der Volksgerichtshof.',
    write(
      'Ein Hamburger Lehrling verbreitete Nachrichten des britischen Rundfunks auf Flugblättern und wurde 1942 mit 17 Jahren hingerichtet. Wie hieß er? Nenne den Nachnamen.',
      ['Hübener', 'Huebener', 'Helmuth Hübener'],
      'Helmuth Hübener war der jüngste Mensch, den der Volksgerichtshof wegen Widerstands hinrichten ließ.',
    ),
    'huebener',
  ],
  [
    'quelle',
    'Berichte über den Alltag zeigen oft beides zugleich: Mitmachen und kleine Zeichen der Abweichung. Beides konnte bei ein und derselben Person vorkommen.',
    source({
      mode: 'text',
      question: 'Markiere Anpassung und Abweichung in dieser erfundenen Erinnerung an die NS-Zeit.',
      source: example('Erinnerung an die Lehrzeit', 1980),
      categories: ['Anpassung', 'Abweichung'],
      segments: [
        { text: 'Beim Morgenappell hob ich wie alle den Arm.', category: 'Anpassung' },
        { text: 'Abends trafen wir uns heimlich und sangen verbotene Lieder.', category: 'Abweichung' },
        { text: 'Unser Meister stammte aus Zwickau.' },
        { text: 'Zur Sammlung gab ich ohne Murren.', category: 'Anpassung' },
        { text: 'Der jüdischen Nachbarin brachte meine Mutter nachts Brot.', category: 'Abweichung' },
      ],
      solution: 'Anpassung: Gruß, Spende. Abweichung: verbotene Lieder, Brot für die Nachbarin.',
      explanation: 'Viele Menschen verhielten sich widersprüchlich. Ein Urteil muss die einzelne Handlung und ihr Risiko ansehen.',
    }),
  ],
  [
    'risiko',
    'Wie gefährlich eine Handlung war, hing von vielen Umständen ab. Im Krieg wurden die Strafen erheblich verschärft.',
    multi(
      'Was bestimmte in der NS-Zeit mit, wie gefährlich Widerspruch war? Wähle alle zutreffenden.',
      ['Der Zeitpunkt, besonders Frieden oder Krieg', 'Ob die Person selbst schon verfolgt wurde', 'Ob jemand die Tat bei der Polizei anzeigte'],
      ['Eine freie Presse, die öffentlich Schutz bot', 'Ein gesetzliches Recht auf freie Kritik', 'Der Schutz durch unabhängige Gerichte'],
      'Jüdische Menschen und andere Verfolgte trugen bei jeder Abweichung ein besonders hohes Risiko.',
    ),
  ],
  [
    'ursache-folge',
    'Unterschiedliche Formen erreichten unterschiedlich viele Menschen. Manche wirkten im Stillen, andere öffentlich.',
    cause(
      'Widerspruch gegen das NS-Regime: Verbinde jede Handlung mit ihrer möglichen Wirkung.',
      [
        ['Eine Familie versteckt Verfolgte', 'Einzelne Menschen können überleben'],
        ['Flugblätter geben ausländische Nachrichten weiter', 'Leser erfahren, was die Zensur verschweigt'],
        ['Ein Bischof predigt öffentlich', 'Viele Menschen hören von den Verbrechen'],
        ['Offiziere versuchen einen Umsturz', 'Die Führung selbst gerät in Gefahr'],
      ],
      'Kein Weg war ungefährlich. Wirkung lässt sich nicht allein am Erfolg messen.',
    ),
  ],
  [
    'retter-titel',
    'Die Ehrung stützt sich auf Zeugnisse, die sorgfältig geprüft werden. Die Geehrten oder ihre Angehörigen erhalten eine Medaille und eine Urkunde.',
    write(
      'Welchen Ehrentitel verleiht die israelische Gedenkstätte Yad Vashem nicht-jüdischen Menschen, die Juden gerettet haben?',
      ['Gerechter unter den Völkern', 'Gerechte unter den Völkern', 'Gerechter aus den Völkern', 'Gerechte aus den Völkern'],
      'Der Titel „Gerechter unter den Völkern“ würdigt Rettung unter großer Gefahr.',
    ),
  ],
  [
    'schindler',
    'Oskar Schindler war NSDAP-Mitglied, hatte für den militärischen Geheimdienst gearbeitet und übernahm im besetzten Krakau eine Fabrik. Dort beschäftigte er auch jüdische Arbeitskräfte, deren Leben bedroht war.',
    mc(
      'Der Unternehmer Oskar Schindler war Mitglied der NSDAP. Was macht sein Handeln im Zweiten Weltkrieg so bemerkenswert?',
      'Er nutzte seine Stellung, um jüdische Beschäftigte zu retten',
      [
        'Er führte im Ghetto eine bewaffnete Kampfgruppe an',
        'Er verließ Deutschland schon 1933 und warnte aus dem Exil',
        'Er verteilte als Student Flugblätter an seiner Universität',
      ],
      'Schindlers Beispiel zeigt: Menschen konnten ihr Verhalten ändern und Spielräume nutzen.',
    ),
  ],
  [
    'zeitstrahl',
    'Protest aus den Kirchen, jugendlicher Widerstand und offene Demonstration fanden zu verschiedenen Zeiten statt. Die Bedingungen verschärften sich besonders nach Kriegsbeginn.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zum Widerspruch gegen das NS-Regime auf den Zeitstrahl.',
      axis: { min: 1931, max: 1945, step: 1, tickStep: 3 },
      events: [
        { label: 'Gründung des Pfarrernotbunds', year: 1933, tolerance: 0 },
        { label: 'Niemöller wird verhaftet', year: 1937, tolerance: 0 },
        { label: 'Ein 17-Jähriger wird hingerichtet', year: 1942, tolerance: 0 },
        { label: 'Protest in der Rosenstraße', year: 1943, tolerance: 0 },
      ],
      solution: '1933, 1937, 1942, 1943',
      explanation: 'Widerspruch gab es in der ganzen Zeit der Diktatur, in sehr verschiedenen Formen.',
    }),
  ],
  [
    'niemoeller',
    'Der Pfarrer Martin Niemöller hatte nach eigener Aussage früher selbst die NSDAP gewählt. Von 1937 bis 1945 war er dann selbst in Haft.',
    mc(
      'Pfarrer Martin Niemöller bekannte nach 1945, er habe geschwiegen, als andere verfolgt wurden. Was wollte er mit diesem Eingeständnis deutlich machen?',
      'Wer beim Unrecht an anderen schweigt, trägt Mitverantwortung',
      [
        'Wer nicht selbst betroffen ist, braucht sich nicht zu kümmern',
        'In der Diktatur hat es keinerlei Verfolgung gegeben',
        'Nur Politiker können für Unrecht verantwortlich sein',
      ],
      'Niemöller bezog sich selbst ein. Er richtete die Frage nach Mitverantwortung auch an Kirche und Gesellschaft.',
    ),
  ],
  [
    'begriff',
    'Ob jede Abweichung im Alltag schon Widerstand genannt werden soll, wird in der Forschung unterschiedlich beantwortet. Peukert und andere haben dafür abgestufte Modelle vorgeschlagen.',
    mc(
      'Was spricht dafür, Formen des abweichenden Verhaltens in der NS-Zeit zu unterscheiden?',
      'Sie zeigt, wie verschieden Ziele, Reichweite und Risiko waren',
      [
        'Sie beweist, dass Alltagsverhalten nie gefährlich sein konnte',
        'Sie ordnet jedem Menschen für immer nur eine Haltung zu',
        'Sie macht eine Untersuchung der einzelnen Fälle überflüssig',
      ],
      'Ein genauer Blick vermeidet zwei Fehler: alles zu Widerstand zu erklären oder kleine mutige Taten zu übersehen.',
    ),
  ],
  [
    'glaube',
    'Die Gemeinschaft war klein und wurde schon 1933 verboten. In den Konzentrationslagern mussten ihre Mitglieder ein lila Abzeichen tragen.',
    write(
      'Welche Glaubensgemeinschaft lehnte in der NS-Zeit den Hitlergruß und den Wehrdienst ab und wurde deshalb verfolgt?',
      ['Zeugen Jehovas', 'die Zeugen Jehovas', 'Bibelforscher', 'Ernste Bibelforscher', 'Internationale Bibelforscher'],
      'Die Zeugen Jehovas, damals auch „Bibelforscher“ genannt, wurden zu Tausenden verhaftet.',
    ),
  ],
  [
    'flugblatt-weg',
    'Ausländische Sender zu hören war im Krieg verboten. Ein junger Mann aus Hamburg tat es dennoch und gab weiter, was er erfuhr.',
    sort(
      'Ein Hamburger Lehrling verbreitete in der NS-Zeit Nachrichten des britischen Rundfunks. Ordne seinen Weg chronologisch (ältestes zuerst).',
      [
        'Er hört allein heimlich den britischen Rundfunk',
        'Er bezieht Freunde in das Abhören ein',
        'Er wird an seinem Arbeitsplatz verhaftet',
        'Der Volksgerichtshof verurteilt ihn zum Tode',
      ],
      'Sommer 1941, Herbst 1941, Februar 1942, August 1942.',
    ),
  ],
  [
    'jugendgruppe',
    'Manche Jugendliche entzogen sich dem Dienst in der Staatsjugend. Sie trafen sich in eigenen Gruppen, gingen auf Fahrt und sangen verbotene Lieder.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass die Gruppe sich der Hitlerjugend entzog?',
      statement: 'Die Gruppe wollte nicht Teil der Hitlerjugend sein.',
      source: example('Ausstellungstext über eine Jugendclique', 2015),
      segments: [
        { text: 'Am Sonntag blieb die Clique dem HJ-Dienst einfach fern.', evidence: true },
        { text: 'Die Straßenbahn fuhr damals nur bis zum Stadtrand.' },
        { text: 'Die Mitglieder trugen eigene Abzeichen statt der Uniform.', evidence: true },
        { text: 'Einer von ihnen arbeitete in einer Bäckerei.' },
        { text: 'Der Treffpunkt lag nahe am Fluss.' },
      ],
      solution: 'Das Fernbleiben vom Dienst und die eigenen Abzeichen.',
      explanation: 'Wegbleiben und eigene Zeichen waren sichtbare Abweichung. Dafür drohten Verhöre, Arrest und bei manchen Schlimmeres.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Alltag im Nationalsozialismus: Versorgung, Medien, Krieg, Spielräume
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag-ns', 'Zwangsarbeit in der Zeit des Nationalsozialismus', [
  [
    'karten',
    'Noch vor dem Überfall auf Polen führte das Regime Ende August 1939 die Bewirtschaftung vieler Waren ein. Wer einkaufte, brauchte Geld und zusätzlich einen Berechtigungsschein.',
    write(
      'Wie nennt man die Abschnitte, mit denen man im Zweiten Weltkrieg Brot oder Fleisch zugeteilt bekam? (ein Wort)',
      ['Lebensmittelkarten', 'Lebensmittelkarte', 'Lebensmittelmarken', 'Lebensmittelmarke'],
      'Lebensmittelkarten legten fest, wie viel jemand kaufen durfte. Die Mengen waren je nach Gruppe verschieden.',
    ),
    'karten',
  ],
  [
    'karten-ungleich',
    'Die Zuteilung richtete sich nach Alter und Arbeit. Sie folgte aber auch der Rassenpolitik des Regimes.',
    mc(
      'Im NS-Staat waren manche Lebensmittelkarten mit einem „J“ gekennzeichnet. Was zeigt das?',
      'Jüdische Menschen erhielten weniger und wurden weiter ausgegrenzt',
      [
        'Jugendliche bekamen deutlich mehr als alle anderen Gruppen',
        'Jede Familie durfte ihre Mengen beim Händler frei bestimmen',
        'Die Versorgung war für alle Menschen völlig gleich geregelt',
      ],
      'Selbst beim Einkaufen wurde ausgegrenzt. Jüdische Menschen waren auch von Sonderzuteilungen ausgeschlossen.',
    ),
    'karten',
  ],
  [
    'volksempfaenger',
    'Ein preiswertes Radiogerät wurde 1933 auf der Berliner Funkausstellung vorgestellt. Die Propagandaführung hatte es in Auftrag gegeben.',
    mc(
      'Warum förderte das NS-Regime den „Volksempfänger“, ein preiswertes Radiogerät?',
      'Reden und Propaganda sollten in möglichst viele Wohnungen kommen',
      [
        'Alle Haushalte sollten ausländische Sender empfangen können',
        'Die Bevölkerung sollte unabhängige Nachrichten vergleichen',
        'Die Parteiversammlungen sollten dadurch abgeschafft werden',
      ],
      'Der „Volksempfänger“ galt als wichtiges Werkzeug der Propaganda.',
    ),
    'radio',
  ],
  [
    'rundfunk-verbot',
    'Mit Kriegsbeginn erließ das Regime eine Verordnung über den Rundfunk. Sie drohte bei Verstößen mit Zuchthaus und in schweren Fällen mit dem Tod.',
    multi(
      'Was verbot die Rundfunkverordnung des NS-Regimes bei Kriegsbeginn 1939? Wähle alle zutreffenden.',
      ['Ausländische Sender absichtlich abzuhören', 'Nachrichten aus solchen Sendern weiterzuerzählen'],
      ['Ein Radiogerät überhaupt zu besitzen', 'Deutsche Unterhaltungsmusik zu hören', 'Am Sonntag das Gerät einzuschalten', 'Über den Wetterbericht zu sprechen'],
      'Das Regime wollte bestimmen, was die Menschen erfahren. Abhören zu Hause wurde zum Risiko, weil Nachbarn anzeigen konnten.',
    ),
    'radio',
  ],
  [
    'verdunkelung',
    'Seit 1933 übte ein Verband, der bald Millionen Mitglieder hatte, den Luftschutz ein. Kontrolleure achteten im Krieg darauf, dass nachts kein Licht nach außen drang.',
    write(
      'Im Zweiten Weltkrieg mussten abends alle Fenster abgedichtet werden, damit feindliche Flugzeuge sich schlecht orientieren konnten. Wie nennt man diese Maßnahme?',
      ['Verdunkelung', 'Verdunklung', 'die Verdunkelung'],
      'Die Verdunkelung sollte Städte bei Nacht schwer erkennbar machen. Sie bestimmte den Alltag während des ganzen Krieges.',
    ),
  ],
  [
    'klemperer-nacht',
    'Victor Klemperer musste den gelben Stern tragen. Seine Ehefrau Eva war nicht jüdisch, und seine Tagebücher sind heute eine wichtige Quelle.',
    mc(
      'Der jüdische Gelehrte Victor Klemperer lebte in Dresden und war von der Deportation bedroht. Wie nutzte er die Bombennacht im Februar 1945?',
      'Er legte den Stern ab und entging so der drohenden Verschleppung',
      [
        'Er meldete sich bei der Polizei und bat um einen neuen Ausweis',
        'Er kehrte sofort an seine frühere Universität als Lehrer zurück',
        'Er reiste mit einem offiziellen Visum in die Vereinigten Staaten',
      ],
      'Im Durcheinander nach dem Angriff konnte sich das Paar absetzen. Klemperer überlebte den Krieg.',
    ),
    'klemperer',
  ],
  [
    'ostarbeiter',
    'Im Krieg verschleppte das Regime Millionen Menschen zur Arbeit nach Deutschland, in Fabriken, auf Höfe und in Haushalte. Sie wurden streng überwacht und oft schlecht versorgt.',
    write(
      'Welche drei Buchstaben mussten Arbeitskräfte aus der Sowjetunion als Aufnäher auf der Kleidung tragen?',
      ['OST', 'ost', '„OST“'],
      'Der Aufnäher „OST“ machte die „Ostarbeiter“ überall erkennbar. Arbeitskräfte aus Polen mussten ein „P“ tragen.',
    ),
    'ost',
  ],
  [
    'zwang-sichtbar',
    'Zwangsarbeit geschah nicht nur hinter Zäunen. Viele Menschen begegneten den Verschleppten jeden Tag.',
    classify(
      'Zwangsarbeit in der NS-Zeit: Zwang oder Spielraum von Deutschen? Ordne die erfundenen Beispiele ein.',
      ['Zwang gegen Verschleppte', 'Spielraum von Deutschen'],
      [
        ['Eine junge Frau darf das Lager abends nicht verlassen', 0],
        ['Ein Arbeiter wird für Widerspruch bestraft', 0],
        ['Ein Mann muss einen Aufnäher an der Jacke tragen', 0],
        ['Eine Bäuerin lässt den Gefangenen mit am Tisch essen', 1],
        ['Ein Meister steckt heimlich Brot an die Werkbank', 1],
        ['Ein Nachbar zeigt ein Gespräch bei der Polizei an', 1],
      ],
      'Deutsche konnten helfen, wegsehen oder anzeigen. Jede dieser Entscheidungen hatte Folgen für die Betroffenen.',
    ),
  ],
  [
    'quelle-alltag',
    'Erinnerungen an den Krieg erzählen vom Mangel. Sie zeigen auch, was Menschen nebenbei wahrnahmen.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass das Unrecht der NS-Zeit für Nachbarn sichtbar war?',
      statement: 'Wer wollte, konnte Unrecht im eigenen Umfeld bemerken.',
      source: example('Erinnerung an die Kriegsjahre in einer Kleinstadt', 1975),
      segments: [
        { text: 'Für Schuhe brauchte man einen Bezugschein.' },
        { text: 'Morgens zogen bewachte Gefangene durch unsere Straße zur Fabrik.', evidence: true },
        { text: 'Am Abend übten wir den Weg in den Keller.' },
        { text: 'Die Wohnung der Familie Stern wurde versiegelt, ihre Möbel versteigert.', evidence: true },
        { text: 'Mein Bruder sammelte Granatsplitter.' },
      ],
      solution: 'Der Zug der Gefangenen und die versiegelte Wohnung mit der Versteigerung.',
      explanation: 'Verschleppung und Zwangsarbeit fanden mitten im Alltag statt. Manche profitierten sogar, etwa bei Versteigerungen.',
    }),
  ],
  [
    'ursache-folge',
    'Der Krieg veränderte das Leben zu Hause Schritt für Schritt. Vieles davon spürte jede Familie.',
    cause(
      'Alltag im Zweiten Weltkrieg: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Viele Männer werden zur Wehrmacht eingezogen', 'Arbeitskräfte fehlen in Betrieben und auf Höfen'],
        ['Importe über See bleiben aus', 'Lebensmittel werden streng zugeteilt'],
        ['Bomberverbände greifen Städte an', 'Kinder werden in ländliche Gegenden geschickt'],
        ['Kritik kann angezeigt werden', 'Viele sprechen nur noch im engsten Kreis offen'],
      ],
      'Mangel, Trennung und Misstrauen bestimmten die Kriegsjahre.',
    ),
  ],
  [
    'zeitstrahl',
    'Einschränkungen und Zwang kamen nicht alle auf einmal. Manche begannen lange vor dem ersten Schuss.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen des Alltags in der NS-Zeit auf den Zeitstrahl.',
      axis: { min: 1931, max: 1946, step: 1, tickStep: 3 },
      events: [
        { label: 'Ein billiges Radiogerät erscheint', year: 1933, tolerance: 0 },
        { label: 'Gesetz: HJ wird Staatsjugend', year: 1936, tolerance: 0 },
        { label: 'Waren werden zugeteilt', year: 1939, tolerance: 0 },
        { label: '„Ostarbeiter“-Transporte beginnen', year: 1942, tolerance: 0 },
      ],
      solution: '1933, 1936, 1939, 1942',
      explanation: 'Schon im Frieden griff das Regime tief in den Alltag ein. Der Krieg verschärfte Mangel und Zwang.',
    }),
  ],
  [
    'blockwart',
    'In jedem Wohnviertel gab es Parteifunktionäre, die Häuser und Bewohner im Blick hatten. Sie sammelten Spenden und Beiträge.',
    match(
      'Ordne jedem Teil des Alltags zu, wie das NS-Regime ihn nutzte.',
      [
        ['Blockleiter', 'Nachbarschaft überwachen und melden'],
        ['Hitlerjugend', 'Kinder und Jugendliche im Sinne der Partei prägen'],
        ['Rundfunk', 'Propaganda in die Wohnungen tragen'],
        ['Sammlungen', 'Zustimmung öffentlich sichtbar machen'],
      ],
      'Unabhängige Beratung für Ratsuchende',
      'Der Alltag bot dem Regime viele Gelegenheiten, Verhalten zu beobachten und zu lenken.',
    ),
  ],
  [
    'haltungen',
    'Menschen verhielten sich im Alltag sehr verschieden. Dieselbe Person konnte an einem Tag mitmachen und an einem anderen ausweichen.',
    classify(
      'Wie verhält sich die Person in der NS-Zeit? Ordne die erfundenen Beispiele ein.',
      ['macht mit', 'weicht aus', 'hilft Verfolgten'],
      [
        ['Er meldet eine Nachbarin wegen eines Witzes', 0],
        ['Sie ersteigert billig Möbel Deportierter', 0],
        ['Er geht bei der Sammlung nicht an die Tür', 1],
        ['Sie erfindet eine Ausrede gegen den Aufmarsch', 1],
        ['Er besorgt einem Versteckten Essen', 2],
        ['Sie gibt ihren Ausweis an eine Verfolgte weiter', 2],
      ],
      'Spielräume waren begrenzt, aber vorhanden. Wer half, riskierte viel.',
    ),
  ],
  [
    'schein',
    'Fotos aus dieser Zeit zeigen oft fröhliche Familien, Feste und Ausflüge. Viele davon wurden für die Propaganda aufgenommen.',
    mc(
      'Fotos aus der NS-Zeit zeigen oft fröhliche Familien, Feste und Ausflüge. Warum reichen solche Bilder nicht aus, um den Alltag zu beurteilen?',
      'Sie blenden aus, wer ausgeschlossen, verfolgt oder ausgebeutet wurde',
      [
        'Fotografieren war in der gesamten Zeit für alle streng verboten',
        'Damals gab es weder Feste noch Ausflüge irgendwelcher Art',
        'Alle Aufnahmen aus jener Zeit sind nachträglich gezeichnet worden',
      ],
      'Man muss fragen, wer ein Bild zu welchem Zweck machte und was nicht darauf zu sehen ist.',
    ),
  ],
  [
    'ablauf',
    'Für viele Deutsche wurde der Krieg erst allmählich im eigenen Zuhause spürbar. Zwang und Mangel nahmen mit der Dauer zu.',
    sort(
      'Ordne die Ereignisse zum Alltag in NS-Zeit und Krieg chronologisch (ältestes zuerst).',
      [
        'Der „Volksempfänger“ wird vorgestellt',
        'Ein Gesetz erklärt die Hitlerjugend zur Staatsjugend',
        'Bezugsscheine für viele Waren werden eingeführt',
        'Züge mit „Ostarbeitern“ aus der Sowjetunion treffen ein',
        'Die Alliierten besetzen ganz Deutschland',
      ],
      '1933, 1936, 1939, 1942, 1945.',
    ),
  ],
  [
    'winterhilfe',
    'Jeden Winter gingen Sammler mit Büchsen durch Straßen und Häuser. Wer spendete, erhielt oft ein kleines Abzeichen zum Anstecken.',
    write(
      'Wie hieß das Sammelwerk der NS-Zeit, für das jeden Winter mit Sammelbüchsen auf den Straßen geworben wurde?',
      ['Winterhilfswerk', 'das Winterhilfswerk', 'WHW', 'Winterhilfswerk des Deutschen Volkes'],
      'Das Winterhilfswerk half Bedürftigen und diente zugleich der Propaganda. Wer nicht gab, fiel auf.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Justiz in Weimar und NS: neue Fälle und Vergleiche
// ---------------------------------------------------------------------------
const JUSTIZ = topic('justiz', 'Sondergericht', [
  [
    'verfassung-ns',
    'Die Weimarer Verfassung von 1919 enthielt Regeln, die Angeklagte schützen sollten. Ab 1933 richtete das Regime besondere Gerichte für politische Fälle ein.',
    classify(
      'Weimarer Verfassung oder Praxis der NS-Sondergerichte? Ordne zu.',
      ['Weimarer Verfassung', 'NS-Sondergericht'],
      [
        ['Richter sind unabhängig und nur dem Gesetz unterworfen', 0],
        ['Ausnahmegerichte sind unstatthaft', 0],
        ['Niemand darf seinem gesetzlichen Richter entzogen werden', 0],
        ['Gegen das Urteil gibt es kein Rechtsmittel', 1],
        ['Das Verfahren wird beschleunigt und Verteidigung beschnitten', 1],
        ['Kritik an der Führung wird rasch bestraft', 1],
      ],
      'Die Sätze der Verfassung stehen in Artikel 102 und 105. Die Sondergerichte höhlten diesen Schutz aus.',
    ),
    'sondergericht',
  ],
  [
    'rechtsmittel',
    'Wer in einem Rechtsstaat verurteilt wird, kann das Urteil in der Regel von einem höheren Gericht prüfen lassen. Im März 1933 entstanden Sondergerichte, bei denen das nicht möglich war.',
    write(
      'Wie nennt man einen Antrag, mit dem ein Urteil von einem höheren Gericht überprüft wird? Ein Fachwort genügt.',
      ['Rechtsmittel', 'Berufung', 'Revision', 'ein Rechtsmittel', 'die Berufung', 'die Revision', 'Rechtsbehelf'],
      'Berufung und Revision sind Rechtsmittel. Ohne sie bleiben Fehler und Willkür bestehen.',
    ),
    'sondergericht',
  ],
  [
    'gumbel',
    'Untersucht wurden Taten der ersten Weimarer Jahre und die Strafen dafür. Verglichen wurden Täter aus verschiedenen politischen Lagern.',
    mc(
      'In der Weimarer Republik verglich ein Mathematiker die Urteile zu politischen Morden. Welches Muster stellte er bei den Gerichten fest?',
      'Täter von rechts kamen oft sehr milde oder ganz ohne Strafe davon',
      [
        'Täter von links und rechts wurden stets genau gleich bestraft',
        'Die Gerichte verfolgten überhaupt nur Täter aus dem rechten Lager',
        'Politische Morde kamen in der jungen Republik gar nicht vor',
      ],
      'Viele Richter stammten aus dem Kaiserreich und standen der Republik fern.',
    ),
    'gumbel',
  ],
  [
    'gumbel-name',
    'Er zählte Taten und Urteile nach und wurde dafür angefeindet. 1933 entzog ihm das NS-Regime die Staatsangehörigkeit.',
    write(
      'Welcher Statistiker veröffentlichte 1922 das Buch „Vier Jahre politischer Mord“? Nenne den Nachnamen.',
      ['Gumbel', 'Emil Julius Gumbel', 'Emil Gumbel'],
      'Emil Julius Gumbel musste Deutschland verlassen. Seine Untersuchung gilt als wichtige Kritik an der Justiz der Republik.',
    ),
    'gumbel',
  ],
  [
    'lex-lubbe',
    'Der Angeklagte im Brandprozess hieß Marinus van der Lubbe. Er wurde Ende 1933 zum Tode verurteilt und im Januar 1934 hingerichtet.',
    mc(
      'Nach dem Reichstagsbrand machte ein neues Gesetz nachträglich die Todesstrafe für die Brandstiftung möglich. Welcher Grundsatz des Rechtsstaats wurde damit verletzt?',
      'Eine Strafe muss schon vor der Tat im Gesetz stehen',
      [
        'Ein Urteil darf nur am Ort der Tat gesprochen werden',
        'Jede Anklage muss von zwei Parlamenten beschlossen werden',
        'Eine Verhandlung darf höchstens einen Tag dauern',
      ],
      'Rückwirkende Strafgesetze machen das Recht unberechenbar.',
    ),
    'lubbe',
  ],
  [
    'reichsgericht-ort',
    'Das höchste Gericht des Deutschen Reiches verhandelte 1933 über den Reichstagsbrand. Vier angeklagte Kommunisten sprach es aus Mangel an Beweisen frei.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher sächsischen Stadt hatte das Reichsgericht seinen Sitz?',
      places: ['dresden', 'leipzig', 'chemnitz', 'zwickau', 'bautzen'],
      targets: ['leipzig'],
      names: true,
      solution: 'Leipzig',
      explanation: 'Das Reichsgericht saß in Leipzig. Über die Freisprüche war das Regime verärgert.',
    }),
    'lubbe',
  ],
  [
    'brandprozess',
    'Der Brand des Reichstagsgebäudes hatte für die Justiz weitreichende Folgen. Die einzelnen Schritte folgten dicht aufeinander.',
    sort(
      'Ordne die Stationen rund um den Reichstagsbrandprozess chronologisch (ältestes zuerst).',
      [
        'Das Reichstagsgebäude brennt',
        'Ein Gesetz verschärft die Strafe rückwirkend',
        'Das Reichsgericht verkündet sein Urteil',
        'Marinus van der Lubbe wird hingerichtet',
        'Ein neues politisches Gericht wird geschaffen',
      ],
      'Februar 1933, März 1933, Dezember 1933, Januar 1934, April 1934.',
    ),
    'lubbe',
  ],
  [
    'volksgerichtshof-merkmale',
    'Seit 1934 urteilte ein neues Gericht in Berlin über Hoch- und Landesverrat, später über immer mehr Taten. Seine Urteile trafen viele Gegner des Regimes.',
    multi(
      'Was schränkte vor dem „Volksgerichtshof“ der NS-Zeit die Rechte der Angeklagten ein? Wähle alle zutreffenden.',
      ['Den Verteidiger konnte man nicht frei wählen', 'Gegen das Urteil gab es kein Rechtsmittel', 'Die Richter waren auf die Ziele des Regimes ausgerichtet'],
      ['Jeder Fall ging an ein Geschworenengericht des Volkes', 'Angeklagte durften das Verfahren jederzeit beenden', 'Todesurteile waren dort grundsätzlich verboten'],
      'Das Gericht diente dazu, Gegner auszuschalten. Unter seinem Präsidenten Roland Freisler wurden Angeklagte in der Verhandlung niedergebrüllt und gedemütigt.',
    ),
  ],
  [
    'litten',
    'In dem Prozess ging es um Gewalt der SA gegen Arbeiter. Das Regime vergaß dem Anwalt der Opfer seine Befragung nicht.',
    write(
      'Ein Anwalt befragte 1931 Adolf Hitler als Zeugen vor Gericht. Er wurde 1933 verhaftet und starb 1938 im KZ Dachau. Wie lautet sein Nachname?',
      ['Litten', 'Hans Litten'],
      'Hans Litten wurde jahrelang in Gefängnissen und Lagern gequält, weil er das Recht gegen die Gewalt verteidigt hatte.',
    ),
  ],
  [
    'kreyssig',
    'Lothar Kreyssig war Richter am Vormundschaftsgericht in Brandenburg. 1940 fiel ihm auf, dass sich Todesmeldungen über die von ihm betreuten behinderten Menschen häuften.',
    mc(
      'Der Richter Lothar Kreyssig erfuhr 1940, dass behinderte Menschen, für die er zuständig war, ermordet wurden. Wie handelte er?',
      'Er zeigte einen Verantwortlichen wegen Mordes an und widersprach',
      [
        'Er unterschrieb die Verlegungen und forderte mehr Anstalten',
        'Er schwieg, weil Richter dazu nichts sagen durften',
        'Er trat in die SS ein, um die Anstalten selbst zu leiten',
      ],
      'Kreyssig wurde beurlaubt und in den Ruhestand versetzt. Sein Beispiel zeigt einen Spielraum, den nur sehr wenige nutzten.',
    ),
    'kreyssig',
  ],
  [
    'vergleich-quelle',
    'Gerichtsverhandlungen lassen erkennen, ob ein Verfahren fair ist. Entscheidend ist, ob sich Angeklagte wirksam verteidigen können.',
    source({
      mode: 'text',
      question: 'Trenne in diesem erfundenen Prozessbericht faire von unfairen Zügen.',
      source: example('Bericht über eine Verhandlung', 1942),
      categories: ['fair', 'unfair'],
      segments: [
        { text: 'Der Richter beschimpft den Angeklagten.', category: 'unfair' },
        { text: 'Die Anklageschrift erhält der Mann erst am selben Morgen.', category: 'unfair' },
        { text: 'Der Saal liegt im zweiten Stock.' },
        { text: 'Die Sitzung beginnt um neun Uhr.' },
        { text: 'Der Angeklagte trägt einen grauen Anzug.' },
        { text: 'Zeugen der Verteidigung werden nicht gehört.', category: 'unfair' },
        { text: 'Ein Dolmetscher übersetzt jedes Wort.', category: 'fair' },
      ],
      solution: 'Unfair: Beschimpfung, späte Anklageschrift, ungehörte Zeugen. Fair: Übersetzung.',
      explanation: 'Ein einzelnes korrektes Element macht ein Verfahren noch nicht gerecht.',
    }),
  ],
  [
    'zeitstrahl',
    'Von der Republik zur Diktatur veränderte sich die Justiz in kurzer Zeit. Viele Richter blieben im Amt und wandten die neuen Regeln an.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen zur Justiz in Republik und Diktatur auf den Zeitstrahl.',
      axis: { min: 1917, max: 1945, step: 1, tickStep: 4 },
      events: [
        { label: 'Weimarer Verfassung tritt in Kraft', year: 1919, tolerance: 0 },
        { label: 'Sondergerichte entstehen reichsweit', year: 1933, tolerance: 0 },
        { label: 'Der Volksgerichtshof wird errichtet', year: 1934, tolerance: 0 },
        { label: 'Kreyssig wird in Ruhestand versetzt', year: 1942, tolerance: 0 },
      ],
      solution: '1919, 1933, 1934, 1942',
      explanation: 'Schon wenige Wochen nach der Machtübernahme entstanden Sondergerichte.',
    }),
  ],
  [
    'begriffe',
    'Die Diktatur nutzte besondere Gerichte, Verordnungen und Maßnahmen der Polizei. Sie griffen ineinander.',
    match(
      'Ordne jedem Begriff zur Justiz im NS-Staat die Erklärung zu.',
      [
        ['Sondergericht', 'Schnelles Verfahren vor allem gegen Kritik und politische Taten'],
        ['Volksgerichtshof', 'Gericht in Berlin für Hoch- und Landesverrat'],
        ['„Schutzhaft“', 'Einsperren durch die Polizei ohne richterliches Urteil'],
        ['Verordnung gegen „Volksschädlinge“', 'Sehr weit gefasste Vorschrift mit drohender Todesstrafe'],
      ],
      'Von den Ländern gewähltes Verfassungsgericht',
      'Unklare Vorschriften und Haft ohne Urteil gaben der Willkür großen Raum.',
    ),
    'sondergericht',
  ],
  [
    'ursache-folge',
    'Veränderungen im Rechtswesen wirkten zusammen. Sie betrafen Personal, Gesetze und Zuständigkeiten.',
    cause(
      'Justiz im NS-Staat: Verbinde jede Veränderung mit ihrer Folge.',
      [
        ['Jüdische und politisch missliebige Juristen werden entlassen', 'Angepasste Personen rücken auf ihre Stellen'],
        ['Polizei kann ohne Richter „Schutzhaft“ verhängen', 'Menschen bleiben ohne Urteil eingesperrt'],
        ['Das Reichsgericht spricht Angeklagte frei', 'Die Führung schafft ein eigenes politisches Gericht'],
        ['Der Krieg beginnt', 'Die Zahl der mit Tod bedrohten Taten wächst'],
      ],
      'So wurde das Recht Schritt für Schritt zum Werkzeug der Herrschaft.',
    ),
  ],
  [
    'aufhebung',
    'Viele Unrechtsurteile galten nach 1945 formell lange weiter. Angehörige mussten um die Rehabilitierung kämpfen.',
    write(
      'In welchem Jahr hob ein Bundesgesetz die Urteile des Volksgerichtshofs allgemein auf?',
      ['1998', 'im Jahr 1998'],
      'Erst 1998 hob ein Gesetz diese Urteile und weiteres NS-Unrecht auf. Für viele Betroffene kam das zu spät.',
    ),
  ],
  [
    'art102',
    'Ein Satz der Weimarer Verfassung beschreibt die Stellung der Richter. Er stand im Abschnitt über die Rechtspflege.',
    quote(
      'Welches Verhalten widerspricht diesem Satz der Weimarer Verfassung über die Richter?',
      'Die Richter sind unabhängig und nur dem Gesetz unterworfen.',
      'Weimarer Verfassung, 1919, Artikel 102',
      'Ein Richter folgt beim Urteil den Wünschen der Parteiführung',
      [
        'Ein Richter prüft Beweise und begründet seine Entscheidung',
        'Ein Richter weist eine Bitte um ein bestimmtes Urteil zurück',
        'Ein Richter wendet auf alle Angeklagten dasselbe Gesetz an',
      ],
      'Unabhängigkeit heißt: keine Weisung darf das Urteil vorgeben. Sie verlangt zugleich Treue zum Gesetz.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Frauen in Weimar und NS: Rechte, Rollenbilder, Lebenswege
// ---------------------------------------------------------------------------
const FRAUEN = topic('frauen', 'Frauenpolitik in der Zeit des Nationalsozialismus', [
  [
    'juchacz',
    'Sie hatte sich lange für das Frauenwahlrecht eingesetzt. Im selben Jahr gründete sie die Arbeiterwohlfahrt.',
    write(
      'Welche Sozialdemokratin hielt 1919 als erste Frau eine Rede in der Weimarer Nationalversammlung? Nachname.',
      ['Juchacz', 'Marie Juchacz'],
      'Marie Juchacz emigrierte 1933 und kehrte 1949 zurück.',
    ),
    'juchacz',
  ],
  [
    'art109',
    'Die Verfassung von 1919 regelte auch das Verhältnis der Geschlechter. Im Alltag blieben trotzdem viele Nachteile bestehen.',
    quote(
      'Was zeigt das Wort „grundsätzlich“ in diesem Satz der Weimarer Verfassung?',
      'Männer und Frauen haben grundsätzlich dieselben staatsbürgerlichen Rechte und Pflichten.',
      'Weimarer Verfassung, 1919, Artikel 109',
      'Es ließ Raum für Ausnahmen und ungleiche Regeln',
      [
        'Es verbot jede Abweichung ohne irgendeine Ausnahme',
        'Es schloss Frauen ausdrücklich von den Wahlen aus',
        'Es galt nur für verheiratete Frauen mit Kindern',
      ],
      'Im Familienrecht hatte der Ehemann weiterhin Vorrechte. Die volle Gleichberechtigung stand noch aus.',
    ),
  ],
  [
    'selbert',
    'Die Juristin Elisabeth Selbert aus Kassel wurde im Dezember 1934 noch als Anwältin zugelassen, obwohl das Regime Frauen aus den juristischen Berufen drängte. 1948/49 arbeitete sie am Grundgesetz mit.',
    mc(
      'Die Juristin Elisabeth Selbert arbeitete 1948/49 am Grundgesetz mit. Wofür setzte sie sich im Parlamentarischen Rat erfolgreich ein?',
      'Für den Satz, dass Männer und Frauen gleichberechtigt sind',
      [
        'Für ein Wahlrecht, das allein den Männern zustehen sollte',
        'Für ein Verbot, dass Frauen als Anwältinnen arbeiten',
        'Für die Pflicht, dass Ehefrauen ihren Beruf aufgeben',
      ],
      'Artikel 3 des Grundgesetzes geht wesentlich auf ihren Einsatz zurück.',
    ),
    'selbert',
  ],
  [
    'darlehen',
    'Das Darlehen war für Möbel und Hausrat gedacht. Als später Arbeitskräfte fehlten, wurde die Bedingung für die Frauen wieder gestrichen.',
    multi(
      'Ab 1933 erhielten junge Ehepaare ein Darlehen, wenn die Frau ihre Arbeit aufgab. Welche Ziele verfolgte das NS-Regime damit? Wähle alle zutreffenden.',
      ['Arbeitsplätze für Männer frei machen', 'Mehr Geburten fördern', 'Frauen auf Haus und Familie festlegen'],
      ['Frauen in Führungsämter des Staates bringen', 'Kinderlose Ehen besonders belohnen', 'Die freie Berufswahl für alle ausbauen'],
      'Mit jedem Kind wurde ein Teil der Schuld erlassen. Ausgeschlossen blieb, wer nicht als erwünscht galt.',
    ),
    'darlehen',
  ],
  [
    'mutterkreuz',
    'Seit 1938 verlieh der Staat ein Abzeichen in Bronze, Silber oder Gold an Mütter mit vielen Kindern. Die Verleihung wurde öffentlich gefeiert.',
    write(
      'Wie wurde das Abzeichen umgangssprachlich genannt, das der NS-Staat ab 1938 an Mütter mit vielen Kindern verlieh?',
      ['Mutterkreuz', 'das Mutterkreuz', 'Ehrenkreuz der Deutschen Mutter'],
      'Das „Mutterkreuz“ erhielten nur Frauen, die den rassischen und politischen Vorgaben des Regimes entsprachen.',
    ),
  ],
  [
    'auswahl',
    'Die Familienpolitik galt nicht für alle. Sie war Teil der Rassenpolitik. Über den angeblichen „Wert“ von Menschen entschieden Behörden und Ärzte.',
    mc(
      'Wie ging das NS-Regime mit Frauen um, deren Nachwuchs es nicht wollte?',
      'Viele wurden verfolgt, manche zwangsweise sterilisiert',
      [
        'Sie erhielten höhere Darlehen und zusätzliche Zuschüsse',
        'Sie durften ihre Familienplanung völlig frei gestalten',
        'Sie wurden bevorzugt in staatliche Ämter aufgenommen',
      ],
      'Zwangssterilisationen trafen Hunderttausende Frauen und Männer. Förderung und Gewalt gehörten zur selben Politik.',
    ),
  ],
  [
    'organisationen',
    'Die Partei wollte Mädchen und Frauen in eigenen Organisationen erfassen. Andere Frauenverbände wurden aufgelöst oder gleichgeschaltet.',
    match(
      'Ordne jedem Namen aus der NS-Frauenpolitik die Erklärung zu.',
      [
        ['Jungmädelbund', 'Organisation für 10- bis 13-jährige Mädchen'],
        ['Bund Deutscher Mädel', 'Verband der Hitlerjugend für 14- bis 17-jährige Mädchen'],
        ['NS-Frauenschaft', 'Parteiorganisation für erwachsene Frauen'],
        ['Gertrud Scholtz-Klink', 'An die Spitze gestellte „Reichsfrauenführerin“'],
      ],
      'Unabhängiger Verein für Frauenrechte',
      'Die Führungsfrauen hatten in der großen Politik wenig Einfluss. Die Entscheidungen trafen Männer.',
    ),
  ],
  [
    'ravensbrueck',
    'Frauen aus vielen Ländern wurden dorthin verschleppt und mussten schwere Zwangsarbeit leisten. Das Lager entstand 1938/39.',
    write(
      'Wie hieß das große Konzentrationslager für Frauen, das die SS nördlich von Berlin errichten ließ?',
      ['Ravensbrück', 'Ravensbrueck', 'KZ Ravensbrück'],
      'Ravensbrück war das zentrale Frauen-Konzentrationslager des NS-Regimes.',
    ),
  ],
  [
    'arbeit-widerspruch',
    'Das Regime pries die Hausfrau und Mutter. Ab Mitte der 1930er Jahre fehlten jedoch in der Rüstung Arbeitskräfte.',
    mc(
      'Das NS-Regime pries die Frau als Hausfrau und Mutter, doch in der Rüstung fehlten Arbeitskräfte. Wie reagierte die Politik?',
      'Frauenarbeit wurde nun gebraucht und teilweise sogar verlangt',
      [
        'Alle Frauen mussten sofort jede Erwerbsarbeit beenden',
        'Die Rüstungsbetriebe wurden deswegen dauerhaft geschlossen',
        'Frauen erhielten dafür überall denselben Lohn wie Männer',
      ],
      'Ideologie und Bedarf passten nicht zusammen. Im Zweifel entschied der Bedarf für den Krieg.',
    ),
    'arbeit',
  ],
  [
    'zeitstrahl',
    'Rechte und Rollen von Frauen änderten sich mit den politischen Systemen. Nicht jede Entwicklung verlief in eine Richtung.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen zu Frauenrechten und Frauenpolitik auf den Zeitstrahl.',
      axis: { min: 1915, max: 1952, step: 1, tickStep: 5 },
      events: [
        { label: 'Frauenwahlrecht wird eingeführt', year: 1918, tolerance: 0 },
        { label: 'Darlehen für junge Ehepaare beginnen', year: 1933, tolerance: 0 },
        { label: 'Ehrenzeichen für Mütter entsteht', year: 1938, tolerance: 0 },
        { label: 'Das Grundgesetz wird verkündet', year: 1949, tolerance: 0 },
      ],
      solution: '1918, 1933, 1938, 1949',
      explanation: 'Wahlrecht 1918, Zurückdrängung ab 1933, Gleichberechtigung im Grundgesetz 1949.',
    }),
    ['darlehen', 'selbert'],
  ],
  [
    'vergleich',
    'Weimarer Republik und NS-Staat setzten für Frauen sehr unterschiedliche Rahmen. In beiden klafften Anspruch und Alltag auseinander.',
    classify(
      'Zur Lage der Frauen: Weimarer Republik oder NS-Staat? Ordne zu.',
      ['Weimarer Republik', 'NS-Staat'],
      [
        ['Frauen ziehen als Abgeordnete in den Reichstag ein', 0],
        ['Verschiedene Frauenverbände streiten öffentlich', 0],
        ['Die Verfassung nennt gleiche staatsbürgerliche Rechte', 0],
        ['Im Reichstag sitzt keine Frau mehr', 1],
        ['Der Anteil von Studentinnen wird begrenzt', 1],
        ['Kinderreichtum wird mit Abzeichen geehrt', 1],
      ],
      'In der Partei war festgelegt, dass Frauen nicht in die Führung aufsteigen. Wählen mit echter Auswahl konnte niemand mehr.',
    ),
  ],
  [
    'quelle',
    'Frauen erlebten die Diktatur sehr verschieden: als Anhängerinnen, Angepasste, Verfolgte oder Gegnerinnen. Erinnerungen zeigen, wie Politik in persönliche Pläne hineinwirkte.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass der NS-Staat in die Lebensplanung von Frauen eingriff?',
      statement: 'Der Staat bestimmte über den Lebensweg der Frau mit.',
      source: example('Ausstellungstext über zwei Schwestern', 2015),
      segments: [
        { text: 'Nach ihrer Heirat musste die ältere Schwester aus dem Schuldienst ausscheiden.', evidence: true },
        { text: 'Die Hochzeit wurde im Mai gefeiert.' },
        { text: 'Die jüngere Schwester durfte nicht studieren, weil die Plätze für Frauen begrenzt waren.', evidence: true },
        { text: 'Am Elternhaus blühte ein alter Flieder.' },
        { text: 'Der Ehemann sammelte Briefmarken.' },
      ],
      solution: 'Das erzwungene Ausscheiden aus dem Dienst und die begrenzten Studienplätze.',
      explanation: 'Berufsverbote bei Heirat und Zugangsgrenzen nahmen Frauen Entscheidungen ab.',
    }),
  ],
  [
    'ablauf',
    'Die Lage von Juristinnen und Politikerinnen zeigt den Wandel besonders deutlich. Zwischen erstem Wahlrecht und Grundgesetz liegen rund drei Jahrzehnte.',
    sort(
      'Ordne die Ereignisse zur Geschichte der Frauen zwischen 1918 und 1949 chronologisch (ältestes zuerst).',
      [
        'Frauen dürfen erstmals reichsweit wählen',
        'Eine Abgeordnete spricht in der Nationalversammlung',
        'Die NSDAP kommt an die Macht und Gegnerinnen fliehen',
        'Ein Lager für Frauen wird in Ravensbrück errichtet',
        'Gleichberechtigung steht im Grundgesetz',
      ],
      'November 1918, Februar 1919, 1933, 1939, 1949.',
    ),
    ['juchacz', 'selbert'],
  ],
  [
    'ursache-folge',
    'Politische Entscheidungen wirkten sich auf das Leben vieler Frauen aus. Die Folgen zeigten sich in Beruf, Familie und Öffentlichkeit.',
    cause(
      'Zur Lage der Frauen zwischen 1918 und 1945: Verbinde jede Entscheidung mit ihrer Folge.',
      [
        ['Die Revolution führt das Frauenwahlrecht ein', 'Parteien werben auch um Wählerinnen'],
        ['Verheiratete Beamtinnen werden entlassen', 'Viele verlieren ihr eigenes Einkommen'],
        ['Männer werden an die Front eingezogen', 'Frauen führen Höfe und Betriebe allein weiter'],
        ['Unabhängige Verbände werden aufgelöst', 'Frauen verlieren eigene Vertretungen'],
      ],
      'Rechte, die erkämpft worden waren, konnten auch wieder genommen werden.',
    ),
  ],
  [
    'taeterinnen',
    'Frauen waren nicht nur Betroffene der Politik. Sie handelten auch selbst, auf sehr unterschiedliche Weise.',
    classify(
      'Wie handelt die Frau in der NS-Zeit? Ordne die erfundenen Beispiele ein.',
      ['stützt das Regime', 'widersetzt sich'],
      [
        ['Sie bewacht als Aufseherin Häftlinge', 0],
        ['Sie zeigt eine Kollegin bei der Gestapo an', 0],
        ['Sie wirbt begeistert für die Parteijugend', 0],
        ['Sie versteckt ein verfolgtes Kind', 1],
        ['Sie verteilt verbotene Flugblätter', 1],
        ['Sie protestiert vor einem Sammellager', 1],
      ],
      'Mitmachen und Widerstehen gab es bei Frauen wie bei Männern. Verantwortung hängt am eigenen Handeln.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Kultur in Weimar und NS: Werke, Menschen, Steuerung
// ---------------------------------------------------------------------------
const KULTUR = topic('kultur', 'Reichskulturkammer', [
  [
    'bauhaus-weg',
    'Eine berühmte Schule für Gestaltung wurde 1919 in Weimar gegründet. Politischer Druck zwang sie zweimal zum Umzug und schließlich zur Schließung.',
    sort(
      'Ordne die Stationen der Kunstschule Bauhaus chronologisch (ältestes zuerst).',
      ['Gründung in Weimar', 'Umzug nach Dessau', 'Umzug nach Berlin', 'Schließung unter NS-Druck'],
      '1919, 1925, 1932, 1933.',
    ),
    'bauhaus',
  ],
  [
    'freiheit',
    'Die Weimarer Verfassung schützte auch die Kultur. Trotzdem gab es in der Republik Streit um Verbote und Zensur.',
    quote(
      'Welche Maßnahme widerspricht diesem Satz der Weimarer Verfassung besonders deutlich?',
      'Die Kunst, die Wissenschaft und ihre Lehre sind frei.',
      'Weimarer Verfassung, 1919, Artikel 142',
      'Ein Staat verbietet Malern das Ausstellen ihrer Bilder',
      [
        'Eine Zeitung veröffentlicht eine scharfe Filmkritik',
        'Ein Publikum verlässt enttäuscht eine Theaterpremiere',
        'Eine Stadt unterstützt ihr Museum mit Geld',
      ],
      'Kritik am Werk ist erlaubt. Ein staatliches Verbot nimmt dagegen die Freiheit selbst.',
    ),
  ],
  [
    'remarque',
    'Die Verfilmung eines Antikriegsromans kam 1930 in Berlin in die Kinos. Nationalsozialisten unter Führung von Goebbels störten die Vorführungen massiv.',
    write(
      'Wie heißt der Antikriegsfilm nach einem Roman von Erich Maria Remarque, der 1930 in die Kinos kam?',
      ['Im Westen nichts Neues', 'Im Westen Nichts Neues'],
      '„Im Westen nichts Neues“ wurde nach den Krawallen zeitweise verboten.',
    ),
    'film',
  ],
  [
    'remarque-lehre',
    'Nach den Störaktionen gegen den Antikriegsfilm entzog die Filmprüfung ihm im Dezember 1930 die Zulassung. Schriftsteller und Künstler protestierten dagegen.',
    mc(
      '1930 wurde ein Antikriegsfilm nach Störaktionen der Nationalsozialisten zeitweise verboten. Was zeigt dieser Fall über die Zeit vor 1933?',
      'Druck von der Straße konnte die Kulturfreiheit schon damals einschränken',
      [
        'Vor 1933 gab es in Deutschland keine Kinos und keine Filmprüfung',
        'Die Nationalsozialisten regierten das Reich bereits seit 1919 allein',
        'Kritik an Krieg wurde in der Republik von niemandem mehr geäußert',
      ],
      'Die Republik war vielfältig, aber umkämpft. Gegner der Freiheit wirkten schon vor der Machtübernahme.',
    ),
    'film',
  ],
  [
    'verbrennung',
    'Im Frühjahr 1933 sammelten Studenten Bücher verfemter Autoren ein. Auch in Dresden und anderen Universitätsstädten loderten Feuer.',
    write(
      'In welchem Monat des Jahres 1933 fand die zentrale Bücherverbrennung in Berlin statt?',
      ['Mai', 'im Mai', 'Mai 1933', '10. Mai', '10. Mai 1933'],
      'Am 10. Mai 1933 brannten in Berlin und vielen weiteren Städten Bücher.',
    ),
    'buecher',
  ],
  [
    'menschen',
    'Verbote trafen Menschen mit Namen und Werk. Ihre Wege waren sehr verschieden. Manche gingen ins Exil, andere blieben unter schwierigen Bedingungen im Land.',
    match(
      'Ordne jeder Person ihr Schicksal in der NS-Zeit zu.',
      [
        ['Otto Dix', 'Maler, verlor 1933 seine Professur in Dresden'],
        ['Käthe Kollwitz', 'Künstlerin, zum Austritt aus der Akademie gezwungen'],
        ['Kurt Tucholsky', 'Publizist, ausgebürgert, starb in Schweden'],
        ['Carl von Ossietzky', 'Herausgeber, im Lager gequält, Friedensnobelpreis'],
      ],
      'Minister für Propaganda',
      'Ossietzky starb 1938 an den Folgen der Haft, Tucholsky 1935 im schwedischen Exil.',
    ),
  ],
  [
    'keun',
    'Irmgard Keun schrieb erfolgreiche Romane über junge Frauen, etwa „Das kunstseidene Mädchen“ (1932). 1933 verboten die Nationalsozialisten diese Romane.',
    mc(
      'Irmgard Keuns Roman „Das kunstseidene Mädchen“ wurde 1933 verboten. Warum passte seine Hauptfigur nicht ins Weltbild der Nationalsozialisten?',
      'Eine selbstbewusste Großstädterin widersprach dem Ideal der Mutter',
      [
        'Romane mit Frauenfiguren waren schon im Kaiserreich verboten',
        'Das Buch warb ausdrücklich für die Politik der neuen Regierung',
        'Die Handlung spielte ausschließlich auf einem entlegenen Bauernhof',
      ],
      'Das Regime verlangte, dass Literatur seinem Rollenbild dient.',
    ),
  ],
  [
    'kammer',
    'Wer nicht aufgenommen wurde, durfte in seinem Kulturberuf nicht mehr arbeiten. Sie hatte eigene Abteilungen etwa für Musik, Theater, Presse und Film.',
    write(
      'Wie hieß die 1933 gegründete Zwangsorganisation für Kulturschaffende, die dem Propagandaminister unterstand? (ein Wort)',
      ['Reichskulturkammer', 'die Reichskulturkammer', 'Kulturkammer'],
      'Die „Reichskulturkammer“ machte die Mitgliedschaft zur Bedingung. Ein Ausschluss wirkte wie ein Berufsverbot.',
    ),
    'kammer',
  ],
  [
    'entartet',
    'Im Sommer 1937 zeigte eine Schau in München beschlagnahmte Werke moderner Künstler, um sie zu verhöhnen. Viele Menschen besuchten diese Propagandaschau.',
    source({
      mode: 'text',
      question: 'Die NS-Schau „Entartete Kunst“ verhöhnte moderne Kunst. Ordne die Gestaltungsmittel in dieser erfundenen Ausstellungsbeschreibung ein.',
      source: example('Beschreibung eines Ausstellungsraums', 1937),
      categories: ['abwertende Inszenierung', 'neutrale Angabe'],
      segments: [
        { text: 'Die Bilder hängen dicht und schief nebeneinander.', category: 'abwertende Inszenierung' },
        { text: 'Das Gemälde misst 80 mal 60 Zentimeter.', category: 'neutrale Angabe' },
        { text: 'Spöttische Sprüche stehen an den Wänden.', category: 'abwertende Inszenierung' },
        { text: 'Der Saal liegt hinter dem Eingang.' },
        { text: 'Das Werk stammt aus dem Jahr 1920.', category: 'neutrale Angabe' },
        { text: 'Das Schild nennt den Ankaufspreis, um Empörung zu wecken.', category: 'abwertende Inszenierung' },
        { text: 'Die Führung dauert eine Stunde.' },
      ],
      solution: 'Abwertend: schiefe Hängung, Spottsprüche, Preisschild zur Empörung. Neutral: Maße und Jahr.',
      explanation: 'Schon die Art der Präsentation lenkte das Urteil, bevor man ein Bild richtig ansehen konnte.',
    }),
    'kunst',
  ],
  [
    'olympia',
    'Die Olympischen Sommerspiele 1936 in Berlin wurden aufwendig inszeniert. Antijüdische Schilder wurden zeitweise entfernt.',
    mc(
      'Was wollte das NS-Regime mit der aufwendigen Inszenierung der Olympischen Spiele 1936 in Berlin erreichen?',
      'Dem Ausland ein friedliches und weltoffenes Deutschland vorspielen',
      [
        'Die Verfolgung der Juden auf Dauer beenden und wiedergutmachen',
        'Alle Sportler aus anderen Ländern von den Spielen fernhalten',
        'Die eigene Bevölkerung von jedem Sport abbringen',
      ],
      'Die Verfolgung ging weiter. Die Spiele dienten der Propaganda.',
    ),
  ],
  [
    'owens',
    'Er war Afroamerikaner. Seine Erfolge widersprachen dem Rassenwahn der Gastgeber sichtbar.',
    write(
      'Welcher US-Leichtathlet gewann bei den Olympischen Spielen 1936 in Berlin vier Goldmedaillen? Nachname.',
      ['Owens', 'Jesse Owens'],
      'Jesse Owens siegte über 100 und 200 Meter, mit der Staffel und im Weitsprung.',
    ),
  ],
  [
    'vergleich',
    'Film, Literatur und Kunst gab es in der Republik wie in der Diktatur. Entscheidend ist, wer darüber bestimmte.',
    classify(
      'Offene Kultur oder gesteuerte Kultur? Ordne die erfundenen Beispiele ein.',
      ['offene Kultur', 'gesteuerte Kultur'],
      [
        ['Zwei Zeitungen streiten über ein neues Theaterstück', 0],
        ['Ein Verlag druckt einen umstrittenen Roman', 0],
        ['Ein Maler stellt Bilder aus, die viele befremden', 0],
        ['Ein Amt schreibt Redaktionen Themen vor', 1],
        ['Ein Lied darf nach einem Erlass nicht gespielt werden', 1],
        ['Nur zugelassene Mitglieder dürfen auftreten', 1],
      ],
      'Streit und Befremden gehören zur Freiheit. Vorgaben, Verbote und Zulassungszwang gehören zur Lenkung.',
    ),
  ],
  [
    'ursache-folge',
    'Die Maßnahmen gegen Kulturschaffende hatten weitreichende Folgen. Betroffen waren einzelne Menschen ebenso wie ganze Einrichtungen.',
    cause(
      'Verbinde jede Maßnahme gegen Kultur im NS-Staat mit ihrer Folge.',
      [
        ['Bücher werden verboten', 'Werke verschwinden aus Läden und Büchereien'],
        ['Werke werden aus Museen beschlagnahmt', 'Sammlungen verlieren viele moderne Bilder'],
        ['Jüdische Musiker werden entlassen', 'Orchester verlieren Mitglieder und Existenzen zerbrechen'],
        ['Kritik an Filmen wird untersagt', 'Nur noch erwünschte Deutungen erscheinen'],
      ],
      'Kultur sollte dem Regime dienen. Viele Künstler gingen ins Exil, andere passten sich an oder schwiegen.',
    ),
    'buecher',
  ],
  [
    'zeitstrahl',
    'Die Lage der Kultur änderte sich in wenigen Jahren tiefgreifend. Manche Angriffe begannen schon, bevor die Nationalsozialisten regierten.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Kulturgeschichte auf den Zeitstrahl.',
      axis: { min: 1917, max: 1940, step: 1, tickStep: 4 },
      events: [
        { label: 'Eine Schule für Gestaltung entsteht', year: 1919, tolerance: 0 },
        { label: 'NSDAP stört einen Antikriegsfilm', year: 1930, tolerance: 0 },
        { label: 'Studenten verbrennen Bücher', year: 1933, tolerance: 0 },
        { label: 'Schau „Entartete Kunst“ in München', year: 1937, tolerance: 0 },
      ],
      solution: '1919, 1930, 1933, 1937',
      explanation: 'Angriffe auf die Kulturfreiheit begannen in der Republik und wurden ab 1933 Staatspolitik.',
    }),
  ],
  [
    'wege',
    'Wer unerwünscht war, stand vor schweren Entscheidungen. Nicht alle konnten Deutschland verlassen.',
    multi(
      'Welche Wege nahmen Kulturschaffende, die das NS-Regime ablehnten? Wähle alle zutreffenden.',
      ['Flucht ins Ausland', 'Rückzug ins Private ohne öffentliche Arbeit', 'Weiterschreiben im Verborgenen'],
      ['Freie Wahl in ein Kulturparlament', 'Unbehelligte Kritik in großen Zeitungen', 'Klage vor einem unabhängigen Kulturgericht'],
      'Exil, Rückzug und heimliche Arbeit waren mit Verlusten verbunden. Manche wurden verhaftet oder ermordet.',
    ),
  ],
])

export const GESCHICHTE_K9_P6_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k9-lb3-ns-diktatur__neu': UEBERBLICK,
  'ge-k9-lb3-volksgemeinschaft': VOLKSGEMEINSCHAFT,
  'ge-k9-lb3-terror__neu': TERROR,
  'ge-k9-lb3-holocaust__neu': HOLOCAUST,
  'ge-k9-lb3-widerstand__neu': WIDERSTAND,
  'ge-k9-lb3-krieg-verlauf': KRIEG_VERLAUF,
  'ge-k9-lb3-krieg-folgen': KRIEG_FOLGEN,
  'ge-k9-lbw-gedenkstaette': GEDENKSTAETTE,
  'ge-k9-lbw-widerstand-formen': WIDERSTAND_FORMEN,
  'ge-k9-lbw-alltag-ns': ALLTAG,
  'ge-k9-lbw-justiz__neu': JUSTIZ,
  'ge-k9-lbw-frauen__neu': FRAUEN,
  'ge-k9-lbw-kultur__neu': KULTUR,
}
