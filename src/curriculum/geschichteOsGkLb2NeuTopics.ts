/**
 * Geschichte Oberstufe, Grundkurs 11/12, LB2 „Demokratie und Diktatur in der ersten Hälfte des 20. Jh.“ (Paket OS P2):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os2.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  multiSelectTask,
  pieChartTask,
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
    const dedupeKey = `ge:gk:os2:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:gk:os2:fakt:${f}`) : []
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

const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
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
// 1 Überblick: nur Verknüpfungen zwischen Weimar und NS-Diktatur
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ueberblick', 'Weimarer Republik', [
  [
    'zaesuren',
    'Zwischen dem Ende der Monarchie und dem Ende des Zweiten Weltkriegs wechselte die Herrschaftsform in Deutschland mehrfach. Manche Wechsel kamen abrupt, andere vollzogen sich in Schritten.',
    timeline({
      mode: 'place',
      question: 'Ordne vier Zäsuren der deutschen Herrschaftsgeschichte auf dem Zeitstrahl ein.',
      axis: { min: 1915, max: 1950, step: 1, tickStep: 5 },
      events: [
        { label: 'Revolution stürzt die Monarchie', year: 1918, tolerance: 1 },
        { label: 'Erstes Präsidialkabinett', year: 1930, tolerance: 1 },
        { label: 'Hitler wird auch Staatsoberhaupt', year: 1934, tolerance: 1 },
        { label: 'Kriegsende in Europa', year: 1945, tolerance: 1 },
      ],
      solution: '1918 Revolution, 1930 Kabinett Brüning, 1934 Zusammenlegung der Ämter nach Hindenburgs Tod, 1945 Kriegsende',
      explanation: 'Zwischen 1918 und 1934 verschob sich die Macht in Schritten: von der Republik über das Regieren mit dem Präsidenten zur Diktatur, die erst 1945 von außen beendet wurde.',
    }),
    'zaesuren',
  ],
  [
    'aufloesung-spanne',
    'Die Republik endete nicht an einem einzigen Tag. Historiker sprechen von einer Phase, in der sich die parlamentarische Ordnung schrittweise auflöste.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum der Auflösungsphase auf: vom Bruch der Großen Koalition unter Hermann Müller bis zum Ermächtigungsgesetz.',
      axis: { min: 1924, max: 1940, step: 1, tickStep: 4 },
      from: 1930,
      to: 1933,
      tolerance: 0,
      solution: '1930 bis 1933',
      explanation: 'Am 27. März 1930 zerbrach die letzte Regierung mit parlamentarischer Mehrheit, am 24. März 1933 gab der Reichstag der Regierung das Gesetzgebungsrecht.',
    }),
    'zaesuren',
  ],
  [
    'ermaechtigung-organe',
    'Das Ermächtigungsgesetz vom März 1933 war ein Gesetz mit verfassungsändernder Wirkung. Es ließ einige Einrichtungen formal bestehen und veränderte trotzdem ihr Gewicht.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Nach dem Ermächtigungsgesetz',
        year: 'März 1933',
        boxes: [
          { id: 'volk', label: 'Wahl-|berechtigte', row: 3, col: 1, group: true },
          { id: 'praesident', label: 'Reichs-|präsident', row: 1, col: 0 },
          { id: 'reichstag', label: 'Reichstag', row: 1, col: 1 },
          { id: 'rat', label: 'Reichsrat', row: 1, col: 2 },
          { id: 'regierung', label: 'Reichs-|regierung', row: 0, col: 1 },
        ],
        relations: [
          { from: 'volk', to: 'praesident', kind: 'waehlt' },
          { from: 'volk', to: 'reichstag', kind: 'waehlt' },
          { from: 'praesident', to: 'regierung', kind: 'ernennt' },
        ],
      },
      categories: ['gewinnt Macht', 'verliert Macht', 'Rechte unberührt'],
      answers: { regierung: 'gewinnt Macht', reichstag: 'verliert Macht', rat: 'verliert Macht', praesident: 'Rechte unberührt' },
      question: 'Wie verändert das Ermächtigungsgesetz nach seinem Wortlaut die Stellung der Organe?',
      solution: 'Regierung gewinnt; Reichstag und Reichsrat verlieren; Rechte des Präsidenten laut Text unberührt',
      explanation: 'Nach Art. 1 kann die Regierung selbst Gesetze beschließen, sogar gegen die Verfassung (Art. 2). Reichstag und Reichsrat bleiben als Einrichtungen bestehen, verlieren aber ihre Gesetzgebungsmacht. Die Rechte des Reichspräsidenten sollten unberührt bleiben.',
    }),
    'ermaechtigung',
  ],
  [
    'kontinuitaet-bruch',
    'Die NS-Führung baute auf Einrichtungen der Republik auf und zerstörte zugleich deren Grundlagen. Wer Kontinuität und Bruch trennt, muss genau hinsehen.',
    classify(
      'Vergleiche den Staat von 1932 mit dem von 1934: Spricht der Befund für Kontinuität oder für einen Bruch?',
      ['Kontinuität', 'Bruch'],
      [
        ['Die meisten Verwaltungsbeamten bleiben im Dienst', 0],
        ['Die Verfassung von 1919 wird nie förmlich aufgehoben', 0],
        ['Notverordnungen nach Art. 48 dienen weiter als Rechtsgrundlage', 0],
        ['Neben der NSDAP ist keine Partei mehr erlaubt', 1],
        ['Grundrechte sind auf unbestimmte Zeit aufgehoben', 1],
        ['Die Länder verlieren ihre eigenen Parlamente', 1],
      ],
      'Fortbestehende Formen (Verfassungstext, Beamtenapparat, Verordnungsrecht) verdeckten, dass sich die politische Substanz grundlegend geändert hatte: Pluralismus, Grundrechte und Föderalismus waren beseitigt.',
    ),
  ],
  [
    'schuelertext',
    'Ein historisches Urteil stützt sich auf überprüfbare Angaben und erklärt Zusammenhänge. Wertungen benötigen zusätzlich einen Maßstab, den man offenlegt.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Schülertext: Ordne die Sätze danach, ob sie eine überprüfbare Angabe, eine Erklärung oder eine Wertung enthalten.',
      source: example('Aus einem Kurs-Essay über Weimar und 1933'),
      categories: ['überprüfbare Angabe', 'Erklärung', 'Wertung'],
      segments: [
        { text: 'Im März 1933 beschloss der Reichstag das Ermächtigungsgesetz.', category: 'überprüfbare Angabe' },
        { text: 'Das Gesetz war möglich, weil Druck, Verhaftungen und bürgerliche Zustimmung zusammenwirkten.', category: 'Erklärung' },
        { text: 'Dass Abgeordnete ihre Rechte so preisgaben, war verantwortungslos.', category: 'Wertung' },
        { text: 'Die Weimarer Verfassung trat 1919 in Kraft.', category: 'überprüfbare Angabe' },
        { text: 'Die Krise ab 1930 schwächte die Parteien, die die Republik trugen.', category: 'Erklärung' },
        { text: 'Die Haltung der SPD an diesem Tag verdient höchste Anerkennung.', category: 'Wertung' },
      ],
      solution: 'Angaben: Ermächtigungsgesetz März 1933, Verfassung 1919; Erklärungen: Zusammenwirken, Krise schwächt Parteien; Wertungen: verantwortungslos, höchste Anerkennung',
      explanation: 'Angaben lassen sich an Quellen prüfen, Erklärungen stellen Zusammenhänge her und sind diskutierbar, Wertungen beurteilen nach einem Maßstab.',
    }),
  ],
  [
    'gesetz-beleg',
    'Ein Gesetz kann Macht verschieben, auch wenn es den Verfassungstext nicht ändert. Die Weimarer Verfassung verlangte für Änderungen besondere Mehrheiten.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen belegen, dass das Gesetz die Verfassung selbst zur Verfügung der Regierung stellte?',
      source: original('Reichstag und Reichsregierung', 'Gesetz zur Behebung der Not von Volk und Reich (Ermächtigungsgesetz)', 1933, 'RGBl. I 1933, S. 141'),
      statement: 'Die Regierung durfte sich mit ihren Gesetzen über die Verfassung hinwegsetzen.',
      segments: [
        { text: 'Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren auch durch die Reichsregierung beschlossen werden.' },
        { text: 'Die von der Reichsregierung beschlossenen Reichsgesetze können von der Reichsverfassung abweichen, […]', evidence: true },
        { text: '[…] soweit sie nicht die Einrichtung des Reichstags und des Reichsrats als solche zum Gegenstand haben.' },
        { text: 'Die Rechte des Reichspräsidenten bleiben unberührt.' },
      ],
      solution: 'Art. 2: Die Gesetze der Regierung können von der Verfassung abweichen.',
      explanation: 'Art. 1 gibt der Regierung die Gesetzgebung, erst Art. 2 erlaubt Gesetze gegen die Verfassung. Die übrigen Sätze nennen Schranken, die bald bedeutungslos wurden.',
    }),
    'ermaechtigung',
  ],
  [
    'strukturfolgen',
    'Schwächen einer Ordnung führen nicht von selbst zu ihrem Ende. Sie eröffnen Möglichkeiten, die Akteure nutzen oder ungenutzt lassen.',
    cause(
      'Verbinde jede Vorbelastung der Republik mit dem, was sie 1933 erleichterte.',
      [
        ['Verfassungsänderungen kannten keine inhaltliche Grenze', 'Die Gewaltenteilung ließ sich durch ein Gesetz aushöhlen'],
        ['Seit 1930 wurde mit Notverordnungen regiert', 'Regieren ohne Parlamentsmehrheit wirkte nicht mehr wie eine Ausnahme'],
        ['SPD und KPD bekämpften einander erbittert', 'Eine gemeinsame Abwehr der Arbeiterparteien blieb aus'],
        ['Konservative Kreise um den Präsidenten suchten autoritäre Lösungen', 'Hitler wurde ohne eigene Mehrheit zum Kanzler ernannt'],
      ],
      'Die Vorbelastungen wirkten zusammen. Zwingend wurde die Diktatur dadurch nicht: Entscheidungen der Regierenden und ihrer Unterstützer gaben den Ausschlag.',
    ),
  ],
  [
    'herrschaftsphasen',
    'Zwischen 1918 und 1933 und darüber hinaus wechselte die Art, wie Regierungen zustande kamen und sich stützten. Die Übergänge lassen sich beschreiben.',
    sort(
      'Ordne die Formen des Regierens nach der Zeit (früheste zuerst).',
      [
        'Ein Revolutionsrat aus zwei Arbeiterparteien führt die Geschäfte',
        'Koalitionskabinette stützen sich auf wechselnde Mehrheiten im Parlament',
        'Kanzler regieren mit Notverordnungen des Staatsoberhaupts',
        'Eine einzige Partei beherrscht Staat und Parlament',
      ],
      '1918/19 regierte der Rat der Volksbeauftragten, danach parlamentarische Koalitionen, ab 1930 Präsidialkabinette, ab Sommer 1933 ein Ein-Parteien-Staat.',
    ),
  ],
  [
    'legitimation',
    'Jede Herrschaftsform begründet, warum man ihr gehorchen soll. Der Vergleich der Begründungen macht die Unterschiede zwischen Demokratie und Diktatur sichtbar.',
    match(
      'Ordne jeder Herrschaftsform den Grundsatz zu, auf den sie sich stützt.',
      [
        ['Parlamentarische Republik', 'Die Regierung braucht das Vertrauen gewählter Abgeordneter'],
        ['Rätesystem', 'Delegierte sind an Aufträge gebunden und jederzeit abrufbar'],
        ['Präsidialregierung', 'Der Kanzler stützt sich vor allem auf das Staatsoberhaupt'],
        ['Führerstaat', 'Der Wille einer Person gilt als höchstes Recht'],
      ],
      'Ein Erbmonarch herrscht kraft Gottes Gnade',
      'Die Grundsätze zeigen, woher Macht abgeleitet wird: aus Parlamentsmehrheit, aus der Basis der Räte, aus dem Amt des Präsidenten oder aus der Person des „Führers“.',
    ),
  ],
  [
    'wehrhaft',
    'Die Gründer der Bundesrepublik zogen aus den Erfahrungen mit dem Ende Weimars Lehren für ihre Verfassung. Verfassungsfeinde sollten die demokratische Ordnung nicht mehr mit legalen Mitteln beseitigen können.',
    write(
      'Wie nennt man eine Demokratie, die sich mit rechtlichen Mitteln gegen ihre Feinde verteidigen kann?',
      ['wehrhafte Demokratie', 'streitbare Demokratie', 'wehrhaft', 'streitbar', 'abwehrbereite Demokratie'],
      'Die „wehrhafte“ oder „streitbare“ Demokratie erlaubt zum Beispiel das Verbot verfassungsfeindlicher Parteien. Art. 79 Abs. 3 GG entzieht Kernprinzipien jeder Änderung.',
    ),
  ],
  [
    'sachurteil',
    'Ein Sachurteil prüft, was Akteure wissen und tun konnten. Es vermeidet sowohl die Vorstellung eines unausweichlichen Verlaufs als auch die eines bloßen Zufalls.',
    mc(
      'Befund: Die Verfassung erlaubte Notverordnungen und Änderungen mit Zweidrittelmehrheit; ab 1930 wurden diese Mittel gezielt genutzt. Welches Sachurteil ist dadurch gedeckt?',
      'Die Verfassung bot Einfallstore, doch erst politische Entscheidungen machten daraus die Diktatur.',
      [
        'Art. 48 und Art. 76 mussten in eine Diktatur führen, sobald eine schwere Krise eintrat.',
        'Die Jahre der Präsidialkabinette waren bedeutungslos, die Diktatur begann ohne Vorlauf 1933.',
        'Die Verfassung spielte keine Rolle, denn allein die Wirtschaftskrise brachte Hitler an die Macht.',
      ],
      'Strukturschwächen erklären Möglichkeiten, nicht Zwänge. Die Entscheidungen Hindenburgs, der konservativen Berater und der Parteien im Reichstag waren nicht vorherbestimmt.',
    ),
  ],
  [
    'scheinwahl',
    'Das NS-Regime ließ weiterhin abstimmen, etwa 1936 nach dem Einmarsch ins Rheinland. Die Abstimmungen fanden in einem Staat ohne Parteienvielfalt statt.',
    mc(
      'Warum belegen die Abstimmungen von 1936 keine demokratische Zustimmung?',
      'Es gab weder konkurrierende Listen noch freie Presse, und das Wahlgeheimnis war nicht gesichert.',
      [
        'Die hohen Werte sind nur als reine Fälschung erklärbar, niemand stimmte dem Schritt zu.',
        'Eine Abstimmung über Außenpolitik sagt grundsätzlich nichts über den Rückhalt einer Regierung.',
        'Die Werte sind aussagekräftig, weil ein Nein auf dem Stimmzettel folgenlos möglich war.',
      ],
      'Demokratische Wahlen setzen eine echte Auswahl, freie Information und geheime Stimmabgabe voraus. Unter Druck und ohne Gegenkandidaten messen Ergebnisse die Zustimmung nicht zuverlässig.',
    ),
  ],
  [
    'anspruch-wirklichkeit',
    'Verfassungen formulieren Ansprüche, die im Alltag nur teilweise eingelöst werden. Der Vergleich von Text und Praxis ist eine Grundfrage zur ersten Jahrhunderthälfte.',
    classify(
      'Anspruch der Verfassung von 1919 oder Wirklichkeit der Republik?',
      ['Anspruch der Verfassung', 'Wirklichkeit der Republik'],
      [
        ['Alle Staatsgewalt geht vom Volk aus', 0],
        ['Männer und Frauen haben grundsätzlich dieselben staatsbürgerlichen Rechte', 0],
        ['Abgeordnete sind nur ihrem Gewissen unterworfen', 0],
        ['Rechte Gewalttäter kommen oft mit milden Urteilen davon', 1],
        ['Kabinette ohne Mehrheit regieren ab 1930 mit Notverordnungen', 1],
        ['Ehefrauen bleiben im Familienrecht gegenüber dem Mann benachteiligt', 1],
      ],
      'Art. 1, 109 und 21 formulieren die Grundsätze. Rechtsprechung, Regierungspraxis und das Bürgerliche Gesetzbuch zeigen, wo die Wirklichkeit hinter ihnen zurückblieb.',
    ),
  ],
  [
    'vergleichskriterien',
    'Ein Vergleich braucht Kriterien, die für beide Seiten gleich angelegt werden. Sie sollten etwas über die Verteilung und Kontrolle von Macht aussagen.',
    multi(
      'Welche Kriterien eignen sich, um Demokratie und Diktatur zu vergleichen? Wähle alle zutreffenden.',
      ['Kontrolle der Macht durch getrennte Gewalten', 'Schutz der Grundrechte vor staatlichem Zugriff', 'Vielfalt von Parteien und Presse', 'Möglichkeit, die Regierung friedlich zu wechseln'],
      ['Ob die Regierung ihre Schritte durch Volksabstimmungen bestätigen lässt', 'Ob eine geschriebene Verfassung formal weiter in Kraft ist'],
      'Die vier Kriterien zeigen, wer Macht begrenzt und wie sie wechseln kann. Volksabstimmungen und eine nie aufgehobene Verfassung gab es auch im NS-Staat; sie taugen deshalb nicht als Maßstab.',
    ),
  ],
  [
    'akteure',
    'Im März 1933 standen die Parteien im Reichstag unter massivem Druck. Ihr Verhalten beim Ermächtigungsgesetz fiel unterschiedlich aus.',
    match(
      'Ordne jedem Akteur seinen Anteil am Übergang zur Diktatur 1933 zu.',
      [
        ['Reichspräsident Hindenburg', 'ernennt den Führer der NSDAP zum Kanzler'],
        ['Zentrumspartei', 'stimmt dem Ermächtigungsgesetz trotz Bedenken zu'],
        ['Sozialdemokratie', 'stimmt als einzige anwesende Fraktion dagegen'],
        ['Kommunistische Partei', 'kann wegen Verhaftung und Flucht nicht abstimmen'],
      ],
      'verweigert als liberale Partei geschlossen die Zustimmung',
      'Die Machtverschiebung brauchte Entscheidungen von oben, Zustimmung bürgerlicher Parteien und die gewaltsame Ausschaltung von Gegnern.',
    ),
    'ermaechtigung',
  ],
  [
    'brandverordnung',
    'Einen Tag nach dem Reichstagsbrand unterzeichnete der Reichspräsident eine Notverordnung. Sie stützte sich auf Art. 48 der Weimarer Verfassung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen belegen, dass die Verordnung zeitlich nicht befristet war und in die Rechte der Länder eingriff?',
      source: original('Reichspräsident und Reichsregierung', 'Verordnung zum Schutz von Volk und Staat, §§ 1 und 2 (gekürzt)', 1933, 'RGBl. I 1933, S. 83'),
      statement: 'Die Ausnahme galt ohne Enddatum, und das Reich konnte in die Länder hineinregieren.',
      segments: [
        { text: 'Auf Grund des Artikels 48 Abs. 2 der Reichsverfassung wird zur Abwehr kommunistischer staatsgefährdender Gewaltakte folgendes verordnet:' },
        { text: 'Die Artikel 114, 115, 117, 118, 123, 124 und 153 der Verfassung des Deutschen Reichs werden bis auf weiteres außer Kraft gesetzt.', evidence: true },
        { text: 'Es sind daher Beschränkungen der persönlichen Freiheit, des Rechts der freien Meinungsäußerung, einschließlich der Pressefreiheit, des Vereins- und Versammlungsrechts, Eingriffe in das Brief-, Post-, Telegraphen- und Fernsprechgeheimnis, Anordnungen von Haussuchungen und von Beschlagnahmen sowie Beschränkungen des Eigentums auch außerhalb der sonst hierfür bestimmten gesetzlichen Grenzen zulässig.' },
        { text: 'Werden in einem Lande die zur Wiederherstellung der öffentlichen Sicherheit und Ordnung nötigen Maßnahmen nicht getroffen, so kann die Reichsregierung insoweit die Befugnisse der obersten Landesbehörde vorübergehend wahrnehmen.', evidence: true },
      ],
      solution: '„bis auf weiteres“ (keine Befristung) und die Befugnis der Reichsregierung, Länderbehörden zu ersetzen',
      explanation: 'Die Verordnung wurde nie aufgehoben. Mit § 1 fielen Grundrechte weg, mit § 2 konnte das Reich die Landesgewalt übernehmen; beides bereitete die Diktatur vor.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// 2 Demokratiemodelle 1918/19
// ---------------------------------------------------------------------------
const MODELLE = topic('modelle', 'Novemberrevolution', [
  [
    'raete-pyramide',
    'Das Rätemodell baute Vertretungen stufenweise von unten nach oben auf. Die Wählenden waren nach Betrieben und Kasernen organisiert.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Modell eines Rätesystems',
        year: 'um 1918/19',
        boxes: [
          { id: 'zentral', label: 'Zentralrat', row: 0, col: 1 },
          { id: 'kongress', label: 'Räte-|kongress', row: 1, col: 1 },
          { id: 'oertlich', label: 'Örtliche|Räte', row: 2, col: 1 },
          { id: 'basis', label: 'Werktätige|und Soldaten', row: 3, col: 1, group: true },
        ],
        relations: [
          { from: 'basis', to: 'oertlich', kind: 'waehlt' },
          { from: 'oertlich', to: 'kongress', kind: 'entsendet' },
          { from: 'kongress', to: 'zentral', kind: 'waehlt' },
        ],
      },
      blanks: ['oertlich', 'kongress', 'zentral'],
      distractors: ['Reichspräsident', 'Reichsgericht'],
      question: 'Setze die Stufen eines Rätesystems ein. Achte auf die Pfeile.',
      solution: 'Werktätige und Soldaten wählen örtliche Räte, diese entsenden in den Rätekongress, der den Zentralrat wählt',
      explanation: 'Im Rätemodell wird die Vertretung indirekt über Stufen gebildet. Ein Staatsoberhaupt und unabhängige Gerichte als getrennte Gewalt sieht es nicht vor.',
    }),
    'raete',
  ],
  [
    'mischverfassung',
    'Die Weimarer Verfassung verband mehrere Ideen, wie das Volk an der Macht beteiligt sein soll. Deshalb spricht man von einer Mischform.',
    classify(
      'Die Weimarer Verfassung mischte drei Elemente. Ordne jede Regelung zu.',
      ['parlamentarisch', 'präsidial', 'direkte Demokratie'],
      [
        ['Die Regierung braucht das Vertrauen des Reichstags', 0],
        ['Der Reichstag wird nach Verhältniswahl gewählt', 0],
        ['Das Volk wählt den Reichspräsidenten', 1],
        ['Der Präsident kann den Reichstag auflösen', 1],
        ['Ein Zehntel der Stimmberechtigten kann ein Volksbegehren einbringen', 2],
        ['Über ein Gesetz kann ein Volksentscheid stattfinden', 2],
      ],
      'Art. 22 und 54 sind parlamentarisch, Art. 25 und 41 stärken den Präsidenten, Art. 73 ermöglicht unmittelbare Abstimmungen.',
    ),
  ],
  [
    'debatte-dezember',
    'Im Dezember 1918 wurde darüber gestritten, ob eine gewählte Nationalversammlung oder die Räte die künftige Ordnung bestimmen sollten. Beide Seiten beriefen sich auf den Willen der Menschen.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Debattenbeiträge zum Dezember 1918: Welche Sätze werben für die Räteordnung, welche für eine Nationalversammlung?',
      source: example('Redebeiträge eines Delegiertentreffens im Dezember 1918'),
      categories: ['für die Räte', 'für die Nationalversammlung'],
      segments: [
        { text: 'Wer in der Fabrik arbeitet, soll auch über den Staat bestimmen.', category: 'für die Räte' },
        { text: 'Alle Erwachsenen, gleich welchen Standes, müssen ihre Vertretung wählen können.', category: 'für die Nationalversammlung' },
        { text: 'Unsere Vertreter müssen wir jederzeit abrufen können.', category: 'für die Räte' },
        { text: 'Nur eine gewählte Versammlung kann dem neuen Staat eine Verfassung geben, die alle bindet.', category: 'für die Nationalversammlung' },
        { text: 'Wir sind heute in diesem Saal zusammengekommen.' },
        { text: 'Die alten Gerichte und Beamten dürfen nicht über dem Willen der Betriebe stehen.', category: 'für die Räte' },
      ],
      solution: 'Räte: Fabrikarbeit, Abrufbarkeit, Gerichte unter dem Willen der Betriebe; Nationalversammlung: Wahlrecht aller Erwachsenen, Verfassung für alle',
      explanation: 'Die Räteanhänger knüpfen Rechte an Arbeit und Kontrolle von unten, die Gegenseite an das allgemeine Wahlrecht und eine verbindliche Verfassung.',
    }),
  ],
  [
    'art165',
    'Die Weimarer Verfassung nahm den Rätegedanken nicht vollständig auf. Sie sah Vertretungen der Arbeitnehmer und einen Reichswirtschaftsrat vor.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, wofür die Verfassung eigene Vertretungen der Arbeiterräte vorsah?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reiches, Art. 165', 1919, 'RGBl. 1919, S. 1383'),
      statement: 'Arbeiterräte sollten soziale und wirtschaftliche Interessen vertreten, nicht den Staat regieren.',
      segments: [
        { text: 'Die Arbeiter und Angestellten sind dazu berufen, gleichberechtigt in Gemeinschaft mit den Unternehmern an der Regelung der Lohn- und Arbeitsbedingungen […] mitzuwirken.' },
        { text: 'Die beiderseitigen Organisationen und ihre Vereinbarungen werden anerkannt.' },
        { text: 'Die Arbeiter und Angestellten erhalten zur Wahrnehmung ihrer sozialen und wirtschaftlichen Interessen gesetzliche Vertretungen in Betriebsarbeiterräten […].', evidence: true },
        { text: 'Sozialpolitische und wirtschaftspolitische Gesetzentwürfe von grundlegender Bedeutung sollen […] dem Reichswirtschaftsrat zur Begutachtung vorgelegt werden.' },
      ],
      solution: 'Absatz 2: Vertretungen zur Wahrnehmung sozialer und wirtschaftlicher Interessen',
      explanation: 'Die Räte erhielten beratende und mitwirkende Aufgaben in Wirtschaft und Betrieb. Die politische Macht lag bei Reichstag, Reichspräsident und Regierung.',
    }),
    'raete-verfassung',
  ],
  [
    'art22',
    'Wer wählen darf, ist eine Kernfrage jedes Demokratiemodells. Ein Rätesystem, das nur Werktätige wählen lässt, schließt andere aus.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass die Verfassung das Wahlrecht nicht an Stand oder Geschlecht band?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reiches, Art. 1, 22 und 41 (Auszüge)', 1919, 'RGBl. 1919, S. 1383'),
      statement: 'Frauen und Männer wählen den Reichstag nach gleichem Recht, unabhängig von ihrem Beruf.',
      segments: [
        { text: 'Das Deutsche Reich ist eine Republik.' },
        { text: 'Die Staatsgewalt geht vom Volke aus.' },
        { text: 'Die Abgeordneten werden in allgemeiner, gleicher, unmittelbarer und geheimer Wahl von den über zwanzig Jahre alten Männern und Frauen nach den Grundsätzen der Verhältniswahl gewählt.', evidence: true },
        { text: 'Wählbar ist jeder Deutsche, der das fünfunddreißigste Lebensjahr vollendet hat.' },
      ],
      solution: 'Art. 22: allgemeine und gleiche Wahl durch Männer und Frauen',
      explanation: 'Art. 22 bindet das Wahlrecht allein an das Alter. Die Sätze über Republik, Staatsgewalt und Wählbarkeit des Präsidenten sagen darüber nichts.',
    }),
  ],
  [
    'prinzipien',
    'Hinter den Modellen stehen gegensätzliche Vorstellungen vom Verhältnis zwischen Vertretern und Wählenden. Auch die Trennung der Staatsgewalten wird unterschiedlich beurteilt.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['imperatives Mandat', 'Vertreter sind an Aufträge ihrer Wähler gebunden'],
        ['freies Mandat', 'Vertreter sind nur ihrem Gewissen unterworfen'],
        ['Gewaltenteilung', 'Gesetzgebung, Regierung und Rechtsprechung sind getrennt'],
        ['Gewaltenvereinigung', 'Dieselben Gremien beschließen, vollziehen und richten'],
      ],
      'Die Staatsspitze wird durch Erbfolge bestimmt',
      'Art. 21 der Weimarer Verfassung schrieb das freie Mandat fest. Das Rätemodell verbindet dagegen gebundenes Mandat mit Gewaltenvereinigung.',
    ),
  ],
  [
    'zuordnung-modelle',
    'Zwei Antworten auf die Frage, wie das Volk herrschen soll, standen 1918/19 gegeneinander. Ihre Merkmale lassen sich klar unterscheiden.',
    classify(
      'Merkmal des Rätesystems oder der parlamentarischen Demokratie?',
      ['Rätesystem', 'Parlamentarische Demokratie'],
      [
        ['Gewählte können jederzeit abberufen werden', 0],
        ['Wahlberechtigt sind vor allem Werktätige', 0],
        ['Vertretungen entstehen stufenweise von unten', 0],
        ['Alle erwachsenen Staatsbürger wählen ein Parlament direkt', 1],
        ['Richter sind von Regierung und Parlament unabhängig', 1],
        ['Eine Opposition ist ein anerkannter Teil der Ordnung', 1],
      ],
      'Räte verbinden Kontrolle von unten mit einer Beschränkung des Wählerkreises. Die parlamentarische Demokratie beruht auf allgemeinem Wahlrecht, Parteienwettbewerb und Gewaltenteilung.',
    ),
    'modellvergleich',
  ],
  [
    'entscheidungen',
    'Die Revolution verlief nicht nur nach einem Plan. Viele Weichen wurden durch Absprachen und Entscheidungen unter Zeitdruck gestellt.',
    cause(
      'Verbinde jede Lage mit ihrer Folge.',
      [
        ['Die SPD-Führung fürchtet Chaos und Bürgerkrieg', 'Sie verständigt sich mit der Heeresleitung und nutzt die alte Verwaltung'],
        ['Im Rätekongress stellt die Mehrheitssozialdemokratie die meisten Delegierten', 'Eine Mehrheit stimmt für baldige Wahlen zur Nationalversammlung'],
        ['Berlin ist im Januar 1919 von Kämpfen erschüttert', 'Die Nationalversammlung tritt in Weimar zusammen'],
        ['Gewerkschaften und Unternehmer einigen sich im November 1918', 'Tarifverträge und der Achtstundentag werden anerkannt'],
      ],
      'Ebert-Groener-Pakt und Stinnes-Legien-Abkommen sicherten Ordnung und Zugeständnisse, ließen aber die alten Eliten weitgehend im Amt.',
    ),
    'revolution',
  ],
  [
    'zeitstrahl',
    'Zwischen dem Sturz der Monarchie und der neuen Verfassung lagen nur wenige Monate. Wahlen und Parlamentsarbeit folgten rasch aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Schritte von 1918/19 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1918-10-01', max: '1919-10-01', step: 'month' },
      events: [
        { label: 'Republik wird ausgerufen', date: '1918-11-01', tolerance: 0 },
        { label: 'Wahl zur Nationalversammlung', date: '1919-01-01', tolerance: 0 },
        { label: 'Verfassung wird unterzeichnet', date: '1919-08-01', tolerance: 1 },
      ],
      solution: 'November 1918 Republik, Januar 1919 Wahl, August 1919 Verfassung',
      explanation: 'Die Republik wurde am 9. November 1918 ausgerufen, die Nationalversammlung am 19. Januar 1919 gewählt und die Verfassung am 11. August 1919 unterzeichnet.',
    }),
    'revolution',
  ],
  [
    'ablauf',
    'Die Nationalversammlung arbeitete zunächst weit entfernt von Berlin. Ihre Entstehung war das Ergebnis mehrerer Zwischenschritte.',
    sort(
      'Ordne die Stationen der Jahre 1918/19 (früheste zuerst).',
      [
        'Ebert erhält vom letzten kaiserlichen Kanzler die Regierungsgeschäfte',
        'Der Rätekongress entscheidet über den Wahltermin',
        'Aufständische und Regierungstruppen kämpfen in Berlin',
        'Die gewählte Versammlung tritt in Weimar zusammen',
        'Die neue Verfassung wird beschlossen',
      ],
      'Auf den 9. November 1918 folgten der Rätekongress im Dezember, die Januarkämpfe, die Eröffnung in Weimar im Februar und der Beschluss der Verfassung am 31. Juli 1919.',
    ),
    'revolution',
  ],
  [
    'rat',
    'Nach dem Sturz der Monarchie führte ein Gremium aus Mehrheitssozialdemokraten und Unabhängigen die Regierung. Es stützte sich auf die Arbeiter- und Soldatenräte.',
    write(
      'Wie hieß das sechsköpfige Gremium, das ab dem 10. November 1918 die Regierung führte? (Rat der …)',
      ['Volksbeauftragten', 'Rat der Volksbeauftragten', 'Volksbeauftragte', 'der Volksbeauftragten'],
      'Der Rat der Volksbeauftragten bestand aus je drei Mitgliedern der MSPD und der USPD. Ende Dezember 1918 schied die USPD aus.',
    ),
  ],
  [
    'forschung',
    'Lange galt die Revolution als Wahl zwischen zwei Extremen. Seit den 1960er Jahren haben Historiker dieses Bild überprüft, besonders anhand der Räteforschung.',
    mc(
      'Forschungsstreit um 1918/19: Welche Position vertraten Historiker wie Eberhard Kolb und Reinhard Rürup?',
      'Der Spielraum für eine tiefere Demokratisierung war größer als die Gefahr von links.',
      [
        'Die Räte wollten mehrheitlich eine Diktatur nach russischem Vorbild errichten.',
        'Es blieb nur die Wahl zwischen Rätediktatur und Bündnis mit den alten Eliten.',
        'Die Räte waren zu schwach, um die künftige Ordnung überhaupt zu beeinflussen.',
      ],
      'Die Gegenposition, vor allem Karl Dietrich Erdmann, sah 1918/19 nur ein „Entweder-oder“. Kolb, Rürup und andere hielten das Potenzial der extremen Linken für überschätzt und die Chancen für Reformen für größer.',
    ),
    'forschung',
  ],
  [
    'verpasste-chancen',
    'Ob 1918/19 Chancen ungenutzt blieben, hängt davon ab, woran man die neue Ordnung misst. Argumente finden sich vor allem in den Bereichen, die unangetastet blieben.',
    mc(
      'Welches Argument stützt am besten die These, 1918/19 seien Chancen verpasst worden?',
      'Militär, Justiz und Verwaltung wurden kaum demokratisch umgestaltet.',
      [
        'Die sofortige Sozialisierung der Großindustrie schwächte den Rückhalt der Republik.',
        'Die Räte hielten die Macht so lange, dass eine Parlamentswahl erst spät möglich wurde.',
        'Die neue Verfassung enthielt weder Grundrechte noch eine Vertretung der Arbeitnehmer.',
      ],
      'Die Eliten des Kaiserreichs blieben weitgehend in ihren Ämtern. Die drei anderen Aussagen sind sachlich falsch.',
    ),
    'forschung',
  ],
  [
    'raetekongress',
    'Der Reichsrätekongress tagte vom 16. bis 21. Dezember 1918 in Berlin. Er beschloss Forderungen, die teils über die Politik der Regierung hinausgingen.',
    multi(
      'Was beschloss der Rätekongress im Dezember 1918? Wähle alle zutreffenden Beschlüsse.',
      ['Wahl einer Nationalversammlung am 19. Januar 1919', 'Sozialisierung dafür reifer Industrien, besonders des Bergbaus', 'Abschaffung der Rangabzeichen im Militär'],
      ['Einführung eines reinen Rätesystems als künftige Verfassung', 'Aufschub aller Wahlen, bis die Sozialisierung abgeschlossen ist'],
      'Der Kongress entschied sich gegen ein reines Rätesystem, forderte aber Sozialisierung und Militärreformen. Viele dieser Forderungen blieben folgenlos.',
    ),
    'revolution',
  ],
  [
    'ziele',
    'Die Akteure von 1918 verfolgten unterschiedliche Ziele. Bündnisse entstanden dort, wo sich Ziele für eine Zeit deckten.',
    match(
      'Ordne jedem Akteur sein wichtigstes Ziel im Winter 1918/19 zu.',
      [
        ['Führung der Mehrheitssozialdemokratie', 'rasche Wahl einer Nationalversammlung'],
        ['Spartakusbund', 'Herrschaft der Räte als Weg zum Sozialismus'],
        ['Oberste Heeresleitung', 'Erhalt des Offizierskorps und Kampf gegen den Umsturz'],
        ['Freie Gewerkschaften', 'Anerkennung als Tarifpartner und kürzere Arbeitszeit'],
      ],
      'Rückkehr des Kaisers auf den Thron noch im selben Winter',
      'MSPD und Heeresleitung deckten sich im Ziel der Ordnung, Gewerkschaften erreichten im Stinnes-Legien-Abkommen Anerkennung und Achtstundentag. Der Spartakusbund lehnte den Kompromiss ab.',
    ),
  ],
  [
    'delegierte',
    'Die Delegierten des Rätekongresses wurden vor Ort nach uneinheitlichen Verfahren bestimmt. Auf etwa 200 000 Einwohner kam ein Vertreter, für die Soldaten galt ein eigener Schlüssel.',
    bars({
      question: 'Von den rund 490 Delegierten des Rätekongresses gehörten rund 60 % zur MSPD und rund 20 % zur USPD, rund 20 % waren andere oder ohne Angabe (auf Zehner gerundet). Baue das Diagramm.',
      categories: ['MSPD', 'USPD', 'andere/unklar'],
      data: [60, 20, 20],
      yMax: 70,
      step: 10,
      yLabel: 'Prozent',
      solution: '60 %, 20 %, 20 %',
      explanation: 'Die Mehrheitssozialdemokratie dominierte den Kongress. Aussagegrenze: Die Zahlen zeigen Delegierte, nicht die Meinung der Bevölkerung, weil es kein einheitliches Wahlverfahren gab.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// 3 Krisen der Weimarer Demokratie (Belastungen, nicht Endphase)
// ---------------------------------------------------------------------------
const KRISEN = topic('krisen', 'Weimarer Republik', [
  [
    'chronik',
    'Die Anfangsjahre der Republik waren von Friedensschluss, Gewalt und Geldentwertung geprägt. Mehrere Belastungen fielen dicht zusammen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse der Krisenjahre auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1919-07-01', max: '1924-03-01', step: 'month' },
      events: [
        { label: 'Versailler Vertrag tritt in Kraft', date: '1920-01-01', tolerance: 2 },
        { label: 'Außenminister Rathenau ermordet', date: '1922-06-01', tolerance: 2 },
        { label: 'Truppen besetzen das Ruhrgebiet', date: '1923-01-01', tolerance: 2 },
        { label: 'Rentenmark wird ausgegeben', date: '1923-11-01', tolerance: 2 },
      ],
      solution: 'Januar 1920 Versailler Vertrag, Juni 1922 Rathenau, Januar 1923 Ruhrbesetzung, November 1923 Rentenmark',
      explanation: 'Zwischen dem Inkrafttreten des Friedensvertrags und der neuen Währung lagen knapp vier Jahre mit Attentaten, Umsturzversuchen und Inflation.',
    }),
  ],
  [
    'ruhrkampf-spanne',
    'Als Frankreich und Belgien das Ruhrgebiet besetzten, antwortete die Reichsregierung mit Arbeitsniederlegungen. Dieser Kampf kostete den Staat sehr viel Geld.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum des passiven Widerstands an Ruhr und Rhein auf.',
      axis: { unit: 'date', min: '1922-07-01', max: '1924-07-01', step: 'month' },
      from: '1923-01-01',
      to: '1923-09-01',
      tolerance: 1,
      solution: 'Januar bis September 1923',
      explanation: 'Der passive Widerstand begann mit der Besetzung im Januar 1923 und wurde am 26. September 1923 abgebrochen.',
    }),
    ['ruhr'],
  ],
  [
    'passiv',
    'Die Reichsregierung rief 1923 nicht zum bewaffneten Kampf auf. Beamte, Bahnpersonal und Bergleute verweigerten den Besatzern ihre Mitarbeit.',
    write(
      'Wie nennt man die Form des Widerstands, zu der die Regierung 1923 im Ruhrgebiet aufrief?',
      ['passiver Widerstand', 'passiven Widerstand', 'passive Resistenz', 'gewaltloser Widerstand'],
      'Beim passiven Widerstand wird die Zusammenarbeit verweigert, statt Gewalt anzuwenden. Die Löhne der Streikenden bezahlte der Staat.',
    ),
    'ruhr',
  ],
  [
    'art48-rollen',
    'Die Weimarer Verfassung gab für Notlagen Sonderbefugnisse. Zugleich band sie Anordnungen des Staatsoberhaupts an die Mitwirkung anderer Organe.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Notverordnung nach Art. 48',
        year: '1919',
        boxes: [
          { id: 'praesident', label: 'Reichs-|präsident', row: 0, col: 0 },
          { id: 'kanzler', label: 'Kanzler oder|Minister', row: 0, col: 2 },
          { id: 'verordnung', label: 'Not-|verordnung', row: 1, col: 1 },
          { id: 'reichstag', label: 'Reichstag', row: 2, col: 0 },
          { id: 'gerichte', label: 'Ordentliche|Gerichte', row: 2, col: 2 },
        ],
        relations: [],
      },
      categories: ['erlässt sie', 'zeichnet gegen', 'kann Aufhebung verlangen'],
      answers: { praesident: 'erlässt sie', kanzler: 'zeichnet gegen', reichstag: 'kann Aufhebung verlangen', gerichte: 'keine' },
      question: 'Ordne nach Art. 48 und 50: Wer erlässt die Notverordnung, wer zeichnet gegen, wer kann ihre Aufhebung verlangen? Ein Organ ohne diese Rolle erhält „keine“.',
      solution: 'Reichspräsident erlässt, Kanzler oder Minister zeichnet gegen, Reichstag kann Aufhebung verlangen',
      explanation: 'Art. 48 gibt dem Präsidenten die Befugnis, Art. 50 verlangt die Gegenzeichnung, Art. 48 Abs. 3 gibt dem Reichstag ein Aufhebungsrecht. Ein gerichtliches Prüfverfahren dafür sah die Verfassung nicht vor.',
    }),
  ],
  [
    'bereiche',
    'Krisen entstehen aus unterschiedlichen Ursachenbereichen. Wer sie trennt, erkennt leichter, wo eine Ordnung verwundbar ist.',
    classify(
      'In welchen Bereich gehört die Belastung vor allem?',
      ['Wirtschaft', 'Institutionen', 'Haltungen'],
      [
        ['Die Hyperinflation vernichtet Sparguthaben', 0],
        ['Millionen verlieren ab 1929 ihre Arbeit', 0],
        ['Keine Sperrklausel hält Kleinstparteien aus dem Reichstag', 1],
        ['Ein Notstandsrecht kann Grundrechte außer Kraft setzen', 1],
        ['Viele glauben, das Heer sei von der Heimat verraten worden', 2],
        ['Viele Beamte und Richter trauern der Monarchie nach', 2],
      ],
      'Wirtschaftliche Not, Schwächen des Verfassungsaufbaus und fehlende Bindung an die Republik verstärkten sich gegenseitig.',
    ),
  ],
  [
    'verkettung',
    'Außenpolitische Konflikte, Staatsfinanzen und Stimmung im Land hingen 1923 eng zusammen. Eine Maßnahme zog oft die nächste nach sich.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Deutschland gerät mit Reparationslieferungen in Rückstand', 'Französische und belgische Truppen rücken ins Ruhrgebiet ein'],
        ['Der Staat bezahlt Streikende mit neu gedrucktem Geld', 'Die Geldentwertung beschleunigt sich rasend'],
        ['US-Kredite werden nach dem Börsenkrach abgezogen', 'Banken und Betriebe geraten in Zahlungsschwierigkeiten'],
        ['Gerichte verurteilen rechte Gewalttäter oft mild', 'Gegner der Republik fühlen sich ermutigt'],
      ],
      'Die Krisen der Republik waren miteinander verzahnt: Finanzen, Außenpolitik und Justiz wirkten auf das Vertrauen in den Staat.',
    ),
  ],
  [
    'verfassungsfolgen',
    'Regelungen, die im Alltag unscheinbar wirken, gewannen in der Krise große Bedeutung. Manche waren bewusst als Sicherung gedacht.',
    match(
      'Ordne jeder Regelung die Folge zu, die sie in Krisen haben konnte.',
      [
        ['Art. 48', 'Grundrechte können vorübergehend außer Kraft gesetzt werden'],
        ['Verhältniswahl ohne Sperrklausel', 'Viele Parteien erschweren stabile Koalitionen'],
        ['Art. 25', 'Der Präsident kann das Parlament auflösen'],
        ['Art. 76', 'Mit Zweidrittelmehrheiten lässt sich die Verfassung ändern'],
      ],
      'Der Reichsrat kann die Regierung jederzeit stürzen',
      'Jede dieser Regelungen hatte ein nachvollziehbares Ziel, in der Krise verstärkten sie jedoch Instabilität oder Machtverschiebung.',
    ),
  ],
  [
    'art48-quelle',
    'Der Reichspräsident konnte bei erheblicher Störung von Sicherheit und Ordnung selbst Maßnahmen treffen. Die Verfassung regelte auch, wer darüber unterrichtet werden musste.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass das Parlament Notmaßnahmen des Präsidenten wieder beseitigen konnte?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reiches, Art. 48 Abs. 2 und 3 (gekürzt)', 1919, 'RGBl. 1919, S. 1383'),
      statement: 'Der Reichstag behielt ein Gegenrecht gegen die Notmaßnahmen.',
      segments: [
        { text: 'Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die zur Wiederherstellung der öffentlichen Sicherheit und Ordnung nötigen Maßnahmen treffen, erforderlichenfalls mit Hilfe der bewaffneten Macht einschreiten.' },
        { text: 'Zu diesem Zwecke darf er vorübergehend die in den Artikeln 114, 115, 117, 118, 123, 124 und 153 festgesetzten Grundrechte ganz oder zum Teil außer Kraft setzen.' },
        { text: 'Von allen gemäß Abs. 1 oder Abs. 2 dieses Artikels getroffenen Maßnahmen hat der Reichspräsident unverzüglich dem Reichstag Kenntnis zu geben.' },
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.', evidence: true },
      ],
      solution: 'Der letzte Satz: Aufhebung auf Verlangen des Reichstags',
      explanation: 'Auf dem Papier war die Kontrolle stark. Weil der Präsident den Reichstag nach Art. 25 auflösen konnte, ließ sie sich aber umgehen, wie sich 1930 zeigte.',
    }),
  ],
  [
    'gumbel',
    'Der Statistiker Emil Julius Gumbel untersuchte politische Morde der Jahre 1919 bis 1922 und die Urteile dazu. Er veröffentlichte seine Ergebnisse 1922.',
    mc(
      'Gumbel zählte für 1919–1922 354 politische Morde von rechts und 22 von links. Für linke Täter gab es zehn Hinrichtungen, für rechte keine. Welche Folgerung ist gedeckt?',
      'Die Justiz behandelte die Täter je nach politischem Lager sehr ungleich.',
      [
        'Von links ging in Wahrheit mehr Gewalt aus, sie wurde nur seltener verfolgt.',
        'Die Regierung wies die Gerichte nachweislich an, rechte Täter zu schonen.',
        'Die Zahlen zeigen nur, dass rechte Taten schwerer aufzuklären waren als linke.',
      ],
      'Die Zahlen belegen ungleiche Strafen für 1919 bis 1922. Über Parteimitgliedschaften der Richter oder spätere Jahre sagen sie nichts, und 22 Morde von links sind nicht „gar keine“.',
    ),
    'justiz',
  ],
  [
    'arbeitslose-grenze',
    'Die amtliche Arbeitslosenzahl stieg von rund 1,4 Millionen (Herbst 1929) auf rund 5,6 Millionen (1932). Sie beruht auf den bei den Ämtern gemeldeten Personen.',
    mc(
      'Welche Aussagegrenze hat die amtliche Arbeitslosenzahl der Krisenjahre?',
      'Nicht gemeldete Erwerbslose fehlen, die Not war vermutlich noch breiter.',
      [
        'Sie überschätzt die Not, weil auch alle Kurzarbeiter als arbeitslos zählen.',
        'Sie erfasst jeden, der Arbeit sucht, unabhängig von einer Meldung beim Amt.',
        'Sie ist unbrauchbar, weil die Ämter ihre Werte nachträglich frei festsetzten.',
      ],
      'Wer keine Unterstützung mehr erwartete, meldete sich oft nicht. Die amtliche Zahl erfasst diese „unsichtbare“ Arbeitslosigkeit nicht und sagt nichts über die Höhe der Hilfen.',
    ),
    'arbeit',
  ],
  [
    'krisen-ablauf',
    'Das Jahr 1923 verlief in Etappen. Erst nach dem Ende des Widerstands an der Ruhr gelangen Währungsreform und neue Verhandlungen.',
    sort(
      'Ordne die Schritte zur Krise und aus ihr heraus (früheste zuerst).',
      [
        'Deutschland gerät mit Reparationen in Rückstand',
        'Fremde Truppen besetzen das Ruhrgebiet',
        'Der passive Widerstand wird abgebrochen',
        'Eine neue Währung stoppt die Inflation',
        'Der Dawes-Plan ordnet die Zahlungen neu',
      ],
      'Von den Rückständen 1922 über die Besetzung im Januar 1923, den Abbruch im September und die Rentenmark im November bis zum Dawes-Plan 1924.',
    ),
    ['ausweg', 'ruhr'],
  ],
  [
    'ausweg',
    'Die Republik überstand das Krisenjahr 1923. Dazu trugen Entscheidungen in Außen- und Währungspolitik bei.',
    multi(
      'Welche Maßnahmen halfen, die Krise von 1923/24 zu überwinden? Wähle alle zutreffenden.',
      ['Abbruch des passiven Widerstands', 'Einführung der Rentenmark', 'Neuregelung der Reparationen im Dawes-Plan'],
      ['Rückkehr zur alten Mark zum Vorkriegswert', 'Weiteres Drucken von Papiergeld'],
      'Abbruch des Widerstands, neue Währung und ein tragfähigerer Zahlungsplan beendeten die akute Krise. Die anderen Schritte hätten sie verschärft.',
    ),
    ['ausweg', 'ruhr'],
  ],
  [
    'vergleich-1923-1930',
    'Zweimal geriet die Republik in eine schwere Krise. In beiden Fällen spielte das Notverordnungsrecht eine wichtige Rolle.',
    mc(
      'Warum überstand die Republik 1923, aber nicht die Krise ab 1929/30? Wähle die beste Erklärung.',
      '1923 schützte Art. 48 die Republik, ab 1930 ersetzte er zunehmend das Parlament.',
      [
        '1923 war die Krise rein wirtschaftlich, erst ab 1929 kamen politische Angriffe hinzu.',
        'Ab 1930 fehlte das Notverordnungsrecht, mit dem die Regierung 1923 gehandelt hatte.',
        '1923 trug eine stabile Mehrheit jede Regierung, sodass Art. 48 nicht nötig war.',
      ],
      'Unter Ebert dienten Notverordnungen der Abwehr von Gegnern. Unter Hindenburg wurden sie zum Regierungsersatz. Entscheidend ist, wer ein Recht wofür nutzt.',
    ),
    'art48',
  ],
  [
    'art76',
    'Die Weimarer Verfassung konnte geändert werden. Dafür waren im Reichstag Anwesenheit und Zustimmung von jeweils zwei Dritteln verlangt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass der Reichstag die Verfassung ändern durfte und welche Mehrheit er dafür brauchte?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reiches, Art. 76 (Auszug)', 1919, 'RGBl. 1919, S. 1383'),
      statement: 'Der Reichstag konnte mit einer ausreichend großen Mehrheit die Verfassung ändern.',
      segments: [
        { text: 'Die Verfassung kann im Wege der Gesetzgebung geändert werden.', evidence: true },
        { text: 'Jedoch kommen Beschlüsse des Reichstags auf Abänderung der Verfassung nur zustande, wenn zwei Drittel der gesetzlichen Mitgliederzahl anwesend sind und wenigstens zwei Drittel der Anwesenden zustimmen.', evidence: true },
        { text: 'Auch Beschlüsse des Reichsrats auf Abänderung der Verfassung bedürfen einer Mehrheit von zwei Dritteln der abgegebenen Stimmen.' },
        { text: 'Hat der Reichstag entgegen dem Einspruch des Reichsrats eine Verfassungsänderung beschlossen, so darf der Reichspräsident dieses Gesetz nicht verkünden, wenn der Reichsrat binnen zwei Wochen den Volksentscheid verlangt.' },
      ],
      solution: 'Satz 1 (Änderung möglich) und Satz 2 (nötige Mehrheit im Reichstag)',
      explanation: 'Die Verfassung schützte sich durch hohe Mehrheiten, legte aber keine unantastbaren Inhalte fest. Die Sätze über Reichsrat und Verkündung betreffen weitere Hürden.',
    }),
  ],
  [
    'dreikonflikte',
    'Historiker beschreiben, dass Belastungen aus Krieg, Friedensschluss und Umsturz zusammenwirkten. Manche kamen von außen, andere aus der Gesellschaft selbst.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Kommentar: Welche Sätze nennen Belastungen von außen, welche von innen?',
      source: example('Kommentar zu den Anfangsjahren der Republik'),
      categories: ['von außen', 'von innen'],
      segments: [
        { text: 'Die Siegermächte verlangten hohe Reparationen.', category: 'von außen' },
        { text: 'Teile der Armee hielten Distanz zur Republik.', category: 'von innen' },
        { text: 'Französische Truppen rückten in deutsches Gebiet ein.', category: 'von außen' },
        { text: 'Extremisten von links und rechts wollten den Staat stürzen.', category: 'von innen' },
        { text: 'Über diese Jahre wird bis heute viel geforscht.' },
        { text: 'Viele Deutsche machten die Politiker für die Niederlage verantwortlich.', category: 'von innen' },
      ],
      solution: 'Außen: Reparationen, Besetzung; innen: Armee, Extremisten, Schuldzuweisung',
      explanation: 'Äußerer Druck und innere Ablehnung bedingten einander, da Gegner der Republik äußere Belastungen gegen sie wendeten.',
    }),
  ],
  [
    'dolchstoss',
    'Im Herbst 1918 endete der Krieg mit einem Waffenstillstand. Wie diese Niederlage erklärt wurde, war in den folgenden Jahren politisch heftig umkämpft.',
    mc(
      'Warum belastete die Dolchstoßerzählung die Republik besonders? Wähle die beste Erklärung.',
      'Sie schob die Schuld an der Niederlage den Vertretern der neuen Ordnung zu.',
      [
        'Sie machte die Oberste Heeresleitung für die Niederlage verantwortlich und spaltete das Heer.',
        'Sie bestritt jede Niederlage und verlangte deshalb die Fortsetzung des Krieges.',
        'Sie richtete sich nur gegen die Siegermächte und berührte die Parteien der Republik nicht.',
      ],
      'Die Legende verschwieg die militärische Niederlage und diffamierte Demokraten als Verräter. Sie war eine Waffe im Kampf gegen die Republik.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 4 Parteien, Wählerschaft, antidemokratische Gesinnung
// ---------------------------------------------------------------------------
const PARTEIEN = topic('parteien', 'Weimarer Republik', [
  [
    'ddp-niedergang',
    'Die Deutsche Demokratische Partei gehörte zu den Parteien, die die Republik begründet hatten. Ab 1930 trat sie als Deutsche Staatspartei auf.',
    bars({
      question: 'Stimmenanteile der liberalen DDP (gerundet): 1919 rund 19 %, 1920 8 %, 1928 5 %, Juli 1932 1 %. Baue das Diagramm.',
      categories: ['1919', '1920', '1928', 'Juli 1932'],
      data: [19, 8, 5, 1],
      yMax: 20,
      step: 1,
      yLabel: 'Prozent',
      solution: '19 %, 8 %, 5 %, 1 %',
      explanation: 'Die DDP verlor schon 1920 mehr als die Hälfte ihres Anteils. Aussagegrenze: Die Zahlen zeigen Stimmen, aber nicht, warum und wohin Wählerinnen und Wähler wanderten.',
    }),
  ],
  [
    'koalition-1920',
    'SPD, Zentrum und DDP bildeten 1919 die sogenannte Weimarer Koalition. Bei der ersten Reichstagswahl 1920 standen sie erneut zur Wahl.',
    mc(
      'SPD, Zentrum und DDP hatten 1919 zusammen rund drei Viertel der Stimmen, 1920 weniger als die Hälfte. Welche Folgerung ist gedeckt?',
      'Die Parteien, die die Republik trugen, verloren früh ihre Stimmenmehrheit.',
      [
        'Schon 1920 stimmte die Mehrheit für Parteien, die die Monarchie zurückbringen wollten.',
        'Die verlorenen Stimmen gingen fast ganz an die KPD, die Rechtsparteien gewannen nichts.',
        'Der Verlust war vorübergehend: Ab 1924 hatten die drei Parteien wieder die Mehrheit.',
      ],
      'Gedeckt ist nur der Verlust der Mehrheit. Über den Wunsch nach der Monarchie sagen Parteistimmen nichts Sicheres, und die NSDAP trat 1920 noch nicht zur Reichstagswahl an.',
    ),
    'koalition',
  ],
  [
    'kreis-1919',
    'Die Wahl zur Nationalversammlung im Januar 1919 fand nach dem Verhältniswahlrecht statt. Erstmals durften Frauen wählen.',
    pie({
      question: 'Wahl 1919 (gerundet): SPD 38 %, Zentrum, BVP und DDP zusammen 38 %, übrige Parteien 24 %. Stelle das als Kreisdiagramm dar.',
      categories: ['SPD', 'Z und DDP', 'Übrige'],
      percents: [38, 38, 24],
      snapPercent: 2,
      solution: 'SPD 38 %, Z und DDP 38 %, Übrige 24 %',
      explanation: 'SPD, Zentrum mit BVP und DDP kamen zusammen auf rund 76 %: Die spätere Koalition hatte 1919 eine breite Mehrheit.',
    }),
    'koalition',
  ],
  [
    'haltungen',
    'Die Parteien der Weimarer Zeit unterschieden sich tief in ihrer Haltung zur neuen Ordnung. Einige nahmen Verantwortung in Regierungen an, andere lehnten den Staat ab.',
    match(
      'Ordne jeder Partei ihre Haltung zur Republik zu.',
      [
        ['KPD', 'lehnt die parlamentarische Republik ab und will eine Räteherrschaft'],
        ['DNVP', 'monarchistisch ausgerichtet und gegen die Ordnung von 1919'],
        ['Zentrum', 'katholisch geprägt und an fast allen Regierungen beteiligt'],
        ['DVP', 'anfangs skeptisch, unter Stresemann zur Mitarbeit bereit'],
      ],
      'trägt die Republik aus Überzeugung und stellt ihren ersten Reichspräsidenten',
      'Die Extreme von links und rechts lehnten die Republik ab. Zentrum und, mit Vorbehalt, DVP arbeiteten in ihr mit.',
    ),
  ],
  [
    'milieus',
    'Der Soziologe M. Rainer Lepsius beschrieb, dass Parteien lange an eigene soziale Welten mit Vereinen, Zeitungen und Festen gebunden waren. Diese Welten prägten die Wahlentscheidung.',
    classify(
      'Zu welchem Milieu passt das Beispiel?',
      ['katholisch', 'sozialdemokratisch', 'konservativ-protestantisch', 'liberal'],
      [
        ['Kirchenblatt, katholischer Gesellenverein und Wahl des Zentrums', 0],
        ['Arbeitersportverein, Konsumgenossenschaft und freie Gewerkschaft', 1],
        ['Gutsherren, Kriegervereine und Treue zum alten Kaiserhaus', 2],
        ['Städtisches Bildungsbürgertum mit Sympathie für Freisinn und DDP', 3],
      ],
      'Die Milieus boten Zugehörigkeit und banden Stimmen. Wer außerhalb stand oder sich löste, war leichter für neue Bewegungen erreichbar.',
    ),
    'milieu',
  ],
  [
    'programm-1920',
    'Die NSDAP verkündete 1920 in München ein Programm mit 25 Punkten. Es verband außenpolitische Forderungen mit einer rassistischen Vorstellung davon, wer zum Staat gehört.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen legen fest, wer aus rassistischen Gründen nicht Staatsbürger sein kann und welchen Status diese Menschen haben sollten?',
      context: 'Antisemitisches Parteiprogramm. Es kündigte an, was ab 1933 Schritt für Schritt Gesetz wurde.',
      source: original('NSDAP', 'Parteiprogramm vom 24. Februar 1920, Punkte 2, 4, 5 und 6 (Auszug)', 1920, '25-Punkte-Programm der NSDAP'),
      statement: 'Das Programm schloss Menschen nach ihrer Abstammung vom Staatsbürgerrecht aus und stellte sie unter Fremdenrecht.',
      segments: [
        { text: 'Wir fordern die Gleichberechtigung des deutschen Volkes gegenüber den anderen Nationen, Aufhebung der Friedensverträge von Versailles und St. Germain.' },
        { text: 'Staatsbürger kann nur sein, wer Volksgenosse ist. Volksgenosse kann nur sein, wer deutschen Blutes ist, ohne Rücksichtnahme auf Konfession.', evidence: true },
        { text: 'Kein Jude kann daher Volksgenosse sein.', evidence: true },
        { text: 'Wer nicht Staatsbürger ist, soll nur als Gast in Deutschland leben können und muß unter Fremdengesetzgebung stehen.', evidence: true },
        { text: 'Das Recht, über Führung und Gesetze des Staates zu bestimmen, darf nur dem Staatsbürger zustehen.' },
      ],
      solution: 'Staatsbürgerschaft nur bei „deutschem Blut“, Ausschluss der Juden, Fremdenrecht für alle übrigen',
      explanation: 'Die Punkte 4 und 5 trennen nach Abstammung und bereiten Entrechtung vor. Punkt 2 ist außenpolitisch, und Punkt 6 regelt nur, was Staatsbürger dürfen.',
    }),
  ],
  [
    'goebbels-1928',
    'Die NSDAP hatte 1928 nur wenige Abgeordnete. Joseph Goebbels erläuterte vor der Wahl in der Parteizeitung „Der Angriff“, wozu die Partei ins Parlament wolle.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass die NSDAP das Parlament nutzen wollte, um die Demokratie zu beseitigen?',
      context: 'Propagandatext eines Feindes der Republik, gerichtet an die eigenen Anhänger.',
      source: original('Joseph Goebbels', '„Was wollen wir im Reichstag?“, Der Angriff, 30. April 1928 (gekürzt)', 1928, 'Der Angriff, 30.4.1928'),
      statement: 'Der Gang ins Parlament sollte der Republik von innen schaden.',
      segments: [
        { text: 'Wir gehen in den Reichstag hinein, um uns im Waffenarsenal der Demokratie mit deren eigenen Waffen zu versorgen.', evidence: true },
        { text: 'Wir werden Reichstagsabgeordnete, um die Weimarer Gesinnung mit ihrer eigenen Unterstützung lahmzulegen.', evidence: true },
        { text: 'Wenn die Demokratie so dumm ist, uns für diesen Bärendienst Freifahrkarten und Diäten zu geben, so ist das ihre eigene Sache.' },
        { text: 'Wir zerbrechen uns darüber nicht den Kopf.' },
        { text: 'Uns ist jedes gesetzliche Mittel recht, den Zustand von heute zu revolutionieren.', evidence: true },
      ],
      solution: 'Versorgung mit den „Waffen“ der Demokratie, Lahmlegen der Weimarer Gesinnung, Umsturz mit gesetzlichen Mitteln',
      explanation: 'Legalität war für die Partei ein Mittel, kein Bekenntnis. Die übrigen Sätze verspotten die Demokratie, nennen aber nicht den Zweck.',
    }),
    'gegner',
  ],
  [
    'sozialfaschismus-begriff',
    'Die Kommunistische Internationale vertrat von 1924 bis 1935 eine These über ihren Konkurrenten in der Arbeiterbewegung. Sie belastete das Verhältnis der Arbeiterparteien schwer.',
    write(
      'Wie nennt man die These, nach der die Sozialdemokratie eine Spielart des Faschismus sei?',
      ['Sozialfaschismus', 'Sozialfaschismusthese', 'Sozialfaschismustheorie', 'Sozialfaschismus-These'],
      'Die „Sozialfaschismusthese“ erklärte die SPD zum Hauptgegner. 1935 gab die Komintern sie auf und suchte Bündnisse gegen den Faschismus.',
    ),
    'sozfasch',
  ],
  [
    'vernunft',
    'Manche Politiker hätten lieber eine Monarchie gehabt, arbeiteten aber dennoch in der Republik mit. Gustav Stresemann beschrieb bei sich selbst einen solchen Wandel.',
    write(
      'Wie nennt man Politiker, die die Republik nicht aus Überzeugung, sondern aus Einsicht in die Lage stützten?',
      ['Vernunftrepublikaner', 'Vernunftsrepublikaner', 'Verstandesrepublikaner'],
      '„Vernunftrepublikaner“ stützten die Republik, weil sie sie für nötig hielten. Sie unterschieden sich von überzeugten Demokraten und von erklärten Gegnern.',
    ),
  ],
  [
    'kreisdaten',
    'Die Wahlforschung wertet Ergebnisse von Wahlkreisen und Gemeinden aus, weil die Stimmzettel geheim sind. Jürgen W. Falter hat so die Wählerschaft der NSDAP untersucht.',
    mc(
      'Angenommen, Kreise mit vielen Arbeitslosen wählten die NSDAP nicht auffallend stärker. Darf man daraus sicher schließen, dass Arbeitslose sie seltener wählten?',
      'Nein, Kreisdaten sagen nicht sicher, wie sich einzelne Personengruppen verhielten.',
      [
        'Ja, denn bei so vielen Kreisen gleichen sich alle Unterschiede zwischen Personen aus.',
        'Ja, denn was für Gebiete gilt, gilt ebenso für jede Personengruppe, die dort lebt.',
        'Nein, aber nur deshalb, weil Arbeitslosenzahlen 1932 gar nicht erhoben wurden.',
      ],
      'Aus Durchschnitten für Gebiete auf Einzelne zu schließen, ist ein ökologischer Fehlschluss. Falter nutzte deshalb statistische Verfahren, um solche Zusammenhänge vorsichtig zu schätzen.',
    ),
    'wahlforschung',
  ],
  [
    'lepsius',
    'Der Soziologe M. Rainer Lepsius untersuchte 1966 das deutsche Parteiensystem vom Kaiserreich bis zur Republik. Sein Aufsatz wird bis heute in der Wahlforschung diskutiert.',
    mc(
      'Welche These vertrat M. Rainer Lepsius zum deutschen Parteiensystem?',
      'Die Parteien waren fest an Milieus gebunden und erreichten neue Gruppen schwer.',
      [
        'Die Parteien waren früh Volksparteien, deren Anhänger je nach Wirtschaftslage wechselten.',
        'Die Bindungen zerfielen schon im Kaiserreich, Weimar begann mit offenem Wählermarkt.',
        'Erst die Verhältniswahl schuf 1919 die Lager, zuvor gab es keine festen Bindungen.',
      ],
      'Nach Lepsius stabilisierten Milieus das Parteiensystem lange. Erst in der Endphase der Republik lösten sich die Bindungen, was der NSDAP als Sammlungspartei nutzte.',
    ),
    'milieu',
  ],
  [
    'splitter',
    'In den späten 1920er Jahren gab es viele kleine Parteien, die Interessen einzelner Gruppen vertraten. Zwischen 1928 und 1932 brach ihr Stimmenanteil weitgehend ein.',
    mc(
      'Wohin ging 1932 ein Großteil der Wähler bürgerlicher Klein- und Interessenparteien?',
      'Sie wechselten zur NSDAP, die sich als Sammlungsbewegung darstellte.',
      [
        'Sie wechselten meist zur DNVP, die dadurch das bürgerliche Lager neu anführte.',
        'Sie blieben mehrheitlich zu Hause, weshalb die Wahlbeteiligung deutlich sank.',
        'Sie kehrten zu DDP und DVP zurück, die ihre früheren Verluste ausglichen.',
      ],
      'Die NSDAP zog Wähler vieler bürgerlicher Parteien an, dazu Nichtwähler und Erstwähler. Die Wahlbeteiligung war im Juli 1932 sogar besonders hoch.',
    ),
    'wahlforschung',
  ],
  [
    'ursachen-parteien',
    'Parteien handeln in einem Umfeld aus Bindungen, Vorurteilen und Strategien. Ihre Entscheidungen haben Folgen für die Zusammenarbeit.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge für das Parteiensystem.',
      [
        ['Starke Bindung an ein Milieu', 'Parteien gewinnen außerhalb ihrer Stammwähler kaum hinzu'],
        ['Interessenparteien vertreten nur einzelne Gruppen', 'Das bürgerliche Lager zersplittert'],
        ['Die KPD erklärt die SPD zum Hauptfeind', 'Ein gemeinsames Vorgehen der Arbeiterparteien scheitert'],
        ['Die DNVP rückt unter Hugenberg nach rechts', 'Sie sucht das Bündnis mit den Nationalsozialisten'],
      ],
      'Fragmentierung und Lagerbildung erschwerten tragfähige Mehrheiten für die Republik.',
    ),
  ],
  [
    'reihe-1928',
    'Die Reichstagswahl 1928 gilt als Ergebnis einer vergleichsweise ruhigen Zeit. Die späteren Gewinner der Krise waren damals noch klein.',
    sort(
      'Ordne die Parteien nach ihrem Stimmenanteil 1928 (größter zuerst).',
      ['SPD', 'DNVP', 'KPD', 'NSDAP'],
      '1928: SPD 29,8 %, DNVP 14,3 %, KPD 10,6 %, NSDAP 2,6 %.',
    ),
  ],
  [
    'wahlfolge',
    'Zwischen 1920 und 1932 wurde mehrfach der Reichstag gewählt. Die Stärke der radikalen Parteien veränderte sich dabei stark.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Befunde zu den Reichstagswahlen auf den Zeitstrahl.',
      axis: { min: 1918, max: 1934, step: 1, tickStep: 4 },
      events: [
        { label: 'Erste Reichstagswahl', year: 1920, tolerance: 0 },
        { label: 'NSDAP unter drei Prozent', year: 1928, tolerance: 0 },
        { label: 'NSDAP wird zweitstärkste Partei', year: 1930, tolerance: 0 },
        { label: 'NSDAP wird stärkste Partei', year: 1932, tolerance: 0 },
      ],
      solution: '1920, 1928, 1930, 1932',
      explanation: 'Von 2,6 % (1928) über 18,3 % (1930) auf 37,3 % (Juli 1932): Der Aufstieg fällt in die Jahre der Wirtschaftskrise.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// 5 Endphase und Urteil über das Scheitern
// ---------------------------------------------------------------------------
const SCHEITERN = topic('scheitern', 'Präsidialkabinett', [
  [
    'zeitstrahl',
    'Vom Ende der letzten Regierung mit Mehrheit bis zur Ernennung Hitlers vergingen knapp drei Jahre. In dieser Zeit wechselten die Kanzler mehrfach.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Einschnitte der Endphase auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1929-10-01', max: '1933-07-01', step: 'month' },
      events: [
        { label: 'Große Koalition zerbricht', date: '1930-03-01', tolerance: 2 },
        { label: 'Hindenburg entlässt Brüning', date: '1932-05-01', tolerance: 0 },
        { label: '„Preußenschlag“', date: '1932-07-01', tolerance: 0 },
        { label: 'Hitler wird Reichskanzler', date: '1933-01-01', tolerance: 2 },
      ],
      solution: 'März 1930, Mai 1932, Juli 1932, Januar 1933',
      explanation: 'Auf den Bruch der Koalition folgten die Präsidialkabinette Brüning, Papen und Schleicher und am 30. Januar 1933 die Ernennung Hitlers.',
    }),
    'endphase',
  ],
  [
    'bruening-amtszeit',
    'Heinrich Brüning regierte ohne eigene Mehrheit und stützte sich auf den Reichspräsidenten. Die SPD duldete ihn.',
    timeline({
      mode: 'span',
      question: 'Ziehe die Kanzlerschaft Brünings auf.',
      axis: { unit: 'date', min: '1929-06-01', max: '1933-06-01', step: 'month' },
      from: '1930-03-01',
      to: '1932-05-01',
      tolerance: 1,
      solution: 'März 1930 bis Mai 1932',
      explanation: 'Brüning wurde am 30. März 1930 Kanzler und am 30. Mai 1932 von Hindenburg entlassen.',
    }),
    'endphase',
  ],
  [
    'machtzentren',
    'In der Endphase entschieden nicht nur die Organe, die die Verfassung nennt. Personen ohne entsprechendes Amt hatten großen Einfluss auf den Präsidenten.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Wer wirkt an der Macht mit?',
        year: '1932',
        boxes: [
          { id: 'kamarilla', label: 'Vertraute um|Hindenburg', row: 0, col: 0 },
          { id: 'praesident', label: 'Reichs-|präsident', row: 0, col: 1 },
          { id: 'reichswehr', label: 'Reichswehr-|führung', row: 0, col: 2 },
          { id: 'kanzler', label: 'Reichs-|kanzler', row: 1, col: 1 },
          { id: 'reichstag', label: 'Reichstag', row: 2, col: 1 },
        ],
        relations: [{ from: 'praesident', to: 'kanzler', kind: 'ernennt' }],
      },
      categories: ['Verfassungsorgan', 'informeller Einfluss'],
      answers: { kamarilla: 'informeller Einfluss', praesident: 'Verfassungsorgan', reichswehr: 'informeller Einfluss', kanzler: 'Verfassungsorgan', reichstag: 'Verfassungsorgan' },
      question: 'Trenne: Welche Stellen waren Verfassungsorgane, welche wirkten ohne eigenes Recht auf die Kanzlerwahl ein?',
      solution: 'Verfassungsorgane: Präsident, Kanzler, Reichstag; informell: Vertraute um Hindenburg, Reichswehrführung',
      explanation: 'Berater wie Oskar von Hindenburg oder Otto Meissner und die Generäle um Schleicher hatten kein Verfassungsrecht zur Kanzlerwahl, aber großen Einfluss. Man spricht von einer „Kamarilla“.',
    }),
    'kamarilla',
  ],
  [
    'ursachenarten',
    'Das Ende der Republik hatte Ursachen verschiedener Art. Manche lagen lange vorher bereit, andere ergaben sich aus der Krise oder aus Entscheidungen Einzelner.',
    classify(
      'Langfristige Struktur, Krisenfaktor oder Entscheidung einzelner Akteure?',
      ['Struktur', 'Krise ab 1929', 'Entscheidung'],
      [
        ['Weitreichende Rechte des Präsidenten in der Verfassung', 0],
        ['Demokratiefeindliche Einstellungen in Teilen der Eliten', 0],
        ['Millionen Arbeitslose und sinkende Löhne', 1],
        ['Zahlungsschwierigkeiten von Banken und Staat', 1],
        ['Hindenburg löst mehrfach den Reichstag auf', 2],
        ['Papen und andere werben für Hitler als Kanzler', 2],
      ],
      'Erst das Zusammenwirken erklärt das Ende. Besonders die Entscheidungen zeigen, dass es Spielräume gab.',
    ),
  ],
  [
    'historiker',
    'Über die Gründe des Scheiterns wird seit den 1950er Jahren gestritten. Die Schwerpunkte liegen auf Macht, Wirtschaft oder Handlungsspielräumen.',
    match(
      'Ordne jedem Historiker sinngemäß seine These zu.',
      [
        ['Karl Dietrich Bracher', 'Ein schrittweiser Machtverfall der Demokratie ging der Diktatur voraus'],
        ['Knut Borchardt', 'Brüning hatte für eine andere Wirtschaftspolitik nur wenig Spielraum'],
        ['Heinrich August Winkler', 'Hitlers Ernennung war nicht der unausweichliche Ausgang der Krise'],
        ['Hans-Ulrich Wehler', 'Mit Brünings Kanzlerschaft begann die Zerstörung der Parlamentsrepublik'],
      ],
      'Das Ende Weimars folgte allein aus der Wirtschaftskrise',
      'Bracher (1955) betont den Machtverfall, Borchardt (1979) enge Spielräume, Wehler datiert den Beginn der Zerstörung auf 1930, Winkler die Verantwortung der Handelnden.',
    ),
    'streit',
  ],
  [
    'borchardt',
    'Der Wirtschaftshistoriker Knut Borchardt löste 1979 eine Debatte aus. Es ging um die Spar- und Deflationspolitik der Regierung Brüning.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Debattensätze: Welche entlasten Brüning, welche belasten ihn?',
      source: example('Zusammengefasste Positionen aus der Brüning-Debatte'),
      categories: ['entlastet Brüning', 'belastet Brüning'],
      segments: [
        { text: 'Eine Kreditfinanzierung durch die Reichsbank war rechtlich und vertraglich stark eingeschränkt.', category: 'entlastet Brüning' },
        { text: 'Die Löhne waren im Verhältnis zur Leistung zu hoch, das begrenzte die Spielräume.', category: 'entlastet Brüning' },
        { text: 'Es gab schon damals durchdachte Pläne für staatliche Arbeitsbeschaffung.', category: 'belastet Brüning' },
        { text: 'Die Regierung nahm die Not in Kauf, um die Reparationen loszuwerden.', category: 'belastet Brüning' },
        { text: 'Die Debatte beschäftigt bis heute Wirtschaftshistoriker.' },
        { text: 'Auch im Ausland war Geld für Deutschland damals kaum zu bekommen.', category: 'entlastet Brüning' },
      ],
      solution: 'Entlastend: Reichsbankrecht, hohe Löhne, kaum Auslandskredit; belastend: Pläne für Arbeitsbeschaffung, Reparationsziel',
      explanation: 'Borchardt und Ritschl betonen Zwänge, Kritiker wie Holtfrerich oder Wehler Alternativen. Die Frage, was möglich gewesen wäre, bleibt umstritten.',
    }),
    'streit',
  ],
  [
    'art53',
    'Wer die Regierung bildet, war in der Verfassung zweifach geregelt. Ernennung und Vertrauen liefen nicht in einer Hand zusammen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass Ernennung und parlamentarisches Vertrauen zusammengehören sollten?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reiches, Art. 53 und 54 (Auszug)', 1919, 'RGBl. 1919, S. 1383'),
      statement: 'Der Präsident ernannte den Kanzler, doch dieser brauchte zum Regieren das Vertrauen des Reichstags.',
      segments: [
        { text: 'Der Reichskanzler und auf seinen Vorschlag die Reichsminister werden vom Reichspräsidenten ernannt und entlassen.', evidence: true },
        { text: 'Der Reichskanzler und die Reichsminister bedürfen zu ihrer Amtsführung des Vertrauens des Reichstags.', evidence: true },
        { text: 'Die Reichsregierung besteht aus dem Reichskanzler und den Reichsministern.' },
        { text: 'Der Reichskanzler führt den Vorsitz in der Reichsregierung […].' },
      ],
      solution: 'Art. 53 (Ernennung durch den Präsidenten) und Art. 54 (Vertrauen des Reichstags)',
      explanation: 'Nach der Verfassung musste eine ernannte Regierung zurücktreten, wenn ihr das Vertrauen entzogen wurde. Mit Auflösungen und Notverordnungen ließ sich das umgehen.',
    }),
  ],
  [
    'nov32',
    'Bei der Wahl im November 1932 erhielt die NSDAP 33,1 Prozent, im Juli 1932 waren es 37,3 Prozent gewesen. Die Wahlbeteiligung sank dabei.',
    mc(
      'Die NSDAP erhielt bei der Reichstagswahl im Juli 1932 37,3 % und im November 1932 33,1 % der Stimmen. Welche Folgerung ist gedeckt?',
      'Der Zulauf zur NSDAP war im Herbst 1932 nicht ungebrochen.',
      [
        'Die NSDAP befand sich nun dauerhaft im Niedergang und war 1933 politisch bedeutungslos.',
        'Die verlorenen Stimmen gingen nachweislich geschlossen an die Sozialdemokratie.',
        'Durch den Rückgang hatten die republiktreuen Parteien wieder eine Mehrheit.',
      ],
      'Ein Rückgang um gut vier Punkte zeigt, dass der Aufstieg nicht unaufhaltsam war. Die Partei blieb aber stärkste Kraft, und eine Mehrheit für die Republik gab es weiterhin nicht.',
    ),
    'offenheit',
  ],
  [
    'offen',
    'Manche Darstellungen lassen das Ende Weimars wie eine gerade Linie erscheinen. Ein Blick auf den Herbst 1932 und den August 1932 zeigt mehr Offenheit.',
    multi(
      'Was spricht gegen die These, die Ernennung Hitlers sei unausweichlich gewesen? Wähle alle zutreffenden Befunde.',
      ['Die NSDAP verlor im November 1932 Stimmen', 'Hindenburg lehnte Hitler als Kanzler im August 1932 ab', 'Der Präsident konnte andere Kanzler ernennen'],
      ['Die NSDAP blieb auch im November 1932 die stärkste Partei', 'Seit 1930 wurde ohne parlamentarische Mehrheit regiert'],
      'Die drei Befunde zeigen Spielräume. Die Stärke der NSDAP und das Regieren ohne Mehrheit sind zwar richtig, erklären aber die Gefährdung und widerlegen keine Zwangsläufigkeit.',
    ),
    'offenheit',
  ],
  [
    'tolerierung',
    'Die SPD gehörte den Kabinetten Brüning nicht an. Sie verhinderte aber im Reichstag, dass deren Maßnahmen aufgehoben wurden oder die Regierung stürzte.',
    mc(
      'Welche Abwägung erklärt am besten, warum die SPD Brünings harte Sparpolitik hinnahm?',
      'Sie hielt Brüning für das kleinere Übel gegenüber einer Regierung unter Einfluss der NSDAP.',
      [
        'Sie war von der Sparpolitik überzeugt und sah in ihr das beste Mittel gegen Arbeitslosigkeit.',
        'Sie erhielt dafür Ministerämter und konnte die Notverordnungen selbst mitgestalten.',
        'Sie durfte nach Art. 48 gegen Notverordnungen im Reichstag gar nicht abstimmen.',
      ],
      'Die „Tolerierung“ sollte eine weiter rechts stehende Regierung verhindern, auch um die Koalition in Preußen zu sichern. Sie kostete die SPD Rückhalt in den eigenen Reihen.',
    ),
  ],
  [
    'wirkungen',
    'Entscheidungen der Jahre 1930 bis 1932 wirkten über den Augenblick hinaus. Jede Maßnahme veränderte, was danach noch möglich war.',
    cause(
      'Verbinde jede Entscheidung mit ihrer Wirkung.',
      [
        ['Auflösung des Reichstags im Sommer 1930', 'Die NSDAP erhält bei der Wahl im September 107 Sitze'],
        ['Brüning kürzt Staatsausgaben mitten in der Krise', 'Die Nachfrage sinkt und die Not wächst'],
        ['Reichskommissar ersetzt die Regierung Preußens', 'Eine sozialdemokratisch geführte Hochburg der Republik fällt'],
        ['Konservative Berater wollen Hitler „einrahmen“', 'Er wird an der Spitze eines Kabinetts mit wenigen Nationalsozialisten Kanzler'],
      ],
      'Die Entscheidungen engten die Spielräume Schritt für Schritt ein. Die Hoffnung, Hitler kontrollieren zu können, erwies sich als falsch.',
    ),
  ],
  [
    'ablauf-regierungen',
    'Vom Frühjahr 1930 an wurde zunehmend ohne Mehrheit regiert. Die Kanzlerwechsel folgten dicht aufeinander.',
    sort(
      'Ordne die Schritte der Endphase (früheste zuerst).',
      [
        'Der Reichstag hebt eine Notverordnung Brünings auf und wird aufgelöst',
        'Nach dem Durchbruch der NSDAP tritt der neu gewählte Reichstag zusammen',
        'Brüning wird durch Papen ersetzt',
        'Schleicher übernimmt das Kanzleramt',
        'Hitler wird zum Kanzler ernannt',
      ],
      'Auflösung im Juli 1930, neuer Reichstag im Oktober 1930, Papen im Juni 1932, Schleicher im Dezember 1932, Hitler im Januar 1933.',
    ),
  ],
  [
    'hindenburg-urteil',
    'Der Reichspräsident ernannte den Kanzler. Wer die Verantwortung bewertet, fragt, welche Möglichkeiten er hatte und wie er entschied.',
    mc(
      'Befunde: Hindenburg lehnte Hitler im August 1932 ab und ernannte ihn im Januar 1933; die NSDAP hatte keine Mehrheit. Welches Sachurteil ist gedeckt?',
      'Er hatte Alternativen und entschied selbst, Hitler zum Kanzler zu ernennen.',
      [
        'Er musste Hitler ernennen, weil ohne Parlamentsmehrheit kein anderer Kanzler regieren durfte.',
        'Ihn trifft kaum Verantwortung, da die Wähler mit absoluter Mehrheit entschieden hatten.',
        'Er trägt die Verantwortung allein; Berater, Parteien und Wähler waren für den Weg belanglos.',
      ],
      'Art. 53 legte die Ernennung in seine Hand, ohne Bindung an die stärkste Partei. Berater beeinflussten ihn, die Verantwortung blieb bei ihm.',
    ),
    'kamarilla',
  ],
  [
    'negative-mehrheit',
    'Nach der Wahl vom Juli 1932 hatten NSDAP und KPD zusammen mehr als die Hälfte der Sitze. Beide wollten die bestehende Ordnung stürzen, aber gemeinsam regieren wollten sie nicht.',
    write(
      'Wie nennt man eine Parlamentsmehrheit, die gemeinsam ablehnen, aber keine gemeinsame Regierung bilden kann?',
      ['negative Mehrheit', 'eine negative Mehrheit', 'Negativmehrheit', 'negative Mehrheiten'],
      'Eine „negative Mehrheit“ konnte jede Regierung stürzen und Notverordnungen aufheben, aber keine Alternative bilden. Das machte Auflösungen und Präsidialregierungen zum Ausweg.',
    ),
  ],
  [
    'hitler-meissner',
    'Im November 1932 verhandelte der Reichspräsident erneut mit dem Führer der NSDAP über eine Regierung. Die Gespräche liefen auch schriftlich über seinen Staatssekretär.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle belegt, dass der Reichspräsident Hitler Ende November 1932 eine Regierung nach dessen Vorstellungen verweigert hatte?',
      context: 'Brief Hitlers an Staatssekretär Meissner. Der Absender stellt sein Verhalten selbst dar und will den Präsidenten als Schuldigen erscheinen lassen.',
      source: original('Adolf Hitler', 'Schreiben an Staatssekretär Meissner, 24. November 1932 (Auszug)', 1932, 'German History in Documents and Images, Dokument 4428'),
      statement: 'Zwei Monate vor der Ernennung war ein Kanzler Hitler noch abgelehnt worden.',
      segments: [
        { text: 'Indem ich Ihr Schreiben, das die Ablehnung meines Vorschlages zur Lösung der Krise durch den Herrn Reichspräsidenten enthält, zur Kenntnis nehme, muss ich abschließend noch ein paar Feststellungen treffen.', evidence: true },
        { text: 'Ich habe nicht den Versuch der Bildung einer parlamentarischen Mehrheitsregierung für aussichtslos gehalten, sondern ihn nur infolge der daran geknüpften Bedingungen als unmöglich bezeichnet.' },
        { text: 'Ich habe darauf hingewiesen, dass, wenn Bedingungen gestellt werden, diese in der Verfassung begründet sein müssen.' },
        { text: '[…] Ich habe nicht nur keine Parteidiktatur verlangt, sondern war wie im August dieses Jahres so auch jetzt bereit, mit all den anderen dafür infrage kommenden Parteien Verhandlungen zu führen, um eine Basis für eine Regierung zu schaffen.' },
        { text: '[…] Ich lehne es aber ab, in diesem Präsidialkabinett eine aufbaufähige Kraft zu sehen.' },
      ],
      solution: 'Der erste Satz: „die Ablehnung meines Vorschlages … durch den Herrn Reichspräsidenten“',
      explanation: 'Hitlers Beteuerungen dienen der Selbstdarstellung. Als Befund trägt die Ablehnung: Noch im November 1932 war seine Kanzlerschaft keine ausgemachte Sache.',
    }),
    'verhandlung',
  ],
  [
    'kanzler-profile',
    'Zwischen 1930 und 1933 ernannte Hindenburg nacheinander Kanzler mit unterschiedlichen Plänen und Stützen. Keiner der drei ersten hatte eine eigene Mehrheit.',
    match(
      'Ordne jedem Kanzler das passende Kennzeichen zu.',
      [
        ['Heinrich Brüning', 'Sparpolitik per Notverordnung, von der SPD geduldet'],
        ['Franz von Papen', 'Kabinett vieler Adliger und Vorgehen gegen die Regierung Preußens'],
        ['Kurt von Schleicher', 'General, der auch bei Gewerkschaften Rückhalt suchte'],
        ['Adolf Hitler', 'Parteiführer in einem Bündnis mit der DNVP'],
      ],
      'Sozialdemokrat an der Spitze einer Großen Koalition',
      'Die Reihe zeigt die Verengung: Von der Duldung durch das Parlament über Regieren gegen das Parlament bis zum Bündnis mit der NSDAP.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 6 NS-Herrschaft: Ideologie und Praxis (Struktur)
// ---------------------------------------------------------------------------
const HERRSCHAFT = topic('herrschaft', 'Führerstaat', [
  [
    'himmler-pfeile',
    'Im Juni 1936 wurden Führung der SS und Leitung der Polizei in einer Person verbunden. Formal blieb das Amt an das Innenministerium angebunden.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Polizei und SS',
        year: '1936',
        boxes: [
          { id: 'fuehrer', label: '„Führer“ und|Reichskanzler', row: 0, col: 1 },
          { id: 'chef', label: 'Heinrich|Himmler', row: 1, col: 1 },
          { id: 'ss', label: 'SS', row: 2, col: 0 },
          { id: 'polizei', label: 'Polizei', row: 2, col: 2 },
        ],
        relations: [
          { from: 'fuehrer', to: 'chef', kind: 'ernennt', missing: true },
          { from: 'chef', to: 'ss', kind: 'weist', missing: true },
          { from: 'chef', to: 'polizei', kind: 'weist', missing: true },
        ],
      },
      kinds: ['ernennt', 'weist'],
      question: 'Wer setzte Himmler 1936 als Chef der Deutschen Polizei ein, und wem konnte Himmler nun Weisungen geben? Ergänze die Pfeile.',
      solution: '„Führer“ ernennt Himmler; Himmler weist SS und Polizei an',
      explanation: 'Am 17. Juni 1936 wurde Himmler Chef der Deutschen Polizei. Parteiorganisation und staatliche Polizei verschmolzen unter einer Führung, was die Macht der SS stark vergrößerte.',
    }),
    'himmler',
  ],
  [
    'doppelstaat-ordnen',
    'Der Jurist Ernst Fraenkel untersuchte den NS-Staat als Zeitzeuge und veröffentlichte 1941 „The Dual State“. Er unterschied zwei Arten staatlichen Handelns, die nebeneinander bestanden.',
    classify(
      'Ordne nach Fraenkel: Handeln nach Regeln oder nach politischer Zweckmäßigkeit?',
      ['Normenstaat', 'Maßnahmenstaat'],
      [
        ['Ein Zivilgericht entscheidet einen Streit um einen Kaufvertrag nach Gesetz', 0],
        ['Ein Finanzamt berechnet Steuern nach festen Vorschriften', 0],
        ['Ein Unternehmen klagt eine offene Rechnung erfolgreich ein', 0],
        ['Die Gestapo sperrt jemanden ohne richterliche Prüfung ein', 1],
        ['Die Polizei beschlagnahmt wegen „Staatsfeindschaft“ ohne Verfahren', 1],
        ['Eine freigesprochene Person kommt direkt in „Schutzhaft“', 1],
      ],
      'Der Normenstaat sicherte Teile der Wirtschafts- und Alltagsordnung, der Maßnahmenstaat griff in allen politisch gewerteten Fällen willkürlich ein.',
    ),
    'doppelstaat',
  ],
  [
    'doppelstaat-begriff',
    'Fraenkel zufolge konnten im selben Staat Gesetze gelten und zugleich beliebig übergangen werden. Entscheidend war, ob eine Sache als politisch eingestuft wurde.',
    write(
      'Wie nennt Ernst Fraenkel den Teil des NS-Staats, der ohne Bindung an Recht nach politischen Zwecken handelt?',
      ['Maßnahmenstaat', 'der Maßnahmenstaat', 'Massnahmenstaat'],
      'Der „Maßnahmenstaat“ steht dem „Normenstaat“ gegenüber. Welcher Bereich galt, entschied letztlich der Maßnahmenstaat selbst.',
    ),
    'doppelstaat',
  ],
  [
    'partei-staat',
    'Ende 1933 legte ein Gesetz das Verhältnis von NSDAP und Staat fest. Parteiämter erhielten Zugang zur Regierung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle belegt, dass die Partei nicht nur neben dem Staat stehen, sondern ihn verkörpern sollte?',
      context: 'NS-Gesetz. Die Wortwahl ist Teil der Selbstdarstellung des Regimes.',
      source: original('Reichsregierung', 'Gesetz zur Sicherung der Einheit von Partei und Staat, §§ 1, 2 und 6 (Auszug)', 1933, 'RGBl. I 1933, S. 1016'),
      statement: 'Die Partei beansprucht, mit dem Staat untrennbar verbunden zu sein.',
      segments: [
        { text: '[…] ist die Nationalsozialistische Deutsche Arbeiterpartei die Trägerin des deutschen Staatsgedankens und mit dem Staat unlöslich verbunden.', evidence: true },
        { text: 'Sie ist eine Körperschaft des öffentlichen Rechts. […]' },
        { text: '[…] werden der Stellvertreter des Führers und der Chef des Stabes der SA. Mitglieder der Reichsregierung.' },
        { text: 'Die öffentlichen Behörden haben […] den […] Dienststellen der Partei und der SA. Amts- und Rechtshilfe zu leisten.' },
      ],
      solution: '„die Trägerin des deutschen Staatsgedankens und mit dem Staat unlöslich verbunden“',
      explanation: 'Der Satz erhebt die Partei zur Verkörperung des Staates. Die übrigen Regelungen geben ihr Stellung und Hilfe, begründen aber den Anspruch nicht.',
    }),
  ],
  [
    'fahneneid',
    'Nach dem Tod Hindenburgs im August 1934 wurden Beamte und Soldaten neu vereidigt. Ein Gesetz legte die Formeln fest.',
    source({
      mode: 'evidence',
      question: 'Analysiere das Gesetz: Welche Stellen binden Amtsträger an eine Person statt an die Verfassung?',
      source: original('Reichsregierung', 'Gesetz über die Vereidigung der Beamten und der Soldaten der Wehrmacht, §§ 1–3 (Auszug)', 1934, 'RGBl. I 1934, S. 785'),
      statement: 'Der Eid gilt Adolf Hitler persönlich.',
      segments: [
        { text: '§ 1. Die öffentlichen Beamten und die Soldaten der Wehrmacht haben beim Eintritt in den Dienst einen Diensteid zu leisten.' },
        { text: '§ 2. Der Diensteid der öffentlichen Beamten lautet: „Ich schwöre: Ich werde dem Führer des Deutschen Reiches und Volkes Adolf Hitler treu und gehorsam sein, die Gesetze beachten und meine Amtspflichten gewissenhaft erfüllen, so wahr mir Gott helfe.“', evidence: true },
        { text: 'Der Diensteid der Soldaten der Wehrmacht lautet: „Ich schwöre bei Gott diesen heiligen Eid, daß ich dem Führer des Deutschen Reiches und Volkes Adolf Hitler, dem Oberbefehlshaber der Wehrmacht unbedingten Gehorsam leisten und als tapferer Soldat bereit sein will, jederzeit für diesen Eid mein Leben einzusetzen.“', evidence: true },
        { text: '§ 3. Die im Dienst befindlichen Beamten sind unverzüglich gemäß § 2 Ziffer 1 zu vereidigen.' },
      ],
      solution: 'Beide Eidesformeln in § 2: Treue bzw. Gehorsam gegenüber Adolf Hitler',
      explanation: 'Die Eide nennen Hitler mit Namen, nicht Volk oder Verfassung. Von Soldaten wurde Gehorsam ohne Vorbehalt verlangt, was später für manche zum Gewissenskonflikt wurde.',
    }),
    'eid',
  ],
  [
    'forschung-positionen',
    'Die Forschung beschreibt Hitlers Stellung sehr verschieden. Die Begriffe stammen aus unterschiedlichen Jahrzehnten.',
    match(
      'Ordne jedem Historiker sinngemäß den passenden Gedanken zu.',
      [
        ['Eberhard Jäckel', 'Hitler bestimmte die zentralen Entscheidungen bewusst und gezielt'],
        ['Hans Mommsen', 'Hitler entschied oft zögernd und war in vielem ein „schwacher Diktator“'],
        ['Ian Kershaw', 'Viele suchten „dem Führer entgegenzuarbeiten“ und radikalisierten so'],
        ['Ernst Fraenkel', 'Rechtsordnung und Willkür bestanden im selben Staat nebeneinander'],
      ],
      'Der NS-Staat war eine reibungslose Befehlskette ohne jede Rivalität',
      'Jäckel steht für den intentionalistischen, Mommsen für den strukturalistischen Zugang. Kershaw verbindet Führermythos und Eigeninitiative.',
    ),
    'forschung',
  ],
  [
    'polykratie-wirkung',
    'Im NS-Staat überschnitten sich die Zuständigkeiten vieler Stellen. Neue Sonderbehörden traten neben die alten Ministerien.',
    cause(
      'Verbinde jede Eigenart der Herrschaft mit ihrer Wirkung.',
      [
        ['Ämter mit überschneidenden Zuständigkeiten', 'Stellen konkurrieren um die Gunst des „Führers“'],
        ['Wünsche der Führung bleiben oft unbestimmt', 'Untergebene handeln in vorauseilendem Eifer'],
        ['Hindenburg stirbt und das Amt wird nicht neu besetzt', 'Hitler vereint Regierung und Staatsspitze'],
        ['Die SA-Führung wird 1934 ermordet', 'Die SS gewinnt an Selbstständigkeit und Einfluss'],
      ],
      'Konkurrenz und Unbestimmtheit führten nicht zu Lähmung, sondern oft zu Radikalisierung.',
    ),
  ],
  [
    'machtausbau',
    'Der Aufbau der Diktatur geschah in mehreren Schritten innerhalb von rund drei Jahren. Jeder Schritt baute auf dem vorigen auf.',
    sort(
      'Ordne die Schritte des Machtausbaus (früheste zuerst).',
      [
        'Grundrechte werden nach dem Reichstagsbrand aufgehoben',
        'Die Regierung erhält das Recht, Gesetze zu erlassen',
        'Die Neubildung von Parteien wird verboten',
        'Die SA-Führung wird ermordet',
        'Hitler vereint Kanzler- und Präsidentenbefugnisse',
      ],
      'Februar 1933, März 1933, Juli 1933, Juni 1934, August 1934.',
    ),
  ],
  [
    'stationen',
    'Die Jahre nach 1933 brachten weitere Verschiebungen zugunsten Hitlers und der SS. Auch die Armeeführung wurde neu geordnet.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Herrschaftsstruktur auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-01-01', max: '1939-01-01', step: 'month' },
      events: [
        { label: 'Gesetz zur Einheit Partei und Staat', date: '1933-12-01', tolerance: 2 },
        { label: 'Reichswehr schwört auf Hitler', date: '1934-08-01', tolerance: 2 },
        { label: 'Himmler wird Polizeichef', date: '1936-06-01', tolerance: 3 },
        { label: 'Hitler übernimmt Wehrmachtführung', date: '1938-02-01', tolerance: 3 },
      ],
      solution: 'Dezember 1933, August 1934, Juni 1936, Februar 1938',
      explanation: 'Schrittweise sammelten Hitler und ihm unmittelbar unterstellte Stellen Befehlsgewalt, die vorher auf mehrere Organe verteilt war.',
    }),
    'himmler',
  ],
  [
    'ideologie-praxis',
    'Die NS-Ideologie war keine bloße Redeweise. Ihre Vorstellungen prägten Politik und Verwaltung.',
    match(
      'Ordne jeder Vorstellung die daraus folgende Praxis zu.',
      [
        ['„Lebensraum“', 'Planung und Führung eines Eroberungskriegs im Osten'],
        ['„Volksgemeinschaft“', 'Ausschluss derer, die nicht dazugehören sollten'],
        ['Führerprinzip', 'Befehle von oben ersetzen Wahlen und Abstimmungen'],
        ['Rassenantisemitismus', 'schrittweise Entrechtung der jüdischen Bevölkerung'],
      ],
      'Stärkung der Selbstverwaltung in den Ländern',
      'Die Begriffe in Anführungszeichen sind NS-Sprache. Hinter ihnen standen Ausgrenzung, Gewalt und Krieg.',
    ),
  ],
  [
    'intentionalismus',
    'In den 1960er bis 1980er Jahren stritten Historikerinnen und Historiker darüber, wie der NS-Staat Entscheidungen traf. Zwei Sichtweisen standen sich besonders gegenüber.',
    mc(
      'Worum ging es im Streit zwischen „Intentionalisten“ und „Strukturalisten“?',
      'Ob Hitlers Absichten oder die Dynamik der Apparate die Politik bestimmten.',
      [
        'Ob der NS-Staat von Hitler oder von der SS ohne Wissen Hitlers regiert wurde.',
        'Ob die Gesellschaft das Regime eher aus Überzeugung oder eher aus Angst trug.',
        'Ob der Nationalsozialismus ein Faschismus oder eine eigene Herrschaftsform war.',
      ],
      'Intentionalisten wie Jäckel betonen Hitlers Ziele, Strukturalisten wie Broszat und Mommsen Konkurrenz und Eigendynamik der Stellen. Heute verbinden viele beide Sichtweisen.',
    ),
    'forschung',
  ],
  [
    'grenze-polykratie',
    'Die These vom Ämterchaos wird in der Forschung auch kritisch gesehen. Sie erklärt manches, aber nicht alles.',
    mc(
      'Welche Grenze hat die These, der NS-Staat sei vor allem eine „Polykratie“ gewesen?',
      'Sie darf nicht übersehen, dass Hitlers Entscheidungen in Kernfragen maßgeblich blieben.',
      [
        'Sie gilt nur für die Friedensjahre, im Krieg gab es keine konkurrierenden Stellen mehr.',
        'Sie verkennt, dass Rivalitäten das Regime lähmten und jede Radikalisierung bremsten.',
        'Sie belegt, dass Hitler von den Apparaten gesteuert wurde und selbst kaum entschied.',
      ],
      'Polykratie beschreibt Konkurrenz unter Hitler, nicht Machtlosigkeit Hitlers. In zentralen Fragen wie Krieg und Verfolgung blieb seine Zustimmung entscheidend.',
    ),
    'polykratie',
  ],
  [
    'fuehrerstaat',
    'Als „Führerstaat“ bezeichnet die Forschung die Herrschaft in Deutschland ab 1933/34. Sie fragt, wie sich Aufbau und Arbeitsweise des Staates dabei veränderten.',
    multi(
      'Welche Merkmale kennzeichnen den NS-„Führerstaat“? Wähle alle zutreffenden.',
      ['Führerprinzip statt Mehrheitsentscheidung', 'Persönlicher Eid auf Hitler', 'Sonderbeauftragte neben den Ministerien'],
      ['Klar geordnete Zuständigkeiten überall', 'Eine neue Verfassung ersetzt Weimar'],
      'Die Zuständigkeiten überschnitten sich, und eine neue Verfassung gab es nie: Die von 1919 wurde ausgehöhlt. Befehlswege liefen häufig über persönliche Beauftragungen.',
    ),
  ],
  [
    'argumente',
    'Zwei Positionen prägen viele Darstellungen: Manche betonen den Willen an der Spitze, andere die Eigendynamik der Apparate. Beide lassen sich an Beispielen prüfen.',
    source({
      mode: 'text',
      question: 'Ordne die erfundenen Seminarargumente: Welche stützen eher die Sicht der „Intentionalisten“, welche die der „Strukturalisten“?',
      source: example('Argumente aus einem Seminar zur NS-Forschung'),
      categories: ['intentionalistisch', 'strukturalistisch'],
      segments: [
        { text: 'Hitler hatte Grundziele wie Krieg um „Lebensraum“ schon in den 1920er Jahren formuliert.', category: 'intentionalistisch' },
        { text: 'Die Radikalisierung entstand oft aus Rivalitäten zwischen Behörden.', category: 'strukturalistisch' },
        { text: 'Ohne seine Zustimmung geschah in Kernfragen nichts Entscheidendes.', category: 'intentionalistisch' },
        { text: 'Lokale Stellen griffen Anregungen auf und gingen weiter als befohlen.', category: 'strukturalistisch' },
        { text: 'Die Zeit von 1933 bis 1945 ist intensiv erforscht.' },
        { text: 'Viele Maßnahmen wurden ohne klaren Gesamtplan improvisiert.', category: 'strukturalistisch' },
      ],
      solution: 'Intentionalistisch: frühe Grundziele, Zustimmung Hitlers; strukturalistisch: Rivalitäten, lokale Initiative, Improvisation',
      explanation: 'Die Argumente schließen sich nicht völlig aus. Heutige Forschung verbindet oft Hitlers Ziele mit der Initiative vieler Beteiligter.',
    }),
  ],
  [
    'staatsnotwehr',
    'Ende Juni 1934 ließ Hitler die Führung der SA und weitere Gegner ermorden. Wenige Tage später beschloss die Regierung dazu ein kurzes Gesetz.',
    mc(
      'Das Gesetz vom 3. Juli 1934 lautet: „Die zur Niederschlagung hoch- und landesverräterischer Angriffe am 30. Juni, 1. und 2. Juli 1934 vollzogenen Maßnahmen sind als Staatsnotwehr rechtens.“ Welches Urteil ist gedeckt?',
      'Ein Gesetz ersetzte im Nachhinein jede gerichtliche Prüfung der Tötungen.',
      [
        'Das Gesetz regelte, wann Bürger künftig Notwehr gegen den Staat üben durften.',
        'Das Vorgehen war rechtsstaatlich, da die Regierung Gesetze selbst erlassen durfte.',
        'Das Gesetz beließ die Taten strafbar und gewährte den Tätern nur eine Begnadigung.',
      ],
      'Ohne Anklage und Urteil Getötete wurden pauschal zu Angreifern erklärt. Der Jurist Carl Schmitt rechtfertigte dies mit dem Satz „Der Führer schützt das Recht“.',
    ),
    'sa',
  ],
])

// ---------------------------------------------------------------------------
// 7 Propaganda, Medien, Zustimmung
// ---------------------------------------------------------------------------
const PROPAGANDA = topic('propaganda', 'Propaganda (Nationalsozialismus)', [
  [
    'ministerium',
    'Wenige Wochen nach der Ernennung Hitlers entstand eine neue oberste Behörde. An ihre Spitze trat Joseph Goebbels, der zugleich Propagandaleiter der NSDAP blieb.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass das neue Ministerium über die Information der Bevölkerung weit hinausgehen sollte?',
      source: original('Reichspräsident und Reichsregierung', 'Erlass vom 13. März und Verordnung vom 30. Juni 1933 über das Propagandaministerium (Auszüge)', 1933, 'RGBl. I 1933, S. 104 und S. 449'),
      statement: 'Das Ministerium sollte das Denken der gesamten Nation lenken.',
      segments: [
        { text: 'Für Zwecke der Aufklärung und Propaganda unter der Bevölkerung über die Politik der Reichsregierung und den nationalen Wiederaufbau des deutschen Vaterlandes wird ein Reichsministerium für Volksaufklärung und Propaganda errichtet.' },
        { text: 'Der Leiter dieser Behörde führt die Bezeichnung „Reichsminister für Volksaufklärung und Propaganda“.' },
        { text: 'Die einzelnen Aufgaben des Reichsministeriums für Volksaufklärung und Propaganda bestimmt der Reichskanzler.' },
        { text: 'Der Reichsminister für Volksaufklärung und Propaganda ist zuständig für alle Aufgaben der geistigen Einwirkung auf die Nation, die Werbung für Staat, Kultur und Wirtschaft, die Unterrichtung der in- und ausländischen Öffentlichkeit über sie und der Verwaltung aller diesen Zwecken dienenden Einrichtungen.', evidence: true },
      ],
      solution: '„zuständig für alle Aufgaben der geistigen Einwirkung auf die Nation“',
      explanation: 'Der Errichtungserlass spricht noch von Aufklärung über die Regierungspolitik. Die Verordnung weitet den Anspruch auf jede geistige Einwirkung aus.',
    }),
  ],
  [
    'schriftleiter',
    'Das Schriftleitergesetz wurde im Oktober 1933 beschlossen und trat 1934 in Kraft. Es regelte den Beruf der Redakteurinnen und Redakteure neu.',
    mc(
      'Welche Wirkung hatte das Schriftleitergesetz von 1933 auf die Presse?',
      'Der Zugang zum Journalismus wurde politisch und „rassisch“ kontrolliert.',
      [
        'Die Verleger entschieden nun allein, wen sie als Redakteur einstellten und was erschien.',
        'Alle Zeitungen gingen in Staatseigentum über, private Verlage wurden sofort aufgelöst.',
        'Die Presse wurde erst ab Kriegsbeginn durch eine Vorzensur jedes Artikels gelenkt.',
      ],
      'Redakteure mussten unter anderem einen „Ariernachweis“ erbringen und staatstreu sein. Rund 1300 Journalisten verloren ihre Arbeit.',
    ),
  ],
  [
    'volksempfaenger',
    'Das Regime förderte billige Radiogeräte. 1933 kam der „Volksempfänger“ auf den Markt, 1938 ein noch günstigeres Modell.',
    bars({
      question: 'Rundfunkteilnehmer (gerundet, in Millionen): Anfang 1932 rund 4, Mitte 1939 rund 12. Baue das Diagramm.',
      categories: ['1932', '1939'],
      data: [4, 12],
      yMax: 14,
      step: 2,
      yLabel: 'Millionen',
      solution: '4 Millionen, 12 Millionen',
      explanation: 'Die Zahl verdreifachte sich ungefähr. Aussagegrenze: Sie sagt nicht, wie oft Menschen Regierungsreden hörten oder ihnen glaubten.',
    }),
    'radio',
  ],
  [
    'radio-zweck',
    'Regelmäßige Radiosendungen gab es in Deutschland seit 1923. Um 1933 waren die Geräte für viele Haushalte noch teuer.',
    mc(
      'Warum war dem NS-Regime ein preiswertes Radiogerät für möglichst viele Haushalte wichtig?',
      'Der gelenkte Rundfunk sollte möglichst viele Menschen direkt erreichen.',
      [
        'Er sollte vor allem unterhalten, Politik hielt man aus dem Programm weitgehend heraus.',
        'Er sollte vor allem der Elektroindustrie aus der Krise helfen, politisch war er Nebensache.',
        'Er sollte privaten Sendern neue Hörer bringen und so die Meinungsvielfalt stärken.',
      ],
      'Der Rundfunk war gleichgeschaltet. Im Krieg wurde das Abhören ausländischer Sender verboten und mit Zuchthaus bedroht, das Weitersagen gehörter Meldungen in schweren Fällen sogar mit dem Tod.',
    ),
    'radiolenkung',
  ],
  [
    'gruende',
    'Die Zustimmung zum Regime hatte mehrere Gründe. Sie reichten von Überzeugung bis zu Vorteilen im Alltag.',
    classify(
      'Ordne jedes Beispiel dem Grund für Zustimmung zu, den es vor allem anspricht.',
      ['soziale Angebote', 'außenpolitische Erfolge', 'Propaganda und Kult'],
      [
        ['Urlaubsreisen der Organisation „Kraft durch Freude“', 0],
        ['Ehestandsdarlehen für „arische“ Paare', 0],
        ['Rückkehr des Saargebiets nach der Abstimmung 1935', 1],
        ['Einmarsch in das entmilitarisierte Rheinland 1936', 1],
        ['Inszenierte Reichsparteitage in Nürnberg', 2],
        ['Darstellung Hitlers als unfehlbarer Retter', 2],
      ],
      'Vorteile galten nur denen, die zur „Volksgemeinschaft“ zählen durften. Angebot, Erfolg und Inszenierung verstärkten sich gegenseitig.',
    ),
    'gruende',
  ],
  [
    'sopade',
    'Die Exil-SPD sammelte heimlich Berichte über die Stimmung im Reich und veröffentlichte sie in Prag und später Paris. Sie heißen „Deutschland-Berichte“.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Stimmungsnotizen: Welche zeigen Zustimmung, welche Vorbehalte?',
      source: example('Notizen im Stil von Stimmungsberichten'),
      categories: ['Zustimmung', 'Vorbehalt'],
      segments: [
        { text: 'Seit er Arbeit hat, lässt mein Nachbar nichts mehr auf die Regierung kommen.', category: 'Zustimmung' },
        { text: 'In der Schlange vor dem Laden schimpfen viele leise über die Butterknappheit.', category: 'Vorbehalt' },
        { text: 'Beim Einmarsch ins Rheinland jubelten auch Leute, die sonst skeptisch sind.', category: 'Zustimmung' },
        { text: 'Manche gehen zur Kundgebung nur, weil der Betrieb die Anwesenheit kontrolliert.', category: 'Vorbehalt' },
        { text: 'Der Bericht wurde an einem Dienstag verfasst.' },
        { text: 'Katholiken im Dorf ärgern sich über das Vorgehen gegen ihre Jugendgruppen.', category: 'Vorbehalt' },
      ],
      solution: 'Zustimmung: Arbeit, Jubel beim Rheinland; Vorbehalt: Butterknappheit, erzwungene Teilnahme, Ärger der Katholiken',
      explanation: 'Zustimmung und Unmut bestanden oft in derselben Person nebeneinander. Kritik an Einzelnem bedeutete noch keine Gegnerschaft zum Regime.',
    }),
    'sopade',
  ],
  [
    'sopade-wert',
    'Die Exil-SPD gab die „Deutschland-Berichte“ von 1934 bis 1940 heraus. Die Forschung nutzt sie häufig und prüft dabei, wie sie entstanden sind.',
    multi(
      'Was muss man bei der Auswertung der Sopade-Berichte bedenken? Wähle alle zutreffenden Punkte.',
      ['Die Verfasser waren Gegner des Regimes mit eigener Sicht', 'Die Beobachtungen sind keine Meinungsumfrage', 'Offene Äußerungen waren wegen Verfolgung riskant'],
      ['Als Berichte von Gegnern taugen sie nicht für Aussagen über Zustimmung', 'Sie erfassen alle Regionen und sozialen Schichten gleichmäßig'],
      'Stimmungsberichte zeigen Ausschnitte. Man vergleicht sie mit anderen Quellen, etwa mit den internen Lageberichten von Polizei und Sicherheitsdienst.',
    ),
    'sopade',
  ],
  [
    'forscher',
    'Wie viel Zustimmung das Regime hatte und woher sie kam, ist ein Thema der Forschung. Manche betonen materielle Vorteile, andere Bindung an die Person Hitlers.',
    match(
      'Ordne jedem Historiker sinngemäß seine Deutung zu.',
      [
        ['Götz Aly', 'Das Regime gewann Deutsche durch Vorteile, auch auf Kosten Beraubter'],
        ['Ian Kershaw', 'Der „Führermythos“ band Menschen über Unmut an Parteileuten hinweg'],
        ['Adam Tooze', 'Die Rüstung setzte dem privaten Wohlstand enge Grenzen'],
      ],
      'Zustimmung war fast nur durch Angst erzwungen, sonst gab es keine',
      'Alys These einer „Gefälligkeitsdiktatur“ (2005) wurde breit diskutiert und unter anderem von Tooze kritisiert.',
    ),
    'streit',
  ],
  [
    'aly-urteil',
    'Götz Aly vertrat 2005 die These, das Regime habe die Mehrheit vor allem durch Wohltaten gewonnen. Andere Forscher widersprachen.',
    mc(
      'Welches Sachurteil zur These der „Gefälligkeitsdiktatur“ ist am besten begründet?',
      'Vorteile erklären einen Teil der Zustimmung, aber weder Ideologie noch Terror werden damit überflüssig.',
      [
        'Vorteile erklären die Zustimmung weitgehend, Ideologie und Zwang waren dafür nur Nebensachen.',
        'Die Angebote blieben reine Versprechen und hatten für die Zustimmung keine Bedeutung.',
        'Weil viele von Vorteilen profitierten, ist ihre Zustimmung zu allen Verbrechen nachgewiesen.',
      ],
      'Ein gutes Urteil wägt mehrere Gründe ab und benennt, für wen die Angebote galten: Ausgeschlossene bezahlten oft dafür.',
    ),
    'streit',
  ],
  [
    'mittel',
    'Die Propaganda nutzte verschiedene Wege. Jeder hatte eine eigene Wirkung auf die Menschen.',
    match(
      'Ordne jedem Mittel die beabsichtigte Wirkung zu.',
      [
        ['Massenaufmarsch', 'das Gefühl, Teil einer geschlossenen Masse zu sein'],
        ['Wochenschau im Kino', 'bewegte Bilder von Erfolgen mit deutender Stimme'],
        ['Hetzplakat', 'ein vereinfachtes Feindbild, das sich einprägt'],
        ['Hitlerjugend', 'Prägung schon von Kindheit und Jugend an'],
      ],
      'sachliche Information, die ein eigenes Urteil ermöglicht',
      'Propaganda setzte auf Gefühle, Wiederholung und das Fehlen von Gegenstimmen.',
    ),
  ],
  [
    'mein-kampf-propaganda',
    'Hitler legte seine Vorstellungen von Propaganda schon in den 1920er Jahren offen. Er leitete sie aus Erfahrungen mit der Kriegspropaganda von 1914 bis 1918 ab.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen verlangen, dass sich Propaganda auf wenige Inhalte beschränkt?',
      context: 'Aus Hitlers Programmschrift, die Judenhass und Eroberungskrieg propagiert. Die Verachtung der Angesprochenen gehört zum Text und wird nicht übernommen, sondern untersucht.',
      source: original('Adolf Hitler', '„Mein Kampf“, Abschnitt über Propaganda (Auszüge)', 1925, 'Band 1, S. 189–190 (Kritische Edition, Institut für Zeitgeschichte)'),
      statement: 'Propaganda soll nur wenige Punkte bringen und bei ihnen bleiben.',
      segments: [
        { text: 'Jede Propaganda hat volkstümlich zu sein und ihr geistiges Niveau zu richten nach der Aufnahmefähigkeit des Beschränktesten unter denen, an die sie sich zu richten gedenkt.' },
        { text: 'Damit wird ihre rein geistige Höhe um so tiefer zu stellen sein, je größer die zu erfassende Masse der Menschen sein soll.' },
        { text: '[…] Die Aufnahmefähigkeit der großen Masse ist eine nur sehr beschränkte, das Verständnis klein, dafür jedoch die Vergeßlichkeit groß.' },
        { text: 'Aus diesen Tatsachen heraus hat sich jede wirkungsvolle Propaganda auf nur sehr wenige Punkte zu beschränken und diese schlagwortartig solange zu verwerten, bis auch der Letzte unter einem solchen Worte das Gewollte sich bestimmt vorzustellen vermag.', evidence: true },
        { text: 'Sowie man diesen Grundsatz opfert und vielseitig werden will, wird man die Wirkung zum Zerflattern bringen, da die Menge den gebotenen Stoff weder zu verdauen noch zu behalten vermag.', evidence: true },
      ],
      solution: 'Die Beschränkung auf wenige Punkte und die Warnung, vielseitig werden zu wollen',
      explanation: 'Eine Stelle formuliert die Regel, die folgende warnt vor dem Gegenteil. Die übrigen Sätze handeln vom Niveau und von den Annahmen über die Angesprochenen. Ob Propaganda bei allen so wirkte, belegt der Text nicht.',
    }),
  ],
  [
    'olympia',
    'Die Spiele von 1936 waren 1931 noch an die Weimarer Republik vergeben worden. Nach 1933 wurde im Ausland über einen Boykott gestritten.',
    mc(
      'Welches Ziel verfolgte das Regime mit der Inszenierung der Spiele von 1936 vor allem?',
      'Es wollte ein friedliches und weltoffenes Bild von Deutschland vermitteln.',
      [
        'Es wollte vor allem die eigene Bevölkerung auf einen Krieg gegen die Gastnationen einstimmen.',
        'Es wollte vor allem durch Einnahmen aus dem Fremdenverkehr die Wirtschaftskrise beenden.',
        'Es wollte Deutschlands Austritt aus dem Völkerbund vor der Weltöffentlichkeit ankündigen.',
      ],
      'Während der Spiele wurden manche antisemitischen Schilder entfernt. Verfolgung und Aufrüstung gingen dabei weiter.',
    ),
  ],
  [
    'kdf',
    'Die Deutsche Arbeitsfront ersetzte die zerschlagenen Gewerkschaften. Sie organisierte auch Freizeit und Reisen.',
    write(
      'Wie hieß die 1933 gegründete NS-Organisation für Freizeit und Reisen? (Name oder Kürzel)',
      ['Kraft durch Freude', 'KdF', 'NS-Gemeinschaft Kraft durch Freude', 'NSG Kraft durch Freude'],
      '„Kraft durch Freude“ sollte Arbeiter an das Regime binden und zugleich die Leistungsfähigkeit erhalten. Viele versprochene Güter blieben für die meisten unerreichbar.',
    ),
    'gruende',
  ],
  [
    'ablauf',
    'Die Lenkung der Öffentlichkeit und die Werbung um Zustimmung entwickelten sich Schritt für Schritt. Manche Maßnahmen gehören in die Anfangszeit, andere in die Jahre der Selbstdarstellung oder des Krieges.',
    sort(
      'Ordne die Ereignisse (früheste zuerst).',
      [
        'Ein eigenes Propagandaministerium wird eingerichtet',
        'Die Organisation „Kraft durch Freude“ wird gegründet',
        'Die Olympischen Spiele finden in Berlin statt',
        'Das Hören ausländischer Sender wird verboten',
      ],
      'März 1933, November 1933, August 1936, September 1939.',
    ),
    'gruende',
  ],
  [
    'ursache-wirkung',
    'Zustimmung entstand auch dort, wo Alternativen unsichtbar gemacht wurden. Kontrolle und Werbung wirkten zusammen.',
    cause(
      'Verbinde jede Maßnahme mit ihrer Wirkung.',
      [
        ['Gegnerische Zeitungen werden verboten', 'Kritische Gegenstimmen verschwinden aus dem Handel'],
        ['Rüstungsaufträge und Wehrpflicht', 'Die Arbeitslosenzahlen sinken deutlich'],
        ['Reden werden in Betrieben übertragen', 'Man kann sich dem Zuhören schwer entziehen'],
        ['Jubelbilder werden gezielt ausgewählt', 'Es entsteht der Eindruck einmütiger Zustimmung'],
      ],
      'Der Eindruck der Einmütigkeit war selbst ein Mittel der Herrschaft.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 8 Merkmale der NS-Diktatur
// ---------------------------------------------------------------------------
const MERKMALE = topic('merkmale', 'Totalitarismus', [
  [
    'sechs-merkmale',
    'Carl J. Friedrich und Zbigniew Brzeziński beschrieben 1956 totalitäre Herrschaft mit sechs Kennzeichen. Ein Modell muss am Einzelfall geprüft werden.',
    mc(
      'Das Modell nennt Ideologie, Einheitspartei, Terror, Medien- und Waffenmonopol und zentrale Wirtschaftslenkung. Welches Merkmal passt auf den NS-Staat nur eingeschränkt?',
      'Die zentrale Wirtschaftslenkung, denn Privateigentum und Unternehmen blieben bestehen.',
      [
        'Das Medienmonopol, denn private Zeitungen durften weiterhin unabhängig berichten.',
        'Die Einheitspartei, denn neben der NSDAP blieben bürgerliche Parteien zugelassen.',
        'Die offizielle Ideologie, denn das Regime verzichtete auf eine verbindliche Lehre.',
      ],
      'Der NS-Staat lenkte die Wirtschaft stark, etwa durch Vierjahresplan und Kontingente, enteignete aber nicht allgemein. Juden wurden dagegen gezielt beraubt.',
    ),
    'modell',
  ],
  [
    'modell-grenze',
    'Ein Modell hebt Gemeinsamkeiten hervor und lässt anderes weg. In der Forschung wurde das Totalitarismusmodell auch kritisiert.',
    mc(
      'Welche Kritik an einem starren Totalitarismusmodell ist sachlich begründet?',
      'Es kann innere Konflikte und Veränderungen einer Herrschaft schlecht erfassen.',
      [
        'Es erfasst Terror und Ideologie nicht und taugt deshalb nicht für einen Vergleich.',
        'Es beweist, dass alle Diktaturen dieselben Ziele verfolgen und gleiche Verbrechen begehen.',
        'Es ist seit 1990 widerlegt und wird in der Forschung deshalb nicht mehr verwendet.',
      ],
      'Kritiker wie Peter Graf Kielmansegg bemängelten die starre Merkmalsliste. Für den NS-Staat zeigen etwa Konkurrenz der Ämter und Spielräume im Alltag Grenzen.',
    ),
    'modell',
  ],
  [
    'linz',
    'Juan J. Linz unterschied zwei Grundformen nichtdemokratischer Herrschaft. Er fragte nach Vielfalt, Weltanschauung und Mobilisierung.',
    classify(
      'Ordne nach Linz: Welche Befunde sprechen für ein autoritäres, welche für ein totalitäres Regime?',
      ['autoritär', 'totalitär'],
      [
        ['Kirche, Adel und Militär behalten begrenzt eigenen Einfluss', 0],
        ['Die Führung stützt sich eher auf Haltungen als auf eine Lehre', 0],
        ['Die Bevölkerung soll vor allem ruhig bleiben und gehorchen', 0],
        ['Eine ausgearbeitete Weltanschauung beansprucht alle Bereiche', 1],
        ['Massenorganisationen mobilisieren dauerhaft zum Mitmachen', 1],
        ['Eigenständige Verbände werden aufgelöst oder übernommen', 1],
      ],
      'Autoritäre Regime dulden begrenzten Pluralismus und mobilisieren wenig. Totalitäre Regime wollen den ganzen Menschen erfassen.',
    ),
    'modell',
  ],
  [
    'gleich-bereiche',
    'Die Ausrichtung auf die NSDAP traf unterschiedliche Bereiche. Die Mittel reichten von Gesetzen bis zu Gewalt.',
    match(
      'Ordne jedem Bereich die passende Maßnahme zu.',
      [
        ['Länder', 'Reichsstatthalter und später Ende der eigenen Länderhoheit'],
        ['Gewerkschaften', 'Besetzung der Häuser und Ersatz durch die „Deutsche Arbeitsfront“'],
        ['Parteien', 'Verbote, erzwungene Selbstauflösung und Verbot neuer Gründungen'],
        ['Jugend', 'Vorrang und später Pflicht der „Hitlerjugend“'],
      ],
      'Verstaatlichung aller Industriebetriebe ohne Entschädigung',
      'Kirchen und Wehrmacht behielten länger eine gewisse Eigenständigkeit. Die Gleichschaltung war daher nicht in allen Bereichen gleich vollständig.',
    ),
    'bereiche',
  ],
  [
    'ablauf-gleich',
    'Die Ausschaltung eigenständiger Kräfte folgte 1933 und 1934 dicht aufeinander. Länder, Verbände und Parteien waren nacheinander betroffen.',
    sort(
      'Ordne die Schritte (früheste zuerst).',
      [
        'Erstes Gesetz zur Gleichschaltung der Länder',
        'Besetzung der Gewerkschaftshäuser',
        'Gesetz gegen die Neubildung von Parteien',
        'Gesetz über den Neuaufbau des Reiches',
      ],
      '31. März 1933, 2. Mai 1933, 14. Juli 1933, 30. Januar 1934.',
    ),
  ],
  [
    'parteiengesetz',
    'Im Sommer 1933 bestanden die meisten Parteien nicht mehr. Ein Gesetz machte diesen Zustand auch für die Zukunft verbindlich.',
    source({
      mode: 'evidence',
      question: 'Analysiere das Gesetz: Welche Stellen sichern das Monopol der NSDAP rechtlich und mit Strafdrohung ab?',
      source: original('Reichsregierung', 'Gesetz gegen die Neubildung von Parteien (vollständig)', 1933, 'RGBl. I 1933, S. 479'),
      statement: 'Jede andere Partei war verboten, und wer eine gründete oder fortführte, wurde bestraft.',
      segments: [
        { text: 'Die Reichsregierung hat das folgende Gesetz beschlossen, das hiermit verkündet wird:' },
        { text: '§ 1. In Deutschland besteht als einzige politische Partei die Nationalsozialistische Deutsche Arbeiterpartei.', evidence: true },
        { text: '§ 2. Wer es unternimmt, den organisatorischen Zusammenhalt einer anderen politischen Partei aufrechtzuerhalten oder eine neue politische Partei zu bilden, wird, sofern nicht die Tat nach anderen Vorschriften mit einer höheren Strafe bedroht ist, mit Zuchthaus bis zu drei Jahren oder mit Gefängnis von sechs Monaten bis zu drei Jahren bestraft.', evidence: true },
        { text: 'Berlin, den 14. Juli 1933.' },
      ],
      solution: '§ 1 (einzige Partei) und § 2 (Strafen für Fortführung oder Neugründung)',
      explanation: '§ 1 stellt das Monopol fest, § 2 sichert es mit Zuchthaus oder Gefängnis. Das Gesetz schloss damit jeden legalen Parteienwettbewerb aus.',
    }),
  ],
  [
    'verfassungswirkung',
    'Ein Vergleich mit der Verfassung von 1919 zeigt, welche Sicherungen ausfielen. Die Verfassung wurde nie förmlich aufgehoben.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Sicherungen der Verfassung',
        year: 'nach 1934',
        boxes: [
          { id: 'reichstag', label: 'Reichstag als|Gesetzgeber', row: 0, col: 0 },
          { id: 'reichsrat', label: 'Reichsrat,|Länder-|kammer', row: 0, col: 1 },
          { id: 'rechte', label: 'Grundrechte', row: 0, col: 2 },
          { id: 'fuehrer', label: '„Führer“', row: 1, col: 0 },
          { id: 'gestapo', label: 'Geheime|Staatspolizei', row: 1, col: 1 },
          { id: 'kz', label: 'Lager (KZ)', row: 1, col: 2 },
        ],
        relations: [],
      },
      categories: ['entmachtet oder beseitigt', 'Träger der Diktatur'],
      answers: { reichstag: 'entmachtet oder beseitigt', reichsrat: 'entmachtet oder beseitigt', rechte: 'entmachtet oder beseitigt', fuehrer: 'Träger der Diktatur', gestapo: 'Träger der Diktatur', kz: 'Träger der Diktatur' },
      question: 'Trenne: Was verlor seine Wirkung, was stützte die neue Herrschaft?',
      solution: 'Entmachtet: Reichstag, Reichsrat, Grundrechte; Träger: „Führer“, Gestapo, Konzentrationslager',
      explanation: 'Der Reichstag trat nur noch zur Zustimmung zusammen, der Reichsrat wurde 1934 aufgelöst, die Grundrechte waren seit Februar 1933 außer Kraft.',
    }),
  ],
  [
    'fuehrerprinzip',
    'In Verbänden, Betrieben und Behörden sollte nicht mehr abgestimmt werden. Die Verantwortung wurde nach oben gedacht, der Befehl nach unten.',
    write(
      'Wie heißt der Grundsatz, nach dem Leiter ernannt werden und allein entscheiden, ohne von unten gewählt zu sein?',
      ['Führerprinzip', 'das Führerprinzip', '„Führerprinzip“', 'Führergrundsatz'],
      'Das „Führerprinzip“ stand gegen Wahl, Mehrheitsentscheidung und Kontrolle von unten. Es galt in Partei, Staat und vielen Organisationen.',
    ),
  ],
  [
    'monopole',
    'Totalitäre Herrschaft beansprucht Monopole. Jedes Monopol nimmt den Menschen eine Möglichkeit, sich zu entziehen oder zu widersprechen.',
    cause(
      'Verbinde jedes Monopol mit seiner Folge.',
      [
        ['Nur eine Partei ist erlaubt', 'Wahlen bieten keine Auswahl mehr'],
        ['Die Medien werden gelenkt', 'Gegenargumente erreichen kaum Öffentlichkeit'],
        ['Polizei und SS handeln ohne Richter', 'Betroffene können sich nicht rechtlich wehren'],
        ['Verbände sind gleichgeschaltet', 'Treffen außerhalb der NS-Aufsicht werden schwer'],
      ],
      'Zusammen sollten die Monopole Widerspruch schon im Ansatz verhindern.',
    ),
  ],
  [
    'vergleich-diktaturen',
    'Die Diktaturen des 20. Jahrhunderts werden in Forschung und Öffentlichkeit immer wieder nebeneinandergestellt. Über den Sinn solcher Gegenüberstellungen wurde auch heftig gestritten.',
    mc(
      'Darf man die NS-Herrschaft mit dem Stalinismus vergleichen? Wähle das am besten begründete Urteil.',
      'Ja, ein Vergleich zeigt Gemeinsamkeiten und Unterschiede und setzt beide nicht gleich.',
      [
        'Nein, wer zwei Diktaturen vergleicht, erklärt sie damit zwangsläufig für gleichartig.',
        'Ja, weil beide dieselben Ziele verfolgten und ihre Verbrechen deshalb austauschbar sind.',
        'Nein, denn Mittel wie Terror und Propaganda sind von Land zu Land dafür zu verschieden.',
      ],
      'Vergleichen heißt, nach gleichen Kriterien zu prüfen, worin sich Herrschaften ähneln und worin nicht. Das Ergebnis kann gerade tiefe Unterschiede sichtbar machen, etwa bei Ideologie und Zielen der Gewalt.',
    ),
  ],
  [
    'kennzeichen-ns',
    'Ein begründetes Urteil prüft Merkmale am Einzelfall. Nicht jedes Merkmal war im NS-Staat von Anfang an gleich ausgeprägt.',
    multi(
      'Welche Befunde stützen das Urteil, die NS-Herrschaft habe einen totalen Anspruch erhoben? Wähle alle zutreffenden.',
      ['Erfassung der Jugend in staatlich gelenkten Verbänden', 'Verfolgung von Menschen wegen Herkunft oder Lebensweise', 'Eingriffe in Beruf, Freizeit und Familie'],
      ['Betriebe bleiben überwiegend in privatem Eigentum', 'Kirchen halten weiterhin Gottesdienste ab'],
      'Der Anspruch reichte ins Private. Privateigentum und Gottesdienste gab es zwar, sie belegen aber eher Grenzen als einen totalen Anspruch.',
    ),
  ],
  [
    'resistenz-grenze',
    'Martin Broszat verwendete den Begriff „Resistenz“ in einem Forschungsprojekt über Bayern in der NS-Zeit. Er lehnte sich damit an die Sprache von Medizin und Biologie an.',
    mc(
      'Was zeigt „Resistenz“ im Sinne Broszats über den totalen Anspruch des Regimes?',
      'Der Anspruch wurde nicht überall durchgesetzt, etwa in festen Milieus.',
      [
        'Wer sich im Alltag entzog, wollte damit stets den Sturz des Regimes herbeiführen.',
        'Der totale Anspruch bestand nur in Reden, in den Alltag griff das Regime kaum ein.',
        'Feste Milieus waren immun und erfüllten keine Forderungen des Regimes.',
      ],
      '„Resistenz“ reicht vom Festhalten an Bräuchen bis zur Verweigerung. Sie ist von aktivem Widerstand zu unterscheiden.',
    ),
  ],
  [
    'hj-gesetz',
    'Die Jugendorganisation der NSDAP wuchs nach 1933 stark, weil andere Verbände verboten oder eingegliedert wurden. 1936 erhielt sie eine gesetzliche Stellung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen ordnen an, wo die gesamte Jugend erfasst und in welchem Geist sie erzogen wird?',
      source: original('Reichsregierung', 'Gesetz über die Hitlerjugend, Vorspruch, §§ 1 und 2', 1936, 'RGBl. I 1936, S. 993'),
      statement: 'Die gesamte Jugend sollte in der Hitlerjugend erfasst und weltanschaulich erzogen werden.',
      segments: [
        { text: 'Von der Jugend hängt die Zukunft des Deutschen Volkes ab.' },
        { text: 'Die gesamte deutsche Jugend muß deshalb auf ihre künftigen Pflichten vorbereitet werden.' },
        { text: '§ 1. Die gesamte deutsche Jugend innerhalb des Reichsgebietes ist in der Hitlerjugend zusammengefaßt.', evidence: true },
        { text: '§ 2. Die gesamte deutsche Jugend ist außer in Elternhaus und Schule in der Hitlerjugend körperlich, geistig und sittlich im Geiste des Nationalsozialismus zum Dienst am Volk und zur Volksgemeinschaft zu erziehen.', evidence: true },
      ],
      solution: '§ 1 (die gesamte Jugend) und § 2 (körperlich, geistig und sittlich im Geiste des Nationalsozialismus)',
      explanation: 'Der Vorspruch begründet das Gesetz allgemein. Erst die §§ 1 und 2 erheben den Anspruch auf alle Jugendlichen und auf ihre Gesinnung.',
    }),
  ],
  [
    'vergleich-weimar',
    'Die Weimarer Verfassung sicherte Rechte, die vor staatlichem Zugriff schützen sollten. Nach 1933 wurden sie auf verschiedene Weise ausgehebelt.',
    match(
      'Ordne jedem Grundrecht von 1919 den Eingriff zu, der es im NS-Staat aushöhlte.',
      [
        ['Freiheit der Person', '„Schutzhaft“ ohne Prüfung durch einen Richter'],
        ['Briefgeheimnis', 'Öffnen der Post und Abhören von Telefonen'],
        ['Versammlungsfreiheit', 'Treffen nur mit Billigung von Partei und Polizei'],
        ['Meinungsfreiheit', 'Gefängnis für abfällige Äußerungen über die Führung'],
      ],
      'Einführung der allgemeinen Wehrpflicht',
      'Die Reichstagsbrandverordnung setzte diese Grundrechte seit Februar 1933 außer Kraft. Die Wehrpflicht berührt keines der vier Rechte in diesem Sinn.',
    ),
  ],
  [
    'anspruch-grenze',
    'Ein Herrschaftsanspruch und seine Durchsetzung sind zweierlei. Berichte aus dem Alltag zeigen beides.',
    classify(
      'Zeigt der Befund den Anspruch des Regimes oder eine Grenze seiner Durchsetzung?',
      ['Anspruch', 'Grenze der Durchsetzung'],
      [
        ['Ein Gesetz erklärt die Hitlerjugend zur Staatsjugend', 0],
        ['Parteileute sollen in jedem Wohnblock die Haltung beobachten', 0],
        ['Die „Deutsche Arbeitsfront“ will auch die Freizeit gestalten', 0],
        ['Ein Dorf hält trotz Verbots an seiner Prozession fest', 1],
        ['Jugendliche treffen sich heimlich außerhalb der Hitlerjugend', 1],
        ['Eltern protestieren, bis Schulkreuze wieder hängen', 1],
      ],
      'Der Anspruch war umfassend, die Wirkung nicht lückenlos. Ein Beispiel für die Grenze ist der Protest gegen die Entfernung der Schulkreuze in Oldenburg 1936.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 9 Widerstand und ethische Verantwortung
// ---------------------------------------------------------------------------
const WIDERSTAND = topic('widerstand', 'Widerstand gegen den Nationalsozialismus', [
  [
    'gruppen-ziele',
    'Widerstand kam aus sehr verschiedenen Richtungen. Die Gruppen unterschieden sich in Überzeugungen, Mitteln und Plänen für die Zukunft.',
    match(
      'Ordne jeder Person oder Gruppe ihr Vorgehen zu.',
      [
        ['Weiße Rose', 'Flugblätter, die zum Widerstand gegen den Krieg aufrufen'],
        ['Georg Elser', 'selbst gebauter Sprengsatz gegen die Führung 1939'],
        ['Kreisauer Kreis', 'Pläne für eine Ordnung nach dem Ende der Diktatur'],
        ['Kreis um Stauffenberg', 'Attentat und Umsturzplan mit Hilfe des Militärs'],
      ],
      'Aufruf der verbotenen Gewerkschaften zum Generalstreik 1944',
      'Die Wege reichten vom Wort bis zum Attentat. Gemeinsam war die Bereitschaft, ein hohes persönliches Risiko zu tragen.',
    ),
  ],
  [
    'elser-motiv',
    'Der Schreiner Georg Elser handelte 1939 allein. In den Vernehmungen nannte er seine Beweggründe.',
    multi(
      'Welche Motive nannte Elser laut Vernehmungsprotokoll? Wähle alle zutreffenden.',
      ['Die Lage der Arbeiterschaft verbessern', 'Einen Krieg verhindern'],
      ['Sich für eine eigene Haft in einem Lager rächen', 'Der KPD im Auftrag Moskaus zur Macht verhelfen', 'Die Monarchie wieder errichten'],
      'Elser erkannte früh die Kriegsgefahr. Sein Anschlag am 8. November 1939 verfehlte Hitler, der den Saal früher verlassen hatte.',
    ),
    'elser',
  ],
  [
    'elser-urteil',
    'Bei dem Anschlag im Münchner Bürgerbräukeller starben auch Unbeteiligte. Über die Bewertung wurde später gestritten.',
    mc(
      'Welches Urteil über Elsers Tat ist differenziert begründet?',
      'Das Ziel, Krieg zu verhindern, wiegt schwer, die Opfer Unbeteiligter müssen dennoch mitbedacht werden.',
      [
        'Die Tat war grundlos, denn die Verbrechen des Krieges waren 1939 noch nicht begangen.',
        'Die Tat ist allein am Ausgang zu messen: Ohne Erfolg fehlt jede Rechtfertigung.',
        'Die Absicht, Krieg zu verhindern, rechtfertigt jedes Mittel, Unbeteiligte zählen nicht.',
      ],
      'Ein ethisches Urteil wägt Ziel, Mittel, Erfolgsaussicht und Folgen ab. Erfolg allein entscheidet nicht über die Berechtigung.',
    ),
    'elser',
  ],
  [
    'flugblatt',
    'Die Gruppe um Hans und Sophie Scholl verteilte 1942 und 1943 Flugblätter. Das fünfte trug die Überschrift „Aufruf an alle Deutsche!“.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen entwerfen die Ordnung, die die Gruppe für die Zeit nach der Diktatur fordert?',
      source: original('Weiße Rose', 'Fünftes Flugblatt „Aufruf an alle Deutsche!“ (Auszüge)', 1943, 'Weiße Rose Stiftung'),
      statement: 'Die Gruppe entwirft ein Bild vom künftigen Deutschland und Europa.',
      segments: [
        { text: 'Hitler kann den Krieg nicht gewinnen, nur noch verlängern!' },
        { text: 'Seine und seiner Helfer Schuld hat jedes Maß unendlich überschritten.' },
        { text: 'Die gerechte Strafe rückt näher und näher!' },
        { text: '[…] Nur in großzügiger Zusammenarbeit der europäischen Völker kann der Boden geschaffen werden, auf welchem ein neuer Aufbau möglich sein wird.', evidence: true },
        { text: '[…] Das kommende Deutschland kann nur föderalistisch sein.', evidence: true },
        { text: '[…] Freiheit der Rede, Freiheit des Bekenntnisses, Schutz des einzelnen Bürgers vor der Willkür verbrecherischer Gewaltstaaten, das sind die Grundlagen des neuen Europa.', evidence: true },
      ],
      solution: 'Zusammenarbeit der Völker, föderalistisches Deutschland, Freiheitsrechte und Schutz vor Willkür',
      explanation: 'Die ersten Sätze beurteilen Krieg und Schuld. Erst die folgenden beschreiben, was an die Stelle der Diktatur treten soll.',
    }),
  ],
  [
    'formen',
    'Verhalten gegenüber dem Regime reichte von Anpassung bis zum Umsturzversuch. Die Forschung unterscheidet Stufen.',
    classify(
      'Ordne: Verweigerung im Alltag, offener Protest oder Vorbereitung eines Umsturzes?',
      ['Verweigerung', 'Protest', 'Umsturz'],
      [
        ['Den Hitlergruß im Alltag nicht verwenden', 0],
        ['Weiter bei einem jüdischen Geschäft einkaufen', 0],
        ['Ein Bischof verurteilt die Krankenmorde in einer Predigt', 1],
        ['Flugblätter rufen zum Widerstand auf', 1],
        ['Offiziere planen, die Staatsführung zu verhaften', 2],
        ['Eine Bombe wird im Führerhauptquartier gezündet', 2],
      ],
      'Auch kleine Schritte konnten gefährlich sein. Die Stufen beschreiben Reichweite und Ziel, nicht den Wert eines Menschen.',
    ),
  ],
  [
    'galen',
    'Der Bischof von Münster, Clemens August Graf von Galen, predigte 1941 öffentlich gegen die Ermordung kranker und behinderter Menschen. Er berief sich dabei auf Gebote und Strafrecht.',
    mc(
      'Warum war Galens Predigt vom August 1941 für das Regime besonders heikel?',
      'Sie machte ein geheimes Verbrechen öffentlich und wurde weit verbreitet.',
      [
        'Sie rief die Katholiken offen zum gewaltsamen Sturz der Regierung auf.',
        'Sie wandte sich gegen den Krieg selbst und gefährdete so die Wehrbereitschaft.',
        'Sie machte als erste kirchliche Stimme die Judenverfolgung zum Hauptthema.',
      ],
      'Die zentrale „Aktion T4“ wurde kurz darauf eingestellt. Das Morden an Kranken ging jedoch in anderen Formen weiter.',
    ),
  ],
  [
    'flugblatt-sechs',
    'Nach der Niederlage von Stalingrad richtete sich die Weiße Rose im Februar 1943 an die Studierenden. Den Entwurf verfasste Kurt Huber.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen benennen, welche Freiheiten den Menschen im Staat genommen wurden?',
      context: 'Aufruf an Kommilitoninnen und Kommilitonen der Universität München.',
      source: original('Weiße Rose (Kurt Huber)', 'Sechstes Flugblatt (Auszüge)', 1943, 'Weiße Rose Stiftung'),
      statement: 'Die Weiße Rose klagt den Entzug bestimmter Freiheiten an.',
      segments: [
        { text: 'Erschüttert steht unser Volk vor dem Untergang der Männer von Stalingrad.' },
        { text: 'Der Tag der Abrechnung ist gekommen, der Abrechnung unserer deutschen Jugend mit der verabscheuungswürdigsten Tyrannis, die unser Volk je erduldet hat.' },
        { text: 'Im Namen der ganzen deutschen Jugend fordern wir von dem Staat Adolf Hitlers die persönliche Freiheit, das kostbarste Gut des Deutschen zurück, um das er uns in der erbärmlichsten Weise betrogen hat.', evidence: true },
        { text: 'In einem Staat rücksichtsloser Knebelung jeder freien Meinungsäußerung sind wir aufgewachsen.', evidence: true },
        { text: 'Es gibt für uns nur eine Parole: Kampf gegen die Partei!' },
      ],
      solution: 'Die Forderung nach persönlicher Freiheit und die Anklage der Knebelung freier Meinung',
      explanation: 'Persönliche Freiheit und freie Meinungsäußerung werden beim Namen genannt. Die übrigen Sätze nennen Anlass, Abrechnung und Aufruf.',
    }),
  ],
  [
    'juli-ablauf',
    'Widerstand gab es während der gesamten Diktatur. Einige bekannte Ereignisse liegen Jahre auseinander.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse des Widerstands auf den Zeitstrahl.',
      axis: { min: 1933, max: 1945, step: 1, tickStep: 2 },
      events: [
        { label: 'Barmer Theologische Erklärung', year: 1934, tolerance: 0 },
        { label: 'Elsers Anschlag in München', year: 1939, tolerance: 0 },
        { label: 'Galens Predigt gegen Krankenmorde', year: 1941, tolerance: 0 },
        { label: 'Stauffenbergs Attentat', year: 1944, tolerance: 0 },
      ],
      solution: '1934, 1939, 1941, 1944',
      explanation: 'Die Beispiele zeigen kirchlichen, persönlichen und militärisch-politischen Widerstand in verschiedenen Phasen.',
    }),
  ],
  [
    'ethik-kriterien',
    'Wer fragt, ob Widerstand mit Gewalt berechtigt war, braucht Maßstäbe. Die ethische Debatte kennt mehrere Prüfsteine.',
    match(
      'Ordne jedem Prüfstein die passende Frage zu.',
      [
        ['Ziel', 'Soll schweres Unrecht beendet oder verhindert werden?'],
        ['letztes Mittel', 'Sind friedliche oder rechtliche Wege ausgeschöpft oder versperrt?'],
        ['Verhältnis', 'Steht der mögliche Schaden in einem vertretbaren Maß zum Nutzen?'],
        ['Erfolgsaussicht', 'Besteht eine reale Möglichkeit, etwas zu bewirken?'],
      ],
      'Hat die Tat im Rückblick tatsächlich Erfolg gehabt?',
      'Die Prüfsteine ersetzen keine Entscheidung, helfen aber beim begründeten Urteil. Sie werden bis heute diskutiert, etwa zum Widerstandsrecht in Art. 20 Abs. 4 GG.',
    ),
  ],
  [
    'gg20',
    'Die Bundesrepublik nahm 1968 ein Recht zum Widerstand in das Grundgesetz auf. Es gehört zu den Lehren, die aus der Diktatur gezogen wurden.',
    classify(
      'Art. 20 Abs. 4 GG: „Gegen jeden, der es unternimmt, diese Ordnung zu beseitigen, haben alle Deutschen das Recht zum Widerstand, wenn andere Abhilfe nicht möglich ist.“ Greift das Recht?',
      ['greift', 'greift nicht'],
      [
        ['Putschisten besetzen Parlament und Gerichte, keine Behörde schreitet ein', 0],
        ['Eine Regierung schafft alle Wahlen ab und entmachtet die Justiz', 0],
        ['Ein umstrittenes Gesetz kann noch vor Gericht geprüft werden', 1],
        ['Eine Initiative ist mit dem Bau einer Straße unzufrieden', 1],
        ['Eine Partei will ihre Wahlniederlage nicht hinnehmen', 1],
      ],
      'Das Recht ist letztes Mittel: Es setzt einen Angriff auf die verfassungsmäßige Ordnung voraus und dass andere Abhilfe fehlt.',
    ),
  ],
  [
    'deutungsstreit',
    'Was als Widerstand zählt, wird in der Forschung unterschiedlich weit gefasst. Peter Steinbach, Ian Kershaw und Martin Broszat haben dazu Vorschläge gemacht.',
    mc(
      'Welche Folge hat ein sehr weiter Widerstandsbegriff für die Darstellung?',
      'Er erfasst auch Alltagsverhalten, kann aber große Risikounterschiede verwischen.',
      [
        'Er macht den Begriff schärfer, weil nur Handlungen mit Umsturzziel zählen.',
        'Er wertet Offiziere ab, weil Attentate dann nicht mehr als Widerstand gelten.',
        'Er belegt, dass das Regime in der Bevölkerung von Anfang an kaum Rückhalt hatte.',
      ],
      'Enge Begriffe verlangen das Ziel, das Regime zu beseitigen. Weite Begriffe zeigen Spielräume, brauchen aber Abstufungen.',
    ),
  ],
  [
    'spielraum',
    'Ob jemand widerstand, half oder mitmachte, hing von Umständen und Entscheidungen ab. Ein Sachurteil berücksichtigt beides.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Diskussionsbeiträge: Welche berücksichtigen die damaligen Umstände, welche die persönliche Verantwortung?',
      source: example('Argumente aus einer heutigen Kursdiskussion'),
      categories: ['Umstände', 'Verantwortung'],
      segments: [
        { text: 'Überwachung und Denunziation machten Absprachen sehr gefährlich.', category: 'Umstände' },
        { text: 'Auch unter Druck gab es Menschen, die Verfolgte versteckten.', category: 'Verantwortung' },
        { text: 'Im Krieg wurden viele Äußerungen als „Wehrkraftzersetzung“ hart bestraft.', category: 'Umstände' },
        { text: 'Wer Nachbarn anzeigte, tat das oft ohne Befehl und freiwillig.', category: 'Verantwortung' },
        { text: 'Die Diskussion dauert heute Nachmittag an.' },
      ],
      solution: 'Umstände: Überwachung, Strafen; Verantwortung: Hilfe trotz Druck, freiwillige Denunziation',
      explanation: 'Ein faires Urteil erkennt die Gefahr an, ohne daraus zu folgern, dass niemand eine Wahl hatte.',
    }),
  ],
  [
    'juli-ziele',
    'Die Verschwörer des 20. Juli 1944 kamen aus Militär, Verwaltung und Politik. Manche von ihnen hatten das Regime anfangs mitgetragen.',
    mc(
      'Welche Aussage zu den politischen Zielen des 20. Juli 1944 ist zutreffend?',
      'Sie wollten die Diktatur beenden, waren sich über die neue Ordnung aber nicht einig.',
      [
        'Sie wollten einheitlich zur Weimarer Verfassung und ihrem Parteiensystem zurückkehren.',
        'Sie wollten nur die Kriegführung übernehmen, die Herrschaft der NSDAP aber erhalten.',
        'Sie planten einhellig eine Demokratie nach britischem und amerikanischem Vorbild.',
      ],
      'Manche Pläne waren konservativ-autoritär geprägt, andere demokratischer. Das Gedenken prüft daher Mut und Ziele getrennt.',
    ),
  ],
  [
    'wege',
    'Jede Form des Widerstands hatte Voraussetzungen und Folgen. Ein Vergleich zeigt, warum Umstürze nur aus bestimmten Positionen möglich waren.',
    cause(
      'Verbinde jede Voraussetzung mit der Möglichkeit, die sie eröffnete.',
      [
        ['Offiziere haben Zugang zu Hitlers Lagebesprechungen', 'Ein Attentat aus nächster Nähe wird möglich'],
        ['Ein Bischof spricht von der Kanzel', 'Viele Menschen hören den Protest auf einmal'],
        ['Studierende verfügen über einen Vervielfältigungsapparat', 'Flugblätter können in größerer Zahl verteilt werden'],
        ['Eine Familie besitzt einen verborgenen Raum', 'Verfolgte können zeitweise untertauchen'],
      ],
      'Handlungsspielräume waren ungleich verteilt. Das gehört in jedes Urteil über Verantwortung.',
    ),
  ],
  [
    'sort-ablauf',
    'Die Gruppe der Weißen Rose und die Verschwörer des 20. Juli gerieten nach ihren Aktionen in die Hände der Justiz und der Gestapo. Die Verfolgung folgte oft in wenigen Tagen.',
    sort(
      'Ordne die Ereignisse um Widerstand und Verfolgung (früheste zuerst).',
      [
        'Die Gestapo verhaftet Hans und Sophie Scholl',
        'Der Volksgerichtshof verurteilt die Geschwister Scholl zum Tod',
        'Stauffenberg zündet die Bombe im Führerhauptquartier',
        'Stauffenberg wird in Berlin erschossen',
      ],
      'Februar 1943: Verhaftung am 18., Urteil am 22. Februar; 20. Juli 1944: Attentat, in der Nacht zum 21. Juli Erschießung.',
    ),
  ],
  [
    'gerechte',
    'Die israelische Gedenkstätte Yad Vashem ehrt Menschen, die nicht jüdisch waren und unter Gefahr Juden retteten. Die Ehrung wird nach Prüfung vergeben.',
    write(
      'Welchen Ehrentitel verleiht Yad Vashem nichtjüdischen Menschen, die unter Gefahr Juden gerettet haben?',
      ['Gerechte unter den Völkern', 'Gerechter unter den Völkern', 'Gerechte der Völker'],
      'Der Titel „Gerechte unter den Völkern“ erinnert daran, dass es auch in der Verfolgung Handlungsspielräume gab.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 10 Verfolgte und ihr Schicksal
// ---------------------------------------------------------------------------
const OPFER = topic('opfer', 'Holocaust', [
  [
    'phasen',
    'Die Verfolgung der jüdischen Bevölkerung steigerte sich über Jahre. Die Forschung, etwa Raul Hilberg, beschreibt aufeinander aufbauende Stufen.',
    sort(
      'Ordne die Stufen der Verfolgung der jüdischen Bevölkerung (früheste zuerst).',
      [
        'Ausgrenzung durch Boykott und Entlassungen',
        'Entrechtung durch die „Nürnberger Gesetze“',
        'Offene Gewalt bei den Novemberpogromen',
        'Zusammenpferchen in Ghettos im besetzten Polen',
        'Systematischer Massenmord',
      ],
      '1933, 1935, 1938, ab 1939/40, ab 1941. Die Stufen überschnitten sich; jede erleichterte die nächste.',
    ),
    'phasen',
  ],
  [
    'gesetz-1935',
    'Im September 1935 wurden in Nürnberg Gesetze verkündet, die Menschen nach der rassistischen Einteilung des Regimes ungleich stellten. Sie betrafen Rechte und das Privatleben.',
    source({
      mode: 'evidence',
      question: 'Analysiere den Gesetzestext: Welche Stellen sprechen ein Verbot aus, das die Partnerwahl trifft?',
      context: 'NS-Gesetz. Die Begriffe sind Teil des rassistischen Weltbilds der Verfasser.',
      source: original('Reichstag (NS)', '„Gesetz zum Schutze des deutschen Blutes und der deutschen Ehre“, §§ 1, 2, 4 und 5 (Auszüge)', 1935, 'RGBl. I 1935, S. 1146'),
      statement: 'Der Staat verbot Ehen und Beziehungen nach rassistischen Kriterien.',
      segments: [
        { text: 'Eheschließungen zwischen Juden und Staatsangehörigen deutschen oder artverwandten Blutes sind verboten.', evidence: true },
        { text: 'Trotzdem geschlossene Ehen sind nichtig, auch wenn sie zur Umgehung dieses Gesetzes im Ausland geschlossen sind.' },
        { text: 'Außerehelicher Verkehr zwischen Juden und Staatsangehörigen deutschen oder artverwandten Blutes ist verboten.', evidence: true },
        { text: 'Juden ist das Hissen der Reichs- und Nationalflagge und das Zeigen der Reichsfarben verboten.' },
        { text: 'Wer dem Verbot des § 1 zuwiderhandelt, wird mit Zuchthaus bestraft.' },
      ],
      solution: 'Das Eheverbot (§ 1) und das Verbot außerehelicher Beziehungen (§ 2)',
      explanation: 'Die Verbote machten eine rassistische Einteilung zu geltendem Recht. Die übrigen Stellen regeln Folgen, Strafen oder die Flagge.',
    }),
    'nuernberg',
  ],
  [
    'entrechtung',
    'Die Entrechtung erfolgte durch Hunderte Gesetze und Verordnungen. Sie traf Beruf, Besitz, Bildung und Alltag.',
    classify(
      'Welchen Lebensbereich traf die Maßnahme gegen die jüdische Bevölkerung vor allem?',
      ['Beruf und Besitz', 'Kennzeichnung', 'Bewegung und Alltag'],
      [
        ['Entlassung aus dem Staatsdienst', 0],
        ['Zwang zum Verkauf von Betrieben weit unter Wert', 0],
        ['Zwangsvornamen „Israel“ und „Sara“ im Ausweis', 1],
        ['Pflicht, den gelben „Judenstern“ zu tragen', 1],
        ['Verbot, Kinos und Theater zu besuchen', 2],
        ['Verbot, den Wohnort ohne Erlaubnis zu verlassen', 2],
      ],
      'Schritt für Schritt wurden Menschen aus dem gemeinsamen Leben gedrängt. Vieles geschah vor den Augen der Nachbarn.',
    ),
    'phasen',
  ],
  [
    'gruppen',
    'Verfolgt wurden verschiedene Gruppen mit unterschiedlicher Begründung. Das Regime erklärte sie zu „Fremden“, „Minderwertigen“ oder „Feinden“.',
    match(
      'Ordne jeder verfolgten Gruppe ein Beispiel der Verfolgung zu.',
      [
        ['Sinti und Roma', 'Erfassung durch „Rasseforschung“, Deportation und Mord'],
        ['Menschen mit Behinderung', 'Zwangssterilisation und später Krankenmord'],
        ['homosexuelle Männer', 'verschärfter § 175 und Haft in Lagern'],
        ['Zeugen Jehovas', 'Haft wegen der Verweigerung von Eid und Kriegsdienst'],
      ],
      'Schutz als nationale Minderheit mit eigenen Schulen',
      'Keine Gruppe darf beim Gedenken übergangen werden. Zugleich unterschieden sich Begründung, Ausmaß und Ziel der Verfolgung.',
    ),
    'gruppen',
  ],
  [
    'wannsee-protokoll',
    'Vom Treffen am Wannsee im Januar 1942 ist ein Protokoll überliefert. Es ist in der Sprache der Verwaltung abgefasst und wurde von der Dienststelle Adolf Eichmanns erstellt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen umschreiben verhüllend, was mit den Verschleppten am Ende geschehen soll?',
      context: 'Geheimes Protokoll der Täter. Es belegt die Planung eines Verbrechens.',
      source: original('Protokoll der Besprechung vom 20. Januar 1942', 'Wannsee-Protokoll (Auszug)', 1942, 'Gedenk- und Bildungsstätte Haus der Wannsee-Konferenz'),
      statement: 'Viele sollen bei der Zwangsarbeit zugrunde gehen, die Überlebenden ermordet werden.',
      segments: [
        { text: 'Unter entsprechender Leitung sollen nun im Zuge der Endlösung die Juden in geeigneter Weise im Osten zum Arbeitseinsatz kommen.' },
        { text: 'In großen Arbeitskolonnen, unter Trennung der Geschlechter, werden die arbeitsfähigen Juden straßenbauend in diese Gebiete geführt, wobei zweifellos ein Großteil durch natürliche Verminderung ausfallen wird.', evidence: true },
        { text: 'Der allfällig endlich verbleibende Restbestand wird, da es sich bei diesem zweifellos um den widerstandsfähigsten Teil handelt, entsprechend behandelt werden müssen, da dieser, eine natürliche Auslese darstellend, bei Freilassung als Keimzelle eines neuen jüdischen Aufbaues anzusprechen ist.', evidence: true },
        { text: '(Siehe die Erfahrung der Geschichte.)' },
        { text: 'Im Zuge der praktischen Durchführung der Endlösung wird Europa vom Westen nach Osten durchgekämmt.' },
      ],
      solution: '„durch natürliche Verminderung ausfallen“ und „entsprechend behandelt werden“',
      explanation: 'Beide Wendungen meinen den Tod von Menschen. Der erste und der letzte Satz beschreiben Organisation und Reichweite, ebenfalls in verhüllender Sprache.',
    }),
    'wannsee',
  ],
  [
    'porajmos',
    'Auch Sinti und Roma wurden aus rassistischen Gründen verfolgt und ermordet. Überlebende kämpften nach 1945 um Gehör und Entschädigung.',
    mc(
      'Was gilt für die Anerkennung des Völkermords an Sinti und Roma in der Bundesrepublik?',
      'Er wurde offiziell erst 1982 durch Bundeskanzler Helmut Schmidt anerkannt.',
      [
        'Schon der Bundesgerichtshof wertete 1956 die Verfolgung ab 1933 als rassistisch.',
        'Er wurde mit dem Luxemburger Abkommen von 1952 ausdrücklich mit anerkannt.',
        'Er wurde erstmals 2012 mit der Einweihung des Berliner Denkmals anerkannt.',
      ],
      'Lange wurden Überlebende weiter diskriminiert. Ein Denkmal in Berlin erinnert seit 2012 an die ermordeten Sinti und Roma.',
    ),
  ],
  [
    'pogrom',
    'In der Nacht vom 9. auf den 10. November 1938 wurden im ganzen Reich Synagogen, Geschäfte und Wohnungen verwüstet. In Dresden brannte die Synagoge Gottfried Sempers.',
    mc(
      'Die Propaganda nannte den Novemberpogrom einen spontanen „Volkszorn“. Welcher Befund widerlegt diese Darstellung am besten?',
      'Weisungen gingen nachts an Partei und SA, Polizei und Feuerwehr sollten sich zurückhalten.',
      [
        'Die Gewalt richtete sich zugleich gegen Synagogen, Geschäfte und Wohnungen.',
        'Die jüdische Bevölkerung musste danach selbst für die Schäden aufkommen.',
        'Als Anlass diente das Attentat eines jungen Juden auf einen Diplomaten in Paris.',
      ],
      'Zentrale Weisungen und angeordnetes Nichteingreifen zeigen Lenkung. Die anderen Angaben treffen zu, sagen aber nichts darüber, wer die Gewalt auslöste.',
    ),
    'pogrom',
  ],
  [
    'nachbarschaft',
    'Die Verfolgung der Juden spielte sich auch in kleinen Städten und Dörfern ab. Über Wissen und Handeln der Bevölkerung wird seit Jahrzehnten geforscht.',
    mc(
      'Welche Aussage über die Beteiligung der Bevölkerung an der Verfolgung ist am besten begründet?',
      'Viele Menschen wirkten auf unterschiedliche Weise mit, profitierten oder sahen weg.',
      [
        'Die Verfolgung war Sache von SS und Gestapo, Verwaltung und Bürger blieben unbeteiligt.',
        'Die Bevölkerung kannte jedes Detail und befürwortete geschlossen jede Maßnahme.',
        'Mitgewirkt wurde nur unter direktem Zwang, freiwillig nutzte kaum jemand die Lage.',
      ],
      'Von Versteigerungen geraubten Besitzes bis zur Verwaltung der Deportationen waren viele Stellen beteiligt. Daneben gab es Hilfe einzelner.',
    ),
  ],
  [
    'klemperer',
    'Victor Klemperer war Professor für Romanistik in Dresden und verlor 1935 sein Amt. Seine Tagebücher der Jahre 1933 bis 1945 erschienen 1995.',
    mc(
      'Welchen Wert haben Klemperers Tagebücher als Quelle?',
      'Sie zeigen Entrechtung im Alltag aus der Sicht eines Betroffenen, zeitnah notiert.',
      [
        'Sie belegen die Planungen der Führung, weil der Verfasser Zugang zu Akten hatte.',
        'Als private Aufzeichnungen eines Betroffenen taugen sie nicht für historische Urteile.',
        'Sie geben die Erfahrung aller Verfolgten wieder und lassen sich direkt verallgemeinern.',
      ],
      'Tagebücher sind nah am Geschehen und zeigen Wahrnehmung und Angst. Sie bleiben die Sicht einer Person und ersetzen keine Akten.',
    ),
  ],
  [
    'verhalten',
    'Verfolgung brauchte Menschen, die handelten. Die Forschung unterscheidet verschiedene Arten, sich zu verhalten.',
    classify(
      'Ordne: Mitwirkung am Vorgehen, Nutzen aus der Verfolgung oder Hilfe für Verfolgte?',
      ['Mitwirkung', 'Nutzen', 'Hilfe'],
      [
        ['Beamte stellen Listen für Deportationen zusammen', 0],
        ['Die Reichsbahn plant Sonderzüge in den Osten', 0],
        ['Nachbarn ersteigern billig den Hausrat Deportierter', 1],
        ['Ein Kaufmann übernimmt ein Geschäft weit unter Wert', 1],
        ['Eine Familie versteckt eine Verfolgte in der Wohnung', 2],
        ['Jemand gibt heimlich Lebensmittelkarten weiter', 2],
      ],
      'Zwischen Täterschaft und Hilfe lag ein breites Feld. Auch wer nur profitierte, war Teil des Geschehens.',
    ),
  ],
  [
    'wannsee',
    'Im Januar 1942 lud Reinhard Heydrich hohe Beamte und SS-Führer in eine Villa am Berliner Wannsee ein. Das Haus ist heute eine Gedenk- und Bildungsstätte.',
    mc(
      'Welche Bedeutung hatte die „Wannsee-Konferenz“ vom Januar 1942?',
      'Sie stimmte die Behörden auf den bereits begonnenen Massenmord ab.',
      [
        'Sie beschloss den Mord an den Juden erstmals, vorher gab es keine Massentötungen.',
        'Sie entschied, die Juden statt sie zu ermorden nach Madagaskar auszusiedeln.',
        'Sie war ein Treffen allein der SS, von dem die Ministerien nichts erfuhren.',
      ],
      'Massenerschießungen und erste Vergasungen hatten schon 1941 begonnen. Das Protokoll zeigt die Mitwirkung vieler Ministerien.',
    ),
  ],
  [
    'stationen',
    'Die Verfolgung lässt sich an Daten der Gesetzgebung und der Gewalt festmachen. Die Abstände werden kürzer und die Maßnahmen härter.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Judenverfolgung auf den Zeitstrahl.',
      axis: { min: 1933, max: 1945, step: 1, tickStep: 2 },
      events: [
        { label: 'Boykott jüdischer Geschäfte', year: 1933, tolerance: 0 },
        { label: '„Nürnberger Gesetze“', year: 1935, tolerance: 0 },
        { label: 'Novemberpogrome', year: 1938, tolerance: 0 },
        { label: '„Wannsee-Konferenz“', year: 1942, tolerance: 0 },
      ],
      solution: '1933, 1935, 1938, 1942',
      explanation: 'Zwischen dem Boykott und der Planung des Massenmords lagen weniger als neun Jahre.',
    }),
    'phasen',
  ],
  [
    'zusammenhang',
    'Ausgrenzung, Raub und Mord hingen zusammen. Frühe Maßnahmen schufen Voraussetzungen für spätere.',
    cause(
      'Verbinde jede Maßnahme mit dem, was sie ermöglichte.',
      [
        ['Listen und Karteien erfassen Menschen', 'Betroffene können gezielt abgeholt werden'],
        ['Berufsverbote nehmen den Lebensunterhalt', 'Familien fehlt oft das Geld zur Flucht'],
        ['Die Propaganda stellt Juden als Feinde dar', 'Gewalt gegen sie stößt auf weniger Widerspruch'],
        ['Viele Staaten begrenzen die Einwanderung', 'Ausreisewillige finden kein Zielland'],
      ],
      'Erst viele ineinandergreifende Schritte machten das Verbrechen möglich. Verantwortung trugen die Täter und die, die mitwirkten.',
    ),
  ],
  [
    'gedenken',
    'Heute erinnern an vielen Orten kleine Messingtafeln im Gehweg an einzelne Verfolgte. Sie liegen oft vor dem letzten selbst gewählten Wohnort.',
    write(
      'Wie heißt das Kunstprojekt von Gunter Demnig, das mit kleinen Messingtafeln im Gehweg an Verfolgte erinnert?',
      ['Stolpersteine', 'Stolperstein', 'die Stolpersteine'],
      'Die „Stolpersteine“ nennen Namen, Lebensdaten und Schicksal. So wird aus einer Zahl wieder eine einzelne Person.',
    ),
  ],
  [
    'urteil-begriffe',
    'Die Sprache der Täter verschleierte die Verbrechen. Ein kritischer Umgang kennzeichnet solche Wörter.',
    classify(
      'Ordne: beschönigende Sprache der Täter oder sachliche Benennung?',
      ['Tätersprache', 'sachliche Benennung'],
      [
        ['„Endlösung“', 0],
        ['„Sonderbehandlung“', 0],
        ['„Evakuierung“', 0],
        ['Massenmord', 1],
        ['Ermordung in Gaskammern', 1],
        ['Verschleppung', 1],
      ],
      'Tarnwörter sollten das Verbrechen verbergen und die Beteiligten entlasten. Deshalb setzt man sie in Anführungszeichen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 11 Justiz, Verfolgungsapparat, Unrecht
// ---------------------------------------------------------------------------
const JUSTIZ = topic('justiz', 'Justiz im Nationalsozialismus', [
  [
    'apparat',
    'Die Verfolgung stützte sich auf mehrere Einrichtungen. Jede hatte eine eigene Aufgabe.',
    match(
      'Ordne jeder Einrichtung ihre Aufgabe zu.',
      [
        ['Gestapo', 'politische Gegner aufspüren, verhören und ohne Richter festsetzen'],
        ['Volksgerichtshof', 'politische Anklagen wie „Hochverrat“ aburteilen'],
        ['Sondergericht', 'Verstöße wie „heimtückische“ Äußerungen schnell aburteilen'],
        ['Konzentrationslager', 'Menschen ohne Urteil festhalten, ausbeuten und quälen'],
      ],
      'unabhängig prüfen, ob Gesetze die Grundrechte verletzen',
      'Gerichte, Polizei und Lager arbeiteten oft Hand in Hand. Wer freigesprochen wurde, konnte trotzdem in ein Lager kommen.',
    ),
    'apparat',
  ],
  [
    'volksempfinden-gesetz',
    'Im Juni 1935 änderte die Regierung das Strafgesetzbuch. Die neue Fassung betraf die Grundfrage, wann eine Tat bestraft werden darf.',
    source({
      mode: 'evidence',
      question: 'Vergleiche alte und neue Fassung: Welche Stellen erlauben eine Strafe, ohne dass ein Gesetz die Tat genau erfasst?',
      source: original('Reichsregierung', '§ 2 Strafgesetzbuch bis 1935 und §§ 2 und 2a in der Fassung von 1935', 1935, 'RGBl. I 1935, S. 839'),
      statement: 'Der Richter durfte über den Wortlaut der Gesetze hinausgreifen.',
      segments: [
        { text: 'Bis 1935: Eine Handlung kann nur dann mit einer Strafe belegt werden, wenn diese Strafe gesetzlich bestimmt war, bevor die Handlung begangen wurde.' },
        { text: 'Neu, § 2: Bestraft wird, wer eine Tat begeht, die das Gesetz für strafbar erklärt oder die nach dem Grundgedanken eines Strafgesetzes und nach gesundem Volksempfinden Bestrafung verdient.', evidence: true },
        { text: 'Findet auf die Tat kein bestimmtes Strafgesetz unmittelbar Anwendung, so wird die Tat nach dem Gesetz bestraft, dessen Grundgedanke auf sie am besten zutrifft.', evidence: true },
        { text: '§ 2a: Die Strafbarkeit einer Tat und die Strafe bestimmen sich nach dem Recht, das zur Zeit der Tat gilt. […]' },
      ],
      solution: 'Beide Sätze des neuen § 2: „gesundes Volksempfinden“ und Anwendung des am besten passenden Gesetzes',
      explanation: '„Gesundes Volksempfinden“ ist ein unbestimmter Maßstab, den das Regime füllen konnte. § 2a allein hätte nichts Neues erlaubt.',
    }),
    'volksempfinden',
  ],
  [
    'dachau-zeit',
    'Schon in den ersten Monaten der Diktatur entstanden Lager für politische Gegner. Später kamen viele weitere Gruppen und Lager hinzu.',
    sort(
      'Ordne die Entwicklung des Verfolgungsapparats (früheste zuerst).',
      [
        'Das Lager Dachau wird eröffnet',
        'Der Volksgerichtshof wird errichtet',
        'Himmler wird Chef der Deutschen Polizei',
        'Die „Aktion T4“ tötet Kranke in Gaskammern',
      ],
      'März 1933, April 1934, Juni 1936, Januar 1940.',
    ),
  ],
  [
    'vgh-gesetz',
    'Der Volksgerichtshof verhandelte Fälle, die das Regime als Angriff auf den Staat ansah. Ein Teil seiner Richter waren keine Juristen.',
    mc(
      'Was unterschied den Volksgerichtshof von einem rechtsstaatlichen Strafgericht?',
      'Es gab keine Rechtsmittel, und er sollte politische Gegner ausschalten.',
      [
        'Er urteilte ohne jede gesetzliche Grundlage allein nach mündlichen Weisungen Hitlers.',
        'Er war ein Parteigericht der NSDAP und konnte deshalb keine Strafen verhängen.',
        'Er ließ Berufungen zu, entschied dabei aber fast immer gegen die Angeklagten.',
      ],
      'Unter Roland Freisler wurden Angeklagte gedemütigt und besonders oft zum Tod verurteilt. Die Verteidigung war stark eingeschränkt.',
    ),
  ],
  [
    'rueckwirkung',
    'Nach dem Reichstagsbrand erließ die Regierung ein Gesetz über die Todesstrafe. Der mutmaßliche Brandstifter Marinus van der Lubbe war schon vor dessen Erlass verhaftet worden.',
    source({
      mode: 'evidence',
      question: 'Vergleiche Verfassung und Gesetz: Welche Stelle setzt den Grundsatz aus Art. 116 außer Kraft?',
      source: original('Weimarer Nationalversammlung und Reichsregierung', 'Art. 116 der Verfassung von 1919 und Gesetz vom 29. März 1933 (Auszüge)', 1933, 'RGBl. 1919, S. 1383; RGBl. I 1933, S. 151'),
      statement: 'Eine Strafdrohung wurde nachträglich auf frühere Taten erstreckt.',
      segments: [
        { text: 'Art. 116: Eine Handlung kann nur dann mit einer Strafe belegt werden, wenn die Strafbarkeit gesetzlich bestimmt war, bevor die Handlung begangen wurde.' },
        { text: 'Gesetz 1933: Die Reichsregierung hat das folgende Gesetz beschlossen, das hiermit verkündet wird:' },
        { text: '§ 1. § 5 der Verordnung des Reichspräsidenten zum Schutz von Volk und Staat vom 28. Februar 1933 […] gilt auch für Taten, die in der Zeit zwischen dem 31. Januar und dem 28. Februar 1933 begangen sind.', evidence: true },
        { text: '§ 2. Ist jemand wegen eines gegen die öffentliche Sicherheit gerichteten Verbrechens zum Tode verurteilt, so kann die Regierung […] anordnen, daß die Vollstreckung durch Erhängen erfolgt.' },
      ],
      solution: '§ 1: Die Strafvorschrift gilt für Taten vor ihrem Erlass.',
      explanation: 'Das Rückwirkungsverbot schützt davor, für eine Tat härter bestraft zu werden, als damals bestimmt war. § 2 regelt nur die Vollstreckungsart.',
    }),
    'gesetzlichkeit',
  ],
  [
    'euthanasie',
    'Ab 1939 organisierte die „Kanzlei des Führers“ Tötungen in Heil- und Pflegeanstalten. Die Zentrale in der Berliner Tiergartenstraße 4 gab der „Aktion T4“ ihren Namen.',
    mc(
      'Weshalb ist der NS-Begriff „Euthanasie“ (griechisch: guter Tod) irreführend?',
      'Er verschleiert, dass Menschen gegen ihren Willen ermordet wurden.',
      [
        'Er legt nahe, die Getöteten seien vor allem schwer verwundete Soldaten gewesen.',
        'Er stammt erst aus der Zeit nach 1945 und wurde von den Tätern nie verwendet.',
        'Er bezeichnet nur die Zwangssterilisationen, nicht die Tötungen in den Anstalten.',
      ],
      'Deshalb steht der Begriff in Anführungszeichen. Ärzte und Pflegekräfte entschieden mit und wirkten an den Tötungen mit.',
    ),
    't4',
  ],
  [
    'pirna',
    'In Sachsen befand sich eine der zentralen Tötungsanstalten der „Aktion T4“. Heute ist dort eine Gedenkstätte.',
    write(
      'Wie heißt das Schloss in Pirna, in dem 1940 und 1941 Kranke und Behinderte ermordet wurden? (Name)',
      ['Sonnenstein', 'Schloss Sonnenstein', 'Pirna-Sonnenstein', 'Heilanstalt Sonnenstein'],
      'Die Gedenkstätte Pirna-Sonnenstein erinnert an die Ermordeten. Nach dem Ende der zentralen Aktion starben weitere Kranke durch Hunger und Medikamente.',
    ),
    't4',
  ],
  [
    'kreyssig',
    'Der Vormundschaftsrichter Lothar Kreyssig, 1898 im sächsischen Flöha geboren, erkannte 1940 in Brandenburg an der Havel, dass Menschen aus Anstalten getötet wurden. Er stand vor der Frage, was ein Richter dagegen tun kann.',
    classify(
      'Juristen unter der Diktatur: Zeigt das Handeln Mitwirkung oder Widerspruch?',
      ['Mitwirkung', 'Widerspruch'],
      [
        ['Ein Richter wählt die härteste zulässige Strafe, um sich zu empfehlen', 0],
        ['Ein Staatsanwalt lässt Anzeigen zu Krankentötungen liegen', 0],
        ['Ein Ministerialbeamter entwirft Sonderstrafrecht für Verfolgte', 0],
        ['Ein Richter erstattet Mordanzeige gegen einen Verantwortlichen', 1],
        ['Ein Vormundschaftsrichter untersagt, Mündel ohne seine Zustimmung zu verlegen', 1],
        ['Ein Richter spricht trotz Drucks bei fehlendem Beweis frei', 1],
      ],
      'Kreyssig zeigte die Tötungen an, widersetzte sich ihnen und wurde in den Ruhestand versetzt. Sein Beispiel belegt, dass Juristen Spielräume hatten.',
    ),
  ],
  [
    'richter-verantwortung',
    'Nach 1945 sagten viele Juristinnen und Juristen, sie hätten nur Gesetze angewandt. Der Fall Kreyssig zeigt, dass es Spielräume gab.',
    source({
      mode: 'text',
      question: 'Analysiere die Argumente: Welche entlasten, welche belasten Richter, die NS-Unrecht anwandten?',
      source: example('Argumente aus einer Kursdebatte'),
      categories: ['entlastend', 'belastend'],
      segments: [
        { text: 'Die Gesetze waren von der Regierung erlassen und galten formal.', category: 'entlastend' },
        { text: 'Viele Richter legten Vorschriften härter aus, als sie es mussten.', category: 'belastend' },
        { text: 'Wer widersprach, riskierte seine Stellung.', category: 'entlastend' },
        { text: 'Offenes Unrecht war auch damals als solches erkennbar.', category: 'belastend' },
        { text: 'Die Debatte beginnt nach der Pause.' },
      ],
      solution: 'Entlastend: formale Geltung, Risiko; belastend: verschärfende Auslegung, erkennbares Unrecht',
      explanation: 'Der Jurist Gustav Radbruch argumentierte 1946, dass unerträglich ungerechtes Gesetz dem Recht weichen müsse. Daran knüpft die Bewertung bis heute an.',
    }),
    'radbruch',
  ],
  [
    'radbruch',
    'Nach 1945 fragte die Rechtsphilosophie, ob jedes formal erlassene Gesetz verbindlich ist. Gustav Radbruch unterschied 1946 mehrere Fälle.',
    match(
      'Ordne nach Radbruch jedem Fall die Folge zu.',
      [
        ['Gesetz ist ungerecht, aber noch erträglich', 'Es gilt trotzdem, der Rechtssicherheit wegen'],
        ['Widerspruch zur Gerechtigkeit ist unerträglich', 'Es muss als „unrichtiges Recht“ der Gerechtigkeit weichen'],
        ['Gleichheit wird bewusst verleugnet', 'Es ist überhaupt kein Recht'],
      ],
      'Jeder Richter darf es nach eigenem Ermessen umschreiben',
      'Die „Radbruchsche Formel“ wahrt im Regelfall die Rechtssicherheit und setzt ihr eine äußerste Grenze. Deutsche Gerichte haben sie später angewandt.',
    ),
    'radbruch',
  ],
  [
    'juristenprozess',
    'Nach dem Krieg standen auch Juristen vor einem Gericht der amerikanischen Besatzungsmacht. Das Verfahren fand 1947 statt.',
    mc(
      'Was zeigte der Nürnberger Juristenprozess von 1947 grundsätzlich?',
      'Auch wer mit Gesetzen und Urteilen Verbrechen ermöglicht, kann verantwortlich sein.',
      [
        'Verurteilt werden konnte nur, wer selbst getötet hatte, nicht wer Urteile fällte.',
        'Richter konnten sich wirksam darauf berufen, nur geltende Gesetze angewandt zu haben.',
        'Die Alliierten erklärten jedes deutsche Urteil seit 1933 pauschal für nichtig.',
      ],
      'Angeklagt waren Beamte des Justizministeriums, Richter und Staatsanwälte. Später wurden in der Bundesrepublik nur wenige NS-Richter belangt.',
    ),
  ],
  [
    'aufhebung',
    'Einige Urteile der NS-Justiz wurden schon nach 1945 aufgehoben, oft erst auf Antrag. Der Bundestag beschloss 1998 ein allgemeines Aufhebungsgesetz.',
    mc(
      'Was folgt daraus, dass viele Unrechtsurteile erst 1998 und später pauschal aufgehoben wurden?',
      'Die rechtliche Aufarbeitung dauerte sehr lange und kam für viele zu spät.',
      [
        'Die Urteile galten bis dahin als einwandfrei und wurden 1998 erstmals kritisiert.',
        'Bis 1998 war es rechtlich ausgeschlossen, auch nur ein einzelnes Urteil aufzuheben.',
        'Die Verzögerung blieb folgenlos, da die Urteile seit 1945 ohne Wirkung waren.',
      ],
      'Ein Gesetz von 1998 hob bestimmte Urteile auf; Ergänzungen folgten, für Deserteure 2002. Viele Betroffene erlebten das nicht mehr.',
    ),
  ],
  [
    'rechtsstaat-vergleich',
    'Rechtsstaatliche Grundsätze schützen Angeklagte auf verschiedene Weise. Die NS-Justiz verletzte mehrere davon.',
    classify(
      'Welchen Grundsatz verletzt der Befund vor allem?',
      ['Gesetzesbindung', 'Unabhängigkeit', 'rechtliches Gehör'],
      [
        ['Bestraft wird nach dem Gedanken eines nur ähnlichen Gesetzes', 0],
        ['Eine härtere Strafe gilt auch für frühere Taten', 0],
        ['„Richterbriefe“ geben vor, wie zu urteilen ist', 1],
        ['Die Führung tadelt Richter öffentlich für milde Urteile', 1],
        ['Der Vorsitzende schreit Angeklagte nieder und unterbricht sie', 2],
        ['Die Anklageschrift erreicht die Verteidigung erst kurz vorher', 2],
      ],
      'Gesetzesbindung verlangt vorher bestimmte Strafen, Unabhängigkeit schützt vor Weisungen, rechtliches Gehör vor einem Urteil ohne Verteidigung.',
    ),
  ],
  [
    'denunziation',
    'Viele Verfahren begannen mit Hinweisen aus der Bevölkerung. Ein Witz oder eine Bemerkung konnte zur Anzeige führen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Nachbarn melden Äußerungen der Polizei', 'Die Gestapo braucht weniger eigene Spitzel'],
        ['Kritik kann als „Heimtücke“ bestraft werden', 'Menschen reden vorsichtiger miteinander'],
        ['Gerichte verschärfen ihre Strafen im Krieg', 'Todesurteile nehmen stark zu'],
        ['Freigesprochene kommen in „Schutzhaft“', 'Ein Freispruch bietet keine Sicherheit'],
      ],
      'Der Apparat war klein genug, um auf Mitwirkung angewiesen zu sein. Angst wirkte auch dort, wo niemand zusah.',
    ),
    'schutzhaft',
  ],
  [
    'heimtuecke',
    'Sondergerichte verhandelten viele Fälle nach dem sogenannten Heimtückegesetz vom Dezember 1934. Es schützte Regierung und Partei vor Kritik.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass selbst Äußerungen im privaten Kreis bestraft werden konnten?',
      source: original('Reichsregierung', 'Gesetz gegen heimtückische Angriffe auf Staat und Partei, Art. 1 § 2 (Auszug)', 1934, 'RGBl. I 1934, S. 1269'),
      statement: 'Die Strafdrohung reichte in private Gespräche hinein.',
      segments: [
        { text: 'Wer öffentlich gehässige, hetzerische oder von niedriger Gesinnung zeugende Äußerungen über leitende Persönlichkeiten des Staates oder der NSDAP, über ihre Anordnungen oder die von ihnen geschaffenen Einrichtungen macht, die geeignet sind, das Vertrauen des Volkes zur politischen Führung zu untergraben, wird mit Gefängnis bestraft.' },
        { text: 'Den öffentlichen Äußerungen stehen nicht-öffentliche böswillige Äußerungen gleich, wenn der Täter damit rechnet oder damit rechnen muß, daß die Äußerung in die Öffentlichkeit dringen werde.', evidence: true },
        { text: 'Die Tat wird nur auf Anordnung des Reichsministers der Justiz verfolgt; […]' },
        { text: 'Der Reichsminister der Justiz bestimmt im Einvernehmen mit dem Stellvertreter des Führers den Kreis der leitenden Persönlichkeiten im Sinne des Absatzes 1.' },
      ],
      solution: 'Der Satz über „nicht-öffentliche böswillige Äußerungen“',
      explanation: 'Schon die Möglichkeit, dass ein Satz weitergetragen wird, genügte. Damit wurde jede Denunziation zur Gefahr.',
    }),
    'schutzhaft',
  ],
  [
    'justiz-zeitstrahl',
    'Die Geschichte der Justiz unter dem Regime reicht von den ersten Sondergerichten bis zur späten Aufarbeitung. Zwischen Unrecht und Aufhebung liegen Jahrzehnte.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen der Justizgeschichte auf den Zeitstrahl.',
      axis: { min: 1930, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'Volksgerichtshof wird errichtet', year: 1934, tolerance: 1 },
        { label: 'Nürnberger Juristenprozess', year: 1947, tolerance: 2 },
        { label: 'Remer-Prozess in Braunschweig', year: 1952, tolerance: 2 },
        { label: 'Gesetz hebt Unrechtsurteile auf', year: 1998, tolerance: 1 },
      ],
      solution: '1934, 1947, 1952, 1998',
      explanation: 'Im Remer-Prozess ließ Fritz Bauer den NS-Staat als „Unrechtsstaat“ bewerten. Die pauschale Aufhebung vieler Urteile kam erst 1998.',
    }),
  ],
])

export const GESCHICHTE_OS_GK_LB2_GENERATORS: Record<string, Topic['generate']> = {
  'ge-gk-lb2-demokratie-diktatur-1__neu': UEBERBLICK,
  'ge-gk-lb2-demokratie-modelle': MODELLE,
  'ge-gk-lb2-weimar-krisen': KRISEN,
  'ge-gk-lb2-parteien-weimar': PARTEIEN,
  'ge-gk-lb2-weimar-versagen__neu': SCHEITERN,
  'ge-gk-lb2-ns-herrschaft__neu': HERRSCHAFT,
  'ge-gk-lb2-propaganda-medien': PROPAGANDA,
  'ge-gk-lb2-diktatur-merkmale': MERKMALE,
  'ge-gk-lb2-widerstand-ethik': WIDERSTAND,
  'ge-gk-lb2-opfergruppen': OPFER,
  'ge-gk-lb2-justiz-unrecht': JUSTIZ,
}
