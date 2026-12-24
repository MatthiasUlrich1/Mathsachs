/**
 * Geschichte Klasse 9, LB2 „Von der Demokratie zur Diktatur“ (Paket K9 P5):
 * Neu-Kopien zu den Themen mit eigener Bank (Überblick, Chancen und Krisen, Aufstieg der NSDAP)
 * und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p5.md.
 * Wahlergebnisse einheitlich nach der amtlichen Statistik (NSDAP Juli 1932: 37,3 %, KPD 14,3 %).
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  curveDrawTask,
  multiSelectTask,
  pieChartTask,
  sourceQuoteTask,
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
    const dedupeKey = `ge:k9p5:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k9p5:fakt:${f}`) : []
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
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
const curve = (input: Parameters<typeof curveDrawTask>[0]): Build => () => curveDrawTask(input)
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
// Überblick: Phasen, Zäsuren, Politiker, Ursachen für Ablehnung und Akzeptanz
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ueberblick', 'Weimarer Republik', [
  [
    'zeitstrahl',
    'Zwischen dem Ende des Kaiserreichs und dem Beginn der Diktatur lagen nur etwa vierzehn Jahre. Krisen und ruhigere Jahre wechselten sich in dieser Zeit ab.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Einschnitte zur Geschichte der Weimarer Republik auf den Zeitstrahl.',
      axis: { min: 1916, max: 1936, step: 1, tickStep: 5 },
      events: [
        { label: 'Weimarer Verfassung tritt in Kraft', year: 1919, tolerance: 1 },
        { label: 'Hyperinflation und Ruhrkampf', year: 1923, tolerance: 1 },
        { label: 'Börsenkrach in New York', year: 1929, tolerance: 1 },
        { label: 'Hitler wird Reichskanzler', year: 1933, tolerance: 1 },
      ],
      solution: '1919 Verfassung, 1923 Krisenjahr, 1929 Börsenkrach, 1933 Ernennung Hitlers',
      explanation: 'Die Verfassung von 1919 begründet die Republik, 1923 ist das schwerste Krisenjahr der Anfangszeit, 1929 beginnt die Weltwirtschaftskrise, 1933 wird Hitler zum Reichskanzler ernannt.',
    }),
    ['boerse', 'ernennung'],
  ],
  [
    'stabil-spanne',
    'Nach dem Ende der Inflation beruhigte sich die Lage für einige Jahre. Diese Ruhe hing stark von Geld aus dem Ausland ab.',
    timeline({
      mode: 'span',
      question: 'Ziehe die ruhigeren Jahre der Republik auf: vom Jahr nach dem Krisenjahr 1923 bis zum Jahr des New Yorker Börsenkrachs.',
      axis: { min: 1918, max: 1934, step: 1, tickStep: 4 },
      from: 1924,
      to: 1929,
      tolerance: 0,
      solution: '1924 bis 1929',
      explanation: 'Zwischen 1924 und 1929 war die Republik vergleichsweise stabil. Mit der Weltwirtschaftskrise endete diese Phase.',
    }),
    'phasen',
  ],
  [
    'phasen-sort',
    'Historiker teilen die Geschichte der Republik in Abschnitte ein. Solche Einteilungen sind Hilfen zum Ordnen, die Übergänge waren fließend.',
    sort(
      'Ordne die Abschnitte der Zeit von 1919 bis 1933/34 (frühester zuerst).',
      [
        'Gründung der Republik unter Putschen und Aufständen',
        'Ruhigere Jahre mit neuer Währung und Krediten',
        'Massenarbeitslosigkeit und Regieren mit Notverordnungen',
        'Aufbau der NS-Diktatur',
      ],
      'Auf die Krisenjahre bis 1923 folgten die Stabilisierung, dann die Krise ab 1929/30 und ab 1933 die Diktatur.',
    ),
    'phasen',
  ],
  [
    'ereignis-phase',
    'Ein Ereignis versteht man besser, wenn man weiß, in welcher Lage es geschah. Dieselbe Regierungsform konnte in verschiedenen Jahren sehr unterschiedlich stabil sein.',
    classify(
      'In welchen Abschnitt der Weimarer Republik gehört das Ereignis?',
      ['1919–1923', '1924–1929', '1930–1933'],
      [
        ['Kapp und Lüttwitz besetzen das Regierungsviertel', 0],
        ['Das Geld verliert in Stunden an Wert', 0],
        ['Deutschland tritt dem Völkerbund bei', 1],
        ['Der Dawes-Plan regelt die Reparationen neu', 1],
        ['Reichskanzler Brüning regiert ohne eigene Mehrheit', 2],
        ['Die NSDAP wird stärkste Partei im Reichstag', 2],
      ],
      'Putschversuch 1920 und Hyperinflation 1923 gehören zu den Anfangskrisen, Dawes-Plan 1924 und Völkerbund 1926 zur ruhigeren Zeit, Brüning (ab 1930) und der Wahlerfolg der NSDAP (1932) zur Endphase.',
    ),
  ],
  [
    'koepfe',
    'Einige Männer prägten die Republik an entscheidenden Stellen. Manche von ihnen wollten sie erhalten, andere standen ihr innerlich fern.',
    match(
      'Ordne jeder Person ihre Rolle in der Weimarer Republik zu.',
      [
        ['Friedrich Ebert', 'Erster Reichspräsident, SPD'],
        ['Paul von Hindenburg', 'Feldmarschall, ab 1925 Reichspräsident'],
        ['Gustav Stresemann', '1923 Kanzler, danach Außenminister'],
        ['Heinrich Brüning', 'Kanzler der Sparpolitik ab 1930'],
      ],
      'Reichskanzler 1928 bis 1930, SPD',
      'Ebert stand von 1919 bis 1925 an der Spitze, Hindenburg folgte ihm. Stresemann verfolgte eine Politik des Ausgleichs, Brüning regierte in der Weltwirtschaftskrise.',
    ),
    'praesident',
  ],
  [
    'dolchstoss-quelle',
    'Nach der Niederlage von 1918 suchten viele eine Erklärung, die das Heer entlastete. Solche Erklärungen prüft man, indem man fragt, was die Beteiligten im Herbst 1918 tatsächlich wussten und forderten.',
    quote(
      'Hindenburg sagte dies 1919 vor einem Untersuchungsausschuss. Warum ist die Aussage irreführend?',
      'Ein englischer General sagte mit Recht: „Die deutsche Armee ist von hinten erdolcht worden.“',
      'Paul von Hindenburg, Aussage vom 18. November 1919',
      'Die Heeresleitung selbst hatte den Krieg für militärisch verloren gehalten',
      [
        'Die deutsche Armee rückte im Herbst 1918 an allen Fronten siegreich vor',
        'Die Republik hatte den Krieg 1914 begonnen und bis zuletzt selbst geführt',
        'Der Krieg endete erst 1919 durch einen Streik der Arbeiter in Berlin',
      ],
      'Die militärische Niederlage war eingetreten, bevor die Republik entstand. Die „Dolchstoßlegende“ schob die Schuld auf Demokraten, Sozialisten und Juden. Der angebliche englische General hatte dieser Deutung widersprochen.',
    ),
    'dolchstoss',
  ],
  [
    'dolchstoss-wort',
    'Gegner der Republik verbreiteten nach 1918 eine falsche Erzählung über das Kriegsende. Demokratische Politiker wurden darin als Verräter dargestellt.',
    write(
      'Wie nennt man die falsche Behauptung, das Heer sei nicht an der Front, sondern durch die Heimat besiegt worden?',
      ['Dolchstoßlegende', 'Dolchstoß-Legende', 'die Dolchstoßlegende', 'Dolchstosslegende'],
      'Die Dolchstoßlegende entlastete die Militärführung und belastete die Republik von Beginn an.',
    ),
    'dolchstoss',
  ],
  [
    'ursache-folge',
    'Die Ablehnung der Republik hatte verschiedene Gründe. Sie trafen Menschen unterschiedlich und verstärkten sich teilweise gegenseitig.',
    cause(
      'Weimarer Republik: Verbinde jede Belastung mit einer Folge.',
      [
        ['Die Niederlage wird den Demokraten angelastet', 'Nationalisten bekämpfen die neue Staatsform'],
        ['Die Inflation entwertet Ersparnisse', 'Viele Sparer verlieren Vertrauen in den Staat'],
        ['Millionen verlieren ab 1930 ihre Arbeit', 'Radikale Parteien gewinnen stark an Stimmen'],
        ['Im Reichstag findet sich keine Mehrheit', 'Der Präsident stützt Regierungen mit Notrecht'],
      ],
      'Kriegsfolgen, Geldentwertung, Arbeitslosigkeit und fehlende Mehrheiten belasteten die Republik auf verschiedene Weise.',
    ),
  ],
  [
    'akzeptanz',
    'Die Republik hatte nicht nur Gegner. Viele Menschen verbanden mit ihr neue Rechte und Verbesserungen im Alltag.',
    classify(
      'Spricht das eher für Zustimmung oder für Ablehnung der Weimarer Republik?',
      ['Grund für Zustimmung', 'Grund für Ablehnung'],
      [
        ['Frauen dürfen wählen und gewählt werden', 0],
        ['Grundrechte stehen in der Verfassung', 0],
        ['Viele Arbeiter erhalten den Achtstundentag', 0],
        ['Der Friedensvertrag wird als Demütigung empfunden', 1],
        ['Monarchisten trauern dem Kaiser nach', 1],
        ['Kommunisten wollen eine Räteherrschaft', 1],
      ],
      'Wahlrecht, Grundrechte und soziale Fortschritte banden Menschen an die Republik. Versailles, Sehnsucht nach der Monarchie und der Wunsch nach einer Räteherrschaft wirkten dagegen.',
    ),
  ],
  [
    'ohne-republikaner',
    'In Verwaltung, Justiz und Armee arbeiteten viele Menschen weiter, die ihre Laufbahn im Kaiserreich begonnen hatten. Die Parteien, die die Verfassung trugen, verloren schon 1920 ihre Mehrheit.',
    mc(
      'Was ist gemeint, wenn man Weimar eine „Republik ohne Republikaner“ nennt?',
      'Es fehlte an überzeugten Anhängern, auch in wichtigen Ämtern',
      [
        'Es gab keine einzige Partei, die für die Verfassung eintrat',
        'Die Verfassung war allein von Anhängern des Kaisers beschlossen worden',
        'Alle Beamten des Kaiserreichs wurden 1919 sofort entlassen',
      ],
      'Die Wendung ist zugespitzt: Es gab überzeugte Demokraten, aber zu wenige in Gesellschaft und Staatsapparat.',
    ),
  ],
  [
    'nicht-zwangslaeufig',
    'Über das Scheitern der Republik wird in der Forschung viel geschrieben. Wirtschaft, Verfassungspraxis, politische Kultur und Entscheidungen einzelner Personen spielen dabei eine Rolle.',
    mc(
      'Warum sagen Historiker, das Ende der Republik sei nicht zwangsläufig gewesen?',
      'Verantwortliche hätten noch bis 1933 anders entscheiden können',
      [
        'Die NSDAP hatte nie mehr als zehn Prozent der Stimmen erreicht',
        'Die Verfassung verbot jede Änderung an der Staatsform ausnahmslos',
        'Die Weltwirtschaftskrise war schon vor 1930 vollständig überwunden',
      ],
      'Hindenburg und seine Berater hätten Hitler nicht ernennen müssen. Die Krise erklärt viel, entscheidet aber nicht allein.',
    ),
    'ernennung',
  ],
  [
    'mehrere-ursachen',
    'Ein einzelner Grund reicht selten aus, um einen großen Umbruch zu erklären. Man prüft deshalb, welche Belastungen zusammenkamen.',
    multi(
      'Welche Faktoren trugen zum Scheitern der Republik bei? Wähle alle zutreffenden.',
      ['Weltwirtschaftskrise und Arbeitslosigkeit', 'Starke Gegner von rechts und links', 'Ausschaltung des Parlaments durch Notverordnungen'],
      ['Verbot aller Parteien durch die Verfassung 1919', 'Abschaffung des Frauenwahlrechts im Jahr 1920', 'Besetzung ganz Deutschlands durch die Sieger ab 1925'],
      'Wirtschaftskrise, Feinde der Demokratie und die Praxis des Regierens mit Notverordnungen wirkten zusammen.',
    ),
  ],
  [
    'quelle-sachurteil',
    'Zeitgenossen beschrieben die Republik sehr unterschiedlich. Um eine Quelle zu verstehen, trennt man Nachprüfbares von der Meinung des Schreibers.',
    source({
      mode: 'text',
      question: 'Ein Lehrer blickt 1928 zurück. Markiere Tatsachen und Wertungen.',
      source: example('Tagebuch eines Lehrers', 1928),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Seit der Revolution dürfen auch Frauen wählen.', category: 'Tatsache' },
        { text: 'Ein kluger Schritt, finde ich.', category: 'Wertung' },
        { text: 'Morgen schreibe ich weiter.' },
        { text: 'Seit 1926 ist Deutschland Mitglied im Völkerbund.', category: 'Tatsache' },
        { text: 'Die Herren im Parlament sind nichts als Schwätzer.', category: 'Wertung' },
      ],
      solution: 'Tatsachen: Frauenwahlrecht, Völkerbund. Wertungen: kluger Schritt, Schwätzer.',
      explanation: 'Wahlrecht und Beitritt lassen sich nachprüfen. „Klug“ und „Schwätzer“ sind Urteile des Schreibers.',
    }),
  ],
  [
    'obrigkeit',
    'Im Kaiserreich hatten viele gelernt, Anordnungen von oben zu befolgen und wenig mitzureden. Solche Einstellungen verschwanden nicht mit dem Ende der Monarchie.',
    write(
      'Heinrich Mann beschrieb in einem Roman die Haltung, sich Mächtigen zu unterwerfen und nach unten zu treten. Wie heißt der Roman?',
      ['Der Untertan', 'Untertan', '„Der Untertan“', '"Der Untertan"'],
      'Heinrich Manns Roman „Der Untertan“ zeichnet eine Haltung, die man auch „Untertanengeist“ nennt.',
    ),
  ],
  [
    'erster-praesident',
    'Im Februar 1919 wählte die Nationalversammlung ein Staatsoberhaupt. Er kam aus der Arbeiterbewegung und blieb bis zu seinem Tod 1925 im Amt.',
    write(
      'Wer war der erste Reichspräsident der Weimarer Republik? Nenne den Nachnamen.',
      ['Ebert', 'Friedrich Ebert'],
      'Der Sozialdemokrat Friedrich Ebert stand von 1919 bis 1925 an der Spitze der Republik.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Chancen und Krisen: Wirtschaft und Gesellschaft 1919–1932
// ---------------------------------------------------------------------------
const WEIMAR = topic('weimar', 'Deutsche Inflation 1914 bis 1923', [
  [
    'arbeitslose-kurve',
    'Die Arbeitslosenzahlen der Statistik erfassen die Menschen, die sich als arbeitslos gemeldet hatten. Kurzarbeit und nicht gemeldete Arbeitslosigkeit fehlen darin.',
    curve({
      question: 'Zeichne die Zahl der Arbeitslosen (Jahresdurchschnitt, in Millionen): 1928 1,4; 1929 1,9; 1930 3,1; 1931 4,5; 1932 5,6; 1933 4,8.',
      xAxis: { min: 1928, max: 1933, step: 1, label: 'Jahr' },
      yAxis: { min: 0, max: 7, step: 1, label: 'Arbeitslose in Millionen' },
      target: {
        type: 'samples',
        points: [
          [1928, 1.4],
          [1929, 1.9],
          [1930, 3.1],
          [1931, 4.5],
          [1932, 5.6],
          [1933, 4.8],
        ],
      },
      keyXs: [1929, 1930, 1931, 1932],
      tolerance: { rel: 0.07 },
      solution: '1,4 – 1,9 – 3,1 – 4,5 – 5,6 – 4,8 Millionen',
      explanation: 'Von 1928 bis 1932 hat sich die Zahl der Arbeitslosen ungefähr vervierfacht, erst 1933 ging sie im Jahresmittel zurück.',
    }),
    'arbeitslose',
  ],
  [
    'inflation-kette',
    'Die Krise von 1923 hing eng mit den Folgen des Krieges zusammen. Außenpolitik, Staatsfinanzen und Geldwert beeinflussten sich dabei gegenseitig.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge im Jahr 1923.',
      [
        ['Deutschland bleibt mit Lieferungen im Rückstand', 'Truppen besetzen das Ruhrgebiet'],
        ['Arbeiter verweigern den Besatzern die Mitarbeit', 'Wichtige Betriebe im Revier stehen still'],
        ['Der Staat bezahlt Ausfälle mit neuem Geld', 'Die Geldmenge wächst rasend schnell'],
        ['Immer mehr Geld trifft auf wenige Waren', 'Preise steigen stündlich'],
      ],
      'Besetzung, Widerstand und Gelddrucken trieben die Inflation an, die schon seit dem Krieg schwelte.',
    ),
    'ruhr',
  ],
  [
    'zwei-krisen',
    'Die Krise von 1923 und die Krise ab 1929 werden oft verwechselt. Sie hatten verschiedene Ursachen und zeigten sich im Alltag ganz unterschiedlich.',
    classify(
      'Gehört das zur Hyperinflation 1923 oder zur Weltwirtschaftskrise ab 1929?',
      ['Hyperinflation 1923', 'Weltwirtschaftskrise ab 1929'],
      [
        ['Ein Brot kostet Milliarden Mark', 0],
        ['Löhne werden täglich ausgezahlt und sofort ausgegeben', 0],
        ['Eine neue Währung beendet die Geldentwertung', 0],
        ['Kredite aus den USA werden zurückgezogen', 1],
        ['Die Regierung kürzt Löhne und Unterstützungen', 1],
        ['Millionen suchen vergeblich eine Arbeitsstelle', 1],
      ],
      '1923 verlor das Geld seinen Wert. Ab 1929 war es eher knapp: Betriebe schlossen, Preise fielen und die Arbeitslosigkeit stieg.',
    ),
    ['inflation', 'kredite'],
  ],
  [
    'gewinner-verlierer',
    'Von einer Geldentwertung sind nicht alle gleich betroffen. Entscheidend ist, ob jemand Geld, Schulden oder Sachwerte besitzt.',
    classify(
      'Wer verliert 1923 eher, wer kommt eher gut davon?',
      ['verliert eher', 'kommt eher gut davon'],
      [
        ['Rentnerin mit Ersparnissen auf der Bank', 0],
        ['Anleger, der dem Staat Kriegsanleihen abgekauft hat', 0],
        ['Angestellter, dessen Gehalt den Preisen hinterherläuft', 0],
        ['Unternehmer, der hohe Kredite zurückzahlen muss', 1],
        ['Hausbesitzer mit alten Schulden auf seinem Haus', 1],
        ['Der hoch verschuldete Staat', 1],
      ],
      'Sparguthaben und Anleihen wurden wertlos. Schulden dagegen ließen sich mit entwertetem Geld zurückzahlen, Sachwerte blieben erhalten.',
    ),
  ],
  [
    'rentenmark',
    'Im Herbst 1923 war die Papiermark praktisch wertlos. Die Regierung brauchte ein Zahlungsmittel, dem die Menschen wieder trauten.',
    write(
      'Wie hieß die neue Währung, die ab dem 15. November 1923 ausgegeben wurde?',
      ['Rentenmark', 'die Rentenmark'],
      'Eine Rentenmark entsprach einer Billion Papiermark. Zugleich hörte der Staat auf, sich über die Notenpresse zu finanzieren.',
    ),
    'rentenmark',
  ],
  [
    'begriffe',
    'Nach dem Ende der Inflation mussten Währung und Reparationen neu geordnet werden. Dafür gab es internationale Verhandlungen.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Dawes-Plan (1924)', 'Raten richten sich nach der Leistungsfähigkeit, Anleihe hilft'],
        ['Young-Plan (1929)', 'Gesamtsumme neu festgelegt, Zahlungen bis 1988 vorgesehen'],
        ['Deflationspolitik', 'Staat spart, Löhne und Preise sollen sinken'],
        ['Notgeld', 'Städte und Firmen geben eigene Zahlungsscheine aus'],
      ],
      'Deutschland muss keine Reparationen mehr zahlen',
      'Dawes- und Young-Plan regelten die Reparationen. Deflationspolitik war Brünings Weg in der Krise ab 1930.',
    ),
    'dawes',
  ],
  [
    'ablauf-1923',
    'Zwischen der Besetzung des Ruhrgebiets und der Erholung lagen nur wenige Monate bis Jahre. Gustav Stresemann wurde im August 1923 Reichskanzler.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Truppen rücken in das Ruhrgebiet ein',
        'Stresemann beendet den passiven Widerstand',
        'Die Rentenmark wird ausgegeben',
        'Der Dawes-Plan wird unterzeichnet',
        'Deutschland tritt dem Völkerbund bei',
      ],
      'Januar 1923, September 1923, November 1923, August 1924, September 1926.',
    ),
    ['ruhr', 'rentenmark'],
  ],
  [
    'brief-1923',
    'Berichte aus dem Jahr 1923 erzählen, wie schnell Geld seinen Wert verlor. Viele Menschen tauschten lieber Waren gegeneinander.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen belegen, dass das Geld sehr schnell an Wert verliert?',
      statement: 'Das Geld verliert sehr schnell an Wert.',
      source: example('Brief aus einer Großstadt', 1923),
      segments: [
        { text: 'Liebe Schwester, uns geht es gesundheitlich gut.' },
        { text: 'Am Morgen reichte der Lohn noch für ein Brot, am Abend nur für die halbe Menge.', evidence: true },
        { text: 'Vater hat im Garten Kartoffeln gesetzt.' },
        { text: 'Sobald ich Geld bekomme, laufe ich los und kaufe irgendetwas, bevor die Preise wieder steigen.', evidence: true },
        { text: 'Grüße auch die Kinder.' },
      ],
      solution: 'Die Sätze über das Brot am Morgen und Abend und über das eilige Einkaufen.',
      explanation: 'Beide Sätze zeigen, dass dieselbe Geldsumme in kurzer Zeit viel weniger wert war.',
    }),
  ],
  [
    'sparpolitik',
    'Reichskanzler Brüning wollte den Haushalt ausgleichen und erhöhte Steuern. Gehälter im öffentlichen Dienst und Unterstützungen für Arbeitslose wurden gekürzt.',
    mc(
      'Warum verschärfte Brünings Sparpolitik die Krise?',
      'Die Menschen konnten weniger kaufen, noch mehr Stellen fielen weg',
      [
        'Der Staat druckte dafür so viel Geld, dass die Mark wertlos wurde',
        'Die Steuern sanken so stark, dass niemand mehr Waren herstellte',
        'Die Banken erhielten dadurch mehr Kredite aus den USA als je zuvor',
      ],
      'Weniger Einkommen bedeutete weniger Nachfrage. Betriebe verkauften weniger und entließen weitere Beschäftigte.',
    ),
  ],
  [
    'auslandskredite',
    'Nach 1924 floss viel Geld aus den USA nach Deutschland. Es half beim Aufbau, musste aber zurückgezahlt werden.',
    mc(
      'Warum traf der New Yorker Börsenkrach von 1929 Deutschland besonders hart?',
      'Kurzfristige Kredite aus den USA wurden abgezogen',
      [
        'Deutschland hatte alle Ersparnisse in US-Aktien angelegt',
        'Die USA verboten deutschen Firmen jede Produktion',
        'Die Rentenmark war an den Dollarkurs fest gebunden',
      ],
      'Die Erholung beruhte zum Teil auf geliehenem Geld. Als es abgezogen wurde, fehlte Betrieben und Banken die Grundlage.',
    ),
    'kredite',
  ],
  [
    'stabilisierung-merkmale',
    'Die Jahre nach 1924 werden oft als „Goldene Zwanziger“ bezeichnet. Der Name passt nicht auf alle: Viele Bauern und Arbeitslose spürten wenig davon.',
    multi(
      'Was gehört zur Zeit der Stabilisierung von 1924 bis 1929? Wähle alle zutreffenden.',
      ['Eine wertbeständige Währung', 'Kredite aus den USA', 'Aufnahme in den Völkerbund'],
      ['Rückgabe aller Kolonien', 'Ende aller Reparationen', 'Vollbeschäftigung ohne jede Arbeitslosigkeit'],
      'Stabiles Geld, ausländische Kredite und die Rückkehr in die Staatengemeinschaft prägten diese Jahre.',
    ),
  ],
  [
    'dawes-zeit',
    'Die Reparationen waren über Jahre ein Streitpunkt zwischen Deutschland und den Siegern. Zwei Pläne sollten ihn entschärfen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Wirtschaftsgeschichte auf den Zeitstrahl.',
      axis: { min: 1918, max: 1936, step: 1, tickStep: 3 },
      events: [
        { label: 'Londoner Zahlungsplan', year: 1921, tolerance: 1 },
        { label: 'Dawes-Plan', year: 1924, tolerance: 1 },
        { label: 'Young-Plan wird ausgehandelt', year: 1929, tolerance: 1 },
        { label: 'Reparationen enden in Lausanne', year: 1932, tolerance: 1 },
      ],
      solution: '1921, 1924, 1929, 1932',
      explanation: '1921 wurden die Summen in London festgelegt, 1924 und 1929 neu geregelt, 1932 beendete die Konferenz von Lausanne die Zahlungen weitgehend.',
    }),
    'dawes',
  ],
  [
    'frauen-rechte',
    'Die Weimarer Verfassung stellte Männer und Frauen grundsätzlich gleich. Im Alltag blieben Unterschiede bei Lohn und Aufstieg bestehen.',
    classify(
      'Neue Chance oder weiterhin bestehende Grenze für Frauen in der Weimarer Zeit?',
      ['neue Chance', 'weiterhin Grenze'],
      [
        ['Aktives und passives Wahlrecht', 0],
        ['Sitze in der Nationalversammlung', 0],
        ['Neue Büroberufe in den Städten', 0],
        ['Oft geringerer Lohn als Männer', 1],
        ['Hausarbeit bleibt meist allein an ihnen hängen', 1],
        ['Spitzenämter sind fast nur mit Männern besetzt', 1],
      ],
      'Rechtlich öffnete die Republik neue Wege, gesellschaftlich änderten sich Rollenbilder nur langsam.',
    ),
  ],
  [
    'hyperinflation',
    'Im November 1923 kostete ein US-Dollar 4,2 Billionen Mark. Vor dem Ersten Weltkrieg waren es etwa 4,20 Mark gewesen.',
    write(
      'Wie nennt man eine Geldentwertung, bei der die Preise wie 1923 in kürzester Zeit ins Unermessliche steigen?',
      ['Hyperinflation', 'Inflation', 'eine Hyperinflation', 'die Hyperinflation', 'galoppierende Inflation'],
      'Bei einer Hyperinflation verliert Geld so schnell an Wert, dass es als Zahlungsmittel kaum noch taugt.',
    ),
    'inflation',
  ],
  [
    'foto-tapete',
    'Fotografien aus dem Jahr 1923 hielten fest, was Menschen im Alltag mit ihrem Geld erlebten. Man beschreibt erst, was zu sehen ist, und deutet es dann.',
    source({
      mode: 'image',
      question: 'Ein Foto von 1923: Ein Mann beklebt eine Wand. Was zeigen die markierten Stellen?',
      source: original('Georg Pahl (Foto)', 'Fotografie', 1923, 'Bundesarchiv, Bild 102-00104'),
      image: {
        src: '/history/ge-k9p5-tapezieren-1923.jpg',
        alt: 'Ein Mann im Anzug klebt bedruckte Zettel in Reihen an eine Wand, neben ihm steht ein Topf mit Pinsel',
        attribution: 'Bundesarchiv, Bild 102-00104 / Pahl, Georg / CC BY-SA 3.0 de',
        width: 540,
        height: 783,
      },
      points: [
        { x: 45, y: 7, meaning: 'Scheine mit hohem Nennwert, auch sie fast wertlos' },
        { x: 54, y: 44, meaning: 'Geld als Wandschmuck, billiger als Tapete' },
        { x: 66, y: 81, meaning: 'Leim zum Ankleben wie bei Tapetenbahnen' },
      ],
      distractors: ['Neue Rentenmark, die Ersparnisse rettet', 'Lebensmittelmarken für den Einkauf'],
      solution: 'oben: hohe Nennwerte; Mitte: Geld statt Tapete; unten: Leim',
      explanation: 'Oben kleben Scheine zu 1000 Mark, darunter Scheine zu 1 Mark. Sie waren 1923 so wenig wert, dass eine Tapete teurer gewesen wäre.',
    }),
    'inflation',
  ],
  [
    'bauhaus',
    'Die Jahre nach 1924 waren auch kulturell lebendig. Kunst, Architektur und Gestaltung sollten in neuer Weise zusammenwirken.',
    write(
      'Wie hieß die 1919 von Walter Gropius gegründete Kunstschule, die Handwerk, Kunst und Architektur verband?',
      ['Bauhaus', 'das Bauhaus', 'Staatliches Bauhaus'],
      'Das Bauhaus begann in Weimar, zog später nach Dessau und wurde 1933 geschlossen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Putschversuche und Selbstbehauptung 1920–1928
// ---------------------------------------------------------------------------
const PUTSCHE = topic('putsche', 'Kapp-Putsch', [
  [
    'zeitstrahl',
    'In den ersten Jahren wurde die Republik von rechts und von links angegriffen. Auch Politiker wurden Opfer von Mordanschlägen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Angriffe auf die Republik auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1920-01-01', max: '1924-03-01', step: 'month' },
      events: [
        { label: 'Kapp-Putsch in Berlin', date: '1920-03-01', tolerance: 3 },
        { label: 'Mord an Außenminister Rathenau', date: '1922-06-01', tolerance: 3 },
        { label: 'Aufstand der KPD in Hamburg', date: '1923-10-01', tolerance: 3 },
        { label: 'Mord an Matthias Erzberger', date: '1921-08-01', tolerance: 3 },
      ],
      solution: 'März 1920, August 1921, Juni 1922, Oktober 1923',
      explanation: 'Kapp-Putsch im März 1920, Mord an Erzberger im August 1921, an Rathenau im Juni 1922, Hamburger Aufstand im Oktober 1923.',
    }),
    'putsch-chrono',
  ],
  [
    'hitlerputsch-ablauf',
    'Im Herbst 1923 wollte Hitler nach dem Vorbild Mussolinis die Regierung in Berlin stürzen. Er begann den Versuch in München.',
    sort(
      'Ordne den Ablauf des Hitlerputsches (frühestes zuerst).',
      [
        'Hitler erklärt im Bürgerbräukeller die Regierung für abgesetzt',
        'Die Putschisten ziehen durch die Münchner Innenstadt',
        'Die Polizei stoppt den Zug an der Feldherrnhalle',
        'Ein Gericht urteilt über die Anführer',
      ],
      '8. November 1923 Bürgerbräukeller, 9. November Marsch und Polizeisperre, 1. April 1924 Urteil.',
    ),
  ],
  [
    'links-rechts',
    'Die Gegner der Republik hatten sehr verschiedene Ziele. Die einen wollten eine Räteherrschaft, die anderen eine Diktatur oder die Monarchie.',
    classify(
      'Kam der Angriff von links oder von rechts?',
      ['von links', 'von rechts'],
      [
        ['Spartakusaufstand im Januar 1919', 0],
        ['Rote Ruhrarmee im März 1920', 0],
        ['Aufstand der KPD in Hamburg 1923', 0],
        ['Kapp-Lüttwitz-Putsch 1920', 1],
        ['Hitlerputsch 1923', 1],
        ['Mord an Walther Rathenau 1922', 1],
      ],
      'Kommunisten und Teile der Linken wollten eine Räterepublik. Freikorps, Völkische und Monarchisten bekämpften die Demokratie von rechts.',
    ),
  ],
  [
    'abwehr-kette',
    'Die Republik wehrte sich auf verschiedene Weise. Auf die Reichswehr konnte sie sich dabei nicht immer verlassen.',
    cause(
      'Verbinde jedes Ereignis mit seiner Folge.',
      [
        ['Die Heeresleitung will nicht gegen die Kapp-Truppen kämpfen', 'Die Regierung flieht aus Berlin'],
        ['Gewerkschaften und SPD rufen zum Streik auf', 'Die Putschisten können nicht regieren'],
        ['Rechtsextreme ermorden den Außenminister', 'Der Reichstag beschließt ein Schutzgesetz'],
        ['Hitlers Putsch scheitert in München', 'Die NSDAP wird zeitweise verboten'],
      ],
      'Generalstreik, Gesetze und Verbote halfen der Republik. Die Haltung der Reichswehrführung zeigte aber ihre Schwäche.',
    ),
    'streik',
  ],
  [
    'kapp-scheitern',
    'Im März 1920 besetzten Truppen das Regierungsviertel in Berlin und riefen Wolfgang Kapp zum Kanzler aus. Nach wenigen Tagen war alles vorbei.',
    mc(
      'Woran scheiterte der Kapp-Lüttwitz-Putsch vor allem?',
      'An einem Generalstreik und verweigerter Mitarbeit',
      [
        'An einer Niederlage gegen französische Truppen',
        'An einem Volksentscheid gegen Wolfgang Kapp',
        'An einem Urteil des Reichsgerichts in Leipzig',
      ],
      'Der Generalstreik legte Verkehr, Post und Versorgung lahm. Auch viele Beamte verweigerten den Putschisten die Mitarbeit.',
    ),
    'streik',
  ],
  [
    'generalstreik-quelle',
    'Gegen den Putsch von 1920 wandten sich Parteien und Gewerkschaften mit Flugblättern an die Arbeiter. Die Sprache solcher Aufrufe ist kämpferisch.',
    source({
      mode: 'text',
      question: 'Die SPD rief 1920 gegen die Putschisten auf. Markiere Begründungen und Aufforderungen.',
      source: original('SPD', 'Aufruf gegen den Kapp-Putsch', 1920, 'Flugblatt vom 13. März 1920, Auszüge'),
      categories: ['Begründung', 'Aufforderung'],
      segments: [
        { text: 'Bürger, Arbeiter, Parteigenossen!' },
        { text: 'Wir haben die Revolution nicht gemacht, um uns heute wieder einem blutigen Landsknecht-Regiment zu unterwerfen.', category: 'Begründung' },
        { text: '[…] Eure schwer erkaufte Freiheit [soll] vernichtet werden […].', category: 'Begründung' },
        { text: '[…] Legt die Arbeit nieder! Streikt!', category: 'Aufforderung' },
        { text: '[…] Laßt allen Zwist beiseite!', category: 'Aufforderung' },
      ],
      solution: 'Begründungen: „Wir haben die Revolution nicht gemacht …“ und „Eure schwer erkaufte Freiheit …“; Aufforderungen: Arbeit niederlegen, Zwist beiseitelassen.',
      explanation: 'Der Aufruf erklärt, warum man sich wehren soll, und fordert zum Streik auf. „Landsknechte“ meint die putschenden Soldaten.',
    }),
    'streik',
  ],
  [
    'wirth-zitat',
    'Am 24. Juni 1922 ermordeten Rechtsextreme den Außenminister Walther Rathenau, der auch als Jude angefeindet worden war. Am Tag darauf sprach Reichskanzler Joseph Wirth im Reichstag.',
    quote(
      'Wen meinte der Reichskanzler mit diesen Worten?',
      'Da steht der Feind – und darüber ist kein Zweifel: dieser Feind steht rechts!',
      'Joseph Wirth (Zentrum), Rede im Reichstag am 25. Juni 1922',
      'Die nationalistischen Gegner der Republik, die zur Gewalt hetzten',
      [
        'Die französischen Besatzungstruppen westlich des Rheins',
        'Die Abgeordneten der Sozialdemokraten im Parlament',
        'Die Anhänger einer Räterepublik nach sowjetischem Vorbild',
      ],
      'Wirth machte die rechte Hetze für das Klima verantwortlich, in dem die Morde an demokratischen Politikern geschahen.',
    ),
  ],
  [
    'schutzgesetz',
    'Nach dem Mord an Rathenau verabschiedete der Reichstag im Juli 1922 ein Gesetz mit Verboten und harten Strafen. Ein eigener Staatsgerichtshof sollte entscheiden.',
    write(
      'Wie heißt das Gesetz kurz, das der Reichstag 1922 nach dem Mord an Rathenau gegen Feinde der Republik beschloss?',
      ['Republikschutzgesetz', 'das Republikschutzgesetz', 'Gesetz zum Schutze der Republik', 'Gesetz zum Schutz der Republik'],
      'Das Republikschutzgesetz erlaubte, republikfeindliche Vereine und Schriften zu verbieten. Viele Richter wandten es allerdings ungleich an.',
    ),
  ],
  [
    'personen',
    'Hinter den Ereignissen der Krisenjahre stehen Personen. Manche griffen die Republik an, andere wurden wegen ihres Einsatzes für sie verfolgt.',
    match(
      'Ordne jeder Person die passende Beschreibung zu.',
      [
        ['Wolfgang Kapp', 'Sollte 1920 Kanzler der Putschisten werden'],
        ['Erich Ludendorff', 'General, 1923 an Hitlers Seite'],
        ['Matthias Erzberger', 'Unterzeichnete den Waffenstillstand, 1921 ermordet'],
        ['Friedrich Ebert', 'Reichspräsident während beider Putsche'],
      ],
      'Französischer Ministerpräsident 1923',
      'Kapp und Ludendorff gehörten zu den Gegnern der Republik. Erzberger wurde als „Erfüllungspolitiker“ gehasst und ermordet.',
    ),
  ],
  [
    'urteil',
    'Hitler war österreichischer Staatsbürger und hätte als verurteilter Ausländer ausgewiesen werden müssen. Schon Ende 1924, rund neun Monate nach dem Urteil, kam er aus der Haft in Landsberg frei.',
    mc(
      'Was zeigt das Urteil gegen Hitler von 1924: fünf Jahre Festungshaft mit Aussicht auf frühe Entlassung?',
      'Das Gericht behandelte den rechten Staatsfeind auffallend milde',
      [
        'Das Gericht verhängte die härteste Strafe, die es damals gab',
        'Das Gericht sah in dem Putsch überhaupt keine strafbare Tat',
        'Das Gericht urteilte genau so streng wie über linke Aufständische',
      ],
      'Viele Richter hatten Verständnis für „nationale“ Motive. Gegen linke Aufständische fielen die Urteile oft viel härter aus.',
    ),
    'urteil',
  ],
  [
    'selbstbehauptung',
    'Die Republik überstand die Krisenjahre bis 1923. Danach verloren die Angriffe für einige Zeit an Kraft.',
    multi(
      'Womit konnte sich die Republik zwischen 1920 und 1924 behaupten? Wähle alle zutreffenden.',
      ['Generalstreik der Beschäftigten', 'Ausnahmerecht des Reichspräsidenten', 'Gesetz gegen Feinde der Republik'],
      ['Abschaffung des Wahlrechts', 'Rückkehr des Kaisers', 'Auflösung aller Gewerkschaften'],
      'Streik, Ausnahmerecht und Gesetze waren Mittel der Abwehr. Kaiser und Wahlrechtsentzug hätten die Republik beendet.',
    ),
    'streik',
  ],
  [
    'karte',
    'Die beiden bekanntesten Umsturzversuche von rechts hatten verschiedene Schauplätze. Der eine richtete sich direkt gegen die Regierung, der andere begann weit von ihr entfernt.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die zwei Städte an, in denen Kapp 1920 und Hitler 1923 ihre Umsturzversuche begannen.',
      places: ['berlin', 'muenchen', 'hamburg', 'leipzig', 'koeln', 'frankfurt'],
      targets: ['berlin', 'muenchen'],
      names: true,
      solution: 'Berlin (Kapp) und München (Hitler)',
      explanation: 'Kapp ließ das Regierungsviertel in Berlin besetzen. Hitler begann 1923 in München und wollte von dort nach Berlin ziehen.',
    }),
  ],
  [
    'reichswehr',
    'Die Reichswehr war die kleine Berufsarmee der Republik. Viele Offiziere stammten aus dem Heer des Kaisers.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen belegen, dass die Regierung sich nicht auf alle Soldaten verlassen kann?',
      statement: 'Die Regierung kann sich nicht sicher auf die Armee verlassen.',
      source: example('Notiz eines Ministerialbeamten', 1920),
      segments: [
        { text: 'Der Morgen ist kalt in Berlin.' },
        { text: 'Die Generäle erklären, sie würden nicht auf andere Soldaten schießen lassen.', evidence: true },
        { text: 'Die Straßenbahnen fahren heute nicht.' },
        { text: 'Ein Teil der Truppe marschiert selbst mit den Putschisten.', evidence: true },
        { text: 'Ich habe meine Akten eingepackt.' },
      ],
      solution: 'Die Weigerung der Generäle und die Truppen auf Seiten der Putschisten.',
      explanation: 'Wenn die Führung nicht eingreift und Einheiten sogar mitmachen, ist der Schutz der Republik unsicher.',
    }),
  ],
  [
    'gewalt-sortieren',
    'Die Republik wurde in ihren ersten Jahren von rechts und von links mit Gewalt angegriffen. Mehrere demokratische Politiker wurden ermordet.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Kapp und Lüttwitz besetzen das Regierungsviertel',
        'Matthias Erzberger wird ermordet',
        'Walther Rathenau wird ermordet',
        'Kommunisten erheben sich in Hamburg',
        'Hitler versucht in München einen Putsch',
      ],
      'März 1920, August 1921, Juni 1922, Oktober 1923, November 1923.',
    ),
    'putsch-chrono',
  ],
  [
    'haftzeit',
    'Nach dem Putschversuch von 1923 sprach ein Gericht in München ein mildes Urteil. Der Anführer kam bereits Ende 1924 wieder frei.',
    write(
      'Zu wie vielen Jahren Festungshaft wurde Hitler 1924 verurteilt?',
      ['5', '5 Jahre', 'fünf', 'fünf Jahre'],
      'Das Urteil lautete auf fünf Jahre. Hitler kam aber schon rund neun Monate nach dem Urteil frei, die Untersuchungshaft eingerechnet saß er gut ein Jahr.',
    ),
    'urteil',
  ],
])

// ---------------------------------------------------------------------------
// Wahlverhalten: Zahlen lesen und deuten
// ---------------------------------------------------------------------------
/** Stimmenanteile in Prozent nach der amtlichen Statistik des Deutschen Reichs (auf eine Stelle gerundet). */
/** Tabelle mit eigenen Abständen: Die App hat keinen allgemeinen Tabellenstil, und .task-visual ordnet Kinder nebeneinander an. */
const tabelle = (head: string[], rows: string[][], note = '') => {
  const cell = (tag: 'th' | 'td', text: string, i: number) =>
    `<${tag} style="border:1px solid var(--line);padding:6px 4px;text-align:${i ? 'right' : 'left'};white-space:nowrap">${text}</${tag}>`
  const row = (tag: 'th' | 'td', cells: string[]) => `<tr>${cells.map((c, i) => cell(tag, c, i)).join('')}</tr>`
  return (
    '<div style="width:100%;font-size:0.875rem">' +
    `<table style="width:100%;border-collapse:collapse">${row('th', head)}${rows.map((r) => row('td', r)).join('')}</table>` +
    (note ? `<p style="margin:8px 0 0">${note}</p>` : '') +
    '</div>'
  )
}

