/**
 * Geschichte Oberstufe, Grundkurs 11/12, LB4 „Herausforderung Frieden“ sowie die Wahlbereiche Rezeptionsgeschichte und
 * Feindbilder (Paket OS P4): Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen.
 * Die Originale bleiben unverändert. Belege: docs/lehrplan-mapping/geschichte-belege-os4.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  causeEffectTask,
  choicePickTask,
  multiSelectTask,
  textTask,
} from './taskHelpers'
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
    const dedupeKey = `ge:gk:os4:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:gk:os4:fakt:${f}`) : []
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

const historyMap = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title: `${title} (erfunden)`,
  year: 2026,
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
// 1 Überblick Frieden: nur Verknüpfungen über die Einzelthemen hinweg
// ---------------------------------------------------------------------------
const FRIEDEN = topic('frieden', 'Friedens- und Konfliktforschung', [
  [
    'ordnungen-zeit',
    'Nach großen Kriegen haben Staaten wiederholt versucht, den Frieden neu zu ordnen. Die Versuche unterschieden sich darin, ob sie auf Gleichgewicht, Recht oder gemeinsame Institutionen setzten.',
    timeline({
      mode: 'place',
      question: 'Lege vier Versuche, Frieden dauerhaft zu ordnen, auf den Zeitstrahl.',
      axis: { min: 1600, max: 2000, step: 5, tickStep: 100 },
      events: [
        { label: 'Westfälischer Friede', year: 1650, tolerance: 25 },
        { label: 'Wiener Kongress', year: 1815, tolerance: 25 },
        { label: 'Gründung des Völkerbunds', year: 1920, tolerance: 10 },
        { label: 'KSZE-Schlussakte', year: 1975, tolerance: 10 },
      ],
      solution: 'Westfälischer Friede 1648, Wiener Kongress 1814/15, Völkerbund 1920, KSZE-Schlussakte 1975',
      explanation: '1648 regelten Verträge das Zusammenleben der Konfessionen und Mächte, 1815 sollte ein Gleichgewicht der Großmächte Ruhe sichern, 1920 eine Organisation den Frieden hüten und 1975 ein vereinbarter Grundsatzkatalog die Blöcke binden.',
    }),
    'ordnungen',
  ],
  [
    'negativ-positiv',
    'Der Friedensforscher Johan Galtung unterschied 1969 zwischen dem Fehlen direkter Gewalt und dem Abbau struktureller Gewalt. Die Unterscheidung prägt die Friedensforschung bis heute.',
    classify(
      'Johan Galtung unterscheidet negativen Frieden (keine direkte Gewalt) und positiven Frieden (auch gerechte Verhältnisse). Ordne jeden Befund ein.',
      ['nur negativer Frieden', 'Schritt zu positivem Frieden'],
      [
        ['Ein Waffenstillstand hält, die Ursachen bleiben ungelöst', 0],
        ['Zwei Blöcke schrecken sich mit Atomwaffen gegenseitig ab', 0],
        ['Eine Besatzungsmacht verhindert Kämpfe durch Zwang', 0],
        ['Eine benachteiligte Minderheit erhält gleiche Rechte', 1],
        ['Frühere Gegner bauen gemeinsame Einrichtungen und Austausch auf', 1],
        ['Hunger und Armut als Konfliktursachen werden abgebaut', 1],
      ],
      'Negativer Frieden heißt nur, dass nicht gekämpft wird. Positiver Frieden verlangt, dass auch Benachteiligung, Zwang und fehlende Teilhabe abnehmen.',
    ),
    'galtung',
  ],
  [
    'kant-voelkerbund',
    'Immanuel Kant veröffentlichte 1795 einen Entwurf für einen dauerhaften Frieden in Form eines Vertrags mit Artikeln. Er fragte, wie Staaten aus dem rechtlosen Zustand untereinander herauskommen können.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass Kant einen Bund der Staaten will, aber keinen Weltstaat, der sie mit Zwangsgesetzen regiert?',
      source: original('Immanuel Kant', 'Zum ewigen Frieden, Zweiter Definitivartikel (Auszüge)', 1795, 'Königsberg 1795'),
      statement: 'Kant setzt auf einen Zusammenschluss freier Staaten ohne gemeinsame Zwangsgewalt.',
      segments: [
        { text: 'Völker, als Staaten, können wie einzelne Menschen beurtheilt werden, die sich in ihrem Naturzustande (d. i. in der Unabhängigkeit von äußern Gesetzen) schon durch ihr Nebeneinanderseyn lädiren […]' },
        { text: 'Dies wäre ein Völkerbund, der aber gleichwohl kein Völkerstaat seyn müßte.', evidence: true },
        { text: 'Dieser Bund geht auf keinen Erwerb irgend einer Macht des Staats, sondern lediglich auf Erhaltung und Sicherung der Freyheit eines Staats, für sich selbst und zugleich anderer verbündeten Staaten, ohne daß diese doch sich deshalb (wie Menschen im Naturzustande) öffentlichen Gesetzen, und einem Zwange unter denselben, unterwerfen dürfen.', evidence: true },
        { text: '[…] so kann an die Stelle der positiven Idee einer Weltrepublik (wenn nicht alles verlohren werden soll) nur das negative Surrogat eines den Krieg abwehrenden, bestehenden, und sich immer ausbreitenden Bundes, den Strom der rechtscheuenden, feindseligen Neigung aufhalten […]', evidence: true },
      ],
      solution: '„kein Völkerstaat“, ein Bund ohne Unterwerfung unter Zwangsgesetze und der Bund als Ersatz der Weltrepublik',
      explanation: 'Kant hält eine Weltrepublik zwar für folgerichtig, erwartet aber nicht, dass die Staaten sie wollen. Deshalb schlägt er als Ersatz einen wachsenden Friedensbund vor, der ihre Freiheit sichert.',
    }),
    'kant',
  ],
  [
    'charta-praeambel',
    'Die Charta der Vereinten Nationen wurde 1945 in San Francisco unterzeichnet. Ihre Präambel fasst zusammen, welche Erfahrungen und Ziele die Gründerstaaten verbanden.',
    source({
      mode: 'text',
      question: 'Analysiere die Präambel der UN-Charta: Welche Sätze nennen den Schutz vor Krieg, welche nennen Voraussetzungen eines gerechten Friedens wie Rechte, Recht und Wohlstand?',
      source: { ...original('Gründerstaaten der Vereinten Nationen', 'Charta der Vereinten Nationen, Präambel (Auszüge, amtliche Übersetzung)', 1945, 'BGBl. 1973 II S. 430'), kind: 'translation' },
      categories: ['Schutz vor Krieg', 'Voraussetzungen'],
      segments: [
        { text: '[…] künftige Geschlechter vor der Geißel des Krieges zu bewahren, die zweimal zu unseren Lebzeiten unsagbares Leid über die Menschheit gebracht hat,', category: 'Schutz vor Krieg' },
        { text: 'unseren Glauben an die Grundrechte des Menschen, an Würde und Wert der menschlichen Persönlichkeit, an die Gleichberechtigung von Mann und Frau sowie von allen Nationen, ob groß oder klein, erneut zu bekräftigen,', category: 'Voraussetzungen' },
        { text: 'Bedingungen zu schaffen, unter denen Gerechtigkeit und die Achtung vor den Verpflichtungen aus Verträgen und anderen Quellen des Völkerrechts gewahrt werden können,', category: 'Voraussetzungen' },
        { text: 'den sozialen Fortschritt und einen besseren Lebensstandard in größerer Freiheit zu fördern,', category: 'Voraussetzungen' },
        { text: '[…] unsere Kräfte zu vereinen, um den Weltfrieden und die internationale Sicherheit zu wahren, […]', category: 'Schutz vor Krieg' },
        { text: '[…] haben beschlossen, in unserem Bemühen um die Erreichung dieser Ziele zusammenzuwirken.' },
      ],
      solution: 'Schutz vor Krieg: Geißel des Krieges, Weltfrieden wahren; Voraussetzungen: Grundrechte, Völkerrecht, sozialer Fortschritt',
      explanation: 'Die Charta verbindet beides: Sie will Krieg verhindern und zugleich Rechte, Recht und Lebensverhältnisse verbessern. Damit reicht ihr Friedensbegriff über das bloße Schweigen der Waffen hinaus.',
    }),
    'charta',
  ],
  [
    'strategien-match',
    'Friedensstrategien setzen an unterschiedlichen Stellen an: bei der Macht, beim Recht, bei Verflechtung oder bei der inneren Ordnung der Staaten. Jede hat eigene Voraussetzungen.',
    match(
      'Ordne jeder Friedensstrategie den Gedanken zu, auf dem sie beruht.',
      [
        ['Gleichgewicht der Mächte', 'Kein Staat soll stark genug sein, um die anderen zu überwältigen'],
        ['Kollektive Sicherheit', 'Ein Angriff auf ein Mitglied geht alle Mitglieder an'],
        ['Wirtschaftliche Verflechtung', 'Wer voneinander abhängt, verliert im Krieg zu viel'],
        ['Demokratisierung', 'Wer die Lasten des Krieges trägt, soll über ihn mitentscheiden'],
      ],
      'Ein Sieger sichert die Ruhe, indem er den Verlierer dauerhaft besetzt hält',
      'Gleichgewicht setzt auf Gegenmacht, kollektive Sicherheit auf gemeinsame Abwehr, Verflechtung auf Kosten eines Bruchs und Demokratisierung auf die Kontrolle der Regierenden durch die Betroffenen.',
    ),
    'strategien',
  ],
  [
    'kant-buerger',
    'Kant begründet, warum die innere Ordnung eines Staates für den Frieden zählt. Er unterscheidet Verfassungen, in denen Bürger mitentscheiden, von solchen, in denen ein Herrscher allein entscheidet.',
    mc(
      'Kant schreibt 1795, in einer republikanischen Verfassung müssten die Staatsbürger über Krieg mitentscheiden und würden sich sehr bedenken. Welches Argument steckt darin?',
      'Wer Kosten und Leiden eines Krieges selbst tragen muss, beschließt ihn seltener leichtfertig.',
      [
        'Gewählte Regierungen bleiben friedlich, weil Bürger ihre Nachbarvölker besser kennen als Fürsten.',
        'Die Mitbestimmung schließt Kriege aus, weil für jeden Kriegsbeschluss Einstimmigkeit nötig wäre.',
        'Monarchen führen seltener Krieg, weil sie die Kosten aus dem eigenen Vermögen bestreiten müssen.',
      ],
      'Kants Argument beruht auf dem Eigeninteresse der Betroffenen. Es erklärt eine größere Vorsicht, behauptet aber nicht, dass Kriege dadurch ausgeschlossen seien.',
    ),
    'kant',
  ],
  [
    'kellogg-luecke',
    'Im Briand-Kellogg-Pakt von 1928 verurteilten die Unterzeichner den Krieg als Mittel zur Lösung internationaler Streitfälle. Eine gemeinsame Streitmacht oder Strafen gegen Vertragsbrecher sah der Pakt nicht vor.',
    mc(
      'Befund: Der Briand-Kellogg-Pakt von 1928 ächtete den Krieg als Mittel der Politik, sah aber keine Sanktionen vor. Welches Urteil ist dadurch gedeckt?',
      'Er setzte eine neue Rechtsnorm, konnte ihre Einhaltung aber nicht selbst erzwingen.',
      [
        'Er blieb rechtlich folgenlos, weil ein Vertrag ohne Sanktionen kein Völkerrecht schaffen kann.',
        'Er verbot auch die Selbstverteidigung und verpflichtete die Unterzeichner damit zur Abrüstung.',
        'Er hielt die Unterzeichner bis 1939 von Angriffen ab, weil die Weltöffentlichkeit wachte.',
      ],
      'Der Pakt wurde zu einem Bezugspunkt des Völkerrechts, auch in Nürnberg. Zugleich zeigen die Kriege der 1930er-Jahre, etwa gegen Abessinien, dass eine Norm ohne Durchsetzung nicht genügt.',
    ),
  ],
  [
    'ursache-wirkung',
    'Friedensordnungen reagieren auf Erfahrungen der vorangegangenen Kriege. Die Lehren, die man zieht, bestimmen, welche Regeln und Einrichtungen entstehen.',
    cause(
      'Verbinde jede Erfahrung des 20. Jahrhunderts mit der Antwort, die daraus folgte.',
      [
        ['Geheime Bündnisse ziehen 1914 viele Staaten in den Krieg', 'Verträge sollen beim Völkerbund registriert und veröffentlicht werden'],
        ['Der Völkerbund kann Angreifer nicht wirksam stoppen', 'Die UN-Charta erlaubt dem Sicherheitsrat bindende Zwangsmaßnahmen'],
        ['Staatliche Verbrechen erschüttern die Welt bis 1945', 'Die Generalversammlung verkündet 1948 allgemeine Menschenrechte'],
        ['Atomwaffen machen einen Krieg der Blöcke existenziell', 'Washington und Moskau verhandeln über Krisentelefon und Rüstungsverträge'],
      ],
      'Jede Antwort setzt an einem erkannten Versagen an. Ob sie wirkt, hängt davon ab, ob die Staaten die Regeln auch gegen eigene Interessen befolgen.',
    ),
  ],
  [
    'sort-strategien',
    'Zwischen den beiden Weltkriegen und danach wurden mehrere Mittel der Friedenssicherung erprobt. Ihre Reihenfolge zeigt, wie sich Völkerrecht und Institutionen entwickelten.',
    sort(
      'Ordne die Schritte zur Friedenssicherung nach der Zeit (früheste zuerst).',
      [
        'Ein Völkerbund soll Streit durch Rat und Versammlung schlichten',
        'Der Krieg wird als Mittel der Politik vertraglich geächtet',
        'Eine neue Weltorganisation erhält einen Sicherheitsrat mit Zwangsbefugnissen',
        'Die Blöcke vereinbaren in Helsinki Grundsätze ihrer Beziehungen',
      ],
      '1920 Völkerbund, 1928 Briand-Kellogg-Pakt, 1945 Vereinte Nationen, 1975 KSZE-Schlussakte.',
    ),
  ],
  [
    'lehre-beleg',
    'Historische Urteile über Friedensordnungen stützen sich auf Befunde und legen ihren Maßstab offen. Ein häufiger Maßstab ist, ob die Ordnung Verlierer einbindet und Regeln durchsetzen kann.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Kurstext: Welche Sätze nennen einen Befund, welche legen einen Maßstab offen, welche urteilen?',
      source: example('Aus einer Kursarbeit über Friedensordnungen'),
      categories: ['Befund', 'Maßstab', 'Urteil'],
      segments: [
        { text: 'Deutschland durfte über den Versailler Vertrag nicht mitverhandeln.', category: 'Befund' },
        { text: 'Ich messe eine Ordnung daran, ob auch die Unterlegenen sie auf Dauer mittragen können.', category: 'Maßstab' },
        { text: 'Gemessen daran war die Ordnung von 1919 schwach angelegt.', category: 'Urteil' },
        { text: 'Am Wiener Kongress nahm auch das besiegte Frankreich teil.', category: 'Befund' },
        { text: 'Unter diesem Gesichtspunkt halte ich die Ordnung von 1815 für klüger.', category: 'Urteil' },
      ],
      solution: 'Befunde: keine Mitverhandlung 1919, Teilnahme Frankreichs 1815; Maßstab: Mittragen durch Unterlegene; Urteile: 1919 schwach, 1815 klüger',
      explanation: 'Befunde lassen sich prüfen. Der Maßstab macht das Urteil nachvollziehbar und angreifbar: Wer etwa nach politischer Freiheit fragt, urteilt über die Ordnung von 1815 kritischer.',
    }),
  ],
  [
    'multi-grenzen',
    'Die Charta von 1945 verbietet die Androhung und Anwendung von Gewalt zwischen Staaten. Trotzdem gab es auch nach 1945 zahlreiche Kriege.',
    multi(
      'Warum haben die UN nach 1945 viele Kriege nicht verhindern können? Wähle alle Erklärungen, die zutreffen.',
      ['Ständige Mitglieder des Sicherheitsrats können Beschlüsse durch ihr Veto verhindern', 'Die Organisation hat keine eigene Armee und ist auf Truppen der Mitglieder angewiesen', 'Viele Konflikte verlaufen innerhalb von Staaten, deren innere Angelegenheiten geschützt sind'],
      ['Die Charta verbietet Gewalt erst, wenn der Sicherheitsrat sie im Einzelfall untersagt hat', 'Beschlüsse des Sicherheitsrats sind für die Mitgliedstaaten nur unverbindliche Ratschläge'],
      'Veto, fehlende eigene Truppen und der Schutz der inneren Angelegenheiten begrenzen die UN. Angriffskriege sind dagegen verboten, und Beschlüsse nach der Charta binden die Mitglieder.',
    ),
  ],
  [
    'map-ksze',
    'Die KSZE-Schlussakte von 1975 unterzeichneten die Staaten beider Blöcke, die USA, Kanada und auch blockfreie und neutrale Länder Europas. Sie wollten Regeln für das Zusammenleben trotz Systemgegensatz.',
    historyMap({
      mode: 'select',
      map: 'europa-1956',
      question: 'Die KSZE brachte 1975 auch Staaten an den Tisch, die weder der NATO noch dem Warschauer Pakt angehörten. Welche der wählbaren Länder auf der Europakarte gehörten damals dazu? Tippe alle an.',
      regions: ['schweden', 'finnland', 'norwegen', 'oesterreich', 'schweiz', 'jugoslawien', 'polen', 'italien', 'daenemark', 'rumaenien'],
      targets: ['schweden', 'finnland', 'oesterreich', 'schweiz', 'jugoslawien'],
      solution: 'Österreich, Schweiz, Schweden, Finnland, Jugoslawien',
      explanation: 'Neutrale und blockfreie Staaten vermittelten im KSZE-Prozess mehrfach zwischen Ost und West. Norwegen, Dänemark und Italien gehörten zur NATO, Polen und Rumänien zum Warschauer Pakt.',
    }),
  ],
  [
    'abschreckung',
    'Im Kalten Krieg verfügten beide Supermächte über Atomwaffen, mit denen sie einander auch nach einem Erstschlag treffen konnten. Krisen wie 1962 zeigten die Grenzen der Berechenbarkeit.',
    mc(
      'Zwischen den Atommächten kam es im Kalten Krieg zu keinem direkten Krieg. Welche Deutung berücksichtigt auch die Risiken der Abschreckung?',
      'Abschreckung hielt wohl mit vom Krieg ab, doch Krisen und Fehlalarme hätten sie scheitern lassen können.',
      [
        'Abschreckung sicherte den Frieden verlässlich, weil beide Seiten das Risiko stets beherrschten.',
        'Abschreckung spielte keine Rolle, weil keine der beiden Seiten an einem Konflikt Interesse hatte.',
        'Abschreckung verhinderte auch die Kriege außerhalb Europas, weil beide Mächte sie fürchteten.',
      ],
      'Dass etwas nicht eintrat, beweist die Ursache noch nicht. Abschreckung ist eine plausible Erklärung, sie schloss aber weder Irrtümer noch Stellvertreterkriege aus.',
    ),
  ],
  [
    'gap-begriff',
    'Nach zwei Weltkriegen sollte kein Staat seine Sicherheit allein oder nur mit wenigen Verbündeten suchen müssen. Die Mitglieder einer Organisation versprechen einander Beistand gegen einen Angreifer aus den eigenen Reihen.',
    write(
      'Wie heißt das Friedensprinzip, bei dem alle Mitglieder eines Systems gemeinsam gegen jedes Mitglied vorgehen, das ein anderes angreift?',
      ['kollektive Sicherheit', 'System kollektiver Sicherheit', 'kollektiven Sicherheit'],
      'Kollektive Sicherheit richtet sich nach innen: Sie soll Angreifer unter den Mitgliedern stoppen. Ein Verteidigungsbündnis richtet sich dagegen gegen Gegner von außen.',
    ),
    'strategien',
  ],
  [
    'verflechtung',
    'Vor 1914 handelten die europäischen Großmächte in großem Umfang miteinander und waren über Kredite verbunden. Dennoch kam es zum Krieg.',
    mc(
      'Befund: Deutschland und Großbritannien waren vor 1914 füreinander wichtige Handelspartner und führten dennoch Krieg. Was folgt daraus für die Friedensstrategie „Verflechtung“?',
      'Verflechtung erhöht die Kosten eines Krieges, schließt ihn aber nicht aus.',
      [
        'Verflechtung begünstigt Kriege, weil Konkurrenz um Märkte Staaten gegeneinander aufbringt.',
        'Verflechtung bleibt wirkungslos, weil Regierungen allein nach militärischer Stärke entscheiden.',
        'Verflechtung sichert den Frieden, sobald der Warenaustausch eine bestimmte Höhe erreicht.',
      ],
      'Ein Gegenbeispiel widerlegt die Behauptung einer Garantie, nicht aber jede Wirkung. Verflechtung wirkt stärker, wenn gemeinsame Regeln und Einrichtungen hinzukommen.',
    ),
    'strategien',
  ],
])
// ---------------------------------------------------------------------------
// 2 Kriegsursachen beider Weltkriege
// ---------------------------------------------------------------------------
const KRIEGSURSACHEN = topic('ursachen', 'Julikrise', [
  [
    'ebenen',
    'Historiker unterscheiden langfristige Bedingungen, mittelfristige Spannungen und den unmittelbaren Auslöser eines Krieges. Keine Ebene erklärt den Kriegsbeginn allein.',
    classify(
      'Erster Weltkrieg: Ordne jeden Faktor der Ebene der Erklärung zu.',
      ['längerfristig', 'Juli 1914'],
      [
        ['Wettrüsten zwischen den Großmächten, vor allem zur See', 0],
        ['Verfestigung zweier Mächtegruppen in Europa', 0],
        ['Nationalismus und Spannungen im Vielvölkerreich Österreich-Ungarn', 0],
        ['Österreich-Ungarn stellt Serbien ein Ultimatum', 1],
        ['Die deutsche Führung sichert Wien Unterstützung zu', 1],
        ['Russland ordnet die Generalmobilmachung an', 1],
      ],
      'Die längerfristigen Faktoren machten einen Krieg möglich. Die Entscheidungen der Julikrise machten aus der Möglichkeit den Krieg.',
    ),
    'ebenen',
  ],
  [
    'aktenfund',
    'Fritz Fischer stützte 1961 seine Deutung auf Akten der Reichsleitung, darunter Zielprogramme aus den ersten Kriegswochen. Gestritten wurde auch darüber, was solche Dokumente über die Zeit vor Kriegsbeginn aussagen.',
    mc(
      'Angenommen, in einem Archiv taucht ein neues Schriftstück auf. Welcher Fund würde Fritz Fischers These, die deutsche Führung habe schon vor 1914 nach der Weltmacht gegriffen, am stärksten stützen?',
      'Eine Denkschrift der Reichsleitung von 1913, die einen Krieg um die Vorherrschaft vorbereiten will.',
      [
        'Ein Brief eines Soldaten vom August 1914, der den Krieg als Verteidigung der Heimat versteht.',
        'Ein Befehl des Zaren zur Mobilmachung, der vor dem deutschen Ultimatum an Russland liegt.',
        'Eine Note aus Berlin vom Juli 1914, die eine Konferenz der Großmächte zur Vermittlung fordert.',
      ],
      'Für eine These über Absichten vor Kriegsbeginn zählen vor allem Zeugnisse der Verantwortlichen aus der Zeit davor. Ein Programm, das erst im Krieg entsteht, lässt offen, ob es schon der Grund für den Krieg war.',
    ),
    'schuldfrage',
  ],
  [
    'blankoscheck',
    'Der österreichisch-ungarische Botschafter berichtete am 5. Juli 1914 aus Berlin nach Wien, was Kaiser Wilhelm II. ihm nach dem Attentat von Sarajevo gesagt hatte.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen belegen, dass Deutschland Österreich-Ungarn auch für den Fall eines Krieges mit Russland Rückhalt versprach und zum raschen Handeln riet?',
      source: original('Botschafter Ladislaus Graf von Szögyény-Marich', 'Telegramm Nr. 237 an Außenminister Berchtold (Auszüge)', 1914, 'GHDI, Dokument 800'),
      statement: 'Berlin stellte sich hinter Wien, nahm das Risiko eines Krieges mit Russland in Kauf und drängte auf Tempo.',
      segments: [
        { text: 'In meiner Gegenwart las Kaiser mit grösster Aufmerksamkeit beide Schriftstücke.' },
        { text: 'Nach seiner (Kaiser Wilhelms) Meinung muss aber mit dieser Aktion nicht zugewartet werden.', evidence: true },
        { text: 'Russlands Haltung werde jedenfalls feindselig sein, doch sei er hierauf schon seit Jahren vorbereitet, und sollte es sogar zu einem Krieg zwischen Oesterreich-Ungarn und Russland kommen, so könnten wir davon überzeugt sein, dass Deutschland in gewohnter Bundestreue an unserer Seite stehen werde.', evidence: true },
        { text: 'Russland sei übrigens, wie die Dinge heute stünden, noch keineswegs kriegsbereit und werde es sich gewiss noch sehr überlegen, an die Waffen zu appellieren.' },
        { text: 'Was Rumänien betreffe, so werde er dafür sorgen, dass König Carol und seine Ratgeber sich korrekt verhalten werden.' },
      ],
      solution: '„nicht zugewartet werden“ und die Zusage der Bundestreue auch bei einem Krieg mit Russland',
      explanation: 'Die Zusage wird oft „Blankoscheck“ genannt, weil Berlin Wien freie Hand ließ. Sie zeigt eine bewusste Risikobereitschaft; sie belegt allein noch nicht, dass Berlin den großen Krieg von Anfang an wollte.',
    }),
    'blanko',
  ],
  [
    'fischer-clark',
    'Über die Verantwortung für 1914 wird seit Jahrzehnten gestritten. 1961 erschien Fritz Fischers Buch „Griff nach der Weltmacht“, 2012 Christopher Clarks „The Sleepwalkers“, deutsch „Die Schlafwandler“.',
    match(
      'Ordne jeder Deutung der Kriegsschuldfrage ihren Kern zu.',
      [
        ['Versailler Vertrag 1919, Artikel 231', 'Deutschland und seine Verbündeten sind als Urheber für die Schäden verantwortlich'],
        ['Fritz Fischer 1961', 'Die deutsche Führung strebte nach der Weltmacht und trägt maßgebliche Verantwortung'],
        ['Christopher Clark 2012', 'Entscheider in mehreren Hauptstädten führten Europa gemeinsam in die Katastrophe'],
      ],
      'Allein das Attentat machte den Weltkrieg zwangsläufig, kein Regierender hatte eine Wahl',
      'Die Positionen unterscheiden sich darin, wie sie die Verantwortung verteilen. Fischer löste in der Bundesrepublik eine heftige Kontroverse aus; Clarks Buch belebte die Debatte vor 2014 neu.',
    ),
    'schuldfrage',
  ],
  [
    'clark-urteil',
    'Ein Forschungsurteil kann die Gewichte verschieben, ohne frühere Befunde zu widerlegen. Deshalb muss man prüfen, was eine Deutung behauptet und was nicht.',
    mc(
      'Christopher Clark beschreibt 2012 die Entscheider von 1914 als „Schlafwandler“ in mehreren Hauptstädten. Welche Schlussfolgerung ist damit NICHT gedeckt?',
      'Die deutsche Regierung hatte an der Eskalation der Julikrise keinerlei Anteil.',
      [
        'Auch Entscheidungen in Wien, Petersburg, Paris und London gehören zur Erklärung.',
        'Keiner der Beteiligten überblickte die Folgen seiner Schritte vollständig.',
        'Der Krieg war nicht unvermeidlich, sondern ging aus Entscheidungen hervor.',
      ],
      'Die Verteilung der Verantwortung auf mehrere Mächte bedeutet nicht, dass eine Regierung ohne Anteil blieb. Die Zusage an Wien bleibt ein Befund, den jede Deutung einordnen muss.',
    ),
    'schuldfrage',
  ],
  [
    'hossbach',
    'Am 5. November 1937 erläuterte Hitler vor der Spitze von Wehrmacht und Außenministerium seine Ziele. Oberst Friedrich Hoßbach hielt die Besprechung einige Tage später in einer Niederschrift fest.',
    source({
      mode: 'text',
      question: 'Analysiere die Niederschrift über Hitlers Ausführungen vom November 1937: Welche Sätze nennen das Ziel, welche das Mittel, welche den Zeitrahmen?',
      source: original('Oberst Friedrich Hoßbach', 'Niederschrift über die Besprechung in der Reichskanzlei am 5. November 1937 (Auszüge)', 1937, 'Nürnberger Dokument 386-PS; nachträgliche Niederschrift, kein Wortprotokoll'),
      categories: ['Ziel', 'Mittel', 'Zeitrahmen'],
      segments: [
        { text: 'Die einzige, uns vielleicht traumhaft erscheinende Abhilfe läge in der Gewinnung eines größeren Lebensraumes, […].', category: 'Ziel' },
        { text: 'Zur Lösung der deutschen Frage könne es nur den Weg der Gewalt geben, dieser niemals risikolos sein.', category: 'Mittel' },
        { text: 'Sollte der Führer noch am Leben sein, so sei es sein unabänderlicher Entschluß, spätestens 1943/45 die deutsche Raumfrage zu lösen.', category: 'Zeitrahmen' },
        { text: '[…] so könne der hierfür notwendige Raum nur in Europa gesucht werden, nicht aber ausgehend von liberalistisch-kapitalistischen Auffassungen in der Ausbeutung von Kolonien.', category: 'Ziel' },
        { text: 'Die Entwicklung großer Weltgebilde gehe nun einmal langsam vor sich, […].' },
        { text: '[…] müsse in jedem Fall einer kriegerischen Verwicklung unser 1. Ziel sein, die Tschechei und gleichzeitig Österreich niederzuwerfen, […].', category: 'Ziel' },
      ],
      solution: 'Ziel: Lebensraum in Europa, Österreich und Tschechoslowakei niederwerfen; Mittel: Gewalt; Zeit: spätestens 1943/45',
      explanation: 'Die Niederschrift belegt, dass Hitler Gewalt zur Eroberung von Raum bereits 1937 ankündigte. Als nachträgliche Aufzeichnung ist sie kein Wortprotokoll, ihr Kern wird aber durch die spätere Politik gestützt.',
    }),
    'hossbach',
  ],
  [
    'hossbach-kritik',
    'Die Hoßbach-Niederschrift entstand einige Tage nach der Besprechung. Überliefert ist sie zudem nur durch spätere Abschriften, die im Nürnberger Prozess vorgelegt wurden.',
    mc(
      'Die Hoßbach-Niederschrift zur Besprechung von 1937 entstand nachträglich und ist nur in Abschrift überliefert. Wie sollte man mit ihr umgehen?',
      'Als wichtigen Beleg nutzen, den Wortlaut vorsichtig behandeln und mit anderem abgleichen.',
      [
        'Als wertlos verwerfen, weil eine nachträgliche Aufzeichnung über Absichten nichts belegt.',
        'Als wörtliche Mitschrift lesen, weil ein Offizier sie mit Sorgfalt verfasst hat.',
        'Als Fälschung der Anklage behandeln, weil sie erst im Prozess bekannt wurde.',
      ],
      'Quellenkritik heißt nicht Verwerfen: Entstehungszeit und Überlieferung begrenzen die Aussage über den Wortlaut, nicht aber jeden Erkenntniswert.',
    ),
    'hossbach',
  ],
  [
    'vergleich-kriege',
    'Beide Weltkriege haben eigene Vorgeschichten. Ein Vergleich fragt, wie zielgerichtet eine Führung auf den Krieg hinarbeitete und wie viele Regierungen die Eskalation trugen.',
    classify(
      'Vergleiche die Kriegsausbrüche: Trifft der Befund vor allem auf 1914 oder auf 1939 zu?',
      ['1914', '1939'],
      [
        ['Die Verantwortung mehrerer Regierungen wird bis heute kontrovers gewichtet', 0],
        ['Russland, Frankreich und Großbritannien treten binnen weniger Tage auf dieselbe Seite', 0],
        ['Eine Führung plant einen Eroberungskrieg um „Lebensraum“', 1],
        ['Ein geheimes Zusatzabkommen teilt Ostmitteleuropa vorab in Einflusszonen', 1],
        ['Die Hauptverantwortung der deutschen Führung ist in der Forschung Konsens', 1],
        ['Ein Attentat auf einen Thronfolger löst die Krise aus', 0],
      ],
      '1914 ist die Verteilung der Verantwortung umstritten. 1939 begann die deutsche Führung den Krieg mit dem Überfall auf Polen planvoll.',
    ),
  ],
  [
    'weg-1939',
    'Die Jahre vor 1939 waren durch eine Folge deutscher Vertragsbrüche und Expansionsschritte geprägt. Die Reaktionen der anderen Mächte beeinflussten, was als Nächstes gewagt wurde.',
    cause(
      'Verbinde jeden Schritt auf dem Weg zum Krieg von 1939 mit seiner Wirkung.',
      [
        ['Truppen rücken 1936 ins entmilitarisierte Rheinland ein, ohne Gegenwehr', 'Die Führung sieht sich im Wagnis bestätigt, weil die Westmächte nicht eingreifen'],
        ['Im März 1939 besetzt die Wehrmacht Prag', 'London gibt Polen eine Garantie, die Beschwichtigungspolitik endet'],
        ['Deutschland und die Sowjetunion schließen im August 1939 einen Pakt', 'Ein Angriff auf Polen droht nicht mehr, einen Krieg mit der Sowjetunion auszulösen'],
      ],
      'Jeder Schritt veränderte die Bedingungen für den nächsten. Die Entscheidung zum Angriff auf Polen traf dennoch die deutsche Führung.',
    ),
  ],
  [
    'span-dreissiger',
    'Der Zweite Weltkrieg hatte in Europa, Asien und Afrika verschiedene Anfänge. Japan, Italien und Deutschland griffen in den 1930er-Jahren nacheinander andere Länder an.',
    timeline({
      mode: 'place',
      question: 'Lege vier Angriffe auf dem Weg in den Zweiten Weltkrieg auf den Zeitstrahl.',
      axis: { min: 1928, max: 1942, step: 1, tickStep: 2 },
      events: [
        { label: 'Japan besetzt die Mandschurei', year: 1931, tolerance: 0 },
        { label: 'Italien überfällt Abessinien', year: 1935, tolerance: 0 },
        { label: 'Japan beginnt den Krieg gegen China', year: 1937, tolerance: 0 },
        { label: 'Deutschland überfällt Polen', year: 1939, tolerance: 0 },
      ],
      solution: '1931 Mandschurei, 1935 Abessinien, 1937 China, 1939 Polen',
      explanation: 'Die Angriffe zeigten, dass der Völkerbund Aggressionen nicht aufhielt. Die Weltkriegsdimension entstand aus mehreren Kriegsschauplätzen, die sich bis 1941 verbanden.',
    }),
    'angriffe',
  ],
  [
    'anlass-ursache',
    'Ein Anlass setzt ein Geschehen in Gang, eine Ursache erklärt, warum es diese Folgen haben konnte. Die Unterscheidung schützt vor zu einfachen Erklärungen.',
    mc(
      'Warum gilt das Attentat von Sarajevo als Anlass, aber nicht als hinreichende Ursache des Ersten Weltkriegs?',
      'Erst Spannungen, Bündnisse und Regierungsentscheidungen machten aus der Tat einen Weltkrieg.',
      [
        'Die serbische Regierung hatte die Tat selbst befohlen, der Krieg war damit bereits erklärt.',
        'Der Krieg war in allen Hauptstädten Jahre vorher beschlossen und brauchte keinen Vorwand.',
        'Die Bündnisverträge schrieben nach einem Attentat den Kriegseintritt aller Partner vor.',
      ],
      'Derselbe Anlass hätte in einer anderen Lage diplomatisch beigelegt werden können. Die Erklärung muss deshalb zeigen, warum das 1914 nicht gelang.',
    ),
  ],
  [
    'multi-faktoren',
    'Die militärischen Planungen vor 1914 engten den Spielraum der Diplomatie ein. Zugleich blieben Regierungen für ihre Befehle verantwortlich.',
    multi(
      'Welche Umstände verschärften die Julikrise 1914? Wähle alle zutreffenden.',
      ['Der deutsche Kriegsplan sah einen raschen Angriff über Belgien vor', 'Mobilmachungen erzeugten auf der Gegenseite Zeitdruck', 'Wien wollte Serbien militärisch treffen und nicht nur verhandeln'],
      ['Die Großmächte hatten sich im Völkerbund zur Schlichtung verpflichtet', 'Die britische Regierung hatte Wien vorab Unterstützung gegen Serbien zugesagt'],
      'Kriegspläne, Mobilmachungen und der Wille zum Schlag gegen Serbien verkürzten die Zeit für Vermittlung. Einen Völkerbund gab es 1914 noch nicht.',
    ),
  ],
  [
    'erfunden',
    'Erklärungen für Kriege unterscheiden sich danach, ob sie Strukturen, Akteure oder Zufälle betonen. Gute Erklärungen verbinden diese Zugänge und belegen sie.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Schülerthesen zum Kriegsausbruch 1914: Welche erklären mit Strukturen, welche mit Entscheidungen von Akteuren?',
      source: example('Thesenpapier eines Kurses zum Sommer 1914'),
      categories: ['Strukturen', 'Entscheidungen'],
      segments: [
        { text: 'Zwei starre Mächtegruppen ließen jeden Konflikt zu einem europäischen werden.', category: 'Strukturen' },
        { text: 'Die Regierung in Wien entschied sich, Serbien Bedingungen zu stellen, die kaum annehmbar waren.', category: 'Entscheidungen' },
        { text: 'Das Wettrüsten hatte das Misstrauen über Jahre wachsen lassen.', category: 'Strukturen' },
        { text: 'Der Kaiser und der Reichskanzler sagten Österreich-Ungarn ihre Hilfe zu.', category: 'Entscheidungen' },
        { text: 'Im Sommer 1914 endete der österreichisch-ungarische Thronfolger durch ein Attentat.' },
        { text: 'Der Zar befahl die Mobilmachung des ganzen Heeres.', category: 'Entscheidungen' },
      ],
      solution: 'Strukturen: Mächtegruppen, Wettrüsten; Entscheidungen: Wien, Zusage Berlins, Mobilmachungsbefehl',
      explanation: 'Strukturen erklären, warum die Krise gefährlich war; Entscheidungen erklären, warum sie nicht beigelegt wurde. Beides zusammen ergibt ein begründetes Urteil.',
    }),
  ],
  [
    'praeventiv',
    'Militärs und Politiker begründeten Kriegsentscheidungen mitunter damit, dass die eigene Lage sich verschlechtere. Die Forschung prüft bei 1914, welches Gewicht solche Überlegungen hatten.',
    write(
      'Eine Regierung beginnt einen Krieg, weil sie glaubt, der Gegner werde in einigen Jahren zu stark sein. Wie nennt man einen solchen Krieg?',
      ['Präventivkrieg', 'ein Präventivkrieg', 'Präventivkriege', 'vorbeugender Krieg'],
      'Ein Präventivkrieg soll einer künftigen Bedrohung zuvorkommen. Davon unterscheidet man den Präemptivschlag gegen einen unmittelbar bevorstehenden Angriff.',
    ),
    'praeventiv',
  ],
  [
    'map-1914',
    'Im Sommer 1914 standen sich Mittelmächte und Entente gegenüber. Italien war mit Deutschland und Österreich-Ungarn verbündet, erklärte sich aber zunächst neutral.',
    historyMap({
      mode: 'color',
      map: 'europa-1914',
      question: 'Europa im August 1914: Färbe Italien, Rumänien, Serbien und Belgien danach, ob sie zunächst neutral blieben oder sofort im Krieg waren.',
      categories: ['zunächst neutral', 'sofort im Krieg'],
      regions: ['italien', 'rumaenien', 'serbien', 'belgien', 'schweiz', 'spanien', 'schweden', 'daenemark'],
      answers: { 'zunächst neutral': ['italien', 'rumaenien'], 'sofort im Krieg': ['serbien', 'belgien'] },
      names: true,
      solution: 'Italien und Rumänien blieben zunächst neutral; Serbien und Belgien waren sofort im Krieg.',
      explanation: 'Italien sah im Angriff auf Serbien keinen Verteidigungsfall, auch Rumänien wartete ab. Beide traten später an der Seite der Entente in den Krieg ein. Bündnisse wirkten also nicht automatisch.',
    }),
    'buendnisse',
  ],
])
// ---------------------------------------------------------------------------
// 3 Friedensordnungen: 1815, 1919, 1945, 1990 im Vergleich
// ---------------------------------------------------------------------------
const ORDNUNGEN = topic('ordnungen', 'Friedensvertrag', [
  [
    'zeitstrahl',
    'Nach Napoleon, nach den beiden Weltkriegen und am Ende des Kalten Krieges wurden die Verhältnisse in Europa neu geregelt. Die Regelungen hatten unterschiedliche Formen und Reichweiten.',
    timeline({
      mode: 'place',
      question: 'Lege vier Friedensregelungen auf den Zeitstrahl.',
      axis: { min: 1800, max: 2000, step: 1, tickStep: 50 },
      events: [
        { label: 'Schlussakte des Wiener Kongresses', year: 1815, tolerance: 5 },
        { label: 'Vertrag von Versailles', year: 1919, tolerance: 5 },
        { label: 'Potsdamer Konferenz', year: 1945, tolerance: 5 },
        { label: 'Zwei-plus-Vier-Vertrag', year: 1990, tolerance: 5 },
      ],
      solution: '1815 Wien, 1919 Versailles, 1945 Potsdam, 1990 Zwei-plus-Vier',
      explanation: 'Wien und Versailles schlossen Kriege durch Verträge ab. In Potsdam einigten sich Siegermächte vorläufig, die abschließende Regelung für Deutschland folgte erst 1990.',
    }),
  ],
  [
    'wilson',
    'Der amerikanische Präsident Woodrow Wilson stellte im Januar 1918 vor dem Kongress vierzehn Punkte für einen Frieden vor. Viele Menschen in Europa verbanden damit große Hoffnungen.',
    source({
      mode: 'text',
      question: 'Analysiere Auszüge aus Wilsons Vierzehn Punkten: Welche Forderungen betreffen Regeln für alle Staaten, welche eine bestimmte Gebietsfrage?',
      source: { author: 'Präsident Woodrow Wilson', title: 'Rede vor dem US-Kongress (Vierzehn Punkte, Auszüge, eigene Übersetzung)', year: 1918, reference: 'Rede vom 8. Januar 1918', kind: 'translation' },
      categories: ['allgemeine Regel', 'Gebietsfrage'],
      segments: [
        { text: 'Offene, öffentlich zustande gekommene Friedensverträge; danach soll es keine geheimen internationalen Abmachungen irgendwelcher Art mehr geben.', category: 'allgemeine Regel' },
        { text: 'Belgien muss, darin wird die ganze Welt übereinstimmen, geräumt und wiederhergestellt werden, […].', category: 'Gebietsfrage' },
        { text: 'Es sollte ein unabhängiger polnischer Staat errichtet werden, […] dem ein freier und sicherer Zugang zum Meer zugesichert werden sollte, […].', category: 'Gebietsfrage' },
        { text: '[…] Ein allgemeiner Verband der Nationen muss gebildet werden […], um großen und kleinen Staaten gleichermaßen gegenseitige Garantien für politische Unabhängigkeit und territoriale Unversehrtheit zu gewähren.', category: 'allgemeine Regel' },
      ],
      solution: 'Regeln: offene Verträge, Verband der Nationen; Gebietsfragen: Belgien, Polen',
      explanation: 'Wilson verband allgemeine Grundsätze mit konkreten Gebietsregelungen. Manche Grundsätze gerieten 1919 mit den Sicherheitsinteressen der Sieger in Konflikt.',
    }),
    'wilson',
  ],
  [
    'potsdam',
    'Auf der Konferenz von Potsdam berieten im Sommer 1945 die Regierungschefs der USA, Großbritanniens und der Sowjetunion über das besiegte Deutschland. Frankreich nahm nicht teil.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass die Siegermächte Deutschland nicht nur bestrafen, sondern auch auf eine spätere Rückkehr in die Staatengemeinschaft ausrichten wollten?',
      source: { ...original('Regierungschefs der USA, Großbritanniens und der Sowjetunion', 'Potsdamer Abkommen, politische Grundsätze (Auszüge)', 1945, 'Amtsblatt des Kontrollrats, Ergänzungsblatt Nr. 1'), kind: 'translation' },
      statement: 'Ziel war auch eine demokratische und friedliche Zukunft Deutschlands unter den Völkern.',
      segments: [
        { text: 'Der deutsche Militarismus und Nazismus werden ausgerottet, […].' },
        { text: 'Es ist nicht die Absicht der Alliierten, das deutsche Volk zu vernichten oder zu versklaven.', evidence: true },
        { text: 'Die Alliierten wollen dem deutschen Volk die Möglichkeit geben, sich darauf vorzubereiten, sein Leben auf einer demokratischen und friedlichen Grundlage von neuem wiederaufzubauen.', evidence: true },
        { text: 'Mit dem Ziele der Vernichtung des deutschen Kriegspotentials ist die Produktion von Waffen, Kriegsausrüstung und Kriegsmitteln, […] zu verbieten und zu unterbinden.' },
        { text: 'Kriegsverbrecher und alle diejenigen, die an der Planung oder Verwirklichung nazistischer Maßnahmen, die Greuel oder Kriegsverbrechen nach sich zogen oder als Ergebnis hatten, teilgenommen haben, sind zu verhaften und dem Gericht zu übergeben.' },
      ],
      solution: 'Keine Vernichtung oder Versklavung; Wiederaufbau auf demokratischer und friedlicher Grundlage',
      explanation: 'Abrüstung und Strafverfolgung richten sich gegen die alte Ordnung. Die Zusage eines demokratischen Neubeginns eröffnet eine Perspektive, deren Auslegung Ost und West bald trennte.',
    }),
    'potsdam',
  ],
  [
    'zweiplusvier',
    'Im September 1990 unterzeichneten die beiden deutschen Staaten und die vier Siegermächte in Moskau den Zwei-plus-Vier-Vertrag. Er regelte die äußeren Fragen der deutschen Einheit.',
    source({
      mode: 'text',
      question: 'Analysiere den Zwei-plus-Vier-Vertrag: Welche Bestimmungen legen das Gebiet fest, welche binden das vereinte Deutschland an eine friedliche Politik?',
      source: original('Beide deutsche Staaten und die vier Mächte', 'Vertrag über die abschließende Regelung in bezug auf Deutschland, Art. 1 und 2 (Auszüge)', 1990, 'BGBl. 1990 II S. 1317'),
      categories: ['Gebiet und Grenzen', 'Friedenspflicht'],
      segments: [
        { text: 'Das vereinte Deutschland wird die Gebiete der Bundesrepublik Deutschland, der Deutschen Demokratischen Republik und ganz Berlins umfassen.', category: 'Gebiet und Grenzen' },
        { text: 'Die Bestätigung des endgültigen Charakters der Grenzen des vereinten Deutschland ist ein wesentlicher Bestandteil der Friedensordnung in Europa.', category: 'Gebiet und Grenzen' },
        { text: '[…] daß von deutschem Boden nur Frieden ausgehen wird.', category: 'Friedenspflicht' },
        { text: '[…] das vereinte Deutschland keine seiner Waffen jemals einsetzen wird, es sei denn in Übereinstimmung mit seiner Verfassung und der Charta der Vereinten Nationen.', category: 'Friedenspflicht' },
      ],
      solution: 'Gebiet: Umfang, endgültige Grenzen; Friedenspflicht: nur Frieden, Waffen nur nach Verfassung und UN-Charta',
      explanation: 'Grenzen und Friedenspflicht hängen zusammen: Ohne Verzicht auf Gebietsansprüche hätten die Nachbarn der Einheit kaum zugestimmt.',
    }),
    'zweiplusvier',
  ],
  [
    'mitverhandeln',
    'Friedensordnungen unterscheiden sich darin, ob die Unterlegenen am Verhandlungstisch sitzen. 1815 verhandelte Frankreich mit, 1919 wurde der deutschen Delegation ein fertiger Entwurf vorgelegt.',
    mc(
      'Frankreich verhandelte 1815 in Wien mit, Deutschland 1919 nicht. Welches Urteil über die Bedeutung dieses Unterschieds ist angemessen?',
      'Die Teilnahme erleichtert, eine Ordnung mitzutragen, garantiert aber ihre Dauer nicht.',
      [
        'Die Teilnahme sichert die Dauer, weil Beteiligte später keine Änderungen verlangen können.',
        'Die Teilnahme ist nebensächlich, weil über den Frieden die Höhe der Zahlungen entscheidet.',
        'Die Teilnahme erschwert jede Ordnung, weil Verlierer am Tisch die Sieger gegeneinander ausspielen.',
      ],
      'Einbindung erhöht die Chance auf Zustimmung. Ob eine Ordnung hält, hängt außerdem von Machtverhältnissen, Institutionen und dem Willen der Beteiligten ab.',
    ),
    'einbindung',
  ],
  [
    'vergleich-kriterien',
    'Ordnungen lassen sich an der Behandlung der Verlierer, an den Sicherungen und an der Zustimmung vergleichen. Die Kriterien zeigen verschiedene Ansätze.',
    classify(
      'Europa und Deutschland wurden 1815, 1919 und 1990 neu geordnet. Zu welcher dieser Regelungen gehört das Merkmal?',
      ['Wien 1815', 'Versailles 1919', 'Zwei-plus-Vier 1990'],
      [
        ['Gleichgewicht der fünf Großmächte mit Frankreich als Teil davon', 0],
        ['Monarchische Ordnung gegen revolutionäre Bewegungen gesichert', 0],
        ['Entmilitarisierte Zone, Reparationen und eine Höchststärke des Heeres', 1],
        ['Ein neuer Völkerbund, dem die USA trotz Wilsons Einsatz nicht beitraten', 1],
        ['Volle Souveränität und endgültige Grenzen mit Zustimmung beider deutscher Staaten', 2],
        ['Verzicht auf atomare, biologische und chemische Waffen wird bekräftigt', 2],
      ],
      'Wien setzte auf Gleichgewicht und Monarchie, Versailles auf Begrenzung des Verlierers und eine neue Organisation, 1990 auf Zustimmung aller Beteiligten und verbindliche Zusagen.',
    ),
  ],
  [
    'westgrenze',
    'Das Potsdamer Abkommen stellte 1945 deutsche Gebiete östlich von Oder und Neiße unter polnische Verwaltung. Über ihren völkerrechtlichen Status wurde jahrzehntelang gestritten.',
    mc(
      'Der Zwei-plus-Vier-Vertrag nennt 1990 die Grenzen des vereinten Deutschland endgültig. Was hatte das Potsdamer Abkommen von 1945 über die Westgrenze Polens festgelegt?',
      'Die endgültige Festlegung der Grenze sollte bis zu einer Friedensregelung zurückgestellt werden.',
      [
        'Die Grenze an Oder und Neiße wurde von den drei Mächten sofort als endgültig anerkannt.',
        'Die Bevölkerung der Gebiete sollte in Abstimmungen über den Verlauf der Grenze entscheiden.',
        'Die Gebiete sollten bis zu einem Vertrag ein Teil der sowjetischen Besatzungszone bleiben.',
      ],
      'Potsdam schuf eine vorläufige Lage, die faktisch dauerhaft wurde. Völkerrechtlich endgültig bestätigte das vereinte Deutschland die Grenze zu Polen erst 1990.',
    ),
    'potsdam',
  ],
  [
    'dauer-vergleich',
    'Die Ordnung von 1815 hielt einen allgemeinen europäischen Krieg lange fern, die von 1919 zerbrach nach zwei Jahrzehnten. Die Dauer allein erklärt jedoch nicht, wie gerecht eine Ordnung war.',
    mc(
      'Die Ordnung von 1815 verhinderte lange einen allgemeinen Krieg, unterdrückte aber nationale und liberale Forderungen. Wie lautet ein begründetes Urteil nach zwei Maßstäben?',
      'Sie war stabil im Blick auf Krieg, schwach im Blick auf Freiheit und Selbstbestimmung.',
      [
        'Sie war gerecht, weil eine Ordnung, die lange Krieg verhindert, auch die Freiheit schützt.',
        'Sie war gescheitert, weil es nach 1815 in Europa weiterhin Aufstände und Kriege gab.',
        'Sie war instabil, weil sich die Großmächte nach 1815 auf keine Grundsätze einigen konnten.',
      ],
      'Ein Werturteil legt den Maßstab offen. Stabilität und Freiheit sind verschiedene Maßstäbe und können zu unterschiedlichen Ergebnissen führen.',
    ),
  ],
  [
    'folgen-1919',
    'Der Versailler Vertrag wurde in Deutschland über fast alle Parteien hinweg abgelehnt. Seine Folgen entfalteten sich erst im Zusammenspiel mit der Politik der folgenden Jahre.',
    cause(
      'Verbinde jede Regelung oder Lage von 1919 mit ihrer Wirkung.',
      [
        ['Der Vertrag wird ohne Verhandlung vorgelegt', 'Deutsche Parteien sprechen von einem „Diktat“'],
        ['Die USA ratifizieren den Vertrag nicht', 'Dem Völkerbund fehlt die stärkste neue Macht'],
        ['Neue Staaten entstehen mit großen Minderheiten', 'Grenzfragen bleiben ein Konfliktherd der Zwischenkriegszeit'],
        ['Die Revision wird zum Ziel vieler Regierungen', 'Verständigung wie in Locarno bleibt innenpolitisch umstritten'],
      ],
      'Die Wirkungen erklären, warum die Ordnung brüchig blieb. Sie führten nicht zwangsläufig zum Krieg, wie die Jahre nach 1925 zeigen.',
    ),
  ],
  [
    'sort-1945',
    'Zwischen dem Kriegsende 1945 und der Einheit 1990 gab es mehrere Schritte, die die Nachkriegsordnung in Europa prägten und veränderten. Manche Schritte wurden erst möglich, als sich das Verhältnis zwischen Ost und West entspannte.',
    sort(
      'Ordne die Schritte zur Ordnung in und um Deutschland nach der Zeit (früheste zuerst).',
      [
        'Die Siegermächte beraten in Potsdam über das besiegte Land',
        'Zwei deutsche Staaten entstehen mit eigenen Verfassungen',
        'Die Bundesrepublik schließt Verträge mit Moskau und Warschau',
        'In Helsinki werden Grundsätze für ganz Europa unterzeichnet',
        'Die vier Mächte geben ihre Rechte in Bezug auf Deutschland auf',
      ],
      '1945 Potsdam, 1949 doppelte Staatsgründung, 1970 Ostverträge, 1975 KSZE, 1990 Zwei-plus-Vier.',
    ),
  ],
  [
    'multi-1990',
    'Der Zwei-plus-Vier-Vertrag wird oft als Ersatz für einen Friedensvertrag bezeichnet. Er entstand ohne Krieg unmittelbar davor und mit Zustimmung aller Vertragsparteien.',
    multi(
      'Was unterscheidet die Regelung von 1990 von der Ordnung von 1919? Wähle alle zutreffenden.',
      ['Deutschland saß als Vertragspartner am Verhandlungstisch', 'Die Grenzen wurden im Einvernehmen mit den Nachbarn bestätigt', 'Deutschland sagte freiwillig Obergrenzen für seine Streitkräfte zu'],
      ['Deutschland wurde in einem Artikel die alleinige Schuld am Krieg zugeschrieben', 'Die Siegermächte behielten ihre Rechte über Deutschland ohne Befristung'],
      '1990 wurde verhandelt statt diktiert. Die Truppenstärke von 370 000 war eine zugesagte Obergrenze, die vier Mächte gaben ihre Rechte auf.',
    ),
    'zweiplusvier',
  ],
  [
    'gap-reparationen',
    'Ein Vertrag kann einen Verlierer zu Zahlungen und Sachleistungen verpflichten. Nach dem Ersten Weltkrieg wurde über deren Höhe jahrelang gestritten.',
    write(
      'Wie nennt man die Geld- und Sachleistungen, die Deutschland nach 1919 als Ausgleich für Kriegsschäden erbringen sollte?',
      ['Reparationen', 'Reparationszahlungen', 'Reparation', 'Reparationsleistungen'],
      'Die Reparationen belasteten die Außenpolitik der Weimarer Republik. Ihre Höhe wurde 1921 festgesetzt und später mehrfach neu geregelt.',
    ),
  ],
  [
    'erfunden-urteil',
    'Ein Urteil über eine Friedensordnung sollte zwischen den Absichten der Beteiligten, den Regelungen und den späteren Folgen unterscheiden. Wer diese drei Ebenen trennt, vermeidet Fehlschlüsse vom Ergebnis auf den Plan.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Sätze eines Referats: Welche beschreiben eine Absicht, welche eine Regelung, welche eine spätere Folge?',
      source: example('Sätze aus einem Referat über Versailles'),
      categories: ['Absicht', 'Regelung', 'spätere Folge'],
      segments: [
        { text: 'Frankreich wollte vor einem erneuten deutschen Angriff geschützt sein.', category: 'Absicht' },
        { text: 'Das deutsche Heer durfte höchstens 100 000 Mann umfassen.', category: 'Regelung' },
        { text: 'In den folgenden Jahren nutzten Republikfeinde den Vertrag für ihre Agitation.', category: 'spätere Folge' },
        { text: 'Wilson wollte künftige Streitfälle in einem Völkerbund beilegen.', category: 'Absicht' },
        { text: 'Das linke Rheinufer wurde auf Zeit besetzt.', category: 'Regelung' },
      ],
      solution: 'Absichten: Schutz Frankreichs, Wilsons Völkerbund; Regelungen: 100 000-Mann-Heer, Rheinlandbesetzung; Folge: Agitation',
      explanation: 'Die Unterscheidung verhindert, Folgen rückwirkend als Absicht zu deuten. Niemand schloss 1919 einen Vertrag, um 1939 einen Krieg auszulösen.',
    }),
  ],
  [
    'verlierer-umgang',
    'Nach 1945 wurde Deutschland zunächst besetzt und später in zwei Bündnisse eingegliedert. Nach 1919 blieb es ein eigener Staat unter Auflagen.',
    classify(
      'Umgang mit dem besiegten Deutschland: Trifft das Merkmal auf die Zeit nach 1919 oder nach 1945 zu?',
      ['nach 1919', 'nach 1945'],
      [
        ['Eine deutsche Regierung besteht weiter und unterzeichnet den Vertrag', 0],
        ['Die Siegermächte übernehmen selbst die oberste Regierungsgewalt', 1],
        ['Das Heer bleibt bestehen, wird aber stark begrenzt', 0],
        ['Die Streitkräfte werden zunächst vollständig aufgelöst', 1],
        ['Besetzt werden vor allem Gebiete am Rhein', 0],
        ['Das ganze Land wird in Besatzungszonen geteilt', 1],
      ],
      '1919 wurde ein fortbestehender Staat begrenzt, 1945 übernahmen die Sieger die Gewalt. Daraus ergaben sich ganz verschiedene Möglichkeiten, Staat und Gesellschaft umzubauen.',
    ),
  ],
  [
    'sicherheitsfrage',
    'Frankreich war innerhalb weniger Jahrzehnte zweimal von deutschen Armeen angegriffen worden. Auf den Friedenskonferenzen verlangte es Sicherheiten.',
    cause(
      'Verbinde jedes Sicherheitsbedürfnis mit der Antwort, die die jeweilige Ordnung darauf gab.',
      [
        ['1815: Die Nachbarn fürchten eine neue französische Expansion', 'Gestärkte Staaten an Frankreichs Grenzen und ein Bündnis der Großmächte'],
        ['1919: Frankreich fürchtet einen erneuten deutschen Angriff', 'Entmilitarisierung des Rheinlands und ein begrenztes deutsches Heer'],
        ['1990: Die Nachbarn sorgen sich vor einem größeren Deutschland', 'Grenzbestätigung, Truppenobergrenze und Verzicht auf Atomwaffen'],
      ],
      'Jede Ordnung beantwortete eine Sorge ihrer Zeit. 1990 beruhten die Zusagen auf Vertragsverhandlungen und auf der Einbindung in gemeinsame Organisationen.',
    ),
  ],
])
// ---------------------------------------------------------------------------
// 4 Kollektive Sicherheit: Völkerbund und Appeasement 1919–1939
// ---------------------------------------------------------------------------
const KOLLEKTIV = topic('kollektiv', 'Völkerbund', [
  [
    'organe',
    'Der Völkerbund nahm 1920 in Genf seine Arbeit auf. Seine Satzung war Teil des Versailler Vertrags und legte fest, wer in der neuen Organisation berät, entscheidet und verwaltet.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Der Völkerbund',
        year: 'ab 1920',
        boxes: [
          { id: 'mitglieder', label: 'Mitglieds-|staaten', row: 2, col: 1, group: true },
          { id: 'versammlung', label: 'Bundes-|versammlung', row: 1, col: 1 },
          { id: 'rat', label: 'Rat', row: 0, col: 1 },
          { id: 'sekretariat', label: 'Sekretariat', row: 0, col: 0 },
        ],
        relations: [
          { from: 'mitglieder', to: 'versammlung', kind: 'entsendet' },
          { from: 'versammlung', to: 'rat', kind: 'waehlt' },
          { from: 'rat', to: 'sekretariat', kind: 'ernennt' },
        ],
      },
      blanks: ['versammlung', 'rat', 'sekretariat'],
      distractors: ['Sicherheitsrat', 'Hohe Behörde'],
      question: 'Völkerbund: Setze die Organe ein. Alle Mitgliedstaaten schickten Vertreter in ein gemeinsames Organ, und die tägliche Verwaltungsarbeit leitete ein Generalsekretär.',
      solution: 'Mitgliedstaaten entsenden in die Bundesversammlung; sie wählt Ratsmitglieder; der Rat ernennt den Generalsekretär an der Spitze des Sekretariats',
      explanation: 'Der Rat hatte ständige Sitze für Großmächte und gewählte Sitze. Die Ernennung des Generalsekretärs bedurfte zusätzlich der Zustimmung der Mehrheit der Versammlung.',
    }),
    'organe',
  ],
  [
    'satzung',
    'Die Völkerbundssatzung verpflichtete die Mitglieder, sich gegenseitig vor Angriffen zu schützen. Sie regelte auch, was nach einem vertragswidrigen Krieg geschehen sollte.',
    source({
      mode: 'text',
      question: 'Analysiere die Artikel 10, 11 und 16 der Völkerbundssatzung: Welche Sätze verpflichten sofort und unmittelbar, welche überlassen die Entscheidung erst noch Rat oder Regierungen?',
      source: { ...original('Gründerstaaten des Völkerbunds', 'Völkerbundssatzung, Art. 10, 11 und 16 (Auszüge, amtliche deutsche Fassung)', 1919, 'RGBl. 1919, S. 717 ff.'), kind: 'translation' },
      categories: ['unmittelbare Pflicht', 'weitere Entscheidung nötig'],
      segments: [
        { text: 'Die Bundesmitglieder verpflichten sich, die Unversehrtheit des Gebiets und die bestehende politische Unabhängigkeit aller Bundesmitglieder zu achten und gegen jeden äußeren Angriff zu wahren.', category: 'unmittelbare Pflicht' },
        { text: 'Im Falle eines Angriffs, der Bedrohung mit einem Angriff oder einer Angriffsgefahr nimmt der Rat auf die Mittel zur Durchführung dieser Verpflichtung Bedacht.', category: 'weitere Entscheidung nötig' },
        { text: '[…] daß jeder Krieg und jede Bedrohung mit Krieg […] eine Angelegenheit des ganzen Bundes ist, […].' },
        { text: 'Diese [die übrigen Mitglieder] verpflichten sich, unverzüglich alle Handels- und Finanzbeziehungen zu ihm [dem vertragsbrüchigen Staat] abzubrechen, […].', category: 'unmittelbare Pflicht' },
        { text: 'In diesem Falle ist der Rat verpflichtet, den verschiedenen beteiligten Regierungen vorzuschlagen, mit welchen Land-, See- oder Luftstreitkräften jedes Bundesmitglied für sein Teil zu der bewaffneten Macht beizutragen hat, […].', category: 'weitere Entscheidung nötig' },
      ],
      solution: 'Unmittelbar: Gebiet und Unabhängigkeit wahren, Handelsbeziehungen abbrechen; erst zu entscheiden: Mittel durch den Rat, Streitkräftebeiträge als Vorschlag',
      explanation: 'Wirtschaftssanktionen sollten sofort greifen, militärische Hilfe blieb ein Vorschlag an die Regierungen. Da der Rat grundsätzlich Einstimmigkeit brauchte, hing viel am Willen der Großmächte.',
    }),
    'satzung',
  ],
  [
    'schwaechen',
    'Der Völkerbund sollte Konflikte schlichten und Angreifer stoppen. In den 1930er-Jahren versagte er in mehreren Krisen.',
    cause(
      'Verbinde jede Schwäche des Völkerbunds mit ihrer Folge.',
      [
        ['Die USA treten dem Bund nicht bei', 'Sanktionen lassen sich leichter umgehen, weil ein großer Handelspartner fehlt'],
        ['Er besitzt keine eigenen Streitkräfte', 'Militärische Gegenwehr hängt vom Willen einzelner Regierungen ab'],
        ['Großmächte fürchten eigene Nachteile', 'Gegen Italien werden 1935 nur begrenzte Sanktionen verhängt, Öl bleibt ausgenommen'],
        ['Austritte sind möglich', 'Japan und Deutschland erklären 1933 den Austritt'],
      ],
      'Die Schwächen lagen in der Konstruktion und im Verhalten der Mitglieder. Ein System kollektiver Sicherheit wirkt nur, wenn die Starken es tragen.',
    ),
    'schwaeche',
  ],
  [
    'zeit-krisen',
    'Die Jahre zwischen 1920 und 1939 brachten Erfolge der Verständigung und schwere Krisen. Deutschland gehörte dem Völkerbund nur einige Jahre an.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen der kollektiven Sicherheit auf den Zeitstrahl.',
      axis: { min: 1918, max: 1942, step: 1, tickStep: 4 },
      events: [
        { label: 'Locarno-Verträge', year: 1925, tolerance: 0 },
        { label: 'Deutschland verlässt den Völkerbund', year: 1933, tolerance: 0 },
        { label: 'Italien überfällt Abessinien', year: 1935, tolerance: 0 },
        { label: 'Münchener Abkommen', year: 1938, tolerance: 0 },
      ],
      solution: '1925 Locarno, 1933 Austritt, 1935 Abessinien, 1938 München',
      explanation: 'Locarno zeigte, dass Verständigung möglich war. Danach verlor das System mit dem Austritt Deutschlands, dem Abessinienkrieg und München an Glaubwürdigkeit.',
    }),
  ],
  [
    'span-mitglied',
    'Deutschland wurde nach den Locarno-Verträgen in den Völkerbund aufgenommen und erhielt einen ständigen Ratssitz. Die nationalsozialistische Regierung erklärte später den Austritt.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf, in dem Deutschland Mitglied des Völkerbunds war (vom Beitritt bis zur Austrittserklärung).',
      axis: { min: 1918, max: 1942, step: 1, tickStep: 4 },
      from: 1926,
      to: 1933,
      tolerance: 0,
      solution: '1926 bis 1933',
      explanation: 'Deutschland trat im September 1926 bei und erklärte im Oktober 1933 den Austritt. In diesen Jahren war es als Ratsmacht in das System eingebunden.',
    }),
  ],
  [
    'prinzip',
    'Kollektive Sicherheit und Verteidigungsbündnisse versprechen beide Beistand. Sie unterscheiden sich darin, gegen wen sich das Versprechen richtet.',
    classify(
      'Kollektive Sicherheit oder Verteidigungsbündnis? Ordne jedes Merkmal zu.',
      ['Kollektive Sicherheit', 'Verteidigungsbündnis'],
      [
        ['Der mögliche Angreifer kann selbst Mitglied sein', 0],
        ['Das System steht möglichst allen Staaten offen', 0],
        ['Ein Krieg irgendwo gilt als Sache aller Mitglieder', 0],
        ['Die Mitglieder schützen sich gegen Gegner außerhalb', 1],
        ['Der Kreis ist auf ausgewählte Partner begrenzt', 1],
        ['Die Partner planen ihre Abwehr gegen eine bestimmte Bedrohung', 1],
      ],
      'Kollektive Sicherheit richtet sich gegen Rechtsbrecher im eigenen Kreis, ein Bündnis gegen äußere Gegner. Völkerbund und UNO folgen dem ersten Gedanken.',
    ),
    'prinzip',
  ],
  [
    'muenchen',
    'Am Tag nach dem Münchener Abkommen, das die Abtretung des Sudetengebiets durch die Tschechoslowakei festlegte, unterzeichneten Chamberlain und Hitler eine gemeinsame Erklärung. Vertreter der Tschechoslowakei saßen bei den Verhandlungen nicht am Tisch.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass die Erklärung künftige Konflikte durch Gespräche statt durch Krieg lösen wollte?',
      source: { author: 'Adolf Hitler und Neville Chamberlain', title: 'Gemeinsame Erklärung nach der Münchener Konferenz (Auszüge, deutsche Fassung nach GHDI)', year: 1938, reference: 'Erklärung vom 30. September 1938', kind: 'translation' },
      context: 'Die Zusagen dieser Erklärung wurden von deutscher Seite binnen eines Jahres gebrochen.',
      statement: 'Beide wollten Streitfragen künftig ohne Krieg und durch Beratung regeln.',
      segments: [
        { text: 'Wir, der deutsche Führer und Kanzler und der britische Premierminister, hatten heute eine weitere Besprechung […].' },
        { text: 'Wir betrachten das gestern abend unterzeichnete Abkommen und das britisch-deutsche Flottenabkommen als symbolisch für den Wunsch unserer beiden Völker, niemals wieder Krieg gegeneinander zu führen.', evidence: true },
        { text: 'Wir sind entschlossen, dass der Weg der Beratungen derjenige sein soll, mit dem jegliche weiteren Fragen, die unsere beiden Länder betreffen, gelöst werden sollen, […].', evidence: true },
        { text: '[…] und wir beschließen, unsere Bemühungen, mögliche Ursachen für Meinungsverschiedenheiten auszuräumen[,] fortzusetzen und insofern zur Friedenssicherung in Europa beizutragen.', evidence: true },
      ],
      solution: '„niemals wieder Krieg“, „der Weg der Beratungen“ und das Ausräumen möglicher Ursachen für Meinungsverschiedenheiten',
      explanation: 'Die Erklärung betraf nur zwei Länder und bezog die Tschechoslowakei, über deren Gebiet entschieden worden war, nicht ein. Die Besetzung Prags im März 1939 entwertete sie.',
    }),
    'muenchen',
  ],
  [
    'appeasement-urteil',
    'Die britische Regierung hoffte 1938, durch Zugeständnisse einen Krieg zu vermeiden. Spätere Deutungen haben diese Politik unterschiedlich beurteilt.',
    mc(
      'Befund: 1938 war Großbritannien militärisch noch nicht gerüstet, die Bevölkerung fürchtete Krieg, und Hitlers weitergehende Ziele waren für viele nicht erkennbar. Welches Urteil über die Beschwichtigungspolitik ist gedeckt?',
      'Sie ist aus der Lage verständlich, ging aber auf Kosten der Tschechoslowakei und täuschte sich.',
      [
        'Sie war erfolgreich, weil sie den Krieg verschob und Deutschland währenddessen nicht wuchs.',
        'Sie war eine verdeckte Partnerschaft, weil London die deutschen Ziele im Osten fördern wollte.',
        'Sie war unverantwortlich, weil 1938 schon feststand, dass als Nächstes Polen angegriffen wird.',
      ],
      'Ein Urteil berücksichtigt, was die Handelnden wissen konnten, und benennt die Folgen. Verständlichkeit ist nicht dasselbe wie Richtigkeit.',
    ),
    'muenchen',
  ],
  [
    'kontrast',
    'Verständigungspolitik und Beschwichtigungspolitik suchten beide den Ausgleich. Sie unterschieden sich in Gegenüber, Verfahren und Gegenleistung.',
    classify(
      'Trifft das Merkmal auf Locarno 1925 oder auf München 1938 zu?',
      ['Locarno 1925', 'München 1938'],
      [
        ['Deutschland verzichtet im Westen freiwillig auf gewaltsame Änderungen', 0],
        ['Die Verträge sehen Garantiemächte und Schlichtung vor', 0],
        ['Die Beteiligten verhandeln mit dem Ziel der Einbindung in den Völkerbund', 0],
        ['Der betroffene Staat sitzt nicht am Verhandlungstisch', 1],
        ['Zugeständnisse folgen auf eine offene Kriegsdrohung', 1],
        ['Ein Gebiet wird an die fordernde Macht abgetreten', 1],
      ],
      'Locarno beruhte auf gegenseitigen Zusagen und Einbindung. In München wurde unter Drohung über ein Land entschieden, das nicht beteiligt war.',
    ),
  ],
  [
    'einstimmigkeit',
    'Beschlüsse im Rat des Völkerbunds verlangten in der Regel Einstimmigkeit, wobei die Stimmen der Streitparteien in bestimmten Verfahren nicht zählten. Die Regel sollte die Souveränität jedes Staates schützen.',
    mc(
      'Warum erschwerte das Einstimmigkeitsprinzip im Völkerbundrat das Vorgehen gegen Angreifer?',
      'Jeder nicht unmittelbar beteiligte Ratsstaat mit Bedenken konnte Beschlüsse verhindern.',
      [
        'Nur die ständigen Ratsmitglieder mussten zustimmen, die gewählten hatten bloß beratende Stimme.',
        'Die Satzung übertrug Beschlüsse gegen Angreifer allein der Versammlung, die jährlich tagte.',
        'Der angreifende Staat musste als Streitpartei jeder Maßnahme gegen ihn selbst zustimmen.',
      ],
      'Einstimmigkeit schützt die Souveränität, bremst aber das Handeln. Die spätere UN-Charta beschränkte das Vetorecht auf die ständigen Mitglieder.',
    ),
  ],
  [
    'multi-bedingungen',
    'Aus den Erfahrungen des Völkerbunds lassen sich Bedingungen ableiten, unter denen ein System kollektiver Sicherheit besser wirken kann. Dabei kommt es sowohl auf die Regeln als auch auf das Verhalten der Mitglieder an.',
    multi(
      'Welche Bedingungen würden ein System kollektiver Sicherheit stärken? Wähle alle zutreffenden.',
      ['Die großen Mächte sind Mitglied und tragen Beschlüsse mit', 'Sanktionen treten rasch und möglichst umfassend in Kraft', 'Für militärischen Zwang stehen verlässlich Truppen bereit'],
      ['Jedes Mitglied entscheidet für sich allein, ob ein Angriff vorliegt', 'Angreifer erhalten Zugeständnisse, bevor sie weitere Forderungen stellen'],
      'Teilnahme, Schnelligkeit und Mittel entscheiden über die Glaubwürdigkeit. Selbsteinschätzung jedes Mitglieds und Zugeständnisse an Angreifer schwächen sie.',
    ),
  ],
  [
    'sort-1930er',
    'In den 1930er-Jahren folgten mehrere Krisen aufeinander, die das System der kollektiven Sicherheit erschütterten. An jeder Station stellte sich die Frage, ob die übrigen Mächte eingreifen würden.',
    sort(
      'Ordne die Krisen und Vertragsbrüche der 1930er-Jahre nach der Zeit (früheste zuerst).',
      [
        'Japan besetzt die Mandschurei',
        'Italien greift Abessinien an',
        'Deutsche Truppen rücken ins entmilitarisierte Rheinland ein',
        'Die Sudetengebiete werden in München abgetreten',
        'Die Wehrmacht besetzt Prag',
      ],
      '1931 Mandschurei, 1935 Abessinien, März 1936 Rheinland, September 1938 München, März 1939 Prag.',
    ),
  ],
  [
    'erfunden-debatte',
    'Die Frage, ob Zugeständnisse Frieden sichern, wurde 1938 heftig diskutiert. Heutige Urteile sollten die damaligen Argumente kennen.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundene Debatte von heute: Welche Beiträge argumentieren mit dem damaligen Wissensstand, welche mit späterem Wissen?',
      source: example('Kursdebatte zur Konferenz von München'),
      categories: ['damaliges Wissen', 'späteres Wissen'],
      segments: [
        { text: 'Viele Menschen erinnerten sich 1938 an die Toten des letzten Krieges und wollten keinen neuen.', category: 'damaliges Wissen' },
        { text: 'Wir wissen heute, dass ein halbes Jahr später auch der Rest des Landes besetzt wurde.', category: 'späteres Wissen' },
        { text: 'Die britische Regierung hielt ihre Luftabwehr für noch nicht ausreichend.', category: 'damaliges Wissen' },
        { text: 'Nach Kriegsende zeigten Akten, wie weit die deutschen Eroberungspläne reichten.', category: 'späteres Wissen' },
        { text: 'Frieden ist für mich wichtiger als jede Frage nach Grenzen.' },
      ],
      solution: 'Damals: Kriegserinnerung, Luftabwehr; später: Besetzung Prags, Akten über Eroberungspläne',
      explanation: 'Ein faires Sachurteil stützt sich zuerst auf den damaligen Horizont. Späteres Wissen erklärt, warum die Hoffnung trog, darf aber den Handelnden nicht einfach unterstellt werden.',
    }),
  ],
  [
    'gap-wilson',
    'Der Gedanke eines Zusammenschlusses der Staaten zur Sicherung des Friedens wurde im Ersten Weltkrieg zu einem politischen Programm. Ein Präsident setzte sich dafür ein, sein eigenes Land trat jedoch nicht bei.',
    write(
      'Welcher US-Präsident setzte 1919 auf der Pariser Friedenskonferenz durch, dass die Völkerbundssatzung Teil des Friedensvertrags wurde?',
      ['Woodrow Wilson', 'Wilson'],
      'Woodrow Wilson warb für den Völkerbund, scheiterte aber an der erforderlichen Zweidrittelmehrheit im US-Senat.',
    ),
  ],
  [
    'sanktionen',
    'Nach dem Angriff Italiens auf Abessinien 1935 beschloss der Völkerbund Wirtschaftssanktionen. Öl gehörte nicht zu den gesperrten Gütern.',
    mc(
      'Gegen Italien verhängte der Völkerbund 1935 Sanktionen, sparte aber Öl aus. Welche Folgerung für kollektive Sicherheit ist gedeckt?',
      'Halbherzige Sanktionen können einen Angreifer kaum stoppen und schwächen das System.',
      [
        'Wirtschaftliche Sanktionen sind ein untaugliches Mittel, weil allein Waffen Angreifer stoppen.',
        'Der Völkerbund durfte nach seiner Satzung keine wirtschaftlichen Maßnahmen beschließen.',
        'Die Sanktionen zeigten die Stärke des Bundes, weil Italien seinen Feldzug bald abbrach.',
      ],
      'Italien eroberte Abessinien bis 1936. Die Mitglieder wollten einen Bruch mit Italien vermeiden und stellten eigene Interessen über die Regel.',
    ),
    'schwaeche',
  ],
])
// ---------------------------------------------------------------------------
// 5 UNO ab 1945: Organe, Kapitel VII, Veto, Friedenseinsätze
// ---------------------------------------------------------------------------
const UNO = topic('uno', 'Vereinte Nationen', [
  [
    'organe',
    'Die Charta der Vereinten Nationen nennt mehrere Hauptorgane. In einem sind alle Mitglieder mit je einer Stimme vertreten, ein anderes trägt die Hauptverantwortung für den Weltfrieden.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Organe der Vereinten Nationen',
        year: 'ab 1945',
        boxes: [
          { id: 'staaten', label: 'Mitglieds-|staaten', row: 2, col: 1, group: true },
          { id: 'gv', label: 'General-|versammlung', row: 1, col: 1 },
          { id: 'sr', label: 'Sicher-|heitsrat', row: 0, col: 0 },
          { id: 'igh', label: 'Gerichtshof', row: 0, col: 2 },
        ],
        relations: [
          { from: 'staaten', to: 'gv', kind: 'entsendet' },
          { from: 'gv', to: 'sr', kind: 'waehlt' },
          { from: 'gv', to: 'igh', kind: 'waehlt' },
        ],
      },
      blanks: ['gv', 'sr', 'igh'],
      distractors: ['Völkerbundrat', 'Hohe Behörde'],
      question: 'Vereinte Nationen: Setze die Organe ein. Ein Organ aller Staaten wählt nichtständige Mitglieder für ein kleines Gremium und wählt auch Richter.',
      solution: 'Mitgliedstaaten entsenden in die Generalversammlung; sie wählt nichtständige Sicherheitsratsmitglieder und Richter des Internationalen Gerichtshofs',
      explanation: 'Die Richter werden von Generalversammlung und Sicherheitsrat gewählt. Die fünf ständigen Ratsmitglieder sind in der Charta festgelegt und werden nicht gewählt.',
    }),
    'organe',
  ],
  [
    'grundsaetze',
    'Artikel 2 der Charta legt Grundsätze fest, nach denen die Vereinten Nationen und ihre Mitglieder handeln sollen. Die Grundsätze ziehen auch der Organisation selbst Grenzen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Sätze aus Artikel 2 der UN-Charta setzen der Gewalt zwischen Staaten Grenzen oder verlangen friedliche Lösungen?',
      source: { ...original('Gründerstaaten der Vereinten Nationen', 'Charta der Vereinten Nationen, Art. 2 (Auszüge, amtliche Übersetzung)', 1945, 'BGBl. 1973 II S. 430'), kind: 'translation' },
      statement: 'Die Mitglieder sollen Streit friedlich beilegen und auf Gewalt gegen andere Staaten verzichten.',
      segments: [
        { text: 'Die Organisation beruht auf dem Grundsatz der souveränen Gleichheit aller ihrer Mitglieder.' },
        { text: 'Alle Mitglieder legen ihre internationalen Streitigkeiten durch friedliche Mittel so bei, daß der Weltfriede, die internationale Sicherheit und die Gerechtigkeit nicht gefährdet werden.', evidence: true },
        { text: 'Alle Mitglieder unterlassen in ihren internationalen Beziehungen jede gegen die territoriale Unversehrtheit oder die politische Unabhängigkeit eines Staates gerichtete oder sonst mit den Zielen der Vereinten Nationen unvereinbare Androhung oder Anwendung von Gewalt.', evidence: true },
        { text: 'Aus dieser Charta kann eine Befugnis der Vereinten Nationen zum Eingreifen in Angelegenheiten, die ihrem Wesen nach zur inneren Zuständigkeit eines Staates gehören, […] nicht abgeleitet werden; […].' },
      ],
      solution: 'Friedliche Streitbeilegung und Verbot von Androhung und Anwendung von Gewalt',
      explanation: 'Souveräne Gleichheit und der Schutz innerer Angelegenheiten begrenzen die Organisation selbst. Das Gewaltverbot bindet die Mitglieder und ist ein Kern des Völkerrechts nach 1945.',
    }),
    'charta',
  ],
  [
    'kapitel7',
    'Kapitel VII der Charta regelt, was der Sicherheitsrat bei Bedrohungen oder Brüchen des Friedens tun kann. Es unterscheidet Maßnahmen ohne und mit Waffengewalt.',
    source({
      mode: 'text',
      question: 'Analysiere die Artikel 39, 41, 42 und 51 der UN-Charta: Welche Sätze erlauben Zwang durch den Sicherheitsrat, welcher schützt das Recht der Staaten auf Verteidigung?',
      source: { ...original('Gründerstaaten der Vereinten Nationen', 'Charta der Vereinten Nationen, Art. 39, 41, 42 und 51 (Auszüge)', 1945, 'BGBl. 1973 II S. 430'), kind: 'translation' },
      categories: ['Zwang durch den Sicherheitsrat', 'Selbstverteidigung'],
      segments: [
        { text: 'Der Sicherheitsrat stellt fest, ob eine Bedrohung oder ein Bruch des Friedens oder eine Angriffshandlung vorliegt; […].' },
        { text: 'Der Sicherheitsrat kann beschließen, welche Maßnahmen - unter Ausschluß von Waffengewalt - zu ergreifen sind, um seinen Beschlüssen Wirksamkeit zu verleihen; […].', category: 'Zwang durch den Sicherheitsrat' },
        { text: '[…] so kann er mit Luft-, See- oder Landstreitkräften die zur Wahrung oder Wiederherstellung des Weltfriedens und der internationalen Sicherheit erforderlichen Maßnahmen durchführen.', category: 'Zwang durch den Sicherheitsrat' },
        { text: 'Diese Charta beeinträchtigt im Falle eines bewaffneten Angriffs gegen ein Mitglied der Vereinten Nationen keineswegs das naturgegebene Recht zur individuellen oder kollektiven Selbstverteidigung, bis der Sicherheitsrat die zur Wahrung des Weltfriedens und der internationalen Sicherheit erforderlichen Maßnahmen getroffen hat.', category: 'Selbstverteidigung' },
        { text: 'Maßnahmen, die ein Mitglied in Ausübung dieses Selbstverteidigungsrechts trifft, sind dem Sicherheitsrat sofort anzuzeigen; […].' },
      ],
      solution: 'Sicherheitsrat: Maßnahmen ohne und mit Waffengewalt; Selbstverteidigung: Art. 51 Satz 1',
      explanation: 'Zwang soll zentral beim Sicherheitsrat liegen. Art. 51 lässt Selbstverteidigung zu, bis der Rat handelt; über Grenzfälle wird bis heute gestritten.',
    }),
    'kapitel7',
  ],
  [
    'veto',
    'Nach Artikel 27 brauchen Sachbeschlüsse des Sicherheitsrats neun Stimmen einschließlich der Stimmen aller ständigen Mitglieder. Die fünf ständigen Mitglieder waren führende Siegermächte des Zweiten Weltkriegs oder galten als solche. In der Praxis des Rates zählt eine Stimmenthaltung nicht als Veto.',
    mc(
      'Warum erhielten die ständigen Mitglieder des UN-Sicherheitsrats 1945 ein Vetorecht?',
      'Ohne die Großmächte wäre die Organisation kaum zustande gekommen und handlungsfähig.',
      [
        'Die Charta wollte damit alle Mitgliedstaaten rechtlich völlig gleich behandeln und schützen.',
        'Die Großmächte sollten so verpflichtet werden, sich an jedem Militäreinsatz zu beteiligen.',
        'Der Völkerbund hatte Kriege ohne Einstimmigkeit beschlossen, was man nun verhindern wollte.',
      ],
      'Das Veto ist ein Preis für die Teilnahme der Großmächte. Es verhindert Zwang gegen eine Großmacht und blockiert den Rat bei Streit zwischen ihnen.',
    ),
    'veto',
  ],
  [
    'veto-folge',
    'Im Kalten Krieg standen sich ständige Mitglieder des Sicherheitsrats in verschiedenen Lagern gegenüber. Das hatte Folgen für die Arbeit des Rates.',
    cause(
      'Verbinde jede Lage des Sicherheitsrats im Kalten Krieg mit ihrer Folge für die Vereinten Nationen.',
      [
        ['Ost und West nutzen im Kalten Krieg ihr Vetorecht', 'Der Sicherheitsrat ist in vielen Konflikten gelähmt'],
        ['Die Sowjetunion boykottiert 1950 den Rat wegen der Vertretung Chinas', 'Der Rat kann den Mitgliedern empfehlen, Südkorea militärisch zu unterstützen'],
        ['Die Sowjetunion kehrt in den Rat zurück', 'Die Generalversammlung beansprucht 1950 mit „Uniting for Peace“ mehr Gewicht'],
        ['Für Friedenstruppen fehlt in der Charta eine ausdrückliche Regel', 'Blauhelme entstehen als Praxis zwischen Schlichtung und Zwang'],
      ],
      'Korea war ein Sonderfall, der nur wegen der Abwesenheit einer Vetomacht möglich wurde. Danach suchten die UN andere Wege, handlungsfähig zu bleiben.',
    ),
    'korea',
  ],
  [
    'zeit',
    'Die Vereinten Nationen haben seit 1945 verschiedene Krisen begleitet, mit unterschiedlichem Erfolg. An ihnen lässt sich prüfen, wie weit der Anspruch der Charta reicht.',
    timeline({
      mode: 'place',
      question: 'Lege vier Ereignisse aus der Geschichte der UNO auf den Zeitstrahl.',
      axis: { min: 1940, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'UN-Charta wird unterzeichnet', year: 1945, tolerance: 2 },
        { label: 'Korea: Beschluss zur Hilfe', year: 1950, tolerance: 2 },
        { label: 'Beide deutsche Staaten treten bei', year: 1973, tolerance: 3 },
        { label: 'Massenmord in Srebrenica', year: 1995, tolerance: 3 },
      ],
      solution: '1945 Charta, 1950 Korea, 1973 Beitritt der deutschen Staaten, 1995 Srebrenica',
      explanation: 'Der Beitritt beider deutscher Staaten folgte auf den Grundlagenvertrag. Srebrenica wurde zum Symbol dafür, dass UN-Truppen eine Schutzzone nicht verteidigten.',
    }),
  ],
  [
    'srebrenica',
    'Im Juli 1995 nahmen bosnisch-serbische Truppen die von den UN ausgerufene Schutzzone Srebrenica ein und ermordeten Tausende Männer und Jungen. Niederländische Blauhelme waren dort stationiert.',
    mc(
      'In Srebrenica schützten UN-Truppen 1995 die Bevölkerung einer Schutzzone nicht. Welche Folgerung für Friedenseinsätze ist begründet?',
      'Ein Schutzauftrag braucht passende Mittel, klare Befehle und den Willen der Staaten.',
      [
        'Friedenseinsätze sind mit der Charta unvereinbar, weil diese militärischen Zwang verbietet.',
        'Eine Schutzzone ist gesichert, sobald der Sicherheitsrat sie förmlich ausgerufen hat.',
        'Die Verantwortung für den Schutz liegt bei den Soldaten vor Ort, nicht bei Regierungen.',
      ],
      'Die Verantwortung für den Völkermord liegt bei den Tätern. Zugleich zeigen Untersuchungen Versagen bei Auftrag, Ausstattung und Entscheidungen der beteiligten Staaten und der UN.',
    ),
    'srebrenica',
  ],
  [
    'vergleich-bund',
    'Die Gründer der Vereinten Nationen wollten Schwächen des Völkerbunds vermeiden. Manche Regeln änderten sie deutlich, andere nur teilweise.',
    classify(
      'Völkerbund oder Vereinte Nationen? Ordne jedes Merkmal zu.',
      ['Völkerbund', 'Vereinte Nationen'],
      [
        ['Die Ratsbeschlüsse verlangen grundsätzlich Einstimmigkeit', 0],
        ['Die USA sind nicht Mitglied', 0],
        ['Krieg ist unter Fristen noch nicht vollständig verboten', 0],
        ['Ein Rat kann für alle bindend militärischen Zwang beschließen', 1],
        ['Die Androhung von Gewalt ist ausdrücklich untersagt', 1],
        ['Nur bestimmte ständige Mitglieder können mit einem Veto blockieren', 1],
      ],
      'Die Charta verschärfte Gewaltverbot und Zwangsbefugnisse. Der Preis war die besondere Stellung der fünf ständigen Mitglieder.',
    ),
  ],
  [
    'begriffe',
    'In Berichten über Konflikte fallen oft ähnliche Wörter. Hinter ihnen stehen unterschiedliche Aufgaben und Rechtsgrundlagen.',
    match(
      'Ordne jedem Instrument der UNO seine Beschreibung zu.',
      [
        ['Vermittlung', 'Ein Sonderbeauftragter sucht mit den Parteien nach einer Lösung'],
        ['Sanktionen', 'Handel oder Verkehr werden ohne Waffengewalt eingeschränkt'],
        ['Blauhelme', 'Truppen sichern meist mit Zustimmung der Parteien eine Vereinbarung'],
        ['Zwangseinsatz', 'Staaten dürfen mit Mandat auch militärisch gegen den Willen eines Staates handeln'],
      ],
      'Ein Gericht verwaltet ein besetztes Land bis zum Friedensschluss',
      'Die Instrumente reichen von der Schlichtung bis zum militärischen Zwang. Welches eingesetzt wird, entscheidet sich an Mandat und politischem Willen.',
    ),
    'instrumente',
  ],
  [
    'multi-grenzen',
    'Bei einem Angriff durch ein ständiges Mitglied des Sicherheitsrats stößt das System der UNO an eine besondere Grenze. Ein solcher Fall zeigt, welche Aufgaben andere Organe und die einzelnen Staaten behalten.',
    multi(
      'Was kann gegen einen Angriff unternommen werden, wenn ein ständiges Mitglied den Sicherheitsrat mit seinem Veto blockiert? Wähle alle zutreffenden.',
      ['Der angegriffene Staat darf sich selbst verteidigen und um Hilfe bitten', 'Die Generalversammlung kann beraten und Empfehlungen beschließen', 'Einzelne Staaten können eigene Wirtschaftssanktionen verhängen'],
      ['Der Internationale Gerichtshof hebt das Veto durch ein Urteil auf', 'Der Generalsekretär kann allein bindende Militäreinsätze anordnen'],
      'Selbstverteidigung, Debatte und Sanktionen außerhalb eines Ratsbeschlusses bleiben möglich. Ein Veto aufheben kann kein anderes Organ.',
    ),
    'veto',
  ],
  [
    'reform',
    'Über eine Reform des Sicherheitsrats wird seit Jahrzehnten gestritten. Vorschläge sehen neue ständige oder nichtständige Sitze vor, bisher ohne Erfolg.',
    mc(
      'Warum ist eine Reform des UN-Sicherheitsrats, etwa mit neuen ständigen Sitzen, so schwer durchzusetzen?',
      'Jedes ständige Mitglied kann eine Änderung der Charta verhindern, die seine Stellung mindert.',
      [
        'Die Charta sieht keine Änderung vor, sodass die Organisation neu gegründet werden müsste.',
        'Über Änderungen entscheidet der Internationale Gerichtshof, der Anträge bisher ablehnt.',
        'Eine Änderung braucht die Zustimmung jedes Mitgliedstaats, auch die der kleinsten.',
      ],
      'Nach Art. 108 braucht eine Änderung zwei Drittel der Generalversammlung und die Ratifikation durch zwei Drittel der Mitglieder einschließlich aller ständigen. Der Rat wurde 1965 immerhin von 11 auf 15 Sitze erweitert.',
    ),
    'reform',
  ],
  [
    'sort',
    'Die Vereinten Nationen entstanden schrittweise aus der Zusammenarbeit der Kriegsgegner Deutschlands und ihrer Verbündeten. Die Planungen begannen lange vor dem Ende der Kämpfe.',
    sort(
      'Ordne die Schritte von der Kriegskoalition bis zur Arbeit der UNO (früheste zuerst).',
      [
        'Atlantik-Charta von Roosevelt und Churchill',
        'Erklärung der Vereinten Nationen gegen die Achsenmächte',
        'Unterzeichnung der Charta in San Francisco',
        'Allgemeine Erklärung der Menschenrechte',
        'Aufnahme der beiden deutschen Staaten',
      ],
      '1941 Atlantik-Charta, Januar 1942 Erklärung der Vereinten Nationen, Juni 1945 San Francisco, 1948 Menschenrechtserklärung, 1973 deutsche Beitritte.',
    ),
  ],
  [
    'erfunden',
    'Urteile über die UNO hängen davon ab, woran man sie misst: an ihren Zielen, an den Möglichkeiten ihrer Mitglieder oder am Vergleich mit dem Völkerbund. Wer urteilt, sollte deshalb seinen Maßstab offenlegen.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Stimmen zur UNO: Welcher Maßstab steckt jeweils dahinter?',
      source: example('Stimmen aus einer Podiumsdiskussion zur UNO'),
      categories: ['eigene Ziele', 'Vergleich mit dem Völkerbund'],
      segments: [
        { text: 'Die Charta verspricht Frieden, doch viele Kriege wurden nicht verhindert.', category: 'eigene Ziele' },
        { text: 'Anders als damals gehören heute fast alle Staaten dazu.', category: 'Vergleich mit dem Völkerbund' },
        { text: 'Die Würde jedes Menschen, die man feierlich bekräftigt hat, ist vielerorts nicht geschützt.', category: 'eigene Ziele' },
        { text: 'Immerhin ist keine Großmacht wie 1933 oder 1937 einfach ausgetreten.', category: 'Vergleich mit dem Völkerbund' },
        { text: 'Ich halte die UNO für die wichtigste Organisation der Welt.' },
      ],
      solution: 'Eigene Ziele: verhinderte Kriege, Menschenwürde; Vergleich: Mitgliederkreis, keine Austritte',
      explanation: 'Derselbe Befund fällt je nach Maßstab verschieden aus. Ein gutes Urteil nennt den Maßstab und prüft Gegenargumente.',
    }),
  ],
  [
    'mandat',
    'Friedenseinsätze können sehr verschieden angelegt sein. Entscheidend ist, was das Mandat erlaubt und ob die Konfliktparteien zustimmen.',
    classify(
      'Blauhelme oder Zwang: Ordne die erdachten Aufträge danach, ob sie auf Zustimmung der Parteien beruhen oder gegen den Willen eines Staates gerichtet sind.',
      ['mit Zustimmung', 'gegen den Willen'],
      [
        ['Truppen beobachten eine Waffenstillstandslinie, um die beide Seiten gebeten haben', 0],
        ['Staaten werden ermächtigt, einen Angreifer mit Gewalt aus einem besetzten Land zu vertreiben', 1],
        ['Soldaten begleiten die von beiden Lagern vereinbarte Abgabe von Waffen', 0],
        ['Ein Flugverbot wird gegen eine Regierung mit Waffengewalt durchgesetzt', 1],
        ['Fachleute organisieren nach einem Friedensabkommen gemeinsam vereinbarte Wahlen', 0],
      ],
      'Klassische Blauhelmeinsätze setzen Zustimmung voraus. Zwangsmaßnahmen nach Kapitel VII brauchen sie nicht, wohl aber einen Ratsbeschluss.',
    ),
  ],
  [
    'korea-irak',
    'Der Sicherheitsrat empfahl 1950, Südkorea zu unterstützen, und ermächtigte 1990 zum Vorgehen gegen den irakischen Überfall auf Kuwait. Beide Beschlüsse kamen unter besonderen Umständen zustande.',
    cause(
      'Verbinde jeden Fall mit dem Umstand, der das Handeln des Sicherheitsrats erklärt.',
      [
        ['Unterstützung Südkoreas 1950', 'Die Sowjetunion fehlt wegen ihres Boykotts und kann kein Veto einlegen'],
        ['Vorgehen gegen die Besetzung Kuwaits 1990', 'Das Ende des Ost-West-Gegensatzes ermöglicht Zusammenarbeit der Großmächte'],
        ['Blockade vieler Beschlüsse in den Jahrzehnten dazwischen', 'Gegnerische Lager besitzen beide ein Vetorecht'],
      ],
      'Kapitel VII wirkt nur, wenn die ständigen Mitglieder es zulassen. Die Fälle zeigen das aus entgegengesetzter Richtung.',
    ),
    'korea',
  ],
])
// ---------------------------------------------------------------------------
// 6 Friedenssicherung im Kalten Krieg
// ---------------------------------------------------------------------------
const KALTKRIEG = topic('kaltkrieg', 'Kalter Krieg', [
  [
    'kuba-risiko',
    'Die Kubakrise von 1962 wird oft als Beleg dafür genannt, dass Abschreckung funktioniert. Später bekannt gewordene Einzelheiten haben diese Deutung relativiert.',
    mc(
      'Jemand behauptet: „1962 hatten beide Führungen die Kubakrise jederzeit unter Kontrolle.“ Welcher Befund spricht am deutlichsten gegen diese Behauptung?',
      'Am 27. Oktober wurde über Kuba ein US-Flugzeug abgeschossen, während noch verhandelt wurde.',
      [
        'Kennedy ließ sich vor seiner Entscheidung mehrere Tage lang von seinem Stab beraten.',
        'Die USA entschieden sich für eine Seesperre und gegen einen sofortigen Luftangriff.',
        'Die beiden Regierungen tauschten während der Krise mehrfach Botschaften aus.',
      ],
      'Der Abschuss zeigte, dass Ereignisse vor Ort die Krise verschärfen konnten, während die Führungen nach einem Ausweg suchten. Beratung, Seesperre und Botschaften sprechen dagegen eher für den Versuch, die Lage zu steuern.',
    ),
    'kuba',
  ],
  [
    'kuba-schritte',
    'In der Kubakrise musste die US-Regierung Druck ausüben und zugleich der Gegenseite einen Ausweg lassen. Ihre Entscheidungen lassen sich daran messen.',
    cause(
      'Kubakrise 1962: Verbinde jede Entscheidung der US-Regierung mit der Absicht oder Wirkung, die dazu passt.',
      [
        ['Sie spricht von einer „Quarantäne“ statt von einer Blockade', 'Der Eindruck, es herrsche bereits Krieg, soll vermieden werden'],
        ['Sie wählt die Seesperre statt eines sofortigen Luftangriffs', 'Die Gegenseite erhält Zeit, ihren Kurs zu ändern'],
        ['Sie hält die Zusage zu den Raketen in der Türkei geheim', 'Nach außen erscheint der Ausgang zunächst als Erfolg nur der USA'],
      ],
      'Druck und Ausweg gehörten zusammen. Weil ein Teil der Einigung vertraulich blieb, prägte sich zunächst das Bild eines einseitigen Sieges ein.',
    ),
    'kuba',
  ],
  [
    'kuba-urteil',
    'Lange galt die Kubakrise als Sieg Kennedys. Später bekannt gewordene Unterlagen zeigten weitere Zugeständnisse und gefährliche Zwischenfälle.',
    mc(
      'Befund: Die Sowjetunion zog ihre Raketen ab, die USA sagten Kubas Schonung zu und zogen später Raketen aus der Türkei ab. Welches Urteil ist gedeckt?',
      'Beide Seiten gaben nach, auch wenn der US-Anteil zunächst verborgen blieb.',
      [
        'Nur die Sowjetunion gab nach, weil die Zusagen der USA keine Gegenleistung darstellten.',
        'Vor allem die USA gaben nach, weil die sowjetischen Raketen auf Kuba stationiert blieben.',
        'Die Lösung kam durch einen Schiedsspruch zustande, den die UNO beiden Seiten auferlegte.',
      ],
      'Eine Deutung muss auch vertrauliche Absprachen einbeziehen. Sie verändern das Bild vom einseitigen Sieg.',
    ),
    'kuba',
  ],
  [
    'moskau',
    'Im August 1970 unterzeichneten die Bundesrepublik und die Sowjetunion in Moskau einen Vertrag. Er war der erste der Verträge der neuen Ostpolitik unter Willy Brandt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass beide Seiten die bestehenden Grenzen in Europa nicht antasten wollten?',
      source: original('Bundesrepublik Deutschland und Sowjetunion', 'Moskauer Vertrag, Art. 1 bis 3 (Auszüge)', 1970, 'BGBl. 1972 II S. 354'),
      statement: 'Frieden in Europa setzt nach dem Vertrag voraus, die Grenzen nicht mit Forderungen oder Gewalt zu verändern.',
      segments: [
        { text: 'Die Bundesrepublik Deutschland und die Union der Sozialistischen Sowjetrepubliken betrachten es als wichtiges Ziel ihrer Politik, den internationalen Frieden aufrechtzuerhalten und die Entspannung zu erreichen.' },
        { text: 'Demgemäß werden sie ihre Streitfragen ausschließlich mit friedlichen Mitteln lösen […].' },
        { text: 'Sie verpflichten sich, die territoriale Integrität aller Staaten in Europa in ihren heutigen Grenzen uneingeschränkt zu achten;', evidence: true },
        { text: 'sie erklären, daß sie keine Gebietsansprüche gegen irgend jemand haben und solche in Zukunft auch nicht erheben werden;', evidence: true },
      ],
      solution: 'Achtung der Grenzen und Verzicht auf Gebietsansprüche',
      explanation: 'Der Vertrag nahm die Lage nach 1945 als Ausgangspunkt. Die Bundesregierung hielt zugleich am Ziel der Einheit in freier Selbstbestimmung fest.',
    }),
    'ostvertraege',
  ],
  [
    'ksze',
    'Die Schlussakte von Helsinki enthält Grundsätze für die Beziehungen zwischen den Teilnehmerstaaten. Sie ist eine politische Erklärung, kein völkerrechtlicher Vertrag.',
    source({
      mode: 'text',
      question: 'Analysiere Grundsätze der KSZE-Schlussakte von 1975: Welche nützten eher dem Wunsch nach gesicherten Grenzen, welche boten Bürgerbewegungen im Osten eine Berufungsgrundlage?',
      source: original('35 Teilnehmerstaaten der KSZE', 'Schlussakte von Helsinki, Prinzipien III, VI und VII (Auszüge)', 1975, 'Schlussakte vom 1. August 1975'),
      categories: ['gesicherte Grenzen und Einflussbereiche', 'Berufung für Bürger'],
      segments: [
        { text: 'Die Teilnehmerstaaten betrachten gegenseitig alle ihre Grenzen sowie die Grenzen aller Staaten in Europa als unverletzlich […].', category: 'gesicherte Grenzen und Einflussbereiche' },
        { text: 'Die Teilnehmerstaaten werden sich ungeachtet ihrer gegenseitigen Beziehungen jeder direkten oder indirekten, individuellen oder kollektiven Einmischung in die inneren oder äußeren Angelegenheiten enthalten, die in die innerstaatliche Zuständigkeit eines anderen Teilnehmerstaates fallen.', category: 'gesicherte Grenzen und Einflussbereiche' },
        { text: 'Die Teilnehmerstaaten werden die Menschenrechte und Grundfreiheiten, einschließlich der Gedanken-, Gewissens-, Religions- oder Überzeugungsfreiheit für alle ohne Unterschied der Rasse, des Geschlechts, der Sprache oder der Religion achten.', category: 'Berufung für Bürger' },
        { text: 'Sie werden die wirksame Ausübung der zivilen, politischen, wirtschaftlichen, sozialen, kulturellen sowie der anderen Rechte und Freiheiten, die sich alle aus der dem Menschen innewohnenden Würde ergeben und für seine freie und volle Entfaltung wesentlich sind, fördern und ermutigen.', category: 'Berufung für Bürger' },
        { text: '[…] Erklärung über die Prinzipien, die die Beziehungen der Teilnehmerstaaten leiten […]' },
      ],
      solution: 'Grenzen/Einfluss: Unverletzlichkeit, Nichteinmischung; Bürger: Achtung und Förderung der Menschenrechte',
      explanation: 'Die östlichen Regierungen suchten die Anerkennung der Grenzen. Die veröffentlichten Menschenrechtszusagen nutzten später Gruppen wie die Charta 77.',
    }),
    'ksze',
  ],
  [
    'ksze-ambivalenz',
    'Die KSZE-Schlussakte wurde von Regierungen beider Blöcke unterzeichnet und in Ost und West veröffentlicht. Ihre Wirkungen gingen teils über das hinaus, was die Beteiligten erwartet hatten.',
    cause(
      'Verbinde jeden Bestandteil der Entspannungspolitik mit seiner Wirkung.',
      [
        ['Anerkennung der bestehenden Grenzen als Tatsache', 'Die Regierungen im Osten fühlen sich außenpolitisch bestätigt'],
        ['Veröffentlichte Zusagen zu Menschenrechten', 'Bürgerrechtsgruppen können ihre Regierungen beim Wort nehmen'],
        ['Heißer Draht zwischen Washington und Moskau', 'In Krisen lassen sich Missverständnisse rascher klären'],
        ['Verträge der Bundesrepublik mit Moskau und Warschau', 'Ein Abkommen über Berlin und ein Grundlagenvertrag mit der DDR werden möglich'],
      ],
      'Entspannung stabilisierte zunächst die Verhältnisse und schuf zugleich Berührungen, die sie langfristig veränderten.',
    ),
  ],
  [
    'vertraege-zeit',
    'Die Entspannung entfaltete sich in mehreren Schritten, bevor Ende der 1970er-Jahre neue Spannungen aufkamen. Verhandlungen und Rüstung liefen dabei teilweise nebeneinander.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen von Entspannung und neuer Spannung auf den Zeitstrahl.',
      axis: { min: 1960, max: 1990, step: 1, tickStep: 5 },
      events: [
        { label: 'Atomteststopp in drei Umgebungen', year: 1963, tolerance: 1 },
        { label: 'Moskauer Vertrag', year: 1970, tolerance: 1 },
        { label: 'Schlussakte von Helsinki', year: 1975, tolerance: 1 },
        { label: 'NATO-Doppelbeschluss', year: 1979, tolerance: 1 },
      ],
      solution: '1963 Teststopp, 1970 Moskauer Vertrag, 1975 Helsinki, 1979 Doppelbeschluss',
      explanation: 'Der Doppelbeschluss verband ein Verhandlungsangebot mit der angekündigten Aufstellung neuer Raketen. Er wurde in der Bundesrepublik heftig umstritten.',
    }),
  ],
  [
    'karte-ost',
    'Nach dem Moskauer Vertrag schloss die Bundesrepublik zwischen 1970 und 1973 weitere Verträge mit östlichen Nachbarn und mit der DDR. Zusammen werden sie als Ostverträge bezeichnet.',
    historyMap({
      mode: 'select',
      map: 'europa-1956',
      question: 'Europakarte im Kalten Krieg: Mit welchen Staaten außer der Sowjetunion schloss die Bundesrepublik 1970 bis 1973 die Ostverträge? Tippe drei an.',
      regions: ['polen', 'tschechoslowakei', 'ddr', 'oesterreich', 'schweiz', 'italien', 'frankreich', 'jugoslawien', 'daenemark'],
      targets: ['polen', 'tschechoslowakei', 'ddr'],
      solution: 'Polen, DDR, Tschechoslowakei',
      explanation: 'Warschau 1970, Grundlagenvertrag 1972 und Prag 1973 ergänzten den Moskauer Vertrag. Den Grundlagenvertrag verstand die Bundesregierung nicht als völkerrechtliche Anerkennung der DDR als Ausland.',
    }),
  ],
  [
    'strategien',
    'Ost und West verfolgten unterschiedliche Mittel, um einen Atomkrieg zu vermeiden oder Spannungen abzubauen. Die Begriffe stehen für verschiedene Vorstellungen davon, was Sicherheit schafft.',
    match(
      'Ordne jedem Begriff des Kalten Krieges seine Beschreibung zu.',
      [
        ['Abschreckung', 'Die Aussicht auf vernichtende Antwort soll vom Angriff abhalten'],
        ['Eindämmung', 'Die Ausdehnung des gegnerischen Einflusses soll begrenzt werden'],
        ['Wandel durch Annäherung', 'Kontakte und Anerkennung von Tatsachen sollen Veränderung ermöglichen'],
        ['Rüstungskontrolle', 'Verträge begrenzen Waffen, ohne die Gegnerschaft zu beenden'],
      ],
      'Ein Sieg im Krieg soll das gegnerische System beseitigen',
      '„Wandel durch Annäherung“ ist die Formel, die Egon Bahr 1963 prägte. Sie bildete einen Grundgedanken der neuen Ostpolitik.',
    ),
  ],
  [
    'ostpolitik-kritik',
    'Um die neue Ostpolitik stritten Regierung und Opposition in der Bundesrepublik heftig. 1972 scheiterte ein Misstrauensvotum gegen Willy Brandt.',
    classify(
      'Streit um die Ostverträge: Ordne jedes Argument den Befürwortern oder den Kritikern zu.',
      ['Befürworter', 'Kritiker'],
      [
        ['Wer die Grenzen anerkennt, gewinnt Spielraum für Erleichterungen', 0],
        ['Kontakte zwischen Menschen halten die Nation zusammen', 0],
        ['Verzicht gibt Rechtspositionen preis, ohne genug dafür zu bekommen', 1],
        ['Die Verträge verfestigen die Teilung und stärken die SED', 1],
        ['Entspannung mit den Nachbarn dient auch der Sicherheit Berlins', 0],
      ],
      'Beide Seiten wollten die Einheit nicht förmlich aufgeben. Sie bewerteten verschieden, ob Anerkennung von Tatsachen ihr näher bringt oder sie erschwert.',
    ),
  ],
  [
    'nachruestung',
    'Ab 1977 stellte die Sowjetunion neue Mittelstreckenraketen auf. Die NATO antwortete 1979 mit einem Beschluss, der in der Bundesrepublik große Proteste auslöste.',
    mc(
      'Was ist mit dem NATO-„Doppelbeschluss“ von 1979 gemeint?',
      'Ein Verhandlungsangebot, verbunden mit der Drohung späterer Nachrüstung.',
      [
        'Ein Angebot der NATO an den Warschauer Pakt, beide Bündnisse schrittweise aufzulösen.',
        'Die Entscheidung, neue Raketen aufzustellen und darüber nicht mehr zu verhandeln.',
        'Die Zusage der USA, ihre Raketen aus Europa abzuziehen, sobald Moskau zustimmt.',
      ],
      '1983 begann die Stationierung. 1987 einigten sich USA und Sowjetunion im INF-Vertrag auf die Beseitigung dieser Waffenklasse.',
    ),
    'inf',
  ],
  [
    'sort-krise',
    'Zwischen 1961 und 1975 wechselten Krisen und Schritte der Verständigung. Die Entwicklung verlief also nicht in eine einzige Richtung.',
    sort(
      'Ordne die Ereignisse des Kalten Krieges nach der Zeit (früheste zuerst).',
      [
        'Bau der Berliner Mauer',
        'Sowjetische Raketen auf Kuba lösen eine Krise aus',
        'Ein heißer Draht verbindet Washington und Moskau',
        'Kniefall Willy Brandts in Warschau',
        'Unterzeichnung der Schlussakte von Helsinki',
      ],
      '1961 Mauerbau, 1962 Kubakrise, 1963 heißer Draht, 1970 Warschau, 1975 Helsinki.',
    ),
  ],
  [
    'erfunden',
    'Ob Abschreckung oder Verständigung den Frieden sicherte, ist eine Frage der Deutung. Urteile stützen sich auf unterschiedliche Ursachen.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Thesen zum Kalten Krieg: Welche erklären den Frieden mit Abschreckung, welche mit Verständigung?',
      source: example('Thesen zweier Kursgruppen zum Kalten Krieg'),
      categories: ['Abschreckung', 'Verständigung'],
      segments: [
        { text: 'Niemand begann einen Krieg, den er selbst nicht überlebt hätte.', category: 'Abschreckung' },
        { text: 'Verträge und regelmäßige Treffen machten die Absichten der Gegenseite berechenbarer.', category: 'Verständigung' },
        { text: 'Die Raketen auf beiden Seiten hielten die Führungen zur Vorsicht an.', category: 'Abschreckung' },
        { text: 'Handel und Besuche bauten Schritt für Schritt Misstrauen ab.', category: 'Verständigung' },
        { text: 'Am liebsten wäre mir ein Frieden ganz ohne Atomwaffen.' },
      ],
      solution: 'Abschreckung: Überleben, Raketen; Verständigung: Verträge und Treffen, Handel und Besuche',
      explanation: 'Beide Erklärungen können zusammen wirken. Wer nur eine nennt, muss erklären, warum die andere keine Rolle gespielt haben soll.',
    }),
  ],
  [
    'kuba-lehre',
    'Die Kubakrise zeigte, wie rasch eine Lage außer Kontrolle geraten kann. Beide Supermächte suchten danach nach Vorkehrungen gegen eine unbeabsichtigte Eskalation.',
    mc(
      'Welche Lehre zogen die Supermächte nach 1962 zuerst sichtbar aus der Kubakrise?',
      'Sie richteten eine direkte Verbindung ein, um in Krisen rasch zu reden.',
      [
        'Sie vereinbarten sofort, die Zahl ihrer Sprengköpfe auf beiden Seiten zu halbieren.',
        'Sie zogen ihre Truppen aus beiden deutschen Staaten ab, um Reibungen zu vermeiden.',
        'Sie übertrugen Entscheidungen über Raketen an die Generalversammlung der UNO.',
      ],
      'Der „heiße Draht“ und der Teststopp von 1963 waren erste Schritte einer Kontrolle der Konfrontation, ohne die Gegnerschaft zu beenden.',
    ),
    'kuba',
  ],
  [
    'entspannung-begriff',
    'Entspannungspolitik ersetzte den Gegensatz der Systeme nicht. Sie versuchte, ihn durch Regeln und Kontakte beherrschbar zu machen.',
    mc(
      'Was kennzeichnete die Entspannungspolitik um 1970 im Kern?',
      'Gegner regeln Streitfragen vertraglich, ohne ihre Gegnerschaft aufzugeben.',
      [
        'Der Westen erkennt die Herrschaft im Osten als demokratisch an und stellt Kritik ein.',
        'Beide Seiten rüsten ihre Streitkräfte ab und machen damit die Bündnisse entbehrlich.',
        'Handel ersetzt Verträge, während die politischen Streitfragen ausgeklammert bleiben.',
      ],
      'NATO und Warschauer Pakt bestanden fort. Neu waren Verhandlungen, Verträge und mehr Kontakte.',
    ),
  ],
])
// ---------------------------------------------------------------------------
// 7 Abrüstung und Rüstungskontrolle
// ---------------------------------------------------------------------------
const ABRUESTUNG = topic('abruestung', 'Rüstungskontrolle', [
  [
    'begriffe',
    'Abrüstung, Rüstungskontrolle und Nichtverbreitung verfolgen verwandte, aber nicht gleiche Ziele. Ein Vertrag kann Waffen begrenzen, ohne auch nur eine zu beseitigen.',
    match(
      'Ordne jedem Begriff der Sicherheitspolitik seine Beschreibung zu.',
      [
        ['Abrüstung', 'Vorhandene Waffen oder Truppen werden verringert oder beseitigt'],
        ['Rüstungskontrolle', 'Arten, Zahlen oder Einsatzregeln von Waffen werden vereinbart'],
        ['Nichtverbreitung', 'Weitere Staaten sollen bestimmte Waffen nicht erlangen'],
        ['Verifikation', 'Prüfungen stellen fest, ob Zusagen eingehalten werden'],
      ],
      'Ein Bündnis verspricht im Angriffsfall gegenseitigen Beistand',
      'Die Unterscheidung schützt vor Fehlschlüssen: Eine Obergrenze oberhalb des Bestands begrenzt, rüstet aber nicht ab.',
    ),
    'begriffe',
  ],
  [
    'voelkerbund-art8',
    'Die Satzung des Völkerbunds nannte die Verringerung der Rüstungen ausdrücklich als Voraussetzung des Friedens. Die Abrüstungskonferenz in Genf ab 1932 kam dennoch zu keinem Abkommen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen aus Artikel 8 der Völkerbundsatzung zeigen, dass die Mitglieder Rüstungen verringern wollten, ohne ihre Sicherheit aufzugeben?',
      source: original('Unterzeichner der Friedensverträge', 'Satzung des Völkerbunds, Art. 8 (Auszüge, amtliche Übersetzung)', 1919, 'RGBl. 1919 S. 717'),
      statement: 'Die Rüstungen sollen auf ein Mindestmaß sinken, das noch Sicherheit und gemeinsames Vorgehen erlaubt.',
      segments: [
        { text: 'Die Bundesmitglieder bekennen sich zu dem Grundsatz, daß die Aufrechterhaltung des Friedens eine Herabsetzung der nationalen Rüstungen auf das Mindestmaß erfordert, das mit der nationalen Sicherheit und mit der Erzwingung internationaler Verpflichtungen durch gemeinschaftliches Vorgehen vereinbar ist.', evidence: true },
        { text: 'Der Rat entwirft unter Berücksichtigung der geographischen Lage un[d] der besonderen Verhältnisse eines jeden Staates die Abrüstungspläne und unterbreitet sie den verschiedenen Regierungen zur Prüfung und Entscheidung.' },
        { text: 'Von zehn zu zehn Jahren sind diese Pläne einer Nachprüfung und gegeben[en]falls einer Berichtigung zu unterziehen.' },
      ],
      solution: 'Herabsetzung auf das Mindestmaß, vereinbar mit Sicherheit und gemeinsamem Vorgehen',
      explanation: 'Der Grundsatz band die Mitglieder an ein Ziel, ließ aber offen, was Sicherheit erfordert. Entscheiden sollten am Ende die Regierungen selbst.',
    }),
    'voelkerbund',
  ],
  [
    'genf',
    'Nach 1919 galten für Deutschland strenge Rüstungsgrenzen. Die Abrüstungskonferenz in Genf sollte ab 1932 eine allgemeine Verringerung vereinbaren.',
    cause(
      'Verbinde jede Ausgangslage mit der Folge für die Abrüstung zwischen den Weltkriegen.',
      [
        ['Deutschland ist stark begrenzt, die anderen Staaten kaum', 'Berlin fordert Gleichberechtigung durch Abrüstung der anderen oder eigene Aufrüstung'],
        ['Frankreich verlangt vor einer Verringerung Garantien für seine Sicherheit', 'Die Verhandlungen kommen nur schwer voran'],
        ['Das Deutsche Reich verlässt 1933 Konferenz und Völkerbund', 'Ein umfassendes Abkommen wird aussichtslos'],
      ],
      'Sicherheit und Gleichberechtigung ließen sich nicht zugleich befriedigen. Die nationalsozialistische Regierung nutzte den Streit, um offen aufzurüsten.',
    ),
    'genf',
  ],
  [
    'ptbt',
    'Der Vertrag über das Verbot von Kernwaffenversuchen von 1963 wurde zuerst von den USA, der Sowjetunion und Großbritannien geschlossen. Er entstand ein Jahr nach der Kubakrise.',
    source({
      mode: 'text',
      question: 'Analysiere Sätze aus dem Teststoppvertrag von 1963: Welche verbieten etwas, welche äußern ein weiter reichendes Ziel?',
      source: { author: 'USA, Sowjetunion und Großbritannien', title: 'Teststoppvertrag, Präambel und Art. I (Auszüge, amtliche Übersetzung der Schweiz)', year: 1963, reference: 'Systematische Rechtssammlung SR 0.515.01', kind: 'translation' },
      categories: ['Verbot', 'weiter reichendes Ziel'],
      segments: [
        { text: 'in Bekundung ihres Hauptzieles, raschestmöglich ein Abkommen über die allgemeine und vollständige Abrüstung unter strikter internationaler Kontrolle in Übereinstimmung mit den Zielen der Vereinten Nationen zu erreichen, […]', category: 'weiter reichendes Ziel' },
        { text: 'in dem Bestreben, die Einstellung aller Versuchsexplosionen von Kernwaffen für alle Zeiten zu erreichen, […]', category: 'weiter reichendes Ziel' },
        { text: '[…] haben folgendes vereinbart:' },
        { text: 'Jede der Parteien dieses Abkommens verpflichtet sich, jede Atomwaffen-Versuchsexplosion oder jede andere nukleare Explosion an jedem Ort unter ihrer Jurisdiktion oder Kontrolle zu verbieten, zu verhindern und nicht durchzuführen', category: 'Verbot' },
        { text: 'a. in der Atmosphäre, jenseits ihrer Begrenzung mit Einschluss des Weltraumes, oder unter Wasser einschliesslich der Territorialgewässer oder der hohen See; […]', category: 'Verbot' },
      ],
      solution: 'Verbot: Versuche in Atmosphäre, Weltraum, unter Wasser; Ziele: Abrüstung, Ende aller Versuche',
      explanation: 'Unterirdische Versuche blieben erlaubt, sofern kein radioaktiver Niederschlag die Grenzen überschritt. Die weiter reichenden Ziele waren Absichtserklärungen.',
    }),
    'teststopp',
  ],
  [
    'ptbt-urteil',
    'Der Teststopp von 1963 erfasste Atmosphäre, Weltraum und Wasser. Unter der Erde wurde weiter getestet.',
    mc(
      'Befund: Der Vertrag von 1963 verbot Atomtests in Atmosphäre, Weltraum und Wasser, nicht aber unter der Erde. Welches Urteil ist gedeckt?',
      'Er verringerte Schäden durch Niederschlag, bremste das Wettrüsten aber wenig.',
      [
        'Er bremste das Wettrüsten entscheidend, weil ohne Tests in der Luft keine neuen Waffen möglich waren.',
        'Er nützte vor allem der Sowjetunion, weil allein die USA auf Versuche unter der Erde verzichteten.',
        'Er verpflichtete die drei Mächte, ihre Bestände an Kernwaffen schrittweise zu verringern.',
      ],
      'Frankreich und China traten dem Vertrag nicht bei. Das umfassende Teststoppabkommen von 1996 ist noch nicht in Kraft (Stand 2026).',
    ),
    'teststopp',
  ],
  [
    'npv',
    'Der Vertrag über die Nichtverbreitung von Kernwaffen von 1968 unterscheidet zwischen Staaten mit und ohne Kernwaffen. Manche Artikel richten sich nur an eine Gruppe, andere an beide.',
    source({
      mode: 'text',
      question: 'Analysiere Artikel des Atomwaffensperrvertrags: Welche Pflichten treffen nur Kernwaffenstaaten, welche nur Staaten ohne Kernwaffen, welche alle Parteien, und wo wird ein Recht gewährt?',
      source: { author: 'Vertragsparteien', title: 'Vertrag über die Nichtverbreitung von Kernwaffen, Art. I, II, IV und VI (Auszüge, amtliche deutsche Übersetzung)', year: 1968, reference: 'Bundestags-Drucksache 7/994', kind: 'translation' },
      categories: ['nur Kernwaffenstaaten', 'nur andere Staaten', 'Pflicht aller', 'Recht'],
      segments: [
        { text: 'Jeder Kernwaffenstaat, der Vertragspartei ist, verpflichtet sich, Kernwaffen und sonstige Kernsprengkörper oder die Verfügungsgewalt darüber an niemanden unmittelbar oder mittelbar weiterzugeben […]', category: 'nur Kernwaffenstaaten' },
        { text: 'Jeder Nichtkernwaffenstaat, der Vertragspartei ist, verpflichtet sich, Kernwaffen und sonstige Kernsprengkörper oder die Verfügungsgewalt darüber von niemandem unmittelbar oder mittelbar anzunehmen, […]', category: 'nur andere Staaten' },
        { text: 'Dieser Vertrag ist nicht so auszulegen, als werde dadurch das unveräußerliche Recht aller Vertragsparteien beeinträchtigt, unter Wahrung der Gleichbehandlung und in Übereinstimmung mit den Artikeln I und II die Erforschung, Erzeugung und Verwendung der Kernenergie für friedliche Zwecke zu entwickeln.', category: 'Recht' },
        { text: 'Jede Vertragspartei verpflichtet sich, in redlicher Absicht Verhandlungen zu führen über wirksame Maßnahmen zur Beendigung des nuklearen Wettrüstens in naher Zukunft und zur nuklearen Abrüstung sowie über einen Vertrag zur allgemeinen und vollständigen Abrüstung unter strenger und wirksamer internationaler Kontrolle.', category: 'Pflicht aller' },
        { text: '[…] und einen Nichtkernwaffenstaat weder zu unterstützen noch zu ermutigen noch zu veranlassen, Kernwaffen oder sonstige Kernsprengkörper herzustellen oder sonstwie zu erwerben oder die Verfügungsgewalt darüber zu erlangen.', category: 'nur Kernwaffenstaaten' },
      ],
      solution: 'Kernwaffenstaaten: keine Weitergabe, keine Hilfe; andere: keine Annahme; alle: Verhandlungen; Recht: friedliche Nutzung',
      explanation: 'Art. VI verpflichtet jede Vertragspartei zu Verhandlungen, nennt aber keine Frist. Darauf stützt sich die Kritik, die Kernwaffenstaaten rüsteten zu wenig ab.',
    }),
    'npv',
  ],
  [
    'npv-ungleich',
    'Der Atomwaffensperrvertrag erlaubt den Staaten, die vor 1967 Kernwaffen gezündet hatten, deren Besitz. Alle anderen Vertragsparteien verzichten.',
    classify(
      'Streit um den Atomwaffensperrvertrag: Ordne die Argumente.',
      ['spricht für den Vertrag', 'Kritik am Vertrag'],
      [
        ['Weniger Kernwaffenstaaten bedeuten weniger mögliche Entscheider über einen Einsatz', 0],
        ['Er schreibt zwei Klassen von Staaten fest', 1],
        ['Kontrollen schaffen Vertrauen in die friedliche Nutzung der Kernenergie', 0],
        ['Die Abrüstungszusage der Kernwaffenstaaten bleibt vage', 1],
        ['Ohne Vertrag läge ein Wettlauf in vielen Regionen näher', 0],
      ],
      'Sicherheit und Gleichheit stehen hier in Spannung. Ein Urteil muss abwägen, was ohne den Vertrag zu erwarten wäre.',
    ),
    'npv',
  ],
  [
    'zeit',
    'Rüstungsabkommen entstanden in Phasen der Entspannung und wurden in Phasen der Spannung infrage gestellt. Sie begrenzten teils Versuche, teils Weitergabe und teils Bestände.',
    timeline({
      mode: 'place',
      question: 'Lege vier Verträge über Kernwaffen und Raketen auf den Zeitstrahl.',
      axis: { min: 1960, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'Teststopp in drei Umgebungen', year: 1963, tolerance: 1 },
        { label: 'Nichtverbreitungsvertrag', year: 1968, tolerance: 1 },
        { label: 'SALT I mit Raketenabwehrvertrag', year: 1972, tolerance: 1 },
        { label: 'INF-Vertrag', year: 1987, tolerance: 2 },
      ],
      solution: '1963 Teststopp, 1968 Nichtverbreitung, 1972 SALT I, 1987 INF',
      explanation: 'SALT I begrenzte Zahlen und Raketenabwehr. Erst der INF-Vertrag beseitigte eine ganze Klasse von Waffensystemen.',
    }),
  ],
  [
    'inf',
    'Der INF-Vertrag von 1987 betraf landgestützte Raketen mittlerer Reichweite. Er entstand in einer Phase neuer Verständigung unter Reagan und Gorbatschow.',
    mc(
      'Worin ging der INF-Vertrag von 1987 über die früheren Begrenzungsabkommen hinaus?',
      'Er beseitigte eine ganze Waffenklasse und erlaubte Kontrollen vor Ort.',
      [
        'Er begrenzte die künftige Zahl der Raketen und ließ die vorhandenen Bestände bestehen.',
        'Er verbot die Kernwaffen beider Staaten, auch die auf U-Booten und in Flugzeugen.',
        'Er setzte auf gegenseitiges Vertrauen und verzichtete auf Prüfungen in den Anlagen.',
      ],
      'Die Kontrollen vor Ort waren neu in diesem Umfang. 2019 endete der Vertrag, nachdem sich beide Seiten gegenseitig Verstöße vorgeworfen hatten.',
    ),
    'inf',
  ],
  [
    'ende-regime',
    'Mehrere Abkommen zwischen Washington und Moskau sind in den letzten Jahrzehnten weggefallen oder ausgelaufen. Damit fehlen (Stand Dezember 2026) für viele Waffen vertragliche Grenzen.',
    sort(
      'Ordne die Stationen der Rüstungskontrolle zwischen USA und Russland nach der Zeit (früheste zuerst).',
      [
        'Unterzeichnung von START I',
        'Die USA verlassen den Raketenabwehrvertrag',
        'Unterzeichnung von New START',
        'Der INF-Vertrag endet',
        'New START läuft aus',
      ],
      'START I 1991, Austritt aus dem ABM-Vertrag 2002, New START 2010, Ende des INF-Vertrags 2019, Auslaufen von New START 2026.',
    ),
    'ende',
  ],
  [
    'verifikation',
    'Ein Abrüstungsversprechen nützt wenig, wenn niemand prüfen kann, ob es eingehalten wird. Kontrollen berühren aber die Geheimhaltung der Staaten.',
    multi(
      'Welche Maßnahmen dienen der Überprüfung eines Rüstungsvertrags? Wähle alle zutreffenden.',
      ['Inspektionen vor Ort', 'Austausch von Daten über Bestände', 'Beobachtung mit Satelliten'],
      ['Einseitige Versicherung der eigenen Regierung', 'Veröffentlichung des Vertragstexts im Gesetzblatt'],
      'Daten, Inspektionen und technische Beobachtung ergänzen sich. Ohne sie bleibt nur das Misstrauen oder das bloße Vertrauen.',
    ),
    'verifikation',
  ],
  [
    'sicherheitsdilemma',
    'Ein Staat rüstet auf, um sich zu schützen. Sein Nachbar fühlt sich dadurch bedroht und rüstet ebenfalls auf, sodass am Ende beide weniger sicher sein können.',
    mc(
      'In der internationalen Politik können Schutzmaßnahmen eines Staates Nachbarn so bedrohen, dass eine Rüstungsspirale entsteht. Wie nennt man diese Lage?',
      'Sicherheitsdilemma',
      ['Gewaltmonopol des Staates', 'Wirtschaftliche Verflechtung', 'Kollektive Sicherheit'],
      'Das Sicherheitsdilemma erklärt, warum gegenseitige, überprüfbare Schritte für die Abrüstung wichtig sind.',
    ),
    'dilemma',
  ],
  [
    'gap',
    'In der KSZE-Schlussakte wurden Maßnahmen vereinbart, die militärische Übungen für die Gegenseite berechenbarer machen sollten, etwa die Ankündigung größerer Manöver. Weitere Regeln betrafen den Austausch von Beobachtern.',
    write(
      'Staaten kündigen große Manöver an und laden Beobachter ein. Wie heißt diese Art von Maßnahmen: …bildende Maßnahmen?',
      ['vertrauensbildende', 'Vertrauen', 'Vertrauens', 'vertrauensbildend'],
      'Sie verringern das Risiko, dass eine Übung für einen Angriff gehalten wird, ohne selbst Waffen abzubauen.',
    ),
    'vertrauen',
  ],
  [
    'erfunden',
    'Abrüstungsdebatten mischen oft Ziele, Mittel und Bedingungen. Wer sie trennt, erkennt, worüber eigentlich gestritten wird.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Forderungen: Welche nennen ein Ziel, welche ein Mittel der Kontrolle?',
      source: example('Forderungen aus einer Abrüstungsdebatte'),
      categories: ['Ziel', 'Mittel der Kontrolle'],
      segments: [
        { text: 'Am Ende soll es keine Atomwaffen mehr geben.', category: 'Ziel' },
        { text: 'Inspektoren müssen die Anlagen ohne lange Vorankündigung besuchen dürfen.', category: 'Mittel der Kontrolle' },
        { text: 'Die Zahl der Sprengköpfe soll in einer Region sinken.', category: 'Ziel' },
        { text: 'Beide Seiten melden jährlich ihre Bestände.', category: 'Mittel der Kontrolle' },
        { text: 'Ohne Abrüstung kann ich mir keine gute Zukunft vorstellen.' },
      ],
      solution: 'Ziele: keine Atomwaffen, weniger Sprengköpfe; Mittel: Inspektionen, Meldungen',
      explanation: 'Ziele sind oft weithin geteilt, Mittel dagegen umstritten, weil sie Geheimhaltung und Souveränität berühren.',
    }),
  ],
  [
    'washington',
    'Auf der Washingtoner Konferenz 1921/22 vereinbarten die führenden Seemächte Obergrenzen für große Kriegsschiffe. Kleinere Schiffstypen blieben weitgehend unbegrenzt.',
    mc(
      'Die Seemächte begrenzten 1922 die Tonnage großer Kriegsschiffe, nicht aber alle Schiffstypen. Welche Folge liegt für die Rüstungskontrolle nahe?',
      'Das Wettrüsten kann sich auf die nicht begrenzten Waffen verlagern.',
      [
        'Die Seemächte stellen den Bau von Kriegsschiffen in den folgenden Jahren ein.',
        'Die Obergrenzen beenden die Rivalität, weil ähnlich starke Flotten keinen Streit mehr haben.',
        'Die Begrenzung bleibt folgenlos, weil große Schiffe für Seemächte unwichtig sind.',
      ],
      'Teilabkommen lenken den Wettbewerb oft um. Deshalb wurde über weitere Schiffsklassen später erneut verhandelt.',
    ),
    'washington',
  ],
])
// ---------------------------------------------------------------------------
// 8 Europäische Integration als Friedensprojekt
// ---------------------------------------------------------------------------
const INTEGRATION = topic('integration', 'Europäische Integration', [
  [
    'schuman-quelle',
    'Am 9. Mai 1950 trat der französische Außenminister Robert Schuman mit einem Vorschlag für die Kohle- und Stahlindustrie an die Öffentlichkeit. Er sah dafür eine neuartige Behörde vor.',
    source({
      mode: 'text',
      question: 'Analysiere die Schuman-Erklärung vom Mai 1950: Welche Sätze begründen den Vorschlag mit Frieden und Krieg, welche machen die neue Behörde von den einzelnen Regierungen unabhängig oder stellen sie über sie?',
      source: { author: 'Robert Schuman', title: 'Erklärung der französischen Regierung (Auszüge, deutsche Übersetzung aus dem Französischen)', year: 1950, reference: '9. Mai 1950', kind: 'translation' },
      categories: ['Begründung mit Frieden und Krieg', 'überstaatliche Behörde'],
      segments: [
        { text: 'Der Friede der Welt kann nicht gewahrt werden ohne schöpferische Anstrengungen, die der Größe der Bedrohung entsprechen.', category: 'Begründung mit Frieden und Krieg' },
        { text: '[…] die Errichtung einer neuen Hohen Behörde, deren Entscheidungen für Frankreich, Deutschland und die anderen teilnehmenden Länder bindend sein werden, […]', category: 'überstaatliche Behörde' },
        { text: 'Europa ist nicht zustande gekommen, wir haben den Krieg gehabt.', category: 'Begründung mit Frieden und Krieg' },
        { text: 'Die gemeinsame Hohe Behörde, die mit der Funktion der ganzen Verwaltung betraut ist, wird sich aus unabhängigen Persönlichkeiten zusammensetzen, […]', category: 'überstaatliche Behörde' },
        { text: 'Die Einrichtung einer Hohen Behörde präjudiziert in keiner Weise die Frage des Eigentums an den Betrieben.' },
      ],
      solution: 'Frieden/Krieg: Friede der Welt, versäumtes Europa; überstaatlich: bindende Entscheidungen, unabhängige Persönlichkeiten',
      explanation: 'Schuman begründet den Plan politisch und schlägt dafür etwas Neues vor: eine Behörde, deren Entscheidungen die Mitgliedstaaten binden. Die Eigentumsfrage lässt er ausdrücklich offen.',
    }),
    'schuman',
  ],
  [
    'schuman-methode',
    'Der Schuman-Plan setzte auf schrittweise Zusammenarbeit statt auf eine sofortige Vereinigung Europas. Kohle und Stahl sollten der Anfang sein.',
    mc(
      'Mit welcher Methode wollte der Schuman-Plan von 1950 den Frieden in Europa sichern?',
      'Gemeinsame Kontrolle einzelner Schlüsselbereiche schafft Schritt für Schritt Bindungen.',
      [
        'Die europäischen Staaten gründen zuerst einen Bundesstaat mit gemeinsamer Regierung.',
        'Die Nachbarn sichern sich durch ein Militärbündnis gegen einen deutschen Angriff ab.',
        'Frankreich übernimmt die Leitung der deutschen Kohle- und Stahlwerke auf Dauer.',
      ],
      'Der Ansatz heißt oft funktionalistisch: Zusammenarbeit in einem Bereich zieht weitere nach sich. Ob das immer so geschieht, ist umstritten.',
    ),
    'schuman',
  ],
  [
    'vertiefung',
    'Die europäische Einigung hat zwei Richtungen: Die Mitglieder können mehr gemeinsam regeln, und es können weitere Staaten dazukommen. Beides verlangt Verträge und Zustimmung.',
    classify(
      'Europäische Einigung: Ist der Schritt eine Vertiefung (mehr gemeinsame Regelungen) oder eine Erweiterung (mehr Mitglieder)?',
      ['Vertiefung', 'Erweiterung'],
      [
        ['Das Europäische Parlament wird 1979 erstmals direkt gewählt', 0],
        ['Griechenland wird 1981 Mitglied', 1],
        ['Der Vertrag von Maastricht vereinbart eine gemeinsame Außenpolitik', 0],
        ['Österreich, Finnland und Schweden treten 1995 bei', 1],
        ['Viele Mitgliedstaaten führen den Euro als gemeinsame Währung ein', 0],
        ['Polen und neun weitere Staaten kommen 2004 hinzu', 1],
      ],
      'Vertiefung und Erweiterung können sich stützen, aber auch behindern: Je mehr Mitglieder mitentscheiden, desto schwerer kann eine Einigung sein.',
    ),
    'vertiefung',
  ],
  [
    'egks',
    'Die Montanunion erhielt gemeinsame Organe, die teilweise über die Regierungen der Mitgliedstaaten hinweg entscheiden konnten. Ihr Zusammenspiel wurde im Vertrag über die Montanunion geregelt.',
    match(
      'Ordne jedem Organ der Montanunion seine Aufgabe zu.',
      [
        ['Hohe Behörde', 'Verwaltet Kohle und Stahl unabhängig von einzelnen Regierungen'],
        ['Ministerrat', 'Vertritt die Regierungen der Mitgliedstaaten'],
        ['Gemeinsame Versammlung', 'Abgeordnete aus den Parlamenten üben Kontrolle aus'],
        ['Gerichtshof', 'Prüft, ob Recht und Vertrag eingehalten werden'],
      ],
      'Eine Streitmacht sichert die Außengrenzen Europas',
      'Neu war, dass Staaten einen Teil ihrer Entscheidungsrechte an gemeinsame Organe übertrugen.',
    ),
    'egks-organe',
  ],
  [
    'grundgesetz',
    'Das Grundgesetz von 1949 entstand wenige Jahre nach einem Angriffskrieg. Es regelte, wie sich die Bundesrepublik international binden kann und was in ihr nicht geschehen darf.',
    source({
      mode: 'text',
      question: 'Analysiere Artikel 24 und 26 des Grundgesetzes in der Fassung von 1949: Welche Sätze eröffnen dem Bund eine Möglichkeit, welche legen eine Pflicht oder ein Verbot fest?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 24 und 26 (Auszüge)', 1949, 'BGBl. 1949 S. 1'),
      categories: ['Möglichkeit', 'Pflicht oder Verbot'],
      segments: [
        { text: 'Der Bund kann durch Gesetz Hoheitsrechte auf zwischenstaatliche Einrichtungen übertragen.', category: 'Möglichkeit' },
        { text: 'Der Bund kann sich zur Wahrung des Friedens einem System gegenseitiger kollektiver Sicherheit einordnen; […]', category: 'Möglichkeit' },
        { text: '[…] wird der Bund Vereinbarungen über eine allgemeine, umfassende, obligatorische, internationale Schiedsgerichtsbarkeit beitreten.', category: 'Pflicht oder Verbot' },
        { text: 'Handlungen, die geeignet sind und in der Absicht vorgenommen werden, das friedliche Zusammenleben der Völker zu stören, insbesondere die Führung eines Angriffskrieges vorzubereiten, sind verfassungswidrig.', category: 'Pflicht oder Verbot' },
      ],
      solution: 'Möglichkeit: Hoheitsrechte übertragen, kollektiver Sicherheit beitreten; Pflicht/Verbot: Schiedsgerichtsbarkeit, Verbot friedensstörender Handlungen',
      explanation: 'Die Verfassung öffnet den Staat für internationale Bindungen und verbietet zugleich die Vorbereitung eines Angriffskrieges. Die offene Verfassung machte die europäische Integration möglich.',
    }),
    'grundgesetz',
  ],
  [
    'motive',
    'Für die Integration gab es mehrere Beweggründe: Frieden, Wirtschaft, Sicherheit und die Einbindung Westdeutschlands. Die Interessen beider Staaten unterschieden sich deutlich.',
    classify(
      'Motive der europäischen Einigung: Aus wessen Sicht standen sie besonders im Vordergrund?',
      ['Frankreich', 'Bundesrepublik'],
      [
        ['Zugriff auf deutsche Kohle ohne eine neue Besatzung sichern', 0],
        ['Die deutsche Schwerindustrie in gemeinsame Kontrolle einbinden', 0],
        ['Als gleichberechtigter Partner anerkannt werden', 1],
        ['Schritt für Schritt Souveränität zurückgewinnen', 1],
        ['Den früheren Kriegsgegner wirksam beaufsichtigen', 0],
      ],
      'Beide Seiten verfolgten eigene Interessen. Gerade weil sich diese im selben Vertrag vereinbaren ließen, war er möglich.',
    ),
    'motive',
  ],
  [
    'evg',
    'Die Einigung Europas umfasste wirtschaftliche und militärische Vorhaben. Nicht alle davon wurden verwirklicht.',
    cause(
      'Verbinde jedes Vorhaben der Einigung mit seinem Ergebnis.',
      [
        ['Europäische Verteidigungsgemeinschaft', 'Scheitert 1954 am französischen Parlament, die Bundesrepublik tritt 1955 der NATO bei'],
        ['Montanunion', 'Nimmt 1952 die Arbeit auf und wird Vorbild für weitere Gemeinschaften'],
        ['Römische Verträge von 1957', 'Schaffen mit Wirtschaftsgemeinschaft und Atomgemeinschaft neue Bereiche'],
      ],
      'Die Integration verlief nicht geradlinig. Militärische Zusammenarbeit erwies sich als heikler als wirtschaftliche.',
    ),
    'evg',
  ],
  [
    'zeit',
    'Aus sechs Staaten und zwei Industriezweigen wurde in Jahrzehnten eine Union mit vielen Aufgaben. Jede Etappe brauchte die Zustimmung der beteiligten Staaten.',
    timeline({
      mode: 'place',
      question: 'Lege vier Etappen der europäischen Einigung auf den Zeitstrahl.',
      axis: { min: 1950, max: 2010, step: 1, tickStep: 10 },
      events: [
        { label: 'Römische Verträge', year: 1957, tolerance: 2 },
        { label: 'Erste Direktwahl des Parlaments', year: 1979, tolerance: 2 },
        { label: 'Vertrag von Maastricht', year: 1992, tolerance: 2 },
        { label: 'Große Osterweiterung', year: 2004, tolerance: 2 },
      ],
      solution: '1957 Römische Verträge, 1979 Direktwahl, 1992 Maastricht, 2004 Osterweiterung',
      explanation: 'Die Schritte vertieften die Zusammenarbeit und erweiterten den Kreis. Die Erweiterung 2004 band viele Staaten ein, die vor 1989 zum Ostblock gehört hatten.',
    }),
  ],
  [
    'erweiterung-lagen',
    'Die Gemeinschaft und später die Union wuchsen in mehreren Schritten. Die Beitrittswünsche entstanden in unterschiedlichen politischen Lagen.',
    cause(
      'Verbinde jede Beitrittsrunde der europäischen Einigung mit der Lage, in der sie stand.',
      [
        ['Griechenland 1981, Spanien und Portugal 1986', 'Junge Demokratien suchen nach dem Ende von Diktaturen Halt'],
        ['Österreich, Finnland und Schweden 1995', 'Nach dem Ost-West-Konflikt lässt sich der Beitritt leichter mit Neutralität vereinbaren'],
        ['Staaten Mitteleuropas und im Baltikum 2004', 'Länder, deren Politik Moskau mitbestimmt hatte, binden sich an den Westen'],
      ],
      'Erweiterungen waren jeweils mit eigenen Erwartungen verbunden: an Demokratie, Wohlstand und Sicherheit.',
    ),
    'erweiterungen',
  ],
  [
    'demokratie',
    'Griechenland, Spanien und Portugal traten nach dem Ende ihrer Diktaturen bei, mehrere Staaten Mitteleuropas nach 1989. Damit veränderte sich auch die politische Ordnung im Inneren dieser Staaten.',
    mc(
      'Warum gelten die Erweiterungen der europäischen Gemeinschaft von 1981, 1986 und 2004 auch als Beitrag zum Frieden?',
      'Der Beitritt war an Bedingungen wie demokratische Ordnung und Rechtsstaat geknüpft.',
      [
        'Die neuen Mitglieder wurden mit dem Beitritt wirtschaftlich ebenso stark wie die alten.',
        'Die neuen Mitglieder mussten vorher aus ihren Militärbündnissen wieder austreten.',
        'Mit dem Beitritt galten die Konflikte im Inneren dieser Staaten als beigelegt.',
      ],
      'Die Aussicht auf Beitritt wirkte als Anreiz für Reformen; ausdrückliche Beitrittskriterien beschloss die EU 1993. Ob die Bedingungen auf Dauer eingehalten werden, bleibt eine Aufgabe.',
    ),
    'erweiterungen',
  ],
  [
    'frieden-grenzen',
    'Zwischen den Mitgliedern der Europäischen Gemeinschaft und später der Union hat es keinen Krieg gegeben. Die Forschung sieht dafür mehrere Gründe.',
    multi(
      'Welche Faktoren haben neben der europäischen Integration zum Frieden in Westeuropa beigetragen? Wähle alle zutreffenden.',
      ['Das Verteidigungsbündnis NATO', 'Demokratische Regierungen in den Staaten', 'Die abschreckende Lage im Kalten Krieg'],
      ['Ein verlässlicher Schutz durch den UN-Sicherheitsrat im Kalten Krieg', 'Ein gemeinsames europäisches Heer seit den 1950er-Jahren'],
      'Wer den Frieden allein auf die Integration zurückführt, übersieht Bündnis, Abschreckung und Demokratie.',
    ),
    'faktoren',
  ],
  [
    'maastricht',
    'Mit dem Vertrag von Maastricht entstand die Europäische Union. Er ergänzte die Gemeinschaft um gemeinsame Außen- und Sicherheitspolitik und Zusammenarbeit in Justiz und Innerem.',
    write(
      'Welches Wort beschreibt Entscheidungen, die für die Mitgliedstaaten verbindlich sind und über ihnen stehen: …national?',
      ['supranational', 'supra', 'supra-national'],
      'Supranational heißt, dass Organe auch gegen den Willen einzelner Regierungen bindend entscheiden können. Zwischenstaatlich heißt dagegen, dass jede Regierung zustimmen muss.',
    ),
    'supranational',
  ],
  [
    'erfunden',
    'Über die Europäische Union wird mit ganz unterschiedlichen Maßstäben geurteilt: Frieden, Wohlstand, Mitsprache oder Selbstbestimmung. Wer urteilt, sollte beide Seiten prüfen.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Stimmen zur EU: Welche Äußerungen betonen den Gewinn, welche den Preis der Integration?',
      source: example('Stimmen aus einer Kursdiskussion zur EU'),
      categories: ['Gewinn', 'Preis'],
      segments: [
        { text: 'Seit Jahrzehnten führen die Mitglieder keinen Krieg gegeneinander.', category: 'Gewinn' },
        { text: 'Manche Entscheidung wird in Brüssel getroffen, obwohl die Menschen daheim anders wollen.', category: 'Preis' },
        { text: 'Offene Grenzen machen Austausch und Reisen leichter.', category: 'Gewinn' },
        { text: 'Die Verfahren sind für viele schwer zu verstehen.', category: 'Preis' },
        { text: 'Für mich gehört Europa einfach zu unserem Alltag.' },
      ],
      solution: 'Gewinn: Frieden, Austausch; Preis: Abgabe von Entscheidungen, komplizierte Verfahren',
      explanation: 'Ein Urteil gewichtet Gewinn und Preis. Dabei ist zu fragen, wer jeweils gewinnt und wer etwas abgibt.',
    }),
  ],
  [
    'nachfolge-heute',
    'Die Europäische Union erhielt 2012 den Friedensnobelpreis. Gleichzeitig wird über ihre Rolle bei Kriegen außerhalb ihrer Grenzen gestritten.',
    mc(
      'Was lässt sich aus der Verleihung des Friedensnobelpreises 2012 an die EU sicher ableiten?',
      'Ihr Beitrag zu Aussöhnung und Frieden in Europa wurde öffentlich gewürdigt.',
      [
        'Die EU erhielt damit den Auftrag, Kriege außerhalb Europas militärisch zu beenden.',
        'Streit zwischen den Mitgliedstaaten ist seit der Verleihung rechtlich ausgeschlossen.',
        'Die EU sichert den Frieden seitdem mit einem eigenen Heer anstelle der Staaten.',
      ],
      'Eine Auszeichnung ist ein Urteil einer Jury, kein Beweis über alle Ursachen. Sie kann man mit Gründen teilen oder kritisieren.',
    ),
    'nobel',
  ],
  [
    'einbindung',
    'Nach 1945 stellte sich die Frage, wie ein wirtschaftlich erstarkendes Westdeutschland kein neues Risiko für seine Nachbarn werden sollte. Verschiedene Wege wurden erwogen oder erprobt.',
    cause(
      'Nach 1945 konnte man auf verschiedene Weise mit Deutschland umgehen. Verbinde jede Möglichkeit mit ihrem Nachteil oder Vorteil.',
      [
        ['Dauerhafte Kontrolle durch Besatzungsmächte', 'Sie kostet viel und verweigert den Deutschen Gleichberechtigung'],
        ['Zerschlagung der Industrie', 'Sie schwächt den Wiederaufbau und die Wirtschaft der Nachbarn'],
        ['Gemeinsame Verwaltung von Kohle und Stahl', 'Sie bindet alle Partner an gleiche Regeln und gibt Westdeutschland einen Platz am Tisch'],
      ],
      'Integration verband Kontrolle mit Gleichberechtigung. Deshalb konnte sie für beide Seiten annehmbar werden.',
    ),
  ],
  [
    'westbindung',
    'Bundeskanzler Konrad Adenauer band die Bundesrepublik seit 1949 eng an die westlichen Staaten. Die SPD unter Kurt Schumacher und später Kritiker der Wiederbewaffnung widersprachen mit eigenen Argumenten.',
    classify(
      'Streit um Adenauers Westintegration: Ordne jedes Argument den Befürwortern oder den Kritikern zu.',
      ['Befürworter', 'Kritiker'],
      [
        ['Nur als verlässlicher Partner gewinnt der westdeutsche Staat Schritt für Schritt Souveränität', 0],
        ['Die feste Bindung an ein Lager macht die Einheit Deutschlands unwahrscheinlicher', 1],
        ['Freiheit und Sicherheit sind angesichts der sowjetischen Macht nur im Westen zu haben', 0],
        ['Ein Angebot zu Verhandlungen über ein neutrales Gesamtdeutschland sollte ernsthaft geprüft werden', 1],
        ['Die Einbindung nimmt den Nachbarn die Furcht vor einem deutschen Alleingang', 0],
      ],
      'Mit den Pariser Verträgen erhielt die Bundesrepublik 1955 weitgehende Souveränität und trat der NATO bei. Ob die Stalin-Note von 1952 eine echte Chance auf Einheit bot, ist bis heute umstritten.',
    ),
    'westbindung',
  ],
])
// ---------------------------------------------------------------------------
// 9 Wahlthema Rezeption: historische Person oder Ereignis
// ---------------------------------------------------------------------------
const PERSON = topic('person', 'Erinnerungskultur', [
  [
    'marx',
    'Karl Marx schrieb 1852 über die Revolutionen in Frankreich. Er fragte, warum sich Handelnde in Umbruchzeiten in die Kleider früherer Epochen hüllen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Sätze aus Marx’ Schrift „Der achtzehnte Brumaire“ zeigen, dass sich Handelnde auf frühere Epochen berufen, um Neues zu tun?',
      source: original('Karl Marx', 'Der achtzehnte Brumaire des Louis Bonaparte, Kapitel I (Auszug)', 1852, 'MEW 8'),
      statement: 'In Krisen borgen Handelnde Namen und Kostüme der Vergangenheit.',
      segments: [
        { text: 'Die Menschen machen ihre eigene Geschichte, aber sie machen sie nicht aus freien Stücken, nicht unter selbstgewählten, sondern unter unmittelbar vorgefundenen, gegebenen und überlieferten Umständen.' },
        { text: 'Die Tradition aller toten Geschlechter lastet wie ein Alp auf dem Gehirne der Lebenden.' },
        { text: '[…] gerade in solchen Epochen revolutionärer Krise beschwören sie ängstlich die Geister der Vergangenheit zu ihrem Dienste herauf, entlehnen ihnen Namen, Schlachtparole, Kostüm, […].', evidence: true },
        { text: 'So maskierte sich Luther als Apostel Paulus, die Revolution von 1789-1814 drapierte sich abwechselnd als römische Republik und als römisches Kaisertum, […].', evidence: true },
      ],
      solution: 'Beschwören der Geister der Vergangenheit; Luther als Paulus, Revolution als römische Republik',
      explanation: 'Marx beschreibt Rückgriffe auf Geschichte als Mittel, um Neues zu legitimieren. Zugleich betont er, dass niemand frei von überlieferten Umständen handelt.',
    }),
    'marx',
  ],
  [
    'ebert',
    'Am 6. Februar 1919 eröffnete Friedrich Ebert die Nationalversammlung in Weimar. Die neue Republik musste sich Vorbilder und eine Herkunft geben.',
    source({
      mode: 'text',
      question: 'Analysiere Eberts Rede von 1919: Welche Sätze knüpfen an eine Tradition an, welche grenzen sich von einer anderen ab?',
      source: original('Friedrich Ebert', 'Rede zur Eröffnung der Nationalversammlung (Auszüge)', 1919, '6. Februar 1919'),
      categories: ['Anknüpfen', 'Abgrenzen'],
      segments: [
        { text: 'Wie der 9. November 1918 angeknüpft hat an den 18. März 1848, so müssen wir hier in Weimar die Wandlung vollziehen vom Imperialismus zum Idealismus, von der Weltmacht zur geistigen Größe.', category: 'Anknüpfen' },
        { text: 'Jetzt muß der Geist von Weimar, der Geist der großen Philosophen und Dichter, wieder unser Leben erfüllen.', category: 'Anknüpfen' },
        { text: 'Die alten Grundlagen der deutschen Machtstellung sind für immer zerbrochen.', category: 'Abgrenzen' },
        { text: 'Die preußische Hegemonie, das hohenzollernsche Heer, die Politik der schimmernden Wehr sind bei uns für alle Zukunft unmöglich geworden.', category: 'Abgrenzen' },
      ],
      solution: 'Anknüpfen: 1848 und Geist von Weimar; Abgrenzen: alte Machtstellung, Hohenzollern, „schimmernde Wehr“',
      explanation: 'Die Rede wählt 1848 und die Klassik als Herkunft und weist die Kaiserzeit zurück. So wird Geschichte zur Begründung einer politischen Ordnung.',
    }),
    'ebert',
  ],
  [
    'luther',
    'Über Jahrhunderte haben sich sehr verschiedene Gruppen auf Martin Luther berufen. Die Anlässe reichten von Studententreffen über Kriegsjahre bis zu staatlichen Gedenkfeiern.',
    classify(
      'Lutherbilder: Ordne jede erdachte Deutung der Zeit zu, in der sie am besten passt.',
      ['um 1817', '1917', 'DDR 1983'],
      [
        ['Studenten feiern Luther als Vorbild für Gewissensfreiheit und nationale Einheit', 0],
        ['Ein Aufruf stellt Luther als standhaften Kämpfer dar, der zum Durchhalten im Krieg ermutigt', 1],
        ['Eine staatliche Ehrung würdigt Luther nun als Teil des fortschrittlichen Erbes', 2],
        ['Ein Redner verbindet die Thesen mit dem Kampf gegen eine fremde Herrschaft kurz zuvor', 0],
        ['Nach Jahren scharfer Kritik werden Luthers Leistungen ausdrücklich anerkannt', 2],
      ],
      'Dieselbe Person dient je nach Zeit anderen Zielen. Wer die Deutung verstehen will, fragt nach dem Anlass und nach dem, der deutet.',
    ),
    'luther',
  ],
  [
    'heine-luther',
    'Heinrich Heine schrieb 1834 im Pariser Exil über die deutsche Geistesgeschichte. In Deutschland stritt man damals heftig über die Zensur.',
    source({
      mode: 'text',
      question: 'Heinrich Heine über Luther: Welche Sätze würdigen Luther und seine Zeit, welche leiten daraus einen Anspruch für Heines eigene Gegenwart ab?',
      source: original('Heinrich Heine', 'Zur Geschichte der Religion und Philosophie in Deutschland, Erstes Buch (Auszüge)', 1835, 'Der Salon, Band 2'),
      categories: ['Würdigung der Vergangenheit', 'Anspruch an die Gegenwart'],
      segments: [
        { text: 'Ruhm dem Luther! Ewiger Ruhm dem teuern Manne, dem wir die Rettung unserer edelsten Güter verdanken, und von dessen Wohltaten wir noch heute leben!', category: 'Würdigung der Vergangenheit' },
        { text: 'Dadurch entstand in Deutschland die sogenannte Geistesfreiheit, oder, wie man sie ebenfalls nennt, die Denkfreiheit.', category: 'Würdigung der Vergangenheit' },
        { text: '[…] und ich glaube ihre Lösung ist nicht schwer, wenn man bedenkt, daß die Preßfreiheit nichts anders ist, als die Konsequenz der Denkfreiheit und folglich ein protestantisches Recht.', category: 'Anspruch an die Gegenwart' },
        { text: 'Für Rechte dieser Art hat aber der Deutsche schon sein bestes Blut gegeben, und er dürfte wohl dahin gebracht werden, noch einmal in die Schranken zu treten.', category: 'Anspruch an die Gegenwart' },
        { text: 'Unter den protestantischen Geistlichen finden wir nicht selten die tugendhaftesten Menschen, […].' },
      ],
      solution: 'Würdigung: Ruhm für Luther, Entstehung der Denkfreiheit; Anspruch: Pressefreiheit als Folge der Denkfreiheit, Bereitschaft zum Kampf dafür',
      explanation: 'Heine lobt Luther nicht nur rückblickend. Er macht die Reformation zum Argument gegen die Zensur seiner Zeit: Wer sich protestantisch nennt, müsse auch die Pressefreiheit anerkennen.',
    }),
    'heine',
  ],
  [
    'denkmal-friedrich',
    'Das Reiterstandbild Friedrichs II. in Berlin wurde 1950 auf Weisung der DDR-Führung abgebaut und 1980 wieder Unter den Linden aufgestellt.',
    mc(
      'Befund: Die DDR ließ 1950 das Denkmal Friedrichs II. abbauen und stellte es 1980 wieder auf. Welche Deutung ist begründet?',
      'Das amtliche Geschichtsbild änderte sich und griff nun auch auf preußisches Erbe zurück.',
      [
        'Die DDR übernahm damit das Bild Friedrichs, wie es im Kaiserreich gepflegt worden war.',
        'Beide Entscheidungen hatten städtebauliche Gründe und sagen über das Geschichtsbild wenig.',
        'Die DDR bekannte sich mit der Aufstellung zur Monarchie als staatlichem Vorbild.',
      ],
      'Ende der 1970er-Jahre suchte die SED breitere Traditionen für die DDR. Die Vergangenheit blieb gleich, ihre Bewertung änderte sich.',
    ),
    'denkmal',
  ],
  [
    'tag-potsdam',
    'Am 21. März 1933 inszenierte die NS-Führung in Potsdam den Beginn des neuen Reichstags an der Garnisonkirche, in der Friedrich II. einst bestattet worden war.',
    cause(
      'Am „Tag von Potsdam“ 1933 setzte sich die neue Regierung in Szene. Verbinde jedes Element mit der Botschaft, die es vermitteln sollte.',
      [
        ['Ort an der Grabstätte preußischer Könige', 'Die neue Regierung erscheint als Erbin preußischer Tradition'],
        ['Auftritt mit dem alten Reichspräsidenten Hindenburg', 'Konservative Kreise sollen Vertrauen in den neuen Kanzler fassen'],
        ['Verbeugung Hitlers vor Hindenburg', 'Die Bewegung gibt sich als maßvoll und verbunden mit der Armee'],
      ],
      'Die Geschichte wurde als Kulisse benutzt, um Zustimmung zu gewinnen. Zwei Tage später beschloss der Reichstag das Ermächtigungsgesetz.',
    ),
    'potsdam',
  ],
  [
    'zeit',
    'Historische Personen und Ereignisse werden zu Jubiläen neu gedeutet. Die Jahrestage selbst haben eine Geschichte.',
    timeline({
      mode: 'place',
      question: 'Lege vier Anlässe des Erinnerns auf den Zeitstrahl.',
      axis: { min: 1800, max: 2000, step: 1, tickStep: 50 },
      events: [
        { label: 'Wartburgfest der Studenten', year: 1817, tolerance: 5 },
        { label: 'Reformationsfest im Weltkrieg', year: 1917, tolerance: 5 },
        { label: 'Jubiläum der Märzrevolution', year: 1948, tolerance: 5 },
        { label: 'Frankreichs Revolutionsjubiläum', year: 1989, tolerance: 5 },
      ],
      solution: '1817 Wartburgfest, 1917 Reformationsfest, 1948 Gedenken an 1848, 1989 Jubiläum in Frankreich',
      explanation: 'Jubiläen wählen aus, was erinnert wird. 1948 stritten Ost und West darüber, wer das Erbe von 1848 vertritt.',
    }),
  ],
  [
    'begriffe',
    'Die Geschichtswissenschaft unterscheidet, wie Vergangenheit im Gedächtnis und in der Politik vorkommt. Diese Begriffe helfen, Deutungen zu untersuchen.',
    match(
      'Ordne jedem Begriff der Erinnerungsforschung seine Beschreibung zu.',
      [
        ['Rezeption', 'Spätere Zeiten nehmen Personen oder Ereignisse auf und deuten sie'],
        ['Mythos', 'Eine vereinfachte, sinnstiftende Erzählung, die oft nicht geprüft wird'],
        ['Geschichtspolitik', 'Akteure nutzen Deutungen der Vergangenheit für politische Ziele'],
        ['Erinnerungsort', 'Ein Ort, Symbol oder Ereignis, an dem sich Gedächtnis festmacht'],
      ],
      'Eine amtliche Urkunde, die den Ablauf eines Ereignisses verbindlich festlegt',
      'Der Begriff Erinnerungsort stammt von Pierre Nora und wurde auch für deutsche Erinnerungsorte übernommen. Er meint nicht nur Orte im Gelände.',
    ),
    'begriffe',
  ],
  [
    'vorgehen',
    'Wer die Rezeption eines Ereignisses untersucht, fragt nach Sender, Anlass, Mitteln und Absicht. Die Reihenfolge verhindert vorschnelle Urteile.',
    sort(
      'Ordne die Arbeitsschritte bei der Untersuchung eines Denkmals (erster Schritt zuerst).',
      [
        'Befund beschreiben: Was ist zu sehen?',
        'Entstehung klären: Wer errichtete es wann und warum?',
        'Botschaft deuten: Welches Bild der Vergangenheit entsteht?',
        'Vergleichen: Wie wurde es später genutzt oder kritisiert?',
        'Urteilen: Wie ist das Denkmal heute zu bewerten?',
      ],
      'Erst beschreiben, dann erklären, dann deuten und urteilen. So bleiben Beobachtung und Wertung getrennt.',
    ),
  ],
  [
    'reichweite',
    'Befragungen und Zählungen zeigen, wie viele Menschen ein Denkmal aufsuchen. Was sie dort denken, ergibt sich daraus nicht ohne Weiteres.',
    mc(
      'Angenommen, eine Zählung zeigt: Das Hermannsdenkmal, 1875 eingeweiht, hat heute sehr viele Besucher. Welche Folgerung ist damit gedeckt?',
      'Der Ort findet Interesse; ob seine nationale Botschaft geteilt wird, bleibt offen.',
      [
        'Die nationale Botschaft von 1875 wird heute von der Mehrheit der Besucher geteilt.',
        'Die Deutung der antiken Schlacht durch das Denkmal ist von der Forschung bestätigt.',
        'Das Denkmal hat seine politische Vergangenheit verloren und ist nur noch Ausflugsziel.',
      ],
      'Besucherzahlen messen Besuche, nicht Überzeugungen oder Wahrheit. Für Aussagen über die Wirkung der Botschaft bräuchte man etwa Befragungen.',
    ),
    'hermann',
  ],
  [
    'thaelmann',
    'Ernst Thälmann wurde 1944 im KZ Buchenwald ermordet. In der DDR wurde er zu einem zentralen Vorbild, Schulen, Straßen und Pioniere trugen seinen Namen.',
    multi(
      'Was gehört zu einer kritischen Untersuchung des Thälmann-Gedenkens in der DDR? Wähle alle zutreffenden.',
      ['Fragen, welche Eigenschaften hervorgehoben und welche verschwiegen wurden', 'Prüfen, welche politischen Ziele die Verehrung verfolgte', 'Das Schicksal und die Verfolgung Thälmanns sachlich darstellen'],
      ['Die Ermordung anzweifeln, weil die SED sie politisch genutzt hat', 'Die Darstellung der DDR-Schulbücher als gesicherten Forschungsstand übernehmen'],
      'Eine kritische Untersuchung trennt das Unrecht an der Person von der politischen Nutzung der Erinnerung.',
    ),
    'thaelmann',
  ],
  [
    'jubilaeum1848',
    'Zum hundertsten Jahrestag der Revolution von 1848 wurde 1948 in Ost und West gefeiert. Beide Seiten beanspruchten das Erbe.',
    mc(
      'Warum stritten 1948 Ost und West um das Erbe der Revolution von 1848?',
      'Wer das Erbe von Einheit und Freiheit beanspruchte, stärkte die eigene Ordnung.',
      [
        'Die Revolution hatte 1848 einen Nationalstaat geschaffen, um dessen Erbschaft man rang.',
        'Aufstände hatte es 1848 nur im Westen gegeben, was der Osten nicht hinnehmen wollte.',
        'Die Besatzungsmächte hatten festgelegt, dass nur eine der beiden Seiten feiern durfte.',
      ],
      'Im beginnenden Kalten Krieg diente Geschichte als Argument. Die einen betonten Grundrechte und Parlament, die anderen den Kampf der Arbeiter.',
    ),
    '1848',
  ],
  [
    'erfunden',
    'Urteile über Gedenken unterscheiden sich oft, weil sie verschiedene Fragen stellen: Stimmt das Bild, wem nützt es, was bewirkt es heute? Die Antworten fallen dann verschieden aus.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Aussagen über ein Denkmal: Welche prüfen den Wahrheitsgehalt, welche die politische Nutzung?',
      source: example('Aussagen aus einem Stadtratsstreit über ein Denkmal'),
      categories: ['Wahrheitsgehalt', 'politische Nutzung'],
      segments: [
        { text: 'Die Inschrift behauptet einen Sieg, für den keine Quelle spricht.', category: 'Wahrheitsgehalt' },
        { text: 'Die Partei ließ das Standbild errichten, um Anhänger zu gewinnen.', category: 'politische Nutzung' },
        { text: 'Die abgebildete Waffe passt nicht zur dargestellten Zeit.', category: 'Wahrheitsgehalt' },
        { text: 'Jedes Jahr wird hier ein Aufmarsch abgehalten, der Ansprüche unterstreichen soll.', category: 'politische Nutzung' },
        { text: 'Mir persönlich gefällt dieses Standbild nicht.' },
      ],
      solution: 'Wahrheit: Inschrift, Waffe; Nutzung: Errichtung durch die Partei, Aufmarsch',
      explanation: 'Ein falsches Bild kann politisch wirksam sein. Deshalb braucht eine Untersuchung beide Prüfungen.',
    }),
  ],
  [
    'denkmalstreit',
    'Über Denkmäler aus früheren Epochen wird häufig gestritten. Vorschläge reichen vom Abbau über die Ergänzung durch Erläuterungen bis zum unveränderten Erhalt.',
    classify(
      'Ein Stadtrat streitet über ein Denkmal, das einen Feldherrn der Kaiserzeit feiert. Welche Position stützt jedes Argument am ehesten?',
      ['abbauen', 'erhalten und erläutern', 'unverändert lassen'],
      [
        ['Ein Ehrenzeichen im Stadtbild wirkt wie eine Zustimmung der heutigen Stadt', 0],
        ['Als Quelle zeigt es, wie man damals Geschichte deuten wollte, das muss man sichtbar machen', 1],
        ['Wer die Tafel daneben liest, kann Botschaft und Kritik selbst vergleichen', 1],
        ['Spätere Generationen sollen nicht in das Werk früherer eingreifen', 2],
        ['Für Menschen, deren Vorfahren unter diesen Feldzügen litten, ist die Ehrung unzumutbar', 0],
        ['Das Kunstwerk spricht für sich und braucht keine Hinweise von heute', 2],
      ],
      'Die Positionen gewichten den Quellenwert, die ehrende Wirkung und die Sicht von Betroffenen verschieden. Ein Urteil nennt, welches Gewicht es welchem Gesichtspunkt gibt.',
    ),
    'denkmalstreit',
  ],
  [
    'weimar-potsdam',
    'Die Republik von 1919 gab sich in Weimar ihre Verfassung. 1933 eröffnete die NS-Führung den neuen Reichstag mit einer Feier in Potsdam.',
    mc(
      '1919 berief sich Ebert auf den „Geist von Weimar“, 1933 inszenierte die NS-Führung einen „Tag von Potsdam“. Welche Deutung erklärt den Unterschied am besten?',
      'Beide nutzten Geschichte zur Begründung, wählten aber gegensätzliche Traditionen aus.',
      [
        'Beide knüpften an dieselbe preußische Tradition an und bewerteten sie nur anders.',
        'Erst 1933 wurde Geschichte politisch genutzt, die Republik kam ohne Vorbilder aus.',
        'Beide Ortswahlen zeigen, dass die jeweilige Führung die Monarchie zurückwollte.',
      ],
      'Ebert stellte Dichter und Denker gegen die alte Machtpolitik, die NS-Führung stellte preußische und militärische Tradition heraus. Geschichtspolitik wählt aus, was zur eigenen Ordnung passen soll.',
    ),
    'weimar-potsdam',
  ],
  [
    'denkmaeler-zuordnen',
    'Denkmäler und Gedenkorte entstanden in sehr verschiedenen politischen Zusammenhängen. Ihr Entstehungsjahr gibt einen ersten Hinweis auf ihre Botschaft.',
    classify(
      'Denkmalbau in Deutschland: Ordne jeden Entstehungszusammenhang einer Zeit zu.',
      ['Kaiserreich', 'DDR', 'Bundesrepublik nach 1990'],
      [
        ['Ein Standbild des Arminius feiert die neue Reichseinheit', 0],
        ['Eine Gedenkstätte in Buchenwald stellt den kommunistischen Widerstand heraus', 1],
        ['Ein Mahnmal in Berlin erinnert an die ermordeten Juden Europas', 2],
        ['Ein Turm auf dem Kyffhäuser verbindet Barbarossa und Wilhelm I.', 0],
      ],
      'Jede Zeit wählt, woran und wie sie erinnert. Das Mahnmal für die ermordeten Juden wurde 2005 eingeweiht, die Gedenkstätte Buchenwald 1958.',
    ),
    'denkmaeler',
  ],
])
// ---------------------------------------------------------------------------
// 10 Wahlthema Rezeption: Erster Weltkrieg
// ---------------------------------------------------------------------------
const WK1 = topic('wk1', 'Erster Weltkrieg', [
  [
    'hindenburg',
    'Im November 1919 sagte Paul von Hindenburg vor einem Untersuchungsausschuss der Nationalversammlung aus. Seine Darstellung verbreitete die sogenannte Dolchstoßlegende, die die Forschung als falsch widerlegt hat: Die Niederlage war militärisch.',
    source({
      mode: 'text',
      question: 'Analysiere Hindenburgs widerlegte Darstellung von 1919: Welche Sätze schieben die Schuld auf Kräfte in der Heimat, welche entlasten das Heer?',
      source: original('Paul von Hindenburg', 'Aussage vor dem Untersuchungsausschuss der Nationalversammlung (Auszüge)', 1919, '18. November 1919'),
      categories: ['Schuld bei anderen', 'Entlastung des Heeres'],
      segments: [
        { text: 'In dieser Zeit setzte die heimliche planmäßige Zersetzung von Flotte und Heer als Fortsetzung ähnlicher Erscheinungen im Frieden ein.', category: 'Schuld bei anderen' },
        { text: 'So mußten unsere Operationen mißlingen, es mußte der Zusammenbruch kommen; die Revolution bildete nur den Schlußstein.', category: 'Schuld bei anderen' },
        { text: '[…] Das ist die große Linie der tragischen Entwicklung des Krieges für Deutschland […].' },
        { text: 'Den guten Kern des Heeres trifft keine Schuld.', category: 'Entlastung des Heeres' },
        { text: 'Seine Leistung ist ebenso bewunderungswürdig wie die des Offizierkorps.', category: 'Entlastung des Heeres' },
      ],
      solution: 'Schuld: „Zersetzung“, Zusammenbruch; Entlastung: guter Kern des Heeres',
      explanation: 'Die Oberste Heeresleitung hatte selbst im Herbst 1918 auf einen Waffenstillstand gedrängt. In derselben Aussage berief sich Hindenburg auf einen angeblichen englischen General, die Armee sei „von hinten erdolcht“ worden. Die Legende verschob die Verantwortung und belastete die Republik.',
    }),
    'dolchstoss',
  ],
  [
    'dolchstoss-urteil',
    'Im Herbst 1918 spitzte sich die Lage an den Fronten und in der Heimat zu. Später gaben Vertreter der Heeresleitung anderen die Schuld an der Niederlage.',
    mc(
      'Welcher Befund widerlegt die Dolchstoßlegende besonders deutlich?',
      'Die Heeresleitung forderte schon vor der Revolution einen Waffenstillstand.',
      [
        'Die Revolution begann mit meuternden Matrosen und nicht bei Truppen an der Westfront.',
        'Den Versailler Vertrag unterzeichneten 1919 Vertreter einer zivilen Regierung.',
        'Beim Waffenstillstand standen deutsche Truppen noch auf fremdem Gebiet.',
      ],
      'Erschöpfung, Rückzüge im Westen und der Zusammenbruch der Verbündeten gingen der Revolution voraus. Die Legende kehrt Ursache und Folge um.',
    ),
    'dolchstoss',
  ],
  [
    'flanders',
    'Der kanadische Arzt John McCrae schrieb 1915 das Gedicht „In Flanders Fields“. Die Mohnblume wurde durch dieses Gedicht zu einem Zeichen des Gedenkens in mehreren Ländern.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Verse in McCraes Gedicht fordern die Lebenden auf, den Kampf fortzusetzen?',
      source: { author: 'John McCrae', title: 'In Flanders Fields (Auszüge, eigene Übersetzung aus dem Englischen)', year: 1915, reference: 'Gedicht von 1915', kind: 'translation' },
      statement: 'Die Gefallenen geben den Lebenden den Auftrag, weiterzukämpfen.',
      segments: [
        { text: 'Auf Flanderns Feldern wiegt sich der Mohn zwischen den Kreuzen, Reihe um Reihe, die unseren Platz bezeichnen; […]' },
        { text: 'Wir sind die Toten. Vor wenigen Tagen noch lebten wir, spürten die Morgendämmerung, sahen das Abendrot leuchten, […]' },
        { text: 'Nehmt unseren Streit mit dem Feind auf:', evidence: true },
        { text: 'Aus sinkenden Händen werfen wir euch die Fackel zu; sie sei euer, haltet sie hoch.', evidence: true },
        { text: 'Brecht ihr uns, die wir sterben, die Treue, so werden wir nicht schlafen, auch wenn Mohn auf den Feldern Flanderns wächst.', evidence: true },
      ],
      solution: 'Den Streit aufnehmen, die Fackel hochhalten, den Toten die Treue halten',
      explanation: 'Das Gedicht trauert und wirbt zugleich für den Krieg. Die spätere Verwendung der Mohnblume betont meist nur das Gedenken.',
    }),
    'flanders',
  ],
  [
    'heldeninschrift',
    'Viele Kriegerdenkmäler aus der Zeit nach 1918 nennen die Namen der Gefallenen eines Ortes. Ihre Inschriften wurden von den Stiftern ausgewählt.',
    mc(
      'Angenommen, ein Denkmal von 1921 nennt alle Gefallenen eines Dorfes und trägt die Inschrift „Unseren Helden“. Welche Aussage ist damit belegt?',
      'Die Stifter stellten die Toten als Helden dar; wie die Familien empfanden, bleibt offen.',
      [
        'Die Familien der Gefallenen hielten den Krieg einmütig für gerecht und sinnvoll.',
        'Die Gefallenen selbst hatten sich freiwillig gemeldet und den Tod bewusst gesucht.',
        'Die Dorfbevölkerung wünschte 1921 mehrheitlich einen neuen Krieg zur Vergeltung.',
      ],
      'Eine Inschrift zeigt, wie ihre Auftraggeber öffentlich deuten wollten. Für Empfindungen der Angehörigen oder Toten braucht man andere Quellen, etwa Briefe.',
    ),
    'inschriften',
  ],
  [
    'zeit',
    'Das Gedenken an den Ersten Weltkrieg hat in Deutschland und in anderen Staaten verschiedene Formen und Zeitpunkte. Sie zeigen, wie sehr sich die Botschaften unterschieden.',
    timeline({
      mode: 'place',
      question: 'Lege vier Ereignisse des Gedenkens an den Weltkrieg auf den Zeitstrahl.',
      axis: { min: 1910, max: 2000, step: 1, tickStep: 20 },
      events: [
        { label: 'London ehrt den unbekannten Krieger', year: 1920, tolerance: 2 },
        { label: 'Tannenbergdenkmal eingeweiht', year: 1927, tolerance: 2 },
        { label: 'NS macht „Heldengedenktag“', year: 1934, tolerance: 1 },
        { label: 'Kohl und Mitterrand in Verdun', year: 1984, tolerance: 4 },
      ],
      solution: '1920 London, 1927 Tannenberg, 1934 Heldengedenktag, 1984 Verdun',
      explanation: 'Von der Trauer über die nationale Selbstbehauptung zur Versöhnungsgeste: Der Sinn des Gedenkens wandelte sich mit den politischen Verhältnissen.',
    }),
  ],
  [
    'neue-wache',
    'Die Neue Wache in Berlin diente unter verschiedenen politischen Ordnungen dem Gedenken. Jede Nutzung spiegelt die Ordnung ihrer Zeit.',
    cause(
      'Verbinde jede Nutzung der Neuen Wache mit der Deutung, die sie vermittelt.',
      [
        ['Ehrenmal der Weimarer Republik 1931', 'Die Gefallenen des Weltkriegs werden als Tote der Nation betrauert'],
        ['Mahnmal der DDR ab 1960', 'Das Gedenken richtet sich auf Opfer von Faschismus und Militarismus'],
        ['Zentrale Gedenkstätte ab 1993', 'Allen Opfern von Krieg und Gewaltherrschaft wird gedacht'],
      ],
      'Derselbe Bau trägt wechselnde Botschaften. Kritiker halten die weite Formel von 1993 für unscharf, weil sie Opfer und Täter nicht klar trennt.',
    ),
    'neuewache',
  ],
  [
    'volkstrauer',
    'In Deutschland wird im November der Toten beider Weltkriege und der Gewaltherrschaft gedacht. Früher hatte der Tag andere Namen und Termine.',
    sort(
      'Ordne die Formen des Volkstrauertags und seiner Vorläufer (früheste zuerst).',
      [
        'Gedenkfeiern für Gefallene in der Weimarer Republik',
        'Umbenennung in „Heldengedenktag“ durch die NS-Führung',
        'Verlegung auf den November in der Bundesrepublik',
      ],
      'Weimar gedachte der Gefallenen, die NS-Diktatur machte daraus 1934 eine Feier des Heldentods, seit 1952 liegt der Volkstrauertag im November.',
    ),
    'volkstrauer',
  ],
  [
    'langemarck',
    'Im November 1914 meldete die Heeresleitung, junge Regimenter seien bei Langemarck singend gegen den Feind gestürmt. Daraus entstand ein Mythos der opferbereiten Jugend.',
    classify(
      'Langemarck: Unterscheide den militärischen Befund vom Mythos.',
      ['Befund', 'Mythos'],
      [
        ['Die Angriffe brachten hohe Verluste und keinen entscheidenden Erfolg', 0],
        ['Eine opferbereite Jugend siegt durch ihren Geist allein', 1],
        ['Ein kurzer Heeresbericht wurde zur heroischen Erzählung ausgebaut', 0],
        ['Der Tod auf dem Schlachtfeld erscheint als Erfüllung', 1],
        ['Die Nation erneuert sich durch das Sterben der Studenten', 1],
      ],
      'Der Mythos verwandelte eine Niederlage in eine moralische Größe. Die nationalsozialistische Propaganda griff ihn später auf.',
    ),
    'langemarck',
  ],
  [
    'denkmal',
    'Kriegerdenkmäler aus der Zeit nach 1918 zeigen oft Soldaten, Kreuze oder Inschriften. Sie verraten, wie die Stifter den Krieg deuteten.',
    match(
      'Ordne jeder erdachten Inschrift die Deutung zu, die sie nahelegt.',
      [
        ['„Unsterblich sei ihr Heldentum“', 'Der Tod erscheint als Vorbild für kommende Kämpfer'],
        ['„Unsere Toten mahnen zum Frieden“', 'Das Gedenken verbindet sich mit einer Warnung vor Krieg'],
        ['„Ungeschlagen im Feld“', 'Die Niederlage wird bestritten und anderen zugeschoben'],
        ['„Den Vätern, den Söhnen, den Brüdern“', 'Die Trauer der Familien steht im Vordergrund'],
      ],
      'Der Tod wird als Verbrechen der eigenen Führung angeklagt',
      'Inschriften sind Quellen über ihre Entstehungszeit. Wer sie liest, sollte Stifter, Jahr und Ort mitprüfen.',
    ),
    'inschriften',
  ],
  [
    'verdun',
    'Am 22. September 1984 reichten sich Helmut Kohl und François Mitterrand in Verdun die Hand, am Ort einer der verlustreichsten Schlachten. Die Geste wurde durch ein bekanntes Foto weit verbreitet.',
    mc(
      'Was drückte die Geste von Kohl und Mitterrand in Verdun 1984 vor allem aus?',
      'Ein gemeinsames Gedenken statt der früheren nationalen Feindschaft.',
      [
        'Eine Übereinkunft, an diesem Ort künftig allein der eigenen Toten zu gedenken.',
        'Den Abschluss eines Friedensvertrags, der den Weltkrieg erst jetzt beendete.',
        'Den Beschluss, die Armeen beider Staaten zu einem Heer zu vereinigen.',
      ],
      'Das gemeinsame Gedenken machte aus dem Schlachtfeld ein Zeichen der Versöhnung.',
    ),
    'verdun',
  ],
  [
    'multi-vergleich',
    'Gedenken an den Ersten Weltkrieg fällt in Staaten verschieden aus, etwa in Frankreich, Großbritannien und Deutschland. Ein Vergleich zeigt, dass Erinnerung nicht allein vom Kriegsverlauf abhängt.',
    multi(
      'Welche Faktoren erklären, warum Staaten an den Ersten Weltkrieg verschieden erinnern? Wähle alle zutreffenden.',
      ['Ob der Krieg als Sieg oder Niederlage erlebt wurde', 'Ob das eigene Land Schlachtfeld war', 'Wie spätere Kriege und Diktaturen das Bild überlagern'],
      ['Ob nach 1918 öffentlich getrauert wurde, was die Verlierer weitgehend unterließen', 'Ob ein Friedensvertrag den Staaten die Form des Gedenkens vorschrieb'],
      'Die Folgen des Krieges und die spätere Geschichte prägen, was erinnert wird.',
    ),
    'vergleich',
  ],
  [
    'tannenberg-rede',
    'Bei der Einweihung des Tannenberg-Denkmals 1927 sprach Reichspräsident Paul von Hindenburg vor Zehntausenden. Die Rede wurde auch im Ausland beachtet.',
    mc(
      'Hindenburg sagte 1927 in Tannenberg: „Nicht Neid, Haß oder Eroberungslust gaben uns die Waffen in die Hand.“ Was leistete dieser Satz beim Gedenken an eine Schlacht?',
      'Er verknüpfte die Erinnerung an den Sieg mit der Zurückweisung der deutschen Kriegsschuld.',
      [
        'Er räumte eine deutsche Mitverantwortung ein und bat die früheren Gegner um Versöhnung.',
        'Er stellte die Schlacht als sinnloses Opfer dar und warnte vor jedem künftigen Waffengang.',
        'Er erkannte die Schuldfeststellung von Versailles an und warb für die Erfüllung des Vertrags.',
      ],
      'Hindenburg stellte den Krieg als Selbstbehauptung gegen eine Welt von Feinden dar. So wurde das Denkmal zu einem Ort, an dem über die Kriegsschuld gestritten wurde.',
    ),
    'tannenberg',
  ],
  [
    'gedichte',
    'Gedichte aus dem Ersten Weltkrieg deuten den Tod an der Front sehr verschieden. John McCrae schrieb 1915, der britische Offizier Wilfred Owen 1917.',
    source({
      mode: 'text',
      question: 'Vergleiche die Gedichte von McCrae und Owen über den Krieg: Welche Verse geben den Lebenden einen Auftrag, welche zeigen das Sterben als Schrecken, welche greifen die Verherrlichung an?',
      source: { author: 'John McCrae', title: 'In Flanders Fields (Auszüge, eigene Übersetzung aus dem Englischen)', year: 1915, reference: 'Gedicht von 1915', kind: 'translation' },
      categories: ['Auftrag an die Lebenden', 'Sterben als Schrecken', 'Angriff auf die Verherrlichung'],
      segments: [
        { text: 'Auf Flanderns Feldern wiegt sich der Mohn zwischen den Kreuzen, […]' },
        { text: 'Nehmt unseren Streit mit dem Feind auf: […]', category: 'Auftrag an die Lebenden' },
      ],
      second: {
        source: { author: 'Wilfred Owen', title: 'Dulce et Decorum Est (Auszüge, eigene Übersetzung aus dem Englischen)', year: 1920, reference: 'Poems, 1920; entstanden 1917', kind: 'translation' },
        segments: [
          { text: 'In all meinen Träumen, vor meinem hilflosen Blick, stürzt er auf mich zu, röchelnd, würgend, ertrinkend.', category: 'Sterben als Schrecken' },
          { text: 'Mein Freund, du würdest Kindern, die nach verzweifeltem Ruhm brennen, nicht mit solchem Eifer die alte Lüge erzählen: Süß und ehrenvoll ist es, für das Vaterland zu sterben.', category: 'Angriff auf die Verherrlichung' },
        ],
      },
      solution: 'Auftrag: Streit aufnehmen (McCrae); Schrecken: der Erstickende im Traum; Angriff: die „alte Lüge“ (Owen)',
      explanation: 'Beide Dichter kannten die Front. McCrae macht die Toten zu Mahnern, weiterzukämpfen; Owen setzt dem Ruhm das konkrete Sterben entgegen. Welches Gedicht wann gelesen wurde, ist selbst Teil der Rezeption.',
    }),
    'flanders',
  ],
  [
    'wache-streit',
    'Seit 1993 ist die Neue Wache in Berlin die zentrale Gedenkstätte der Bundesrepublik für die Opfer von Krieg und Gewaltherrschaft. Über diese weite Widmung wurde gestritten.',
    classify(
      'Streit um die Widmung „Den Opfern von Krieg und Gewaltherrschaft“: Ordne jedes Argument ein.',
      ['für die weite Formel', 'gegen die weite Formel'],
      [
        ['Auch Angehörige gefallener Soldaten finden hier einen Ort der Trauer', 0],
        ['Täter und Verfolgte können unter denselben Worten erscheinen', 1],
        ['Eine Aufzählung einzelner Gruppen könnte andere übergehen', 0],
        ['Wer alle meint, benennt weder Verantwortung noch die Gründe der Verfolgung', 1],
        ['Ein gemeinsamer Ort kann verschiedene Leidenserfahrungen einschließen', 0],
      ],
      'Die Kontroverse zeigt, dass Gedenken auswählt: Eine weite Formel schließt viele ein, eine genaue benennt Unrecht und Verantwortung. Ein Urteil muss beides abwägen.',
    ),
    'wachestreit',
  ],
  [
    'tannenberg',
    'Das Denkmal in Tannenberg erinnerte an einen Sieg von 1914. Hindenburg weihte es 1927 ein.',
    cause(
      'Verbinde jede Form des Gedenkens mit dem, was sie politisch unterstützen sollte.',
      [
        ['Ein Siegesdenkmal wie in Tannenberg', 'Stolz auf militärische Leistung und Zurückweisung der Kriegsschuld'],
        ['Ein Grab des unbekannten Soldaten', 'Gemeinsame Trauer der Nation um die Toten ohne Grab'],
        ['Ein gemeinsames Gedenken früherer Gegner', 'Aussöhnung zwischen den Staaten'],
      ],
      'Die Form verrät, welche Botschaft im Vordergrund stehen soll. Ob Menschen sie so aufnahmen, ist eine eigene Frage.',
    ),
    'gedenkformen',
  ],
])
// ---------------------------------------------------------------------------
// 11 Wahlthema Rezeption: Zweiter Weltkrieg
// ---------------------------------------------------------------------------
const WK2 = topic('wk2', 'Vergangenheitsbewältigung', [
  [
    'ddr-vergleich',
    'Die DDR verstand sich als antifaschistischer Staat. 1990 wählte sie erstmals frei ein Parlament, das sich gleich zu Beginn zur Vergangenheit erklärte.',
    source({
      mode: 'text',
      question: 'Vergleiche zwei Erklärungen der DDR zur NS-Vergangenheit: Welche Sätze erklären sie im eigenen Staat für erledigt, welche übernehmen Verantwortung?',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 6 (Auszüge)', 1968, 'Fassung von 1968'),
      categories: ['für erledigt erklärt', 'Verantwortung übernommen'],
      segments: [
        { text: 'Die Deutsche Demokratische Republik hat getreu den Interessen des deutschen Volkes und der internationalen Verpflichtung aller Deutschen auf ihrem Gebiet den deutschen Militarismus und Nazismus ausgerottet', category: 'für erledigt erklärt' },
        { text: 'und betreibt eine dem Frieden und dem Sozialismus, der Völkerverständigung und der Sicherheit dienende Außenpolitik.' },
      ],
      second: {
        source: original('Volkskammer der DDR (frei gewählt)', 'Erklärung vom 12. April 1990 (Auszüge)', 1990, 'Erklärung der Volkskammer, 12. April 1990'),
        segments: [
          { text: 'Das erste frei gewählte Parlament der DDR bekennt sich im Namen der Bürgerinnen und Bürger dieses Landes zur Mitverantwortung für Demütigung, Vertreibung und Ermordung jüdischer Frauen, Männer und Kinder.', category: 'Verantwortung übernommen' },
          { text: 'Wir bitten die Juden in aller Welt um Verzeihung.', category: 'Verantwortung übernommen' },
          { text: '[…] und jüdische Friedhöfe, Synagogen und Gedenkstätten dauernd zu pflegen und zu erhalten.' },
        ],
      },
      solution: '1968: Nazismus „ausgerottet“; 1990: Mitverantwortung und Bitte um Verzeihung',
      explanation: 'Die Verfassung von 1968 stellte den Staat als von der Vergangenheit entlastet dar. Das frei gewählte Parlament bekannte sich 1990 zur Mitverantwortung und nannte auch Unrecht nach 1945.',
    }),
    'ddr-antifa',
  ],
  [
    'vertriebene',
    'Die Charta der deutschen Heimatvertriebenen wurde 1950 in Stuttgart unterzeichnet. Sie verbindet Verzicht auf Vergeltung mit einem Anspruch auf Heimat.',
    source({
      mode: 'text',
      question: 'Analysiere die Charta der Vertriebenen von 1950: Welche Sätze zeigen Bereitschaft zum Neubeginn, welche sprechen vom eigenen Verlust oder Anspruch?',
      source: original('Vertreter der deutschen Heimatvertriebenen', 'Charta der deutschen Heimatvertriebenen (Auszüge)', 1950, '5. August 1950'),
      categories: ['Neubeginn', 'Verlust und Anspruch'],
      segments: [
        { text: 'Wir Heimatvertriebenen verzichten auf Rache und Vergeltung.', category: 'Neubeginn' },
        { text: 'Wir werden jedes Beginnen mit allen Kräften unterstützen, das auf die Schaffung eines geeinten Europas gerichtet ist, in dem die Völker ohne Furcht und Zwang leben können.', category: 'Neubeginn' },
        { text: 'Wir haben unsere Heimat verloren.', category: 'Verlust und Anspruch' },
        { text: '[…] daß das Recht auf die Heimat […] anerkannt und verwirklicht wird.', category: 'Verlust und Anspruch' },
        { text: '[…] Dieser Entschluß ist uns ernst und heilig […].' },
      ],
      solution: 'Neubeginn: Verzicht auf Rache, Europa; Verlust/Anspruch: Heimatverlust, Recht auf Heimat',
      explanation: 'Der Text erwähnt die deutschen Verbrechen nicht und wird deshalb kritisiert; zugleich gilt der Verzicht auf Vergeltung als bedeutsam. Ein Urteil berücksichtigt beides.',
    }),
    'vertriebene',
  ],
  [
    'weizsaecker',
    'Am 8. Mai 1985 sprach Bundespräsident Richard von Weizsäcker im Bundestag zum 40. Jahrestag des Kriegsendes. Er deutete den Tag als Befreiung vom Nationalsozialismus.',
    mc(
      'Warum wirkte Weizsäckers Deutung des 8. Mai 1985 als Befreiung so stark?',
      'Sie setzte der Sicht auf Niederlage und Zusammenbruch eine Deutung aus den Verbrechen entgegen.',
      [
        'Sie erklärte die Deutschen insgesamt zu Opfern, die vom Regime nur getäuscht worden seien.',
        'Sie erklärte jeden damals lebenden Deutschen für persönlich schuldig an den Verbrechen.',
        'Sie stellte das Kriegsende und die Vertreibung als Beginn des eigentlichen Unrechts dar.',
      ],
      'Viele Deutsche hatten den 8. Mai lange vor allem als Zusammenbruch erlebt. Die Rede verband Trauer mit der Verantwortung für die Ursachen.',
    ),
    'acht-mai',
  ],
  [
    'historikerstreit',
    '1986 stritten Historiker und Publizisten in der Bundesrepublik heftig über die Deutung der NS-Zeit. Die Auseinandersetzung wurde vor allem in Zeitungen ausgetragen.',
    mc(
      'Worum ging es im Historikerstreit 1986 im Kern?',
      'Um die Frage, ob die NS-Verbrechen durch Vergleiche relativiert werden.',
      [
        'Um die Frage, ob die deutsche Führung 1914 den Krieg planvoll herbeigeführt hatte.',
        'Um die Frage, wie weit die Wehrmacht an Kriegsverbrechen im Osten beteiligt war.',
        'Um die Frage, ob der Mord lange geplant oder von der Verwaltung vorangetrieben wurde.',
      ],
      'Kritiker, darunter Jürgen Habermas, sahen eine Relativierung; Ernst Nolte hatte Zusammenhänge mit sowjetischen Verbrechen behauptet. Die Singularität des Holocaust wurde breit bekräftigt.',
    ),
    'historikerstreit',
  ],
  [
    'phasen',
    'Die Auseinandersetzung mit dem Nationalsozialismus verlief in der Bundesrepublik nicht gleichmäßig, sondern in Schüben. Sie fielen in verschiedene Jahrzehnte.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen der Auseinandersetzung mit der NS-Zeit auf den Zeitstrahl.',
      axis: { min: 1950, max: 2010, step: 1, tickStep: 10 },
      events: [
        { label: 'Auschwitz-Prozess in Frankfurt', year: 1963, tolerance: 3 },
        { label: 'Serie „Holocaust“ im Fernsehen', year: 1979, tolerance: 2 },
        { label: 'Wehrmachtsausstellung eröffnet', year: 1995, tolerance: 2 },
        { label: 'Holocaust-Mahnmal eingeweiht', year: 2005, tolerance: 2 },
      ],
      solution: '1963 Auschwitz-Prozess, 1979 Fernsehserie, 1995 Wehrmachtsausstellung, 2005 Mahnmal',
      explanation: 'Gerichte, Medien, Ausstellungen und Gedenkorte stießen jeweils Debatten an. Die Wehrmachtsausstellung wurde nach Kritik an Bildzuordnungen überarbeitet.',
    }),
  ],
  [
    'ursachen',
    'Jeder Schub der Auseinandersetzung hatte besondere Auslöser. Jeder Anlass erreichte eine andere Öffentlichkeit.',
    cause(
      'Verbinde jeden Anlass mit der Debatte, die er besonders anstieß.',
      [
        ['Der Frankfurter Auschwitz-Prozess macht Zeugenaussagen öffentlich', 'Viele fragen, wie Verbrechen im Alltag der Lager möglich waren'],
        ['Die Fernsehserie „Holocaust“ erreicht ein Millionenpublikum', 'Schicksale einer Familie machen das Verbrechen breit zum Thema'],
        ['Die Ausstellung über die Wehrmacht zeigt Verbrechen der Armee', 'Die Vorstellung einer „sauberen Wehrmacht“ wird öffentlich bestritten'],
      ],
      'Die Auslöser waren verschieden: Justiz, Unterhaltungsmedium, Ausstellung. Alle zwangen zu neuen Fragen.',
    ),
  ],
  [
    'kniefall',
    'Am 7. Dezember 1970 kniete Willy Brandt in Warschau vor dem Denkmal für die Aufständischen im Ghetto. Die Geste fiel zeitlich mit der Unterzeichnung des Warschauer Vertrags zusammen.',
    mc(
      'Was wurde an Willy Brandts Geste in Warschau 1970 vor allem umstritten diskutiert?',
      'Ob er damit angemessen Verantwortung übernahm oder zu weit ging.',
      [
        'Ob mit der Geste die Ansprüche der Opfer auf Entschädigung erledigt sein sollten.',
        'Ob die Geste vorab mit den vier Siegermächten als Bedingung vereinbart worden war.',
        'Ob er damit vor allem die DDR als zweiten deutschen Staat anerkennen wollte.',
      ],
      'Umfragen zeigten eine geteilte Meinung. Heute gilt die Geste vielen als Symbol der Versöhnung.',
    ),
    'kniefall',
  ],
  [
    'ost-west',
    'In beiden deutschen Staaten wurde an den Zweiten Weltkrieg unterschiedlich erinnert. Das hing mit dem jeweiligen Selbstbild zusammen.',
    classify(
      'Erinnerungskultur vor 1990: Ordne jedes Merkmal der DDR oder der Bundesrepublik zu.',
      ['DDR', 'Bundesrepublik'],
      [
        ['Der kommunistische Widerstand steht im Mittelpunkt der Gedenkstätten', 0],
        ['Der Faschismus wird vor allem aus der Herrschaft des Großkapitals erklärt', 0],
        ['Ein Entschädigungsabkommen mit Israel wird 1952 geschlossen', 1],
        ['Die Debatte über Verantwortung wird in Presse und Parlament offen ausgetragen', 1],
        ['Die Sowjetarmee wird als Befreier gefeiert', 0],
      ],
      'Beide Staaten deuteten die Vergangenheit für die eigene Legitimation. Die Bundesrepublik war dabei offener für Streit, auch wenn sie vieles lange verdrängte.',
    ),
    'ostwest',
  ],
  [
    'gedenktag',
    'Seit 1996 ist der 27. Januar in Deutschland Gedenktag für die Opfer des Nationalsozialismus. An diesem Tag wurde 1945 ein großes deutsches Konzentrations- und Vernichtungslager befreit.',
    write(
      'Der Gedenktag am 27. Januar erinnert an die Befreiung eines Lagers durch die Rote Armee 1945. Wie heißt dieses Lager?',
      ['Auschwitz', 'Auschwitz-Birkenau', 'Birkenau'],
      'Die Vereinten Nationen erklärten 2005 den 27. Januar zum internationalen Tag des Gedenkens an die Opfer des Holocaust.',
    ),
    'gedenktag',
  ],
  [
    'begriffe',
    'Für den Umgang mit der NS-Vergangenheit werden verschiedene Begriffe benutzt, die unterschiedliche Vorstellungen mitbringen. Wer sie benutzt, sollte ihre Bedeutung klären.',
    match(
      'Umgang mit der NS-Vergangenheit: Ordne jedem Begriff seine Beschreibung zu.',
      [
        ['Vergangenheitsbewältigung', 'Versuch, mit Schuld und Folgen der Diktatur fertig zu werden'],
        ['Aufarbeitung', 'Untersuchen, was geschah, wer verantwortlich war und was daraus folgt'],
        ['Entschädigung', 'Geld oder Leistungen für Menschen, die Unrecht erlitten haben'],
        ['Schlussstrich', 'Forderung, die Vergangenheit nicht weiter zu behandeln'],
      ],
      'Verbot, über die NS-Zeit öffentlich zu sprechen und zu schreiben',
      'Kritiker halten „Bewältigung“ für irreführend, weil die Verbrechen nicht zu erledigen sind.',
    ),
    'begriffe',
  ],
  [
    'multi-kritik',
    'Die Formel, die DDR habe den Faschismus beseitigt, wird in der Forschung kritisch betrachtet. Sie fragt nach Ansprüchen und nach dem, was verschwiegen wurde.',
    multi(
      'Was spricht dagegen, die Selbstdarstellung der DDR als „antifaschistisch“ ungeprüft zu übernehmen? Wähle alle zutreffenden.',
      ['Der Mord an den europäischen Juden trat oft hinter dem kommunistischen Widerstand zurück', 'Verantwortung wurde vor allem dem westlichen Staat zugeschrieben', 'Die Selbstdarstellung diente auch der Legitimation der SED'],
      ['In der DDR wurden keine Gedenkstätten an Orten früherer Lager eingerichtet', 'In der DDR fanden gegen NS-Täter keine Gerichtsverfahren statt'],
      'Die Selbstdarstellung hatte reale Grundlagen wie Prozesse und Enteignungen, ersetzte aber keine offene Aufarbeitung.',
    ),
    'ddr-antifa',
  ],
  [
    'sort',
    'Die Auseinandersetzung mit dem Kriegsende veränderte sich über Jahrzehnte. Die Debatte begann mit den Prozessen der Alliierten.',
    sort(
      'Ordne die Schritte im Umgang mit Krieg und NS-Verbrechen nach der Zeit (früheste zuerst).',
      [
        'Nürnberger Hauptkriegsverbrecherprozess',
        'Charta der Heimatvertriebenen',
        'Frankfurter Auschwitz-Prozess',
        'Rede Weizsäckers zum 8. Mai',
        'Einweihung des Holocaust-Mahnmals in Berlin',
      ],
      '1945/46 Nürnberg, 1950 Charta, 1963 bis 1965 Auschwitz-Prozess, 1985 Weizsäcker, 2005 Mahnmal.',
    ),
  ],
  [
    'mahnmal-beschluss',
    'Nach langem Streit beschloss der Bundestag 1999 ein Denkmal in der Mitte Berlins. Der Beschluss sagt, was es leisten soll und was nicht.',
    source({
      mode: 'text',
      question: 'Analysiere den Beschluss zum Berliner Holocaust-Mahnmal: Welche Sätze nennen Ziele des Denkmals, welche seine Grenzen oder weitere Pflichten?',
      source: original('Deutscher Bundestag', 'Beschluss zum Denkmal für die ermordeten Juden Europas (Auszüge)', 1999, 'Bundestags-Drucksache 14/1238, beschlossen am 25. Juni 1999'),
      categories: ['Ziel des Denkmals', 'Grenze oder weitere Pflicht'],
      segments: [
        { text: 'Die Bundesrepublik Deutschland errichtet in Berlin ein Denkmal für die ermordeten Juden Europas.' },
        { text: 'Mit dem Denkmal wollen wir – die ermordeten Opfer ehren, […]', category: 'Ziel des Denkmals' },
        { text: '[…] die Erinnerung an ein unvorstellbares Geschehen der deutschen Geschichte wachhalten […]', category: 'Ziel des Denkmals' },
        { text: 'Es kann die authentischen Stätten des Terrors nicht ersetzen.', category: 'Grenze oder weitere Pflicht' },
        { text: 'Die Bundesrepublik Deutschland bleibt verpflichtet, der anderen Opfer des Nationalsozialismus würdig zu gedenken.', category: 'Grenze oder weitere Pflicht' },
      ],
      solution: 'Ziele: Opfer ehren, Erinnerung wachhalten; Grenze/Pflicht: ersetzt die Tatorte nicht, andere Opfer würdig bedenken',
      explanation: 'Der Beschluss beantwortet Einwände aus der Debatte: Er widmet das Denkmal den ermordeten Juden, hält aber an den historischen Orten und an der Pflicht gegenüber anderen Opfergruppen fest.',
    }),
    'mahnmal',
  ],
  [
    'denkmal-debatte',
    'Um das Berliner Holocaust-Mahnmal wurde vor seiner Einweihung lange gestritten. Der Bundestag beschloss den Bau 1999.',
    classify(
      'Streit um das Berliner Mahnmal: Ordne die vereinfachten Argumente zu.',
      ['für ein zentrales Mahnmal', 'dagegen oder skeptisch'],
      [
        ['Der Staat der Täternachfolger soll ein sichtbares Zeichen setzen', 0],
        ['Ein Mahnmal könnte das Erinnern scheinbar abschließen', 1],
        ['Ein Ort in der Hauptstadt zwingt die Öffentlichkeit zum Hinsehen', 0],
        ['Die historischen Orte der Verbrechen brauchen zuerst Förderung', 1],
      ],
      'Beide Seiten wollten Erinnerung, stritten aber über die Form. Das Stelenfeld wurde durch einen Ort der Information ergänzt.',
    ),
    'mahnmal',
  ],
  [
    'serie-reichweite',
    '1979 sahen in der Bundesrepublik Millionen Menschen die US-Fernsehserie „Holocaust“, die vom Schicksal einer erfundenen Familie erzählt. Die Einschaltquoten waren hoch.',
    classify(
      'Die Serie „Holocaust“ 1979: Welche Folgerungen sind durch ihr großes Publikum gedeckt, welche gehen zu weit?',
      ['gedeckt', 'geht zu weit'],
      [
        ['Viele Menschen kamen mit dem Thema in Berührung', 0],
        ['Die Zuschauer änderten danach ihre politischen Einstellungen dauerhaft', 1],
        ['Die Verfolgung konnte zum Gesprächsstoff in vielen Familien werden', 0],
        ['Die Serie gibt die historischen Abläufe in jeder Einzelheit richtig wieder', 1],
        ['Vor 1979 hatte sich die Forschung nicht mit den Verbrechen befasst', 1],
      ],
      'Ein großes Publikum belegt Aufmerksamkeit. Wirkung auf Einstellungen und historische Genauigkeit müssen eigens geprüft werden.',
    ),
    'serie',
  ],
  [
    'wehrmacht-urteil',
    'Die Ausstellung über die Verbrechen der Wehrmacht wurde 1999 wegen falsch zugeordneter Fotos kritisiert und überarbeitet. Die neue Fassung wurde 2001 in Berlin eröffnet.',
    mc(
      'Nach Kritik an falschen Bildunterschriften wurde die Wehrmachtsausstellung überarbeitet und 2001 neu eröffnet. Welches Urteil ist begründet?',
      'Die Fehler verlangten Korrektur, widerlegten aber die Verbrechen der Wehrmacht nicht.',
      [
        'Die falschen Zuordnungen zeigten, dass die Wehrmacht an den Verbrechen unbeteiligt war.',
        'Die Kritik war unberechtigt, weil Bilder in Ausstellungen keine Belege sein müssen.',
        'Die neue Fassung gab das Thema auf und zeigte allein die Geschichte der Kritik daran.',
      ],
      'Quellenkritik an einzelnen Fotos gehört zur Forschung. Die überarbeitete Ausstellung trug den Titel „Verbrechen der Wehrmacht. Dimensionen des Vernichtungskrieges 1941–1944“.',
    ),
    'wehrmacht',
  ],
])
// ---------------------------------------------------------------------------
// 12 Wahlthema Feindbilder: Analyse und Überwindung
// ---------------------------------------------------------------------------
const FEINDBILDER = topic('feindbilder', 'Feindbild', [
  [
    'merkmale',
    'Ein Feindbild ist eine verfestigte, abwertende Vorstellung von einer anderen Gruppe. Die Forschung untersucht, wie solche Bilder entstehen und wirken.',
    classify(
      'Kritische Sicht auf eine andere Gruppe oder Feindbild? Ordne die Merkmale zu.',
      ['sachliche Kritik', 'Feindbild'],
      [
        ['Ein bestimmtes Handeln wird genannt und belegt', 0],
        ['Allen Angehörigen der Gruppe werden dieselben schlechten Eigenschaften zugeschrieben', 1],
        ['Die eigene Seite gilt als nur gut, die andere als nur böse', 1],
        ['Die Aussage lässt sich durch Tatsachen widerlegen und wird dann geändert', 0],
        ['Die Gruppe wird als Gefahr dargestellt, gegen die jedes Mittel erlaubt sei', 1],
      ],
      'Kritik richtet sich gegen Handlungen und bleibt prüfbar. Ein Feindbild verallgemeinert, entmenschlicht oder rechtfertigt Gewalt.',
    ),
    'merkmale',
  ],
  [
    'funktionen',
    'Feindbilder erfüllen für Regierungen, Bewegungen und Gesellschaften bestimmte Funktionen. Sie erklären Nöte einfach und schaffen Zusammenhalt.',
    match(
      'Ordne jeder Funktion eines Feindbilds ihre Beschreibung zu.',
      [
        ['Entlastung', 'Die Schuld für eigene Probleme wird anderen zugeschoben'],
        ['Zusammenhalt', 'Gegen den gemeinsamen Gegner rückt die eigene Gruppe zusammen'],
        ['Mobilisierung', 'Menschen werden zu Opfern, Geld oder Krieg bewegt'],
        ['Rechtfertigung', 'Härte gegen andere erscheint als Notwehr'],
      ],
      'Eine Gruppe prüft alle Vorwürfe unvoreingenommen und offen',
      'Wer die Funktion erkennt, kann fragen, wem das Bild nützt. Das erklärt seine Wirkung, ohne es zu bestätigen.',
    ),
    'funktionen',
  ],
  [
    'elysee',
    'Am 22. Januar 1963 unterzeichneten Konrad Adenauer und Charles de Gaulle den Élysée-Vertrag. Eine begleitende Erklärung benennt, was damit beendet werden sollte.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der Gemeinsamen Erklärung von 1963 nennen, was beendet wird, und wer bei der Festigung des Neuen eine besondere Rolle spielt?',
      source: original('Konrad Adenauer und Charles de Gaulle', 'Gemeinsame Erklärung (Auszüge)', 1963, 'Bundestagsdrucksache IV/1157'),
      statement: 'Die Versöhnung beendet eine alte Rivalität, und die Jugend soll die Freundschaft mit festigen.',
      segments: [
        { text: '[…] in der Überzeugung, daß die Versöhnung zwischen dem deutschen und dem französischen Volk, die eine Jahrhunderte alte Rivalität beendet, ein geschichtliches Ereignis darstellt, das das Verhältnis der beiden Völker zueinander von Grund auf neugestaltet,', evidence: true },
        { text: '[…] in dem Bewußtsein, daß eine enge Solidarität die beiden Völker sowohl hinsichtlich ihrer Sicherheit als auch hinsichtlich ihrer wirtschaftlichen und kulturellen Entwicklung miteinander verbindet,' },
        { text: '[…] angesichts der Tatsache, daß insbesondere die Jugend sich dieser Solidarität bewußt geworden ist, und daß ihr eine entscheidende Rolle bei der Festigung der deutsch-französischen Freundschaft zukommt,', evidence: true },
        { text: '[…] in der Erkenntnis, daß die Verstärkung der Zusammenarbeit zwischen den beiden Ländern einen unerläßlichen Schritt auf dem Wege zu dem vereinigten Europa bedeutet, welches das Ziel beider Völker ist,' },
      ],
      solution: 'Ende der jahrhundertealten Rivalität; Rolle der Jugend für die Freundschaft',
      explanation: 'Der Vertrag setzte auf Treffen der Regierungen und auf Jugendaustausch. Persönliche Begegnung sollte das alte Bild vom Gegner verändern.',
    }),
    'elysee',
  ],
  [
    'bischoefe',
    'Im November 1965 schrieben die polnischen Bischöfe an die deutschen Amtsbrüder. Der Brief erinnerte an das Leid Polens und bot Versöhnung an.',
    source({
      mode: 'text',
      question: 'Analysiere den Brief der polnischen Bischöfe von 1965: Welche Sätze wehren ein pauschales Feindbild ab, welche bieten Versöhnung an?',
      source: original('Polnische Bischöfe', 'Botschaft an die deutschen Amtsbrüder (Auszüge, deutsche Fassung)', 1965, '18. November 1965'),
      categories: ['gegen Pauschalurteile', 'Versöhnungsangebot'],
      segments: [
        { text: 'Wir wissen sehr wohl, wie ganz große Teile der deutschen Bevölkerung jahrelang unter übermenschlichem nationalsozialistischem Gewissensdruck standen.', category: 'gegen Pauschalurteile' },
        { text: '[…] strecken wir unsere Hände zu Ihnen hin […], gewähren Vergebung und bitten um Vergebung.', category: 'Versöhnungsangebot' },
        { text: 'Seid uns wegen dieser Aufzählung dessen, was im letzten Abschnitt unserer tausend Jahre geschehen ist, liebe deutsche Brüder, nicht gram!' },
        { text: 'Es soll weniger eine Anklage als vielmehr eine eigene Rechtfertigung sein!' },
      ],
      solution: 'Gegen Pauschalurteile: Druck auf Deutsche; Versöhnung: Vergebung gewähren und erbitten',
      explanation: 'Der Brief wurde in Polen von der kommunistischen Führung scharf angegriffen. Er gilt heute als wichtiger Schritt der deutsch-polnischen Aussöhnung.',
    }),
    'bischoefe',
  ],
  [
    'wege',
    'Die Überwindung von Feindschaft braucht meist mehrere Wege zugleich: Verträge, Begegnungen, Erinnerung und gemeinsame Einrichtungen. Jeder Weg setzt an einer anderen Stelle an.',
    cause(
      'Verbinde jeden Schritt mit dem, was er gegen Feindbilder bewirken kann.',
      [
        ['Jugendaustausch zwischen ehemaligen Gegnern', 'Eigene Erfahrungen treten an die Stelle von Erzählungen über die anderen'],
        ['Gemeinsame Schulbuchkommissionen', 'Darstellungen der Geschichte werden verglichen und Einseitigkeiten geprüft'],
        ['Verträge mit verbindlichen Regeln', 'Streit wird in vereinbarten Verfahren ausgetragen'],
        ['Eingeständnis von Unrecht', 'Die Leidenserfahrung der anderen Seite wird anerkannt'],
      ],
      'Keiner dieser Wege wirkt von allein. Zusammen machen sie es schwerer, die andere Seite pauschal als Feind darzustellen.',
    ),
    'wege',
  ],
  [
    'kontakt',
    'Der Psychologe Gordon Allport beschrieb 1954, dass Begegnungen Vorurteile nicht von selbst abbauen. Entscheidend ist, unter welchen Bedingungen sich Menschen begegnen.',
    classify(
      'Nach Allport wirkt Kontakt eher bei gleichem Status, gemeinsamen Zielen, Zusammenarbeit und Unterstützung durch Institutionen. Ordne die erdachten Begegnungen zweier Länder ein.',
      ['eher günstig', 'eher ungünstig'],
      [
        ['Gemischte Gruppen Jugendlicher lösen gleichberechtigt eine Aufgabe', 0],
        ['Reisende sehen die Menschen des Nachbarlands nur aus dem Bus', 1],
        ['Beide Schulleitungen tragen den Austausch und planen ihn mit', 0],
        ['Die Gäste bestimmen den Ablauf, die Gastgeber führen nur aus', 1],
        ['Zwei Landesgruppen kämpfen gegeneinander um einen einzigen Preis', 1],
      ],
      'Bloßes Nebeneinander kann Vorurteile sogar bestätigen. Gemeinsame Ziele auf gleicher Stufe geben Anlass, die anderen als Einzelne wahrzunehmen.',
    ),
    'kontakt',
  ],
  [
    'versailles-saal',
    '1871 wurde das Deutsche Reich im Spiegelsaal von Versailles ausgerufen. 1919 ließ Frankreich den Vertrag mit Deutschland im selben Saal unterzeichnen.',
    mc(
      'Warum wählte Frankreich 1919 den Spiegelsaal von Versailles für die Unterzeichnung des Friedensvertrags?',
      'Es wollte die Demütigung von 1871 an demselben Ort symbolisch umkehren.',
      [
        'Es wollte an die Zusammenarbeit anknüpfen, die 1871 an diesem Ort begonnen hatte.',
        'Es wollte an den Wiener Kongress erinnern, der dort 1815 Europa geordnet hatte.',
        'Es wollte mit einem neutralen Ort Verhandlungen auf Augenhöhe ermöglichen.',
      ],
      'Symbolische Orte können alte Gegnerschaft verlängern. Spätere Gesten wie Verdun 1984 wählten einen Ort des gemeinsamen Gedenkens.',
    ),
    'spiegelsaal',
  ],
  [
    'kant-feind',
    'Kant formulierte 1795 auch Regeln, die schon während eines Krieges gelten sollen. Er dachte dabei an die Zeit, in der die Gegner wieder Frieden schließen müssen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen aus Kants Friedensschrift begründen, dass auch im Krieg Grenzen gelten, damit der Gegner später wieder Vertragspartner sein kann?',
      source: original('Immanuel Kant', 'Zum ewigen Frieden, sechster Präliminarartikel mit Erläuterung (Auszüge)', 1795, 'Königsberg 1795'),
      statement: 'Selbst im Krieg muss so viel Vertrauen möglich bleiben, dass ein Friede geschlossen werden kann.',
      segments: [
        { text: 'Es soll sich kein Staat im Kriege mit einem andern solche Feindseligkeiten erlauben, welche das wechselseitige Zutrauen im künftigen Frieden unmöglich machen müssen: […]', evidence: true },
        { text: 'Das sind ehrlose Stratagemen.' },
        { text: 'Denn irgend ein Vertrauen auf die Denkungsart des Feindes muß mitten im Kriege noch übrig bleiben, weil sonst auch kein Friede abgeschlossen werden könnte, und die Feindseligkeit in einen Ausrottungskrieg (bellum internecinum) ausschlagen würde; […]', evidence: true },
        { text: '[…] da der Krieg doch nur das traurige Nothmittel im Naturzustande ist, […].' },
      ],
      solution: 'Keine Mittel, die künftiges Zutrauen zerstören; ein Rest Vertrauen ist Bedingung für den Friedensschluss',
      explanation: 'Kant denkt den Feind als künftigen Vertragspartner. Ein Feindbild, das dem Gegner jede Verlässlichkeit abspricht, verbaut den Weg zum Frieden.',
    }),
    'kant',
  ],
  [
    'pruefen',
    'Wer ein Plakat oder eine Rede mit Feindbild untersucht, sollte Schritt für Schritt vorgehen und das Bild nicht ungeprüft weitergeben. Die Reihenfolge schützt davor, das Bild einfach zu übernehmen.',
    sort(
      'Ordne die Schritte der Analyse eines Feindbilds (erster Schritt zuerst).',
      [
        'Quelle einordnen: Wer stellte sie wann her?',
        'Gestaltung beschreiben: Welche Mittel werden benutzt?',
        'Absicht deuten: Was soll das Publikum denken oder tun?',
        'Prüfen: Was stimmt nicht oder wird verschwiegen?',
        'Urteilen: Welche Folgen hatte oder kann das Bild haben?',
      ],
      'Die Einordnung kommt zuerst, das Urteil zuletzt. So wird aus Betrachten eine Analyse.',
    ),
    'analyse',
  ],
  [
    'vertrag-reichweite',
    'Staatsverträge können eine neue Beziehung rechtlich festschreiben. Wie Menschen übereinander denken, steht in keinem Vertragstext.',
    mc(
      'Befund: Adenauer und de Gaulle unterzeichneten 1963 den Élysée-Vertrag. Welche Aussage ist durch den Vertragsschluss allein NICHT belegt?',
      'Die Vorurteile in beiden Bevölkerungen waren damit weitgehend verschwunden.',
      [
        'Beide Regierungen wollten ihre Zusammenarbeit auf eine feste Grundlage stellen.',
        'Die Führungen beider Staaten waren bereit, sich regelmäßig miteinander abzustimmen.',
        'Die frühere Gegnerschaft sollte nach dem Willen der Unterzeichner überwunden werden.',
      ],
      'Ein Vertrag belegt den Willen und die Verpflichtungen der Vertragspartner. Über Einstellungen in der Bevölkerung geben etwa Befragungen oder Berichte Auskunft.',
    ),
    'elysee',
  ],
  [
    'multi-ueberwindung',
    'Verständigung gelingt nicht durch Verträge allein. Auch die Menschen müssen neue Erfahrungen machen können.',
    multi(
      'Was kann helfen, ein Feindbild dauerhaft abzubauen? Wähle alle zutreffenden.',
      ['Begegnungen auf Augenhöhe', 'Berichte, die verschiedene Sichtweisen zeigen', 'Das offene Gespräch über begangenes Unrecht'],
      ['Schweigen über das Unrecht, das früher begangen wurde', 'Berichte, die von der anderen Seite allein das Gute zeigen'],
      'Begegnung, Vielfalt der Stimmen und Anerkennung von Unrecht geben Raum, das eigene Bild zu ändern.',
    ),
    'ueberwindung',
  ],
  [
    'warschau',
    'Im Warschauer Vertrag von 1970 erklärten die Bundesrepublik und Polen, die Oder-Neiße-Linie bilde die westliche Staatsgrenze Polens. Endgültig bestätigt wurde sie 1990.',
    mc(
      'Warum gehört die Anerkennung der Oder-Neiße-Grenze zur Überwindung alter Feindbilder?',
      'Sie nimmt der Sorge vor deutschen Gebietsforderungen den Boden.',
      [
        'Sie beseitigt die Erinnerung an Flucht und Vertreibung auf beiden Seiten.',
        'Sie sichert die Grenzen von 1937 als Ziel eines späteren Friedensvertrags.',
        'Sie regelt alle Fragen der Entschädigung zwischen den Staaten abschließend.',
      ],
      'Ungeklärte Grenzfragen hielten Misstrauen wach. Die Bestätigung 1990 gehörte zu den Voraussetzungen der deutschen Einheit.',
    ),
    'oderneisse',
  ],
  [
    'gap',
    'Der Élysée-Vertrag sah Austausch für junge Menschen beider Länder vor. Eine eigene Einrichtung organisiert ihn seither.',
    write(
      'Wie heißt die 1963 gegründete Einrichtung, die Begegnungen zwischen Frankreich und Deutschland fördert? Deutsch-Französisches …',
      ['Jugendwerk', 'Jugend-Werk', 'Jugend'],
      'Millionen junge Menschen nahmen seitdem an Begegnungen teil. Eigene Erfahrungen wirken oft stärker als Berichte über andere.',
    ),
    'dfjw',
  ],
  [
    'hunnenrede',
    'Im Juli 1900 verabschiedete Kaiser Wilhelm II. in Bremerhaven Soldaten, die nach China entsandt wurden. Zuvor war dort der deutsche Gesandte getötet worden.',
    source({
      mode: 'text',
      question: 'Analysiere die Feindbildrede Wilhelms II. von 1900: Welche Sätze urteilen pauschal über eine ganze Nation, welche fordern Gewalt ohne Grenzen?',
      context: 'Einordnung: Mit dieser Ansprache verabschiedete Wilhelm II. Soldaten zum Krieg in China. Sie ist Kriegspropaganda aus der Kaiserzeit; ihre Wertungen und Befehle sind kritisch zu lesen.',
      source: original('Kaiser Wilhelm II.', 'Ansprache an das Expeditionskorps, sogenannte Hunnenrede (Auszüge)', 1900, 'Bremerhaven, 27. Juli 1900'),
      categories: ['pauschal über eine Nation', 'Gewalt ohne Grenzen'],
      segments: [
        { text: 'Die Chinesen haben das Völkerrecht umgeworfen, sie haben in einer in der Weltgeschichte nicht erhörten Weise der Heiligkeit des Gesandten, den Pflichten des Gastrechts Hohn gesprochen.', category: 'pauschal über eine Nation' },
        { text: 'Es ist das um so empörender, als dies Verbrechen begangen worden ist von einer Nation, die auf ihre uralte Kultur stolz ist.', category: 'pauschal über eine Nation' },
        { text: 'Kommt ihr an ihn, so wißt: Pardon wird nicht gegeben. Gefangene werden nicht gemacht.', category: 'Gewalt ohne Grenzen' },
        { text: 'Führt eure Waffen so, daß auf tausend Jahre hinaus kein Chinese mehr es wagt, einen Deutschen scheel anzusehen.', category: 'Gewalt ohne Grenzen' },
        { text: 'Wahrt Manneszucht.' },
      ],
      solution: 'Pauschal: „Die Chinesen“, „eine Nation“; Gewalt: kein Pardon, Abschreckung auf tausend Jahre',
      explanation: 'Die Rede macht aus den Taten Einzelner die Schuld eines Volkes und rechtfertigt damit schrankenlose Gewalt. Gerade diese Verbindung kennzeichnet ein Feindbild.',
    }),
    'hunnen',
  ],
  [
    'polen-urteil',
    'Der Briefwechsel der Bischöfe von 1965 und die Ostverträge ab 1970 gelten als Stationen der deutsch-polnischen Aussöhnung. Sie entstanden auf sehr unterschiedlichen Wegen.',
    mc(
      'Was zeigt der Briefwechsel der Bischöfe 1965 über Versöhnung?',
      'Sie kann aus der Gesellschaft kommen und Regierungen vorausgehen.',
      [
        'Sie gelingt erst, wenn die Regierungen zuvor die offenen Verträge geschlossen haben.',
        'Sie setzt voraus, dass beide Seiten früheres Unrecht nicht mehr erwähnen.',
        'Sie wird von den Regierungen angeordnet und von den Kirchen nur verkündet.',
      ],
      'Kirchen, Städte und Vereine begannen Kontakte, bevor Verträge sie absicherten.',
    ),
    'bischoefe',
  ],
])

export const GESCHICHTE_OS_GK_LB4_GENERATORS: Record<string, Topic['generate']> = {
  'ge-gk-lb4-frieden__neu': FRIEDEN,
  'ge-gk-lb4-kriegsursachen': KRIEGSURSACHEN,
  'ge-gk-lb4-friedensordnungen': ORDNUNGEN,
  'ge-gk-lb4-kollektive-sicherheit__neu': KOLLEKTIV,
  'ge-gk-lb4-uno-system': UNO,
  'ge-gk-lb4-kaltkrieg-frieden__neu': KALTKRIEG,
  'ge-gk-lb4-abrüstung': ABRUESTUNG,
  'ge-gk-lb4-aktuelle-konflikte': INTEGRATION,
  'ge-gk-lbw-rezeptions-person__neu': PERSON,
  'ge-gk-lbw-rezeptions-wk1__neu': WK1,
  'ge-gk-lbw-rezeptions-wk2__neu': WK2,
  'ge-gk-lbw-feindbilder__neu': FEINDBILDER,
}