const WAHLTABELLE = tabelle(
  ['Wahl', 'NSDAP', 'SPD', 'KPD'],
  [
    ['Mai 1928', '2,6 %', '29,8 %', '10,6 %'],
    ['Sept. 1930', '18,3 %', '24,5 %', '13,1 %'],
    ['Juli 1932', '37,3 %', '21,6 %', '14,3 %'],
    ['Nov. 1932', '33,1 %', '20,4 %', '16,9 %'],
    ['März 1933*', '43,9 %', '18,3 %', '12,3 %'],
  ],
  '* keine freie Wahl',
)

/** Hängt die Wahltabelle an Aufgaben, die sich auf sie beziehen. */
const mitTabelle = (build: Build): Build => (rng) => ({ ...build(rng), visualContent: WAHLTABELLE })

const WAHL = topic('wahl', 'Reichstagswahl Juli 1932', [
  [
    'balken-kpd',
    'Stimmenanteile zeigen, welcher Teil der gültigen Stimmen auf eine Partei entfiel. Sie sagen nichts darüber, wie viele Menschen gar nicht wählten.',
    bars({
      question: 'Die KPD erhielt im Mai 1928 rund 11 %, im September 1930 rund 13 %, im Juli 1932 rund 14 % und im November 1932 rund 17 % der Stimmen. Baue das Diagramm.',
      categories: ['Mai 1928', 'Sept. 1930', 'Juli 1932', 'Nov. 1932'],
      data: [11, 13, 14, 17],
      yMax: 20,
      step: 1,
      yLabel: 'Prozent',
      solution: '11 %, 13 %, 14 %, 17 %',
      explanation: 'Auch die KPD gewann in der Krise hinzu, wenn auch viel weniger stark als die NSDAP.',
    }),
  ],
  [
    'kurve-nsdap',
    'Zwischen 1928 und 1933 wurde fünfmal der Reichstag gewählt. Die vielen Neuwahlen zeigen, wie schwer eine tragfähige Regierung zu bilden war.',
    curve({
      question: 'Zeichne den Stimmenanteil der NSDAP bei den fünf Wahlen: 2,6 %, 18,3 %, 37,3 %, 33,1 %, 43,9 %.',
      xAxis: { min: 1, max: 5, step: 1, label: 'Wahl 1 (1928) bis 5 (1933)' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Stimmen in %' },
      target: {
        type: 'samples',
        points: [
          [1, 2.6],
          [2, 18.3],
          [3, 37.3],
          [4, 33.1],
          [5, 43.9],
        ],
      },
      keyXs: [2, 3, 4],
      tolerance: { rel: 0.06 },
      solution: '2,6 – 18,3 – 37,3 – 33,1 – 43,9',
      explanation: 'Der Aufstieg verlief nicht gleichmäßig: Im November 1932 verlor die Partei Stimmen. Die Wahl vom März 1933 war nicht frei.',
    }),
    'nsdap-anteile',
  ],
  [
    'kreis-maerz',
    'Die Verhältniswahl verteilt die Sitze ungefähr nach den Stimmenanteilen. Deshalb zogen viele Parteien in den Reichstag ein.',
    pie({
      question: 'März 1933 (keine freie Wahl): Stelle die gerundeten Stimmenanteile als Kreisdiagramm dar.',
      categories: ['NSDAP', 'SPD', 'KPD', 'Übrige'],
      percents: [44, 18, 12, 26],
      snapPercent: 2,
      visualContent: tabelle(['Partei', 'Anteil'], [['NSDAP', '44 %'], ['SPD', '18 %'], ['KPD', '12 %'], ['Übrige', '26 %']]),
      solution: 'NSDAP 44 %, SPD 18 %, KPD 12 %, Übrige 26 %',
      explanation: 'Trotz Terror gegen die Gegner verfehlte die NSDAP die Mehrheit der Stimmen.',
    }),
    'maerz',
  ],
  [
    'sitze-rechnen',
    'Die Zahl der Sitze richtete sich nach den Stimmen. Der Reichstag vom Juli 1932 hatte 608 Abgeordnete.',
    write(
      'Juli 1932: Die NSDAP erhielt 230 Sitze, die KPD 89. Wie viele Sitze hatten beide zusammen?',
      ['319', '319 Sitze'],
      '230 + 89 = 319 von 608 Sitzen. Beide Gegner der Republik hatten zusammen mehr als die Hälfte.',
    ),
    'negativ',
  ],
  [
    'negative-mehrheit',
    'Eine Regierung brauchte das Vertrauen des Reichstags oder zumindest dessen Duldung. NSDAP und KPD bekämpften sich gegenseitig und lehnten die Republik ab.',
    mc(
      'Was bedeutete es, dass NSDAP und KPD 1932 zusammen die Mehrheit der Sitze hatten?',
      'Sie konnten Regierungen stürzen, ohne selbst eine zu bilden',
      [
        'Sie bildeten eine gemeinsame Regierung unter zwei Kanzlern',
        'Sie konnten allein die Verfassung mit zwei Dritteln ändern',
        'Sie mussten allen Notverordnungen automatisch zustimmen',
      ],
      'Man spricht von einer „negativen Mehrheit“: gemeinsam dagegen, aber nicht gemeinsam für etwas.',
    ),
    'negativ',
  ],
  [
    'prozentpunkte',
    'Wer Anteile vergleicht, sollte Prozent und Prozentpunkte auseinanderhalten. Der Unterschied zweier Prozentwerte wird in Prozentpunkten angegeben.',
    write(
      'NSDAP: September 1930 18,3 %, Juli 1932 37,3 %. Um wie viele Prozentpunkte stieg der Anteil?',
      ['19', '19 Prozentpunkte', '19,0'],
      '37,3 − 18,3 = 19 Prozentpunkte. Der Anteil hat sich damit etwa verdoppelt.',
    ),
    'nsdap-anteile',
  ],
  [
    'begriffe',
    'Um Wahlergebnisse zu verstehen, braucht man einige Fachbegriffe. Sie helfen, Zahlen und Gesellschaft miteinander zu verbinden.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Wahlbeteiligung', 'Anteil der Berechtigten, die abstimmen'],
        ['Verhältniswahl', 'Sitze richten sich nach den Stimmenanteilen'],
        ['Milieu', 'Gruppe mit ähnlichem Glauben, Beruf und Lebensstil'],
        ['Protestwahl', 'Stimme vor allem aus Unzufriedenheit'],
      ],
      'Nur der Sieger eines Wahlkreises erhält ein Mandat',
      'Im Juli 1932 lag die Wahlbeteiligung bei rund 84 %. Viele Menschen wählten aus Verbundenheit mit ihrem Milieu, andere aus Protest.',
    ),
  ],
  [
    'ablesen-grenzen',
    'Eine Wahlstatistik beantwortet manche Fragen genau und andere gar nicht. Motive der Wählenden muss man aus weiteren Quellen erschließen.',
    mitTabelle(classify(
      'Lässt sich das allein aus der Tabelle ablesen?',
      ['ablesbar', 'nicht ablesbar'],
      [
        ['Die SPD verliert von 1928 bis 1933 Anteile', 0],
        ['Die KPD ist im November 1932 stärker als im Juli', 0],
        ['Die NSDAP gewinnt zwischen 1928 und 1930 stark', 0],
        ['Warum Einzelne die NSDAP wählten', 1],
        ['Wie viele frühere SPD-Wähler nun KPD wählen', 1],
        ['Ob Frauen anders wählten als Männer', 1],
      ],
      'Die Tabelle zeigt nur Gesamtanteile je Partei. Gründe, Wanderungen und Gruppen brauchen weitere Daten.',
    )),
  ],
  [
    'milieus',
    'Die Wahlforschung, etwa Jürgen Falter, hat Ergebnisse vieler Orte mit Angaben zur Bevölkerung verglichen. Die NSDAP erhielt Stimmen aus allen Schichten, aber nicht überall gleich viele.',
    classify(
      'Bei welchen Gruppen und Gegenden war die NSDAP 1932 meist stärker, bei welchen schwächer?',
      ['eher stärker', 'eher schwächer'],
      [
        ['Überwiegend evangelische ländliche Gebiete', 0],
        ['Selbstständige Handwerker', 0],
        ['Gegenden mit vielen bäuerlichen Familienbetrieben', 0],
        ['Überwiegend katholische Gegenden', 1],
        ['Arbeiter in großen Industriebetrieben', 1],
        ['Arbeitslose Arbeiter', 1],
      ],
      'Katholisches und sozialistisches Milieu hielten besser zu ihren Parteien. Arbeitslose Arbeiter wählten deutlich häufiger die KPD.',
    ),
    'milieu',
  ],
  [
    'wahltermine',
    'Allein 1932 wurde zweimal der Reichstag gewählt, dazu kamen Präsidentschafts- und Landtagswahlen. Die dauernden Wahlkämpfe heizten die Stimmung an.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Reichstagswahlen auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1928-01-01', max: '1933-06-01', step: 'month' },
      events: [
        { label: 'NSDAP unter 3 Prozent', date: '1928-05-01', tolerance: 2 },
        { label: 'NSDAP wird zweitstärkste Partei', date: '1930-09-01', tolerance: 2 },
        { label: 'NSDAP erstmals stärkste Partei', date: '1932-07-01', tolerance: 1 },
        { label: 'NSDAP verliert Stimmen', date: '1932-11-01', tolerance: 1 },
      ],
      solution: 'Mai 1928, September 1930, Juli 1932, November 1932',
      explanation: 'Die Wahlen fanden am 20. Mai 1928, 14. September 1930, 31. Juli 1932 und 6. November 1932 statt.',
    }),
  ],
  [
    'maerz-frei',
    'Die Wahl am 5. März 1933 fand fünf Wochen nach Hitlers Ernennung statt. Ende Februar hatte der Reichstag gebrannt.',
    mc(
      'Warum gilt die Wahl vom März 1933 nicht als freie Wahl?',
      'Gegner wurden verfolgt, ihre Zeitungen und Versammlungen verboten',
      [
        'Es stand ausschließlich die NSDAP auf dem gedruckten Stimmzettel',
        'Frauen und junge Männer hatten ihr Wahlrecht vollständig verloren',
        'Das Ergebnis wurde bereits vor dem Wahltag amtlich veröffentlicht',
      ],
      'Mehrere Parteien standen zur Wahl, doch Terror, Verbote und Verhaftungen trafen vor allem KPD und SPD. Trotzdem verfehlte die NSDAP die absolute Mehrheit.',
    ),
    'maerz',
  ],
  [
    'tatsache-deutung',
    'Zahlen wirken eindeutig, ihre Deutung ist es oft nicht. Gute Auswertungen trennen Befund und Erklärung.',
    mitTabelle(source({
      mode: 'text',
      question: 'Ein Mitschüler wertet die Tabelle aus. Markiere Befunde aus den Zahlen und Deutungen.',
      source: example('Auswertung einer Schülerin oder eines Schülers', 2026),
      categories: ['Befund', 'Deutung'],
      segments: [
        { text: 'Im November 1932 erhält die NSDAP weniger als im Juli.', category: 'Befund' },
        { text: 'Die Menschen waren von Hitler enttäuscht.', category: 'Deutung' },
        { text: 'Ich habe die Tabelle zweimal gelesen.' },
        { text: 'Die KPD legt von 14,3 auf 16,9 Prozent zu.', category: 'Befund' },
        { text: 'Der Aufstieg der Partei war damit am Ende.', category: 'Deutung' },
      ],
      solution: 'Befunde: Verlust der NSDAP, Zugewinn der KPD. Deutungen: Enttäuschung, Ende des Aufstiegs.',
      explanation: 'Die Zahlen belegen den Verlust, aber nicht seine Gründe und erst recht nicht, was danach geschah.',
    })),
  ],
  [
    'lager',
    'Vor 1933 standen sich Anhänger der Republik und ihre Gegner gegenüber. Die Parteien lassen sich nach ihrem Verhältnis zur Verfassung ordnen.',
    classify(
      'Stand die Partei 1932 zur Republik oder gegen sie?',
      ['für die Republik', 'gegen die Republik'],
      [
        ['SPD', 0],
        ['Zentrum', 0],
        ['Deutsche Staatspartei (früher DDP)', 0],
        ['NSDAP', 1],
        ['KPD', 1],
        ['DNVP', 1],
      ],
      'NSDAP, KPD und DNVP wollten die Ordnung von 1919 beseitigen oder grundlegend ändern.',
    ),
  ],
  [
    'gewinne-verluste',
    'Die NSDAP zog besonders Stimmen von bürgerlichen Parteien, kleinen Interessenparteien und früheren Nichtwählern an. SPD und Zentrum verloren weniger.',
    mitTabelle(multi(
      'Was zeigt die Tabelle? Wähle alle zutreffenden Aussagen.',
      ['Die NSDAP blieb bei jeder Wahl unter 50 Prozent', 'Die SPD verlor von Wahl zu Wahl Anteile', 'Die KPD gewann bis November 1932 hinzu'],
      ['Die NSDAP wuchs bei jeder einzelnen Wahl', 'Die SPD war im Juli 1932 stärkste Partei', 'Die KPD erreichte 1933 ihren Höchststand'],
      'Die SPD verlor stetig, die KPD gewann bis November 1932, die NSDAP verlor dazwischen einmal.',
    )),
    'milieu',
  ],
  [
    'parteien-ordnen',
    'Im Juli 1932 standen sich mehrere große Parteien gegenüber. Die Verhältniswahl verteilte die Mandate nach den Stimmen.',
    sort(
      'Ordne die Parteien nach ihrem Stimmenanteil im Juli 1932 (größter zuerst).',
      ['NSDAP', 'SPD', 'KPD', 'Zentrum', 'DNVP'],
      'NSDAP 37,3 %, SPD 21,6 %, KPD 14,3 %, Zentrum 12,4 %, DNVP 5,9 %.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Präsidialkabinette: Verfassung in der Praxis, März 1930 bis Januar 1933
// ---------------------------------------------------------------------------
const WRV_BOXES = [
  { id: 'praesident', label: 'Reichs-|präsident', row: 0, col: 0 },
  { id: 'regierung', label: 'Reichs-|regierung', row: 0, col: 2 },
  { id: 'reichstag', label: 'Reichstag', row: 1, col: 1 },
  { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 0, span: 2, group: true },
]

const PRAESIDIAL = topic('praesidial', 'Präsidialkabinett', [
  [
    'schema-pfeile',
    'Die Verfassung von 1919 gab Volk, Parlament und Präsident unterschiedliche Rechte. Das Zusammenspiel sollte gegenseitige Kontrolle ermöglichen.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Weimarer Reichsverfassung',
        year: '1919',
        boxes: WRV_BOXES,
        relations: [
          { from: 'volk', to: 'praesident', kind: 'waehlt' },
          { from: 'volk', to: 'reichstag', kind: 'waehlt' },
          { from: 'praesident', to: 'regierung', kind: 'ernennt', missing: true },
          { from: 'praesident', to: 'reichstag', kind: 'loest', missing: true },
          { from: 'reichstag', to: 'regierung', kind: 'kontrolliert', missing: true },
        ],
      },
      kinds: ['ernennt', 'loest', 'kontrolliert'],
      question: 'Weimarer Verfassung: Ergänze drei Beziehungen: Ernennung der Regierung, Auflösung des Parlaments, Kontrolle durch Misstrauen.',
      solution: 'Präsident ernennt Regierung, Präsident löst Reichstag auf, Reichstag kontrolliert Regierung',
      explanation: 'Art. 53: Der Präsident ernennt. Art. 25: Er kann den Reichstag auflösen. Art. 54: Die Regierung braucht das Vertrauen des Reichstags.',
    }),
    'art53',
  ],
  [
    'schema-kaesten',
    'Die Weimarer Verfassung verband eine Volkswahl des Staatsoberhaupts mit einem Parlament. Beide konnten sich auf die Wahlberechtigten berufen.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Weimarer Reichsverfassung',
        year: '1919',
        boxes: WRV_BOXES,
        relations: [
          { from: 'volk', to: 'praesident', kind: 'waehlt' },
          { from: 'volk', to: 'reichstag', kind: 'waehlt' },
          { from: 'praesident', to: 'regierung', kind: 'ernennt' },
          { from: 'praesident', to: 'reichstag', kind: 'loest' },
          { from: 'reichstag', to: 'regierung', kind: 'kontrolliert' },
        ],
      },
      blanks: ['praesident', 'regierung', 'reichstag'],
      distractors: ['Reichsgericht'],
      question: 'Setze die Verfassungsorgane der Weimarer Republik ein. Achte auf die Pfeile.',
      solution: 'Reichspräsident, Reichsregierung, Reichstag',
      explanation: 'Der Präsident ernennt die Regierung und kann den Reichstag auflösen. Der Reichstag kontrolliert die Regierung.',
    }),
    'art53',
  ],
  [
    'artikel',
    'Drei Artikel spielten in den letzten Jahren der Republik eine besondere Rolle. Zusammen erlaubten sie, ohne Mehrheit im Parlament zu regieren.',
    match(
      'Ordne jedem Artikel der Weimarer Verfassung seinen Inhalt zu.',
      [
        ['Artikel 25', 'Der Präsident kann den Reichstag auflösen'],
        ['Artikel 48', 'Der Präsident darf Notmaßnahmen treffen'],
        ['Artikel 53', 'Der Präsident ernennt den Reichskanzler'],
        ['Artikel 54', 'Die Regierung braucht das Vertrauen des Parlaments'],
      ],
      'Die Länder wählen den Reichskanzler',
      'Art. 48 war für echte Notlagen gedacht. Seit 1930 ersetzte er zunehmend die Gesetze des Reichstags.',
    ),
    ['art48', 'art53'],
  ],
  [
    'art48-quelle',
    'Notverordnungen konnte der Reichstag nach der Verfassung wieder aufheben lassen. Was er danach riskierte, zeigte sich im Juli 1930.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass der Präsident Grundrechte vorübergehend einschränken durfte?',
      statement: 'Der Präsident durfte Grundrechte zeitweise aufheben.',
      source: original('Weimarer Nationalversammlung', 'Weimarer Reichsverfassung, Art. 48', 1919, 'Auszug aus Absatz 2 und 3'),
      segments: [
        { text: 'Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die […] nötigen Maßnahmen treffen […].' },
        { text: 'Zu diesem Zwecke darf er vorübergehend die in den Artikeln 114, 115, 117, 118, 123, 124 und 153 festgesetzten Grundrechte ganz oder zum Teil außer Kraft setzen.', evidence: true },
        { text: 'Von allen […] getroffenen Maßnahmen hat der Reichspräsident unverzüglich dem Reichstag Kenntnis zu geben.' },
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.' },
      ],
      solution: 'Der Satz über das Außerkraftsetzen der Grundrechte.',
      explanation: 'Die anderen Sätze nennen die Voraussetzung und die Kontrolle durch den Reichstag.',
    }),
    'art48',
  ],
  [
    'kabinette-sort',
    'Zwischen 1930 und 1933 wechselten die Kanzler rasch. Die Verfassung gab dem Reichspräsidenten dabei großes Gewicht.',
    sort(
      'Ordne die Kanzler nach ihrer Amtszeit (frühester zuerst).',
      ['Hermann Müller (Große Koalition)', 'Heinrich Brüning', 'Franz von Papen', 'Kurt von Schleicher', 'Adolf Hitler'],
      'Müller bis März 1930, Brüning bis Mai 1932, Papen ab Juni 1932, Schleicher ab Dezember 1932, Hitler ab 30. Januar 1933.',
    ),
    'kanzler',
  ],
  [
    'kanzler-merkmale',
    'Die drei Kanzler vor Hitler verfolgten unterschiedliche Wege. Keiner von ihnen hatte eine eigene Mehrheit im Reichstag.',
    match(
      'Ordne jedem Kanzler zu, was zu seiner Amtszeit gehört.',
      [
        ['Brüning', 'Sparkurs, von der SPD geduldet'],
        ['Papen', 'Preußenschlag und „Kabinett der Barone“'],
        ['Schleicher', 'General, nur wenige Wochen Kanzler'],
      ],
      'Große Koalition unter Führung der SPD',
      'Brüning regierte 1930 bis 1932, Papen 1932, Schleicher von Dezember 1932 bis Januar 1933.',
    ),
    ['kanzler', 'preussen'],
  ],
  [
    'bruch-zeitstrahl',
    'Die Regierungsweise änderte sich nicht an einem einzigen Tag. Sie wandelte sich über knapp drei Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Jahre 1930 bis 1932 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1930-01-01', max: '1933-06-01', step: 'month' },
      events: [
        { label: 'Große Koalition zerbricht', date: '1930-03-01', tolerance: 2 },
        { label: 'Brüning muss gehen', date: '1932-05-01', tolerance: 1 },
        { label: 'Preußenschlag', date: '1932-07-01', tolerance: 1 },
        { label: 'Schleicher wird Kanzler', date: '1932-12-01', tolerance: 2 },
      ],
      solution: 'März 1930, Mai 1932, Juli 1932, Dezember 1932',
      explanation: 'Die letzte Regierung mit Mehrheit endete im März 1930. Ende Mai 1932 trat Brüning zurück, im Juli entmachtete Papen die Regierung Preußens.',
    }),
  ],
  [
    'gesetz-verordnung',
    'Ein Gesetz beschließt das Parlament nach öffentlicher Beratung. Eine Notverordnung setzt der Präsident ohne diese Beratung in Kraft.',
    write(
      '1931 beschloss der Reichstag 34 Gesetze, der Präsident erließ 44 Notverordnungen. Um wie viele lag die Zahl der Notverordnungen höher?',
      ['10', '10 Notverordnungen', 'um 10'],
      '44 − 34 = 10. Schon 1931 wurde mehr verordnet als vom Parlament beschlossen.',
    ),
  ],
  [
    'tolerierung',
    'Nach der Wahl von 1930 wäre ein Sturz der Regierung möglich gewesen. Die SPD stimmte dennoch nicht gegen Brüning.',
    mc(
      'Warum duldete die SPD die Regierung Brüning?',
      'Aus Furcht, Neuwahlen würden die Feinde der Republik stärken',
      [
        'Weil sie selbst alle wichtigen Ministerposten in ihr besetzte',
        'Weil Brüning ihr ein neues Wahlgesetz zugesagt hatte',
        'Weil die Verfassung ein Misstrauensvotum damals verbot',
      ],
      'Die SPD sah in Brüning das „kleinere Übel“. Sie verlor dadurch aber bei vielen Anhängern an Zustimmung.',
    ),
  ],
  [
    'preussenschlag',
    'Preußen war das größte Land des Reiches und wurde seit Jahren von der SPD geführt. Am 20. Juli 1932 griff die Reichsregierung ein.',
    mc(
      'Was geschah beim „Preußenschlag“?',
      'Die preußische Regierung wurde durch einen Reichskommissar ersetzt',
      [
        'Preußen erklärte seinen Austritt aus dem Deutschen Reich',
        'Die preußische Polizei besetzte die Reichskanzlei in Berlin',
        'Der Reichstag übertrug Preußen die Aufsicht über alle anderen Länder',
      ],
      'Mit einer Notverordnung entmachtete die Regierung Papen die Regierung Preußens. Damit fiel ein wichtiger Rückhalt der Demokratie.',
    ),
    'preussen',
  ],
  [
    'weg-ohne-mehrheit',
    'Die Ketten aus Verordnung, Protest und Auflösung wiederholten sich mehrfach. Das Parlament trat immer seltener zusammen.',
    cause(
      'Verbinde Ursache und Folge beim Regieren mit dem Reichspräsidenten in der Weimarer Republik.',
      [
        ['Der Reichstag lehnt den Haushaltsentwurf ab', 'Der Inhalt wird als Notverordnung erlassen'],
        ['Der Reichstag hebt die Verordnung wieder auf', 'Der Präsident löst den Reichstag auf'],
        ['Bei Neuwahlen gewinnen radikale Parteien', 'Mehrheiten werden noch schwieriger'],
        ['Gesetze entstehen immer öfter ohne Parlament', 'Viele verlieren das Vertrauen in den Reichstag'],
      ],
      'So wurde die Ausnahme zur Regel und das Parlament an den Rand gedrängt.',
    ),
  ],
  [
    'quelle-zeitung',
    'Zeitungen der Zeit stritten heftig über das Regieren mit Notverordnungen. Je nach politischer Richtung fiel das Urteil verschieden aus.',
    source({
      mode: 'text',
      question: 'Ein Leserbrief von 1931: Markiere Kritik und Rechtfertigung des Regierens mit Notverordnungen.',
      source: example('Leserbrief an eine Zeitung', 1931),
      categories: ['Kritik', 'Rechtfertigung'],
      segments: [
        { text: 'Verehrte Redaktion!' },
        { text: 'Nur so kann in der Not schnell gehandelt werden.', category: 'Rechtfertigung' },
        { text: 'Die gewählten Abgeordneten werden einfach übergangen.', category: 'Kritik' },
        { text: 'Die Parteien streiten, einer muss doch entscheiden.', category: 'Rechtfertigung' },
        { text: 'Was für den Notfall gedacht war, wird zum Alltag.', category: 'Kritik' },
      ],
      solution: 'Rechtfertigung: schnelles Handeln, Parteienstreit. Kritik: Abgeordnete übergangen, Ausnahme wird Alltag.',
      explanation: 'Beide Seiten sprechen über dieselbe Praxis, bewerten sie aber nach verschiedenen Maßstäben.',
    }),
  ],
  [
    'akteure',
    'In den Jahren 1932 und 1933 wurde viel hinter verschlossenen Türen verhandelt. Berater und Vertraute des Präsidenten hatten großes Gewicht.',
    write(
      'Welcher Reichspräsident stützte die Präsidialkabinette? Nenne seinen Nachnamen.',
      ['Hindenburg', 'von Hindenburg', 'Paul von Hindenburg'],
      'Paul von Hindenburg ernannte und entließ die Kanzler und unterzeichnete die Notverordnungen.',
    ),
  ],
  [
    'normalfall',
    'Verfassungen regeln, wie im Normalfall und im Notfall entschieden wird. Entscheidend ist auch, wie die Beteiligten ihre Rechte nutzen.',
    classify(
      'Weimarer Republik: Parlamentarische Normalregel oder Praxis seit 1930?',
      ['Normalfall der Verfassung', 'Praxis ab 1930'],
      [
        ['Der Reichstag beschließt die Gesetze', 0],
        ['Die Regierung stützt sich auf eine Mehrheit', 0],
        ['Notrecht gilt nur in Ausnahmefällen', 0],
        ['Verordnungen ersetzen Gesetze über längere Zeit', 1],
        ['Die Regierung hängt vor allem vom Präsidenten ab', 1],
        ['Auflösung droht, wenn das Parlament widerspricht', 1],
      ],
      'Die Verfassung wurde nicht förmlich geändert, aber anders benutzt.',
    ),
  ],
  [
    'rechte-zuordnen',
    'Die Verfassung verteilte Rechte auf mehrere Organe. Seit 1930 wuchs das Gewicht eines der beiden.',
    classify(
      'Wem gab die Weimarer Verfassung dieses Recht?',
      ['Reichspräsident', 'Reichstag'],
      [
        ['Den Reichskanzler ernennen', 0],
        ['Das Parlament auflösen', 0],
        ['In Notlagen Maßnahmen anordnen', 0],
        ['Gesetze beschließen', 1],
        ['Der Regierung das Misstrauen aussprechen', 1],
        ['Die Aufhebung einer Notverordnung verlangen', 1],
      ],
      'Art. 53, 25 und 48 gehören zum Präsidenten. Gesetzgebung, Misstrauensvotum und Aufhebung zum Reichstag.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Aufstieg der Nationalsozialisten 1920 bis 1932
// ---------------------------------------------------------------------------
const PROPAGANDA_HINWEIS = 'Propagandaquelle: Sie wirbt für eine menschenfeindliche Politik und wird hier kritisch untersucht.'

const AUFSTIEG = topic('aufstieg', '25-Punkte-Programm', [
  [
    'programm-quelle',
    'Die NSDAP verkündete ihr Programm am 24. Februar 1920 in München. Später erklärte die Parteiführung es für unabänderlich.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze zeigen, dass die NSDAP Menschen nach ihrer Abstammung ausschließen wollte?',
      statement: 'Die Partei will Menschen wegen ihrer Abstammung aus dem Staatsvolk ausschließen.',
      context: PROPAGANDA_HINWEIS,
      source: original('NSDAP', '25-Punkte-Programm, Auszüge aus Punkt 1, 2 und 4', 1920, 'Programm vom 24. Februar 1920'),
      segments: [
        { text: 'Wir fordern den Zusammenschluß aller Deutschen […] zu einem Groß-Deutschland.' },
        { text: 'Wir fordern […] Aufhebung der Friedensverträge von Versailles und St. Germain.' },
        { text: 'Staatsbürger kann nur sein, wer Volksgenosse ist. Volksgenosse kann nur sein, wer deutschen Blutes ist, ohne Rücksichtnahme auf Konfession.', evidence: true },
        { text: 'Kein Jude kann daher Volksgenosse sein.', evidence: true },
      ],
      solution: 'Die beiden Abschnitte aus Punkt 4.',
      explanation: 'Der Antisemitismus stand von Anfang an im Programm. Er sprach Juden gleiche Rechte ab.',
    }),
    'programm',
  ],
  [
    'ideologie',
    'Die Ideologie der Partei verband verschiedene Feindbilder und Versprechen. Sie widersprach der Gleichheit aller Staatsbürger in der Verfassung.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Antisemitismus', 'Feindschaft gegen Juden'],
        ['Führerprinzip', 'Befehle von oben, keine Abstimmung'],
        ['Antiparlamentarismus', 'Ablehnung von Parlament und Parteienstreit'],
        ['Revisionismus', 'Versailles soll rückgängig gemacht werden'],
      ],
      'Gleiche Rechte für alle Minderheiten',
      'Diese Vorstellungen richteten sich gegen Demokratie, Gleichheit und Frieden in Europa.',
    ),
  ],
  [
    'propaganda-techniken',
    'Die NSDAP nutzte für Wahlkämpfe moderne Mittel. Zum Beispiel reiste Hitler 1932 mit dem Flugzeug von Kundgebung zu Kundgebung.',
    classify(
      'Erkenne die Werbetechnik.',
      ['Feindbild', 'Heilsversprechen', 'Inszenierung'],
      [
        ['Eine Gruppe wird für alle Nöte verantwortlich gemacht', 0],
        ['Gegner werden als Verräter bezeichnet', 0],
        ['Allen wird Arbeit und Brot zugesagt', 1],
        ['Ein Retter soll alle Probleme lösen', 1],
        ['Aufmärsche mit Fahnen und Fackeln', 2],
        ['Auftritte mit Lichteffekten und langem Warten', 2],
      ],
      'Propaganda arbeitet mit Gefühlen: Sie zeigt Schuldige, verspricht Rettung und überwältigt mit Bildern.',
    ),
  ],
  [
    'plakat-quelle',
    'Wahlplakate und Flugblätter sollten in wenigen Sekunden wirken. Sie sind Quellen dafür, womit Parteien warben, nicht dafür, was stimmte.',
    source({
      mode: 'text',
      question: 'Ein erfundenes Werbeblatt aus der Zeit der Weimarer Republik. Markiere Versprechen und Schuldzuweisung.',
      context: PROPAGANDA_HINWEIS,
      source: example('Werbeblatt im Stil eines Wahlkampfs', 1932),
      categories: ['Versprechen', 'Schuldzuweisung'],
      segments: [
        { text: 'Arbeit für jeden Deutschen!', category: 'Versprechen' },
        { text: 'Die Abgeordneten haben euch verraten!', category: 'Schuldzuweisung' },
        { text: 'Versammlung am Samstag im Gasthof.' },
        { text: 'Bald werden alle satt sein.', category: 'Versprechen' },
        { text: 'Die Parteien sind an eurer Not schuld!', category: 'Schuldzuweisung' },
      ],
      solution: 'Versprechen: Arbeit, satt werden. Schuldzuweisung: Verrat, Schuld der Parteien.',
      explanation: 'Solche Parolen nennen keine Wege, wie ein Versprechen erfüllt werden soll, und machen andere zu Schuldigen.',
    }),
    'propaganda',
  ],
  [
    'gruende-zustimmung',
    'Menschen wählten die Partei aus unterschiedlichen Gründen. Krisenerfahrungen, Überzeugungen und Werbung spielten zusammen.',
    cause(
      'Verbinde jede Lage mit dem, was die NSDAP daraus machte.',
      [
        ['Viele Bauern sind verschuldet', 'Die Partei verspricht den Höfen Schutz'],
        ['Junge Menschen finden keine Stelle', 'Die SA bietet Uniform und Gemeinschaft'],
        ['Kleine Händler fürchten Warenhäuser', 'Die Partei wettert gegen große Konzerne'],
        ['Viele empfinden Versailles als Unrecht', 'Die Partei verspricht neue nationale Größe'],
      ],
      'Die Partei richtete ihre Werbung gezielt an verschiedene Gruppen und machte ihnen teils widersprüchliche Zusagen.',
    ),
    ['gruppen', 'sa'],
  ],
  [
    'sa',
    'Die NSDAP hatte eine eigene Kampftruppe in braunen Uniformen. Im Sommer 1932 zählte sie mehr als 400 000 Mitglieder.',
    write(
      'Wie hieß die Kampftruppe der NSDAP in braunen Uniformen? Schreibe die Abkürzung oder den Namen.',
      ['SA', 'Sturmabteilung', 'die SA', 'SA (Sturmabteilung)'],
      'Die Sturmabteilung störte Versammlungen, griff Gegner an und marschierte durch die Straßen.',
    ),
    'sa',
  ],
  [
    'gewalt-doppelt',
    'Im Sommerwahlkampf 1932 gab es viele Tote bei Straßenkämpfen. Die NSDAP trug zu dieser Gewalt erheblich bei.',
    mc(
      'Warum half der NSDAP die Straßengewalt, obwohl sie selbst daran beteiligt war?',
      'Sie stellte sich als einzige Kraft dar, die Ordnung schaffen könne',
      [
        'Sie hatte ihre Kampftruppe schon vor Jahren ganz aufgelöst',
        'Sie durfte als einzige Partei noch Versammlungen abhalten',
        'Sie überließ alle Auseinandersetzungen der Polizei und Justiz',
      ],
      'Wer Unordnung mit erzeugt und dann Ordnung verspricht, kann verunsicherte Menschen gewinnen.',
    ),
    'sa',
  ],
  [
    'aufstieg-zeitstrahl',
    'Die Partei war nicht immer erfolgreich. Nach dem gescheiterten Putsch war sie zeitweise verboten.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der NSDAP auf den Zeitstrahl.',
      axis: { min: 1916, max: 1936, step: 1, tickStep: 4 },
      events: [
        { label: '25-Punkte-Programm', year: 1920, tolerance: 1 },
        { label: 'Putschversuch in München', year: 1923, tolerance: 1 },
        { label: 'Über 100 Sitze im Reichstag', year: 1930, tolerance: 1 },
        { label: 'Stärkste Partei bei der Wahl', year: 1932, tolerance: 0 },
      ],
      solution: '1920, 1923, 1930, 1932',
      explanation: 'Programm 1920, Putschversuch 1923, 107 Mandate 1930, stärkste Fraktion 1932.',
    }),
  ],
  [
    'mein-kampf-weg',
    'Nach 1924 änderte die Partei ihre Taktik. Sie wollte die Macht über Wahlen erringen, um die Demokratie danach abzuschaffen.',
    mc(
      'Was meinte die NSDAP mit ihrem „legalen“ Weg zur Macht?',
      'Die Regeln der Demokratie nutzen, um sie später zu beseitigen',
      [
        'Die Verfassung von 1919 dauerhaft schützen und verbessern',
        'Auf jede Art von Werbung und Wahlkampf vollständig verzichten',
        'Nur mit Zustimmung aller anderen Parteien regieren wollen',
      ],
      'Der angeblich legale Weg schloss Gewalt gegen Gegner nicht aus. Das Ziel blieb eine Diktatur.',
    ),
  ],
  [
    'industrielleneingabe',
    'Eingaben waren ein Weg, außerhalb des Parlaments auf den Reichspräsidenten einzuwirken. Wie groß ihr Gewicht war, muss man im Einzelfall prüfen.',
    mc(
      'Im November 1932 baten rund zwanzig Männer aus Wirtschaft und Landwirtschaft den Präsidenten um eine Regierung unter Hitler. Was zeigt das?',
      'Teile der Wirtschaftselite wollten Hitler an die Macht bringen',
      [
        'Alle Unternehmen Deutschlands unterstützten geschlossen die NSDAP',
        'Die Wirtschaft hatte keinerlei Kontakt zu den Nationalsozialisten',
        'Die Gewerkschaften forderten eine Regierung aus Industriellen',
      ],
      'Einige einflussreiche Personen setzten sich für Hitler ein. Daraus folgt nicht, dass „die Industrie“ ihn allein an die Macht brachte.',
    ),
    'eliten',
  ],
  [
    'eliten',
    'Alte Eliten in Armee, Verwaltung, Wirtschaft und Gutsbesitz hatten weiter großen Einfluss. Viele von ihnen wollten das Parlament schwächen.',
    classify(
      'Wer half dem Aufstieg der NSDAP, wer stellte sich ihm entgegen?',
      ['half der NSDAP', 'stellte sich entgegen'],
      [
        ['Konservative, die Hitler für lenkbar hielten', 0],
        ['Geldgeber aus Teilen der Wirtschaft', 0],
        ['DNVP als zeitweiliger Bündnispartner', 0],
        ['Reichsbanner zum Schutz der Republik', 1],
        ['SPD mit ihren Warnungen vor dem Faschismus', 1],
      ],
      'Der Aufstieg hing auch davon ab, wer die Partei unterstützte oder unterschätzte.',
    ),
    'eliten',
  ],
  [
    'mehrere-gruende',
    'Die Weltwirtschaftskrise erklärt viel, aber nicht alles. In anderen Ländern führte dieselbe Krise nicht zur Diktatur.',
    multi(
      'Was trug zum Aufstieg der NSDAP bei? Wähle alle zutreffenden.',
      ['Not und Angst in der Wirtschaftskrise', 'Gezielte Propaganda und Gewalt', 'Schwäche der parlamentarischen Regierung'],
      ['Ein Wahlsieg mit absoluter Mehrheit 1928', 'Verbot aller anderen Parteien 1930', 'Unterstützung durch die KPD-Führung'],
      'Krise, Propaganda, Gewalt und die Schwäche des Parlaments wirkten zusammen.',
    ),
  ],
  [
    'begriff-machtergreifung',
    'Die Nationalsozialisten selbst sprachen später von einer „Machtergreifung“. Historiker diskutieren, ob dieser Ausdruck passt.',
    mc(
      'Warum sprechen viele Historiker lieber von „Machtübertragung“?',
      'Hitler wurde vom Präsidenten ernannt und nicht an die Macht geputscht',
      [
        'Hitler wurde vom Volk mit großer Mehrheit zum Kanzler gewählt',
        'Hitler hatte die Macht nach einem gewonnenen Bürgerkrieg erobert',
        'Hitler erhielt das Amt erst nach dem Tod Hindenburgs im Jahr 1934',
      ],
      'Der Präsident übertrug ihm das Amt. Die Diktatur wurde erst danach rasch durchgesetzt.',
    ),
    'ernannt',
  ],
  [
    'haft-buch',
    'Nach dem gescheiterten Putsch saß Hitler in Landsberg in Haft. Dort begann er eine Schrift, in der er seine Weltanschauung darlegte.',
    write(
      'Wie heißt die Schrift, die Hitler nach dem Putsch von 1923 in der Haft begann?',
      ['Mein Kampf', '„Mein Kampf“'],
      'In „Mein Kampf“ verbinden sich Judenfeindschaft, Ablehnung der Demokratie und der Wunsch nach Eroberungen.',
    ),
  ],
  [
    'programm-ziele',
    'Das Programm von 1920 mischte nationale, soziale und judenfeindliche Forderungen. Vieles davon sollte sehr verschiedene Gruppen ansprechen.',
    classify(
      'Gehört die Forderung zum Programm der NSDAP von 1920?',
      ['steht im Programm', 'steht nicht darin'],
      [
        ['Aufhebung des Versailler Vertrags', 0],
        ['Ein Groß-Deutschland aller Deutschen', 0],
        ['Land und Kolonien für das eigene Volk', 0],
        ['Gleiche Bürgerrechte für Juden', 1],
        ['Beitritt zum Völkerbund', 1],
        ['Stärkung der Länder gegenüber dem Reich', 1],
      ],
      'Das Programm verlangte eine starke Zentralgewalt, Gebietsgewinne und den Ausschluss der Juden.',
    ),
    'programm',
  ],
])

// ---------------------------------------------------------------------------
// Ernennung Hitlers und Zerstörung der Demokratie, 30. Januar bis 23. März 1933
// ---------------------------------------------------------------------------
const ERNENNUNG = topic('ernennung', 'Machtergreifung', [
  [
    'ernannt',
    'Hitlers NSDAP hatte bei der Wahl im November 1932 rund ein Drittel der Stimmen erhalten. Am 30. Januar 1933 wurde er Reichskanzler.',
    mc(
      'Auf welchem Weg wurde Hitler Reichskanzler?',
      'Reichspräsident Hindenburg ernannte ihn zum Kanzler',
      [
        'Die Wahlberechtigten wählten ihn direkt zum Kanzler',
        'Der Reichstag wählte ihn mit Zweidrittelmehrheit',
        'Er setzte den Präsidenten durch einen Staatsstreich ab',
      ],
      'Ein Reichskanzler wurde nicht gewählt, sondern nach Art. 53 vom Präsidenten ernannt.',
    ),
    'ernannt',
  ],
  [
    'kabinett',
    'Im neuen Kabinett saßen neben Hitler zunächst nur zwei Nationalsozialisten: Wilhelm Frick und Hermann Göring. Die übrigen Minister waren meist Konservative.',
    mc(
      'Womit beruhigten Berater wie Papen den Präsidenten, bevor er Hitler ernannte?',
      'Die konservativen Minister würden Hitler einrahmen und lenken',
      [
        'Hitler werde das Amt nur für wenige Tage übernehmen wollen',
        'Die NSDAP werde sich nach der Ernennung selbst auflösen',
        'Der Reichstag könne den Kanzler jederzeit allein absetzen',
      ],
      'Dieses „Zähmungskonzept“ scheiterte: Hitler und seine Partei setzten sich rasch durch.',
    ),
  ],
  [
    'tage-sortieren',
    'Zwischen der Ernennung und dem Gesetz, das der Regierung die Gesetzgebung übertrug, lagen weniger als acht Wochen. Die Schritte folgten dicht aufeinander.',
    sort(
      'Ordne die Schritte des Jahres 1933 (ältestes zuerst).',
      [
        'Hitler wird Reichskanzler',
        'Der Reichstag wird aufgelöst',
        'Das Reichstagsgebäude brennt',
        'Der Reichstag wird neu gewählt',
        'Das Ermächtigungsgesetz wird beschlossen',
      ],
      '30. Januar, 1. Februar, 27. Februar, 5. März und 23. März 1933.',
    ),
    'chrono33',
  ],
  [
    'zeitstrahl-1933',
    'Am 28. Februar 1933, einen Tag nach dem Brand, erließ der Präsident eine folgenreiche Verordnung. Die Wahl folgte am 5. März.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Frühjahrs 1933 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-01-20', max: '1933-04-05', step: 'day' },
      events: [
        { label: 'Ernennung Hitlers', date: '1933-01-30', tolerance: 3 },
        { label: 'Reichstagsbrand', date: '1933-02-27', tolerance: 3 },
        { label: 'Ermächtigungs\u00ADgesetz', date: '1933-03-23', tolerance: 3 },
      ],
      solution: '30. Januar, 27. Februar, 23. März 1933',
      explanation: 'Von der Ernennung bis zum Ermächtigungsgesetz vergingen nur 52 Tage.',
    }),
    'chrono33',
  ],
  [
    'brandvo-quelle',
    'Die Verordnung vom 28. Februar wurde mit der Abwehr kommunistischer Gewalt begründet. Sie galt „bis auf weiteres“ und wurde bis 1945 nicht aufgehoben.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass die freie Meinung nicht mehr geschützt war?',
      statement: 'Der Schutz der freien Meinung ist außer Kraft.',
      source: original('Reichspräsident Paul von Hindenburg', 'Verordnung zum Schutz von Volk und Staat, § 1', 1933, 'Auszug vom 28. Februar 1933'),
      segments: [
        { text: 'Auf Grund des Artikels 48 Abs. 2 der Reichsverfassung wird zur Abwehr kommunistischer staatsgefährdender Gewaltakte folgendes verordnet:' },
        { text: 'Es sind daher Beschränkungen der persönlichen Freiheit,' },
        { text: 'des Rechts der freien Meinungsäußerung, einschließlich der Pressefreiheit,', evidence: true },
        { text: '[…] Eingriffe in das Brief-, Post-, Telegraphen- und Fernsprechgeheimnis […] auch außerhalb der sonst hierfür bestimmten gesetzlichen Grenzen zulässig.' },
      ],
      solution: 'Die Stelle über freie Meinungsäußerung und Pressefreiheit.',
      explanation: 'Zeitungen konnten nun verboten und Menschen wegen ihrer Meinung festgehalten werden.',
    }),
    'brandvo',
  ],
  [
    'brandvo-folgen',
    'Nach dem Reichstagsbrand wurden Tausende Gegner der Regierung verhaftet. Die Polizei durfte nun vieles ohne richterliche Kontrolle.',
    cause(
      'Was folgte aus was? Verbinde.',
      [
        ['Die Grundrechte werden ausgesetzt', 'Menschen können ohne Richter eingesperrt werden'],
        ['Zeitungen der KPD und SPD werden verboten', 'Diese Parteien erreichen Wählende kaum noch'],
        ['KPD-Abgeordnete werden verfolgt', 'Ihre Mandate fehlen bei der Abstimmung'],
      ],
      'Verordnung, Verbote und Verhaftungen schwächten die Gegner schon vor der Abstimmung im März.',
    ),
    'brandvo',
  ],
  [
    'potsdam',
    'Die Feier sollte eine Verbindung zur preußischen Tradition zeigen. Hitler verneigte sich dabei öffentlich vor dem Präsidenten.',
    write(
      'In welcher Stadt wurde der neue Reichstag am 21. März 1933 mit einer großen Feier eröffnet?',
      ['Potsdam', 'in Potsdam'],
      'Der „Tag von Potsdam“ sollte konservative Kreise beruhigen und gewinnen.',
    ),
  ],
  [
    'eg-inhalt',
    'Das „Gesetz zur Behebung der Not von Volk und Reich“ übertrug der Regierung weitreichende Rechte. Es war zunächst befristet und wurde später verlängert.',
    multi(
      'Was erlaubte das Ermächtigungsgesetz? Wähle alle zutreffenden.',
      ['Die Regierung konnte selbst Gesetze beschließen', 'Diese Gesetze durften von der Verfassung abweichen'],
      ['Der Reichstag wurde förmlich für immer abgeschafft', 'Der Reichspräsident verlor sein Amt', 'Alle Länder wurden sofort aufgelöst'],
      'Damit lag die Gesetzgebung bei der Regierung. Parlament und Verfassung verloren ihre Kontrolle.',
    ),
    'eg',
  ],
  [
    'vorher-nachher',
    'Gesetzgebung und Regierung waren in der Republik getrennt. Das änderte sich im März 1933 grundlegend.',
    classify(
      'Galt das vor oder nach dem 23. März 1933?',
      ['davor', 'danach'],
      [
        ['Gesetze beschließt das Parlament', 0],
        ['Die Verfassung bindet die Gesetze', 0],
        ['Die Regierung beschließt Gesetze selbst', 1],
        ['Gesetze dürfen von der Verfassung abweichen', 1],
      ],
      'Aus der Teilung der Gewalten wurde die Herrschaft der Regierung.',
    ),
    'eg',
  ],
  [
    'abstimmung',
    'Für das Gesetz war eine Zweidrittelmehrheit nötig. Die Abgeordneten der KPD konnten an der Abstimmung nicht teilnehmen.',
    write(
      '538 gültige Stimmen wurden beim Ermächtigungsgesetz abgegeben, 94 davon waren Nein-Stimmen. Wie viele stimmten mit Ja?',
      ['444', '444 Stimmen', '444 Abgeordnete'],
      '538 − 94 = 444. Damit war die nötige Zweidrittelmehrheit deutlich erreicht.',
    ),
    'eg-stimmen',
  ],
  [
    'wer-nein',
    'Trotz Drohungen durch SA-Männer im Saal sagte eine Fraktion geschlossen Nein. Alle bürgerlichen Parteien stimmten zu.',
    write(
      'Welche Partei stimmte als einzige im Reichstag gegen das Ermächtigungsgesetz?',
      ['SPD', 'die SPD', 'Sozialdemokraten', 'Sozialdemokratische Partei', 'Sozialdemokratische Partei Deutschlands'],
      'Die SPD stimmte geschlossen mit Nein. Die Mandate der KPD waren schon ausgeschaltet.',
    ),
    'eg-stimmen',
  ],
  [
    'wels-zitat',
    'Otto Wels, Vorsitzender der SPD, sprach am 23. März 1933 gegen das Gesetz. Viele seiner Parteifreunde waren verhaftet oder geflohen.',
    quote(
      'Was wollte Wels mit diesem Satz deutlich machen?',
      'Freiheit und Leben kann man uns nehmen, die Ehre nicht.',
      'Otto Wels, Rede im Reichstag am 23. März 1933',
      'Die SPD beugt sich trotz Bedrohung nicht und bleibt bei ihrem Nein',
      [
        'Die SPD hofft auf ein Amt in der neuen Regierung Hitlers',
        'Die SPD will sich nach der Abstimmung freiwillig auflösen',
        'Die SPD hält das Gesetz für rechtlich völlig unbedenklich',
      ],
      'Wels verteidigte öffentlich Rechtsstaat und Gleichberechtigung, obwohl ihm Verfolgung drohte.',
    ),
    'eg-stimmen',
  ],
  [
    'wels-satz',
    'Die Rede von Wels gilt als letzte freie Rede im Reichstag der Republik. Er bekannte sich zu Werten, die die Regierung bekämpfte.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass Wels sich zum Rechtsstaat bekennt?',
      statement: 'Die SPD bekennt sich zum Rechtsstaat.',
      source: original('Otto Wels', 'Rede gegen das Ermächtigungsgesetz', 1933, 'Auszüge vom 23. März 1933'),
      segments: [
        { text: 'Aber wir stehen zu den Grundsätzen des Rechtsstaates, der Gleichberechtigung, des sozialen Rechtes, die in ihr festgelegt sind.', evidence: true },
        { text: 'Kein Ermächtigungsgesetz gibt Ihnen die Macht, Ideen, die ewig und unzerstörbar sind, zu vernichten.' },
        { text: 'Wir grüßen die Verfolgten und Bedrängten.' },
      ],
      solution: 'Der Satz über die Grundsätze des Rechtsstaates.',
      explanation: 'Mit „in ihr“ meinte Wels die Verfassung. Die anderen Sätze zeigen Widerstandswillen und Mitgefühl.',
    }),
  ],
  [
    'legalitaet',
    'Die neuen Machthaber legten Wert darauf, dass ihre Schritte wie geltendes Recht aussahen. In Wirklichkeit war der Druck auf Gegner massiv.',
    mc(
      'Was meint man mit dem „Schein der Legalität“ im Jahr 1933?',
      'Formal wie Gesetze wirkend, erreicht durch Zwang und Verfolgung',
      [
        'Vollständig frei und ohne jeden Druck beschlossen worden',
        'Vom Volk in einer geheimen Abstimmung ausdrücklich gewünscht',
        'Von ausländischen Gerichten geprüft und für gültig erklärt',
      ],
      'Verordnung und Gesetz gaben der Diktatur eine Rechtsform, die Gewalt dahinter blieb aber wirksam.',
    ),
  ],
  [
    'gegenwehr',
    'Manche Menschen leisteten in dieser Zeit Widerspruch, andere hofften auf Vorteile oder schwiegen aus Angst. Die Lage jedes Einzelnen war verschieden.',
    classify(
      'Stützte dieses Handeln 1933 die Regierung Hitler oder widersprach es ihr?',
      ['stützte', 'widersprach'],
      [
        ['Parteien stimmen für das Ermächtigungsgesetz', 0],
        ['Der Präsident unterschreibt die Verordnung', 0],
        ['Wels begründet öffentlich das Nein', 1],
        ['94 Abgeordnete stimmen gegen das neue Gesetz', 1],
      ],
      'Die Zerstörung der Demokratie hing auch davon ab, wer half und wer sich widersetzte.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Gleichschaltung 1933 bis 1936
// ---------------------------------------------------------------------------
const GLEICHSCHALTUNG = topic('gleichschaltung', 'Gleichschaltung', [
  [
    'begriff',
    'Der Ausdruck stammt aus der Elektrotechnik und wurde 1933 in Gesetzen verwendet. Er betraf Staat, Parteien, Verbände und Kultur.',
    write(
      'Wie nennt man die erzwungene Ausrichtung von Staat und Gesellschaft auf den Willen der Führung?',
      ['Gleichschaltung', 'die Gleichschaltung'],
      'Gleichschaltung bedeutete, eigenständige Einrichtungen aufzulösen, zu verbieten oder der NSDAP zu unterstellen.',
    ),
  ],
  [
    'ablauf',
    'Nach dem Ermächtigungsgesetz folgten innerhalb weniger Monate Schlag auf Schlag Maßnahmen gegen unabhängige Einrichtungen. Die Jugend wurde in den folgenden Jahren immer stärker erfasst.',
    sort(
      'Ordne die Schritte zur NS-Herrschaft chronologisch (ältestes zuerst).',
      [
        'Länder erhalten Reichsstatthalter',
        'Gewerkschaftshäuser werden besetzt',
        'Die SPD wird verboten',
        'Nur die NSDAP darf noch Partei sein',
        'Das Gesetz über die Hitlerjugend erscheint',
      ],
      'April 1933, 2. Mai 1933, 22. Juni 1933, 14. Juli 1933, 1. Dezember 1936.',
    ),
    ['partei', 'gewerkschaft'],
  ],
  [
    'gewerkschaften',
    'Am 1. Mai 1933 feierte das Regime den „Tag der nationalen Arbeit“. Schon am nächsten Tag zeigte sich, was die Versprechen wert waren.',
    mc(
      'Was geschah mit den freien Gewerkschaften im Mai 1933?',
      'SA und SS besetzten ihre Häuser und Vorsitzende wurden verhaftet',
      [
        'Sie erhielten das alleinige Recht, die Löhne festzulegen',
        'Sie durften erstmals in allen Betrieben Streiks ausrufen',
        'Sie wurden als Teil der Regierung mit Ministern beteiligt',
      ],
      'An ihre Stelle trat die Deutsche Arbeitsfront, die der NSDAP unterstand.',
    ),
    'gewerkschaft',
  ],
  [
    'daf',
    'Die neue Organisation erfasste Beschäftigte und Unternehmer. Ein Streikrecht gab es darin nicht.',
    write(
      'Wie hieß die 1933 gegründete NS-Organisation, die an die Stelle der Gewerkschaften trat?',
      ['Deutsche Arbeitsfront', 'DAF', 'die Deutsche Arbeitsfront'],
      'Die Deutsche Arbeitsfront (DAF) sollte die Arbeiterschaft lenken, nicht ihre Interessen gegen die Regierung vertreten.',
    ),
    'gewerkschaft',
  ],
  [
    'parteiengesetz',
    'Im Juni wurde die SPD verboten, die bürgerlichen Parteien lösten sich selbst auf. Die KPD war schon seit Februar verfolgt.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass neue Parteien unter Strafe standen?',
      statement: 'Wer eine andere Partei gründet, wird bestraft.',
      source: original('Reichsregierung', 'Gesetz gegen die Neubildung von Parteien, § 1 und § 2', 1933, 'Auszug vom 14. Juli 1933'),
      segments: [
        { text: 'Die Reichsregierung hat das folgende Gesetz beschlossen, das hiermit verkündet wird:' },
        { text: 'In Deutschland besteht als einzige politische Partei die Nationalsozialistische Deutsche Arbeiterpartei.' },
        { text: 'Wer es unternimmt, […] eine neue politische Partei zu bilden, wird […] mit Zuchthaus bis zu drei Jahren […] bestraft.', evidence: true },
      ],
      solution: 'Der Satz mit der Strafandrohung.',
      explanation: '§ 1 machte die NSDAP zur einzigen Partei, § 2 bedrohte jeden mit Strafe, der das ändern wollte.',
    }),
    'partei',
  ],
  [
    'laender',
    'Die Länder wie Sachsen hatten eigene Parlamente und Regierungen. 1933 und 1934 verloren sie ihre Selbstständigkeit.',
    cause(
      'Gleichschaltung der Länder ab 1933: Verbinde Maßnahme und Folge.',
      [
        ['Reichsstatthalter werden eingesetzt', 'Die Länder werden von Berlin aus gelenkt'],
        ['Das Gesetz über den Neuaufbau des Reichs (1934)', 'Die Länder verlieren ihre Hoheitsrechte'],
        ['Der Reichsrat wird abgeschafft', 'Die Länder haben keine Vertretung mehr'],
      ],
      'Aus einem Bundesstaat wurde ein zentral gelenkter Staat.',
    ),
  ],
  [
    'mutschmann',
    'In Sachsen leitete Martin Mutschmann seit 1925 die NSDAP als Gauleiter. 1933 erhielt er ein zusätzliches Staatsamt, 1935 ein weiteres.',
    mc(
      'Was zeigt Mutschmanns Ämterhäufung in Sachsen?',
      'Partei und Staat wurden in einer Person zusammengeführt',
      [
        'Sachsen konnte sich gegen die Regierung in Berlin abschirmen',
        'Die Macht wurde auf viele unabhängige Ämter verteilt',
        'Der Landtag wählte ihn und kontrollierte ihn streng',
      ],
      'Als Gauleiter, Reichsstatthalter und Ministerpräsident vereinte er Partei- und Staatsmacht.',
    ),
  ],
  [
    'jugend-zuordnen',
    'Die Jugendorganisationen waren nach Alter und Geschlecht gegliedert. Andere Jugendverbände wurden aufgelöst oder eingegliedert.',
    match(
      'Jugend im NS-Staat: Ordne jedem Namen die Gruppe zu.',
      [
        ['Jungvolk', 'Jungen von 10 bis 14 Jahren'],
        ['Hitlerjugend (HJ)', 'Jungen von 14 bis 18 Jahren'],
        ['Jungmädelbund', 'Mädchen von 10 bis 14 Jahren'],
        ['Bund Deutscher Mädel', 'Mädchen von 14 bis 18 Jahren'],
      ],
      'Junge Frauen von 17 bis 21 Jahren',
      'So erfasste die Organisation Kinder und Jugendliche und erzog sie im Sinne der Partei.',
    ),
  ],
  [
    'hj-pflicht',
    'Das Gesetz von 1936 nahm die gesamte Jugend in den Blick. 1939 folgten Verordnungen, die auch die Eltern betrafen.',
    mc(
      'Was änderte sich 1939 durch die Jugenddienstverordnung?',
      'Der Dienst wurde Pflicht, Eltern mussten ihre Kinder anmelden',
      [
        'Der Dienst wurde auf Jungen beschränkt, Mädchen schieden aus',
        'Der Dienst ging an die Jugendgruppen der beiden großen Kirchen',
        'Der Dienst wurde erst für Erwachsene ab 18 Jahren vorgesehen',
      ],
      'Ziel war, Freizeit und Erziehung zu kontrollieren. Wer sich entzog oder ausgeschlossen wurde, konnte Nachteile erleiden.',
    ),
  ],
  [
    'medien',
    'Zeitungen, Rundfunk und Film sollten dieselbe Botschaft verbreiten. Auch Arbeitswelt und Politik wurden neu ausgerichtet.',
    classify(
      'Gleichschaltung 1933: Welcher Lebensbereich ist betroffen?',
      ['Medien', 'Politik', 'Arbeit'],
      [
        ['Redakteure brauchen eine staatliche Zulassung', 0],
        ['Der Rundfunk sendet im Sinne der Regierung', 0],
        ['Nur eine Partei ist erlaubt', 1],
        ['Die Länderparlamente verlieren ihre Macht', 1],
        ['Streiks sind nicht mehr möglich', 2],
        ['Gewerkschaften werden zerschlagen', 2],
      ],
      'Die Gleichschaltung erfasste fast alle Bereiche, auch Vereine und Kultur.',
    ),
  ],
  [
    'buecher',
    'Am 10. Mai 1933 wurden in Berlin und anderen Universitätsstädten Bücher öffentlich verbrannt, organisiert von nationalsozialistischen Studierenden. Vorher waren Listen unerwünschter Bücher zusammengestellt worden.',
    mc(
      'Was sollte die Bücherverbrennung bewirken?',
      'Unerwünschte Ideen und ihre Verfasser ausgrenzen und einschüchtern',
      [
        'Alte Bibliotheksbestände für den Neubau von Schulen verkaufen',
        'Vorhandene Bücher an arme Familien zum Heizen verteilen',
        'Die Werke ausländischer Autoren besonders sorgfältig sichern',
      ],
      'Werke von jüdischen, linken und pazifistischen Autorinnen und Autoren wurden verfemt.',
    ),
  ],
  [
    'minister',
    'Im März 1933 wurde ein Ministerium für Volksaufklärung und Propaganda errichtet. Es lenkte Presse, Rundfunk, Film und Kultur.',
    write(
      'Wer leitete das 1933 errichtete Ministerium für Volksaufklärung und Propaganda? Nenne den Nachnamen.',
      ['Goebbels', 'Joseph Goebbels', 'Göbbels'],
      'Joseph Goebbels steuerte von dort die Propaganda des Regimes.',
    ),
  ],
  [
    'quelle-schule',
    'Auch Schulen und Lehrkräfte wurden auf den neuen Staat ausgerichtet. Aus Erinnerungen und Berichten lässt sich das erschließen.',
    source({
      mode: 'text',
      question: 'Markiere Zwang und Anpassung in diesem erfundenen Bericht aus der NS-Zeit.',
      source: example('Erinnerung an eine Schulklasse im Herbst 1933', 1933),
      categories: ['Zwang', 'Anpassung'],
      segments: [
        { text: 'Unser Lehrer wurde plötzlich entlassen.', category: 'Zwang' },
        { text: 'Unser Klassenzimmer lag im zweiten Stock.' },
        { text: 'Die meisten machten mit, um nicht aufzufallen.', category: 'Anpassung' },
        { text: 'Wer fehlte, musste es beim Direktor erklären.', category: 'Zwang' },
        { text: 'Manche traten schnell in die HJ ein, um Ärger zu meiden.', category: 'Anpassung' },
      ],
      solution: 'Zwang: Entlassung, Erklärungspflicht. Anpassung: Mitmachen, HJ-Eintritt.',
      explanation: 'Druck von oben und Anpassung aus Sorge wirkten oft zusammen.',
    }),
  ],
  [
    'zeitstrahl',
    'Die Umgestaltung geschah in mehreren Schritten über mehr als drei Jahre. Vieles davon traf Einrichtungen, die vorher unabhängig gewesen waren.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der Gleichschaltung auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-01-01', max: '1937-01-01', step: 'month' },
      events: [
        { label: 'Gewerkschaften zerschlagen', date: '1933-05-01', tolerance: 3 },
        { label: 'Reichsrat wird abgeschafft', date: '1934-02-01', tolerance: 3 },
        { label: 'Gesetz über die Hitlerjugend', date: '1936-12-01', tolerance: 2 },
      ],
      solution: 'Mai 1933, Februar 1934, Dezember 1936',
      explanation: 'Zuerst traf es Gegner und Arbeitnehmerorganisationen, später wurde die Jugend vollständig erfasst.',
    }),
  ],
  [
    'verein',
    'Auch Sportvereine, Chöre und Berufsverbände mussten sich anpassen. Viele taten es rasch, um nicht verboten zu werden.',
    source({
      mode: 'text',
      question: 'Ein erfundener Bericht über einen Turnverein 1933: Markiere, was die neuen Machthaber veränderten und was gleich blieb.',
      source: example('Bericht über eine Vereinsversammlung', 1933),
      categories: ['verändert', 'gleich geblieben'],
      segments: [
        { text: 'Der Vorsitzende wird nicht mehr gewählt, sondern eingesetzt.', category: 'verändert' },
        { text: 'Geturnt wird weiterhin am Dienstag.', category: 'gleich geblieben' },
        { text: 'Jüdische Mitglieder werden ausgeschlossen.', category: 'verändert' },
        { text: 'Die Halle liegt an der Schulstraße.', category: 'gleich geblieben' },
        { text: 'Der Monatsbeitrag kostet so viel wie im Vorjahr.', category: 'gleich geblieben' },
        { text: 'Die Satzung schreibt jetzt das Führerprinzip vor.', category: 'verändert' },
      ],
      solution: 'Verändert: eingesetzter Vorsitzender, Ausschluss, Führerprinzip. Gleich geblieben: Turntag, Halle, Beitrag.',
      explanation: 'Der Alltag sah teils gleich aus, doch Mitbestimmung und gleiche Rechte waren beseitigt.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Beginn des Terrors 1933/34
// ---------------------------------------------------------------------------
const TERROR = topic('terror', 'Konzentrationslager Sachsenburg', [
  [
    'sachsenburg-karte',
    'Das frühe Konzentrationslager Sachsenburg entstand 1933 in einer ehemaligen Spinnerei im Zschopautal. Es war ab 1934 das einzige in Sachsen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Sachsenburg liegt nahe einer Großstadt, aus deren Haftstätten viele Gefangene kamen. Tippe diese Stadt an.',
      places: ['chemnitz', 'leipzig', 'dresden', 'zwickau', 'plauen'],
      targets: ['chemnitz'],
      names: true,
      solution: 'Chemnitz',
      explanation: 'Das Lager lag nordöstlich von Chemnitz, bei Frankenberg. Terror geschah nicht fernab, sondern in der eigenen Region.',
    }),
  ],
  [
    'lager-zweck',
    'Schon 1933 entstanden viele Haftorte, in Sachsen auch zahlreiche kleine. Die Gefangenen waren zunächst vor allem politische Gegner.',
    mc(
      'Wozu dienten die frühen Konzentrationslager?',
      'Gegner ohne Gerichtsurteil einsperren und einschüchtern',
      [
        'Verurteilte Straftäter nach einem fairen Prozess betreuen',
        'Kriegsgefangene aus einem früheren Krieg versorgen',
        'Arbeitslose freiwillig für neue Berufe ausbilden',
      ],
      'Die „Schutzhaft“ kam ohne Anklage und Richter aus und traf zuerst Kommunisten, Sozialdemokraten und Gewerkschafter.',
    ),
    'schutzhaft',
  ],
  [
    'schutzhaft',
    'Die Reichstagsbrandverordnung setzte den Schutz der persönlichen Freiheit aus. Danach konnte ein Mensch ohne richterliches Urteil festgehalten werden.',
    write(
      'Wie nannte das NS-Regime die Haft ohne Gerichtsurteil, die sich auf die Reichstagsbrandverordnung stützte?',
      ['Schutzhaft', 'die Schutzhaft', '„Schutzhaft“'],
      'Der Name verschleierte, dass sie die Betroffenen nicht schützte, sondern ihnen die Freiheit nahm.',
    ),
    'schutzhaft',
  ],
  [
    'boykott',
    'Am 1. April 1933 organisierte das Regime eine reichsweite Aktion, bei der Uniformierte Kundschaft abschrecken sollten. Sie gehörte zu den ersten staatlich gelenkten Schritten der Ausgrenzung.',
    mc(
      'Gegen wen richtete sich der Boykott vom 1. April 1933?',
      'Gegen jüdische Geschäfte, Arztpraxen und Kanzleien',
      [
        'Gegen Waren aus dem Ausland in deutschen Häfen',
        'Gegen die Banken der früheren Siegermächte',
        'Gegen Betriebe mit ausschließlich NSDAP-Mitgliedern',
      ],
      'Der Boykott traf Menschen wegen ihrer Herkunft. Die Aktion wurde nach einem Tag abgebrochen, die Ausgrenzung ging weiter.',
    ),
    'boykott',
  ],
  [
    'bbg-quelle',
    'Am 7. April 1933 wurde ein Gesetz erlassen, das Staatsbedienstete aus ihren Ämtern drängen konnte. Es kannte zunächst Ausnahmen für Kriegsteilnehmer an der Front.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen zeigen, dass auch politische Gesinnung zur Entlassung führen konnte?',
      statement: 'Wer politisch nicht zur neuen Regierung stand, konnte entlassen werden.',
      context: 'Gesetzestext der NS-Diktatur: § 3 grenzt Menschen rassistisch aus.',
      source: original('Reichsregierung', 'Gesetz zur Wiederherstellung des Berufsbeamtentums, §§ 3 und 4', 1933, 'Auszug vom 7. April 1933'),
      segments: [
        { text: 'Beamte, die nicht arischer Abstammung sind, sind in den Ruhestand […] zu versetzen […].' },
        { text: 'Beamte, die nach ihrer bisherigen politischen Betätigung nicht die Gewähr dafür bieten, daß sie jederzeit rückhaltlos für den nationalen Staat eintreten, können aus dem Dienst entlassen werden.', evidence: true },
        { text: 'Auf die Dauer von drei Monaten nach der Entlassung werden ihnen ihre bisherigen Bezüge belassen.' },
      ],
      solution: 'Der Satz über die politische Betätigung.',
      explanation: '§ 4 traf politische Gegner. § 3 richtete sich gegen Menschen, die das Regime als „nicht arisch“ einstufte.',
    }),
    'bbg',
  ],
  [
    'bbg-wen',
    'Das Gesetz traf Lehrkräfte, Richter, Professorinnen und viele andere. Die Betroffenen verloren ihre Stellung und oft auch ihr Auskommen.',
    multi(
      'Wen konnte das Berufsbeamtengesetz von 1933 aus dem Dienst entfernen? Wähle alle zutreffenden.',
      ['Beamte, die das Regime als jüdisch einstufte', 'Beamte mit republikfreundlicher Vergangenheit'],
      ['Alle Beamten, die der NSDAP beitreten wollten', 'Ausschließlich Beamte, die erst nach 1933 eingestellt wurden', 'Nur Beamte, die ein Verbrechen begangen hatten'],
      'Das Gesetz verband Rassenideologie und politische Säuberung.',
    ),
    'bbg',
  ],
  [
    'ausgrenzung-ordnen',
    'Die Verfolgung begann in den ersten Monaten mit verschiedenen Mitteln: Gewalt, Boykott und Gesetze. Ein Schritt bereitete oft den nächsten vor.',
    sort(
      'Ordne die Schritte der frühen NS-Verfolgung chronologisch (ältestes zuerst).',
      [
        'Reichstagsbrandverordnung',
        'Boykott jüdischer Geschäfte',
        'Berufsbeamtengesetz',
        'Errichtung des Lagers Sachsenburg',
        'Morde an SA-Führern und Gegnern',
      ],
      '28. Februar 1933, 1. April 1933, 7. April 1933, Mai 1933, Juni und Juli 1934.',
    ),
  ],
  [
    'formen',
    'Terror zeigte sich nicht nur in Lagern. Er begann oft mit Ausgrenzung, Drohungen und Gesetzen.',
    classify(
      'Welche Form der NS-Verfolgung ist das?',
      ['Gesetz oder Verordnung', 'Gewalt', 'Ausgrenzung im Alltag'],
      [
        ['Entlassung nach dem Beamtengesetz', 0],
        ['Grundrechte werden per Verordnung ausgesetzt', 0],
        ['SA-Trupps misshandeln Menschen', 1],
        ['Gefangene werden in Haftorten gequält', 1],
        ['Nachbarn kaufen nicht mehr im Laden ein', 2],
        ['Mitschüler meiden ein jüdisches Kind', 2],
      ],
      'Verfolgung wurde von Staat und Partei betrieben und wirkte auch im Alltag.',
    ),
  ],
  [
    'roehm',
    'Ende Juni 1934 ließ Hitler die Führung der SA und weitere Gegner ermorden. Die Regierung behauptete danach, ein Putsch sei geplant gewesen.',
    mc(
      'Was gilt heute über den angeblichen „Röhm-Putsch“?',
      'Ein Putsch war nicht geplant, die Morde waren vorbereitet',
      [
        'Die SA hatte bereits das Kanzleramt in Berlin besetzt',
        'Ein Gericht verurteilte die Getöteten vorher ordentlich',
        'Die Morde wurden von ausländischen Truppen verübt',
      ],
      'Das Regime stellte die Morde nachträglich als Recht dar. Unter den Toten war auch der frühere Reichskanzler Schleicher.',
    ),
    'roehm',
  ],
  [
    'recht',
    'Anfang Juli 1934 beschloss die Regierung zu den Ereignissen ein Gesetz. Es war sehr kurz und wirkte rückwirkend.',
    mc(
      'Warum war es so folgenreich, dass das Regime die Morde von 1934 nachträglich für rechtmäßig erklärte?',
      'Die Führung stellte sich offen über Recht und Gerichte',
      [
        'Die Justiz verfolgte nun jeden Täter besonders streng',
        'Die Verfassung von 1919 wurde dadurch wiederhergestellt',
        'Die Opfer erhielten eine Entschädigung vom Staat',
      ],
      'Wenn der Staat Morde für Recht erklärt, schützt das Recht niemanden mehr.',
    ),
    'roehm',
  ],
  [
    'alltag-quelle',
    'Aus Tagebüchern und Erinnerungen lässt sich erschließen, wie schleichend die Ausgrenzung begann. Sie traf Menschen, die lange ganz selbstverständlich dazugehört hatten.',
    source({
      mode: 'text',
      question: 'Markiere staatliche Maßnahmen und Reaktionen im Umfeld in diesem erfundenen Bericht aus der NS-Zeit.',
      source: example('Tagebucheintrag einer jüdischen Schülerin', 1933),
      categories: ['Staat und Partei', 'Umfeld'],
      segments: [
        { text: 'Vati darf nicht mehr als Lehrer arbeiten.', category: 'Staat und Partei' },
        { text: 'Heute war es sehr warm.' },
        { text: 'Meine Freundin grüßt mich nicht mehr.', category: 'Umfeld' },
        { text: 'Vor unserem Laden standen Uniformierte.', category: 'Staat und Partei' },
        { text: 'Die Bäckerin steckte mir heimlich ein Brötchen zu.', category: 'Umfeld' },
      ],
      solution: 'Staat und Partei: Berufsverbot, Uniformierte vor dem Laden. Umfeld: Freundin, Bäckerin.',
      explanation: 'Menschen reagierten verschieden: Manche wandten sich ab, andere halfen.',
    }),
  ],
  [
    'grundrechte',
    'Die Weimarer Verfassung schützte die Person, ihre Wohnung, ihre Meinung und ihre Versammlungen. Diese Rechte wurden 1933 außer Kraft gesetzt.',
    match(
      'Welches Recht wird jeweils verletzt?',
      [
        ['Festnahme ohne Richter', 'Freiheit der Person'],
        ['Verbot einer Zeitung', 'Pressefreiheit'],
        ['Verbot einer Kundgebung', 'Versammlungsfreiheit'],
        ['Durchsuchung ohne Anordnung eines Richters', 'Unverletzlichkeit der Wohnung'],
      ],
      'Recht auf kostenlose Schulbildung',
      'Ohne diese Rechte konnten sich Gegner kaum wehren oder öffentlich Gehör finden.',
    ),
    'brandvo-rechte',
  ],
  [
    'erfahrung',
    'Verfolgte und Zeugen berichteten, dass Unsicherheit und Angst viele zum Schweigen brachten. Manche halfen dennoch.',
    cause(
      'NS-Herrschaft ab 1933: Verbinde Maßnahme und mögliche Wirkung auf die Bevölkerung.',
      [
        ['Gegner verschwinden in Haftorten', 'Viele wagen keine Kritik mehr'],
        ['Zeitungen werden verboten', 'Andere Stimmen sind kaum noch zu hören'],
        ['Jüdische Menschen verlieren Berufe', 'Familien geraten in Not und Unsicherheit'],
      ],
      'Terror wirkte auch auf alle, die nicht selbst verhaftet wurden.',
    ),
  ],
  [
    'brandvo-gegner',
    'Nach dem Reichstagsbrand wurden viele Menschen ohne Urteil verhaftet. Die Regierung begründete das mit der angeblichen Gefahr eines Umsturzes.',
    write(
      'Gegen die Gewalttaten welcher politischen Richtung richtete sich die Reichstagsbrandverordnung ihrer Begründung nach?',
      ['Kommunisten', 'die Kommunisten', 'kommunistisch', 'Kommunismus', 'KPD', 'die KPD'],
      'Die Verordnung nannte „kommunistische staatsgefährdende Gewaltakte“. Getroffen hat sie bald auch Sozialdemokraten und andere Gegner.',
    ),
    'brandvo',
  ],
  [
    'quelle-gesetz',
    'Die Verfassung von 1919 versprach allen Deutschen Gleichheit vor dem Gesetz. Die Verfolgungsgesetze widersprachen diesem Grundsatz.',
    match(
      'Ordne jeder Maßnahme ihren Inhalt zu.',
      [
        ['Reichstagsbrandverordnung', 'Grundrechte werden ausgesetzt'],
        ['Berufsbeamtengesetz', 'Entlassungen aus dem Staatsdienst'],
        ['Verbot kritischer Zeitungen', 'Andere Meinungen erreichen kaum noch jemanden'],
        ['Schutzhaft', 'Einsperren ohne Richterspruch'],
      ],
      'Verbot aller Parteien außer der NSDAP',
      'Die Maßnahmen ergänzten sich und entrechteten Gegner und Minderheiten.',
    ),
    'schutzhaft',
  ],
])

export const GESCHICHTE_K9_P5_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k9-lb2-demokratie-diktatur__neu': UEBERBLICK,
  'ge-k9-lb2-weimar__neu': WEIMAR,
  'ge-k9-lb2-putsche-krisen': PUTSCHE,
  'ge-k9-lb2-wahlverhalten': WAHL,
  'ge-k9-lb2-praesidial': PRAESIDIAL,
  'ge-k9-lb2-aufstieg-ns__neu': AUFSTIEG,
  'ge-k9-lb2-ernennung': ERNENNUNG,
  'ge-k9-lb2-gleichschaltung': GLEICHSCHALTUNG,
  'ge-k9-lb2-terror-beginn': TERROR,
}
