/**
 * Geschichte Oberstufe, Grundkurs 11/12, LB3 „Demokratie und Diktatur in der zweiten Hälfte des 20. Jh.“ (Paket OS P3):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os3.md.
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
    const dedupeKey = `ge:gk:os3:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:gk:os3:fakt:${f}`) : []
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
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)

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
// 1 Überblick: Verflechtung und Vergleich beider Staaten 1949–1990, keine Detailfragen der Einzelthemen
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ueberblick', 'Deutsche Teilung', [
  [
    'zeitleiste-staaten',
    'Die beiden deutschen Staaten entstanden im selben Jahr und endeten als Nebeneinander erst gut vier Jahrzehnte später. Zäsuren in einem Staat wirkten oft auf den anderen.',
    timeline({
      mode: 'place',
      question: 'Lege vier Zäsuren der deutsch-deutschen Geschichte zwischen 1949 und 1990 auf den Zeitstrahl.',
      axis: { min: 1945, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Zwei Staaten werden gegründet', year: 1949, tolerance: 1 },
        { label: 'Berlin wird abgeriegelt', year: 1961, tolerance: 1 },
        { label: 'Vertrag über die Grundlagen', year: 1972, tolerance: 1 },
        { label: 'Vereinigung Deutschlands', year: 1990, tolerance: 1 },
      ],
      solution: '1949 Staatsgründungen, 1961 Mauerbau, 1972 Grundlagenvertrag, 1990 Einheit',
      explanation: 'Gründung, Abschließung, vertragliche Regelung und Vereinigung markieren, wie sich das Verhältnis von Abgrenzung und Kontakt wandelte.',
    }),
    'zaesuren',
  ],
  [
    'klessmann',
    'Christoph Kleßmann hat 1993 im Aufsatz „Verflechtung und Abgrenzung“ (APuZ) die Geschichte beider Staaten als „asymmetrisch verflochtene Parallelgeschichte“ gefasst. Sie wird viel zitiert, wenn beide Staaten in einer gemeinsamen Darstellung behandelt werden.',
    mc(
      'Christoph Kleßmann beschreibt die beiden deutschen Staaten als „asymmetrisch verflochten“. Welche Deutung trifft den Begriff?',
      'Beide blieben aufeinander bezogen, doch die DDR schaute stärker nach Westen als umgekehrt.',
      [
        'Beide entwickelten sich unabhängig voneinander, sobald sie 1949 eigene Regierungen hatten.',
        'Beide beeinflussten sich in gleichem Maß und glichen ihre Ordnungen schrittweise aneinander an.',
        'Vor allem die Bundesrepublik richtete ihre Politik an der Entwicklung im Osten aus.',
      ],
      '„Verflochten“ meint Kontakte, Vergleich und Konkurrenz, „asymmetrisch“ das ungleiche Gewicht: Das SED-Regime war stark auf Bonn fixiert, für die Bundesrepublik trat die DDR mit den Jahren eher zurück.',
    ),
    'verflechtung',
  ],
  [
    'grundlagenvertrag',
    'Die Bundesrepublik und die DDR schlossen im Dezember 1972 den Grundlagenvertrag. Ihm waren der Moskauer und der Warschauer Vertrag sowie ein Berlin-Abkommen der vier Mächte vorausgegangen.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was regelt der Grundlagenvertrag zwischen Bundesrepublik und DDR von 1972? Markiere.',
      source: original('Bundesrepublik Deutschland und DDR', 'Grundlagenvertrag, Präambel, Art. 1, 4, 6 und 7 (Auszüge)', 1972, 'BGBl. 1973 II, S. 423'),
      categories: ['Annäherung', 'Eigenständigkeit', 'Offener Streit'],
      segments: [
        { text: '[…] unbeschadet der unterschiedlichen Auffassungen der Bundesrepublik Deutschland und der Deutschen Demokratischen Republik zu grundsätzlichen Fragen, darunter zur nationalen Frage, […]', category: 'Offener Streit' },
        { text: 'Die Bundesrepublik Deutschland und die Deutsche Demokratische Republik entwickeln normale gutnachbarliche Beziehungen zueinander auf der Grundlage der Gleichberechtigung.', category: 'Annäherung' },
        { text: 'Die Bundesrepublik Deutschland und die Deutsche Demokratische Republik gehen davon aus, daß keiner der beiden Staaten den anderen international vertreten oder in seinem Namen handeln kann.', category: 'Eigenständigkeit' },
        { text: 'Sie respektieren die Unabhängigkeit und Selbständigkeit jedes der beiden Staaten in seinen inneren und äußeren Angelegenheiten.', category: 'Eigenständigkeit' },
        { text: 'Die Bundesrepublik Deutschland und die Deutsche Demokratische Republik erklären ihre Bereitschaft, im Zuge der Normalisierung ihrer Beziehungen praktische und humanitäre Fragen zu regeln.', category: 'Annäherung' },
      ],
      solution: 'Annäherung: gutnachbarliche Beziehungen, humanitäre Fragen; Eigenständigkeit: keine Vertretung des anderen, Selbständigkeit; offener Streit: nationale Frage',
      explanation: 'Der Vertrag regelte das Nebeneinander, ohne den Streit über die Nation zu entscheiden. Die Bundesrepublik behandelte die DDR nun als zweiten Staat, erkannte sie aber nicht völkerrechtlich als Ausland an.',
    }),
    'grundlagen',
  ],
  [
    'art1-ddr',
    'Die Verfassung der DDR wurde mehrfach geändert. Die Fassungen von 1968 und 1974 bestimmen das Selbstverständnis des Staates in ihrem ersten Artikel unterschiedlich.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle der DDR-Verfassung von 1968 belegt, was die Änderung von 1974 aufgab?',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 1 und 2 (Auszug), Fassung 1968', 1968, 'GBl. DDR I 1968, S. 199'),
      statement: '1974 gab der Staat den Anspruch auf, Teil einer deutschen Nation zu sein.',
      segments: [
        { text: 'Die Deutsche Demokratische Republik ist ein sozialistischer Staat deutscher Nation.', evidence: true },
        { text: 'Sie ist die politische Organisation der Werktätigen in Stadt und Land, die gemeinsam unter Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei den Sozialismus verwirklichen.' },
        { text: 'Die Hauptstadt der Deutschen Demokratischen Republik ist Berlin.' },
        { text: 'Alle politische Macht in der Deutschen Demokratischen Republik wird von den Werktätigen ausgeübt.' },
      ],
      context: 'Fassung von 1974: „Die Deutsche Demokratische Republik ist ein sozialistischer Staat der Arbeiter und Bauern. Sie ist die politische Organisation der Werktätigen in Stadt und Land unter der Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei. Die Hauptstadt der Deutschen Demokratischen Republik ist Berlin.“',
      solution: '„sozialistischer Staat deutscher Nation“',
      explanation: '1974 verschwand der Bezug auf die deutsche Nation: Die SED setzte auf Abgrenzung. Am Führungsanspruch der Partei änderte sich nichts.',
    }),
    'ddr-art1',
  ],
  [
    'abgrenzung-wandel',
    'Die deutschlandpolitischen Ziele beider Staaten veränderten sich zwischen 1949 und 1989. Die Verfassungstexte zeigen nur einen Teil dieses Wandels.',
    sort(
      'Ordne die Stationen des deutsch-deutschen Verhältnisses von 1949 bis 1990 (früheste zuerst).',
      [
        'Der Weststaat erklärt, als einziger für alle Deutschen zu sprechen',
        'Die DDR riegelt ihre Grenze nach Westen in Berlin ab',
        'Beide Staaten regeln vertraglich gutnachbarliche Beziehungen',
        'Die Volkskammer beschließt den Beitritt zur Bundesrepublik',
      ],
      'Der Alleinvertretungsanspruch prägte die 1950er Jahre, 1961 folgte die Abriegelung, 1972 der Grundlagenvertrag, 1990 der Beitrittsbeschluss.',
    ),
    'zaesuren',
  ],
  [
    'vergleich-ordnung',
    'Beide Staaten nannten sich demokratisch. Ein Vergleich prüft, ob Wahlen, Gerichte und Opposition die Herrschenden wirklich begrenzen.',
    classify(
      'Bundesrepublik und DDR vor 1989: Welches Merkmal der Herrschaft gehört zu welchem Staat?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Ein Gericht kann Gesetze für verfassungswidrig erklären', 0],
        ['Regierungen wechseln nach Wahlen', 0],
        ['Eine Partei darf gegen die Regierung Wahlkampf führen', 0],
        ['Die Mandate sind vor der Wahl auf einer Einheitsliste verteilt', 1],
        ['Richter müssen dem sozialistischen Staat treu ergeben sein', 1],
        ['Der Führungsanspruch einer Partei steht in der Verfassung', 1],
      ],
      'Entscheidend ist nicht das Wort „demokratisch“, sondern ob Macht begrenzt, kontrolliert und friedlich abwählbar ist.',
    ),
    'ordnung',
  ],
  [
    'zonen-karte',
    'Die Siegermächte teilten Deutschland 1945 in Besatzungszonen. Aus diesen Gebieten gingen 1949 zwei Staaten hervor, die verschiedenen Bündnissystemen angehörten.',
    map({
      mode: 'color',
      map: 'deutschland-1945',
      question: 'Aus welchen Zonen entstand 1949 welcher Staat? Färbe die vier Zonen ein.',
      categories: ['Bundesrepublik', 'DDR'],
      regions: ['britisch', 'franzoesisch', 'amerikanisch', 'sowjetisch'],
      names: false,
      answers: { Bundesrepublik: ['britisch', 'franzoesisch', 'amerikanisch'], DDR: ['sowjetisch'] },
      solution: 'Bundesrepublik: britische, französische und amerikanische Zone; DDR: sowjetische Zone',
      explanation: 'Die drei westlichen Zonen wurden zur Bundesrepublik, die sowjetische Zone zur DDR. Die Berliner Sektoren blieben unter einem Sonderstatus.',
    }),
    'zonen',
  ],
  [
    'konkurrenz-ursache',
    'Entscheidungen in einem Staat lösten häufig Reaktionen im anderen aus. Daraus ergaben sich Wechselwirkungen, die eine getrennte Betrachtung übersieht.',
    cause(
      'Deutsche Teilung 1949–1989: Verbinde jede Entwicklung mit der Reaktion, die sie begünstigte.',
      [
        ['Wirtschaftlicher Aufschwung im Westen zieht Menschen an', 'Die SED sperrt 1961 den Fluchtweg über Berlin'],
        ['Bonn erkennt 1969 an, dass in Deutschland zwei Staaten bestehen', 'Verhandlungen über Verträge zwischen beiden werden möglich'],
        ['Westfernsehen ist in vielen Teilen der DDR zu empfangen', 'Viele DDR-Bürger vergleichen ihren Alltag mit dem im Westen'],
        ['Die Bundesrepublik tritt 1955 der NATO bei', 'Die DDR wird im selben Jahr Mitglied im Warschauer Vertrag'],
      ],
      'Die Beispiele zeigen Konkurrenz und Vergleich: Die Entwicklung eines Staates ließ sich nie ganz vom anderen abschirmen.',
    ),
    'verflechtung',
  ],
  [
    'selbstbild',
    'Jeder Staat begründete seine Legitimität gegen den anderen. Diese Selbstbilder sind Teil der Konkurrenz und nicht schon Beschreibungen der Wirklichkeit.',
    match(
      'Systemkonkurrenz im geteilten Deutschland: Ordne jeder Formel zu, wer sie so vertrat.',
      [
        ['„Freiheit und Rechtsstaat gegen Diktatur“', 'Bundesrepublik über sich selbst'],
        ['„Antifaschistischer Friedensstaat“', 'DDR-Führung über sich selbst'],
        ['„Spalterregime in der Zone“', 'westliche Stimmen über die DDR'],
        ['„Revanchisten in Bonn“', 'DDR-Propaganda über die Bundesregierung'],
      ],
      'sowjetische Führung über die westlichen Alliierten',
      'Selbstbilder und Feindbilder wurden aufeinander bezogen. Ein Sachurteil prüft sie an den Verfassungen und der Praxis.',
    ),
    'selbstbild',
  ],
  [
    'flucht-zahl',
    'Zwischen 1949 und dem Bau der Mauer verließen viele Menschen die DDR. Die bpb nennt rund 2,7 Millionen.',
    mc(
      'Befund: Von 1949 bis 1961 flohen rund 2,7 Millionen Menschen aus der DDR in die Bundesrepublik, darunter viele gut Ausgebildete. Welches Sachurteil ist damit gedeckt?',
      'Der Staat verlor so viele Arbeitskräfte, dass die offene Grenze seinen Bestand gefährdete.',
      [
        'Die Flucht zeigt, dass die Zurückgebliebenen die DDR aus Überzeugung unterstützten.',
        'Die Flucht belegt, dass wirtschaftliche Gründe die Menschen zum Weggang bewogen und politische kaum zählten.',
        'Die Flucht beweist, dass die DDR schon 1949 keine Aussicht hatte, mehr als zehn Jahre zu bestehen.',
      ],
      'Die Zahlen belegen das Ausmaß und die Belastung, aber nicht die einzelnen Motive oder die Einstellung der Bleibenden.',
    ),
    'flucht',
  ],
  [
    'sachurteil-diktatur',
    'Der Begriff Diktatur beschreibt eine Herrschaft ohne wirksame Gewaltenteilung, freie Wahlen und rechtlich geschützte Opposition. In der Forschung wird darüber gestritten, mit welchen Zusätzen sich die Herrschaft in der DDR am besten beschreiben lässt.',
    mc(
      'Befund: In der DDR führte die SED, Wahlen boten keine Auswahl, und das MfS überwachte die Bevölkerung. Manche Menschen hatten dennoch ein erfülltes Privatleben. Welches Urteil ist gedeckt?',
      'Die DDR war eine Diktatur, auch wenn viele Menschen darin Freiräume fanden und nutzten.',
      [
        'Die DDR war keine Diktatur, weil ein erfülltes Privatleben gegen Unterdrückung spricht.',
        'Die DDR war nur in den 1950er Jahren eine Diktatur und später eine offene Gesellschaft.',
        'Das Urteil Diktatur verbietet, über Alltag und Zufriedenheit in der DDR zu forschen.',
      ],
      'Der Charakter der Herrschaft und die Erfahrung einzelner Menschen sind verschiedene Ebenen. Beide lassen sich untersuchen, ohne die eine gegen die andere auszuspielen.',
    ),
  ],
  [
    'erfundene-stimme',
    'Erinnerungen an die Teilung fallen verschieden aus. Überprüfbare Aussagen, Erklärungen und Wertungen sollte man auseinanderhalten.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Podiumsbeitrag zur deutschen Teilung: Ordne die Sätze danach, ob sie eine überprüfbare Angabe, eine Erklärung oder eine Wertung enthalten.',
      source: example('Aus einem Podiumsgespräch über die Teilung'),
      categories: ['überprüfbare Angabe', 'Erklärung', 'Wertung'],
      segments: [
        { text: 'Die Berliner Mauer wurde 1961 errichtet.', category: 'überprüfbare Angabe' },
        { text: 'Die Führung schloss die Grenze, weil ihr die Menschen davonliefen.', category: 'Erklärung' },
        { text: 'Dass Familien getrennt wurden, war unmenschlich.', category: 'Wertung' },
        { text: 'Beide deutschen Staaten wurden 1973 Mitglied der Vereinten Nationen.', category: 'überprüfbare Angabe' },
        { text: 'Die Entspannung machte Verträge möglich, weil beide Blöcke Risiken begrenzen wollten.', category: 'Erklärung' },
        { text: 'Die Ostverträge verdienen uneingeschränktes Lob.', category: 'Wertung' },
      ],
      solution: 'Angaben: Mauerbau 1961, UN-Beitritt 1973; Erklärungen: Fluchtbewegung, Entspannung; Wertungen: unmenschlich, uneingeschränktes Lob',
      explanation: 'Angaben lassen sich an Quellen prüfen, Erklärungen sind Zusammenhänge, über die man streiten kann, Wertungen beurteilen nach einem Maßstab.',
    }),
  ],
  [
    'kontinuitaet-ns',
    'Beide Staaten mussten sich zum Erbe der NS-Zeit verhalten. Sie taten es mit unterschiedlichen Begründungen und mit eigenen Versäumnissen.',
    classify(
      'Umgang mit der NS-Vergangenheit: Welcher Befund gehört zu welchem Staat?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Viele frühere NSDAP-Mitglieder kehren in Ämter zurück', 0],
        ['1952 wird mit Israel ein Entschädigungsabkommen geschlossen', 0],
        ['Der Antifaschismus wird zur Staatsdoktrin erklärt', 1],
        ['Die Verantwortung für die Verbrechen wird vor allem dem Westen zugeschoben', 1],
      ],
      'Beide Staaten hatten Lücken: im Westen personelle Kontinuitäten, im Osten eine Deutung, die eigene Mitverantwortung ausklammerte.',
    ),
    'ns-erbe',
  ],
  [
    'reife',
    'Verfassungstexte zeigen, was ein Staat beansprucht. Ob er den Anspruch erfüllt, zeigt erst die Praxis.',
    multi(
      'Welche zwei Vorgehensweisen helfen, Anspruch und Wirklichkeit der Verfassungen beider deutscher Staaten zu prüfen? Wähle beide.',
      ['Den Text mit Akten zur Praxis vergleichen', 'Fragen, ob Betroffene Rechte vor Gericht durchsetzen konnten'],
      ['Prüfen, ob die Verfassung die wichtigen Grundrechte aufzählt', 'Die Darstellung der jeweiligen Regierung über die Umsetzung übernehmen', 'Prüfen, ob sich der Staat in der Verfassung demokratisch nennt'],
      'Erst der Vergleich mit Praxis und Rechtsschutz zeigt, ob ein Recht wirklich gilt.',
    ),
  ],
  [
    'staatsangehoerigkeit',
    'Das Staatsangehörigkeitsrecht war zwischen beiden deutschen Staaten umstritten. Die DDR führte 1967 eine eigene Staatsbürgerschaft ein, die Bundesrepublik erkannte diese Trennung nicht an.',
    mc(
      'Die Bundesrepublik hielt an einer gemeinsamen deutschen Staatsangehörigkeit fest. Welche Folge hatte das für Geflüchtete aus der DDR?',
      'Sie konnten im Westen als Deutsche aufgenommen werden, ohne eingebürgert zu werden.',
      [
        'Sie erhielten nur dann Asyl, wenn sie eine politische Verfolgung nachweisen konnten.',
        'Sie mussten vor der Aufnahme ein Einbürgerungsverfahren wie Ausländer durchlaufen.',
        'Seit dem Grundlagenvertrag von 1972 galten sie als Ausländer mit Sonderrechten.',
      ],
      'Die gemeinsame Staatsangehörigkeit machte die Bundesrepublik für Ausreisende offen und blieb ein Streitpunkt mit der DDR.',
    ),
    'staatsangehoerigkeit',
  ],
])

// ---------------------------------------------------------------------------
// 2 Demokratieaufbau Bundesrepublik: Grundgesetz als Weiterentwicklung Weimars und Gegenmodell zur Diktatur
// ---------------------------------------------------------------------------
const BRD = topic('brd', 'Grundgesetz für die Bundesrepublik Deutschland', [
  [
    'gruendungsweg',
    'Die westlichen Besatzungsmächte gaben 1948 den Auftrag, eine Verfassung für ihre Zonen auszuarbeiten. Ein Gremium aus Abgeordneten der Landtage erarbeitete den Text.',
    sort(
      'Ordne die Schritte zum Grundgesetz 1948/49 (früheste zuerst).',
      [
        'Die Westmächte beauftragen die Ministerpräsidenten',
        'Der Parlamentarische Rat beginnt seine Beratungen',
        'Die Militärgouverneure genehmigen den Text',
        'Das Grundgesetz wird verkündet',
      ],
      'Juli 1948 Frankfurter Dokumente, September 1948 Parlamentarischer Rat, 12. Mai 1949 Genehmigung, 23. Mai 1949 Verkündung.',
    ),
    'gruendung',
  ],
  [
    'machtwechsel',
    'Eine Demokratie zeigt ihre Stabilität auch daran, wie Regierungen wechseln. In der Bundesrepublik geschah dies mehrfach auf verfassungsmäßigem Weg.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen der parlamentarischen Demokratie in der Bundesrepublik auf den Zeitstrahl.',
      axis: { min: 1945, max: 1990, step: 1, tickStep: 10 },
      events: [
        { label: 'Erste Wahl zum Bundestag', year: 1949, tolerance: 1 },
        { label: 'Gleichberechtigungsgesetz', year: 1957, tolerance: 2 },
        { label: 'SPD stellt erstmals den Kanzler', year: 1969, tolerance: 1 },
        { label: 'Kanzlersturz durch Misstrauensvotum', year: 1982, tolerance: 1 },
      ],
      solution: '1949, 1957, 1969, 1982',
      explanation: '1949 begann der Bundestag, 1957 passte ein Gesetz das Familienrecht an, 1969 wechselte die führende Regierungspartei, 1982 wählte der Bundestag Helmut Kohl anstelle von Helmut Schmidt.',
    }),
    'wechsel',
  ],
  [
    'kanzler-vergleich',
    'Die Weimarer Verfassung und das Grundgesetz regeln die Wahl und den Sturz der Regierung unterschiedlich. Ein Vergleich der Schemata macht die Unterschiede sichtbar.',
    scheme({
      mode: 'compare',
      before: {
        title: 'Weimar',
        year: '1919',
        boxes: [
          { id: 'volk', label: 'Volk', row: 3, col: 1, group: true },
          { id: 'praesident', label: 'Präsident', row: 0, col: 0 },
          { id: 'reichstag', label: 'Reichstag', row: 1, col: 1 },
          { id: 'kanzler', label: 'Kanzler', row: 0, col: 2 },
        ],
        relations: [
          { from: 'volk', to: 'praesident', kind: 'waehlt' },
          { from: 'volk', to: 'reichstag', kind: 'waehlt' },
          { from: 'praesident', to: 'kanzler', kind: 'ernennt' },
          { from: 'reichstag', to: 'kanzler', kind: 'kontrolliert' },
        ],
      },
      scheme: {
        title: 'Grundgesetz',
        year: '1949',
        boxes: [
          { id: 'volk', label: 'Volk', row: 3, col: 1, group: true },
          { id: 'praesident', label: 'Präsident', row: 0, col: 0 },
          { id: 'reichstag', label: 'Bundestag', row: 1, col: 1 },
          { id: 'kanzler', label: 'Kanzler', row: 0, col: 2 },
        ],
        relations: [
          { from: 'volk', to: 'reichstag', kind: 'waehlt' },
          { from: 'reichstag', to: 'kanzler', kind: 'waehlt' },
          { from: 'praesident', to: 'kanzler', kind: 'ernennt' },
          { from: 'reichstag', to: 'kanzler', kind: 'kontrolliert' },
        ],
      },
      targets: ['reichstag>kanzler:waehlt'],
      question: 'Vereinfachtes Schema: Welche Beziehung gibt dem Parlament 1949 ein neues Recht bei der Regierungsbildung?',
      solution: 'Der Bundestag wählt den Bundeskanzler.',
      explanation: 'In Weimar ernannte der Präsident den Kanzler, der Bundestag wählt ihn dagegen selbst (Art. 63). Auch die Volkswahl des Präsidenten entfiel.',
    }),
    'kanzler',
  ],
  [
    'misstrauen-quelle',
    'Art. 54 der Weimarer Verfassung und Art. 67 des Grundgesetzes regeln, wie ein Parlament der Regierung das Vertrauen entzieht. Die Unterschiede in den Bedingungen sind entscheidend.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Bestimmung des Grundgesetzes oder der Weimarer Verfassung verlangt einen Nachfolger, welche lässt den Sturz ohne ihn zu? Markiere.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 67', 1949, 'BGBl. 1949, S. 1'),
      second: {
        source: original('Nationalversammlung', 'Weimarer Verfassung, Art. 54', 1919, 'RGBl. 1919, S. 1383'),
        segments: [
          { text: 'Der Reichskanzler und die Reichsminister bedürfen zu ihrer Amtsführung des Vertrauens des Reichstags.' },
          { text: 'Jeder von ihnen muß zurücktreten, wenn ihm der Reichstag durch ausdrücklichen Beschluß sein Vertrauen entzieht.', category: 'Sturz ohne Nachfolger möglich' },
        ],
      },
      categories: ['Nachfolger ist Pflicht', 'Sturz ohne Nachfolger möglich'],
      segments: [
        { text: 'Der Bundestag kann dem Bundeskanzler das Mißtrauen nur dadurch aussprechen, daß er mit der Mehrheit seiner Mitglieder einen Nachfolger wählt und den Bundespräsidenten ersucht, den Bundeskanzler zu entlassen.', category: 'Nachfolger ist Pflicht' },
        { text: 'Der Bundespräsident muß dem Ersuchen entsprechen und den Gewählten ernennen.' },
        { text: 'Zwischen dem Antrage und der Wahl müssen achtundvierzig Stunden liegen.' },
      ],
      solution: 'GG Art. 67 (1): nur mit Nachfolgerwahl; WRV Art. 54: Sturz durch bloßen Vertrauensentzug',
      explanation: 'Das konstruktive Misstrauensvotum verhindert, dass nur eine „Verhinderungsmehrheit“ eine Regierung stürzt, ohne eine neue bilden zu können.',
    }),
    'kanzler',
  ],
  [
    'kanzlerwechsel-1982',
    'Im Herbst 1982 zerbrach die Koalition aus SPD und FDP. Die FDP verbündete sich mit CDU und CSU, ohne dass zuvor neu gewählt worden war.',
    mc(
      'Befund: 1982 wählte der Bundestag mitten in der Wahlperiode Helmut Kohl (CDU) anstelle von Helmut Schmidt (SPD) zum Kanzler. Die FDP hatte den Partner gewechselt. Welches Urteil ist gedeckt?',
      'Der Wechsel entsprach dem Grundgesetz, auch ohne dass die Wähler vorher neu entschieden hatten.',
      [
        'Der Wechsel verstieß gegen das Grundgesetz, weil ein Kanzler nur nach Neuwahlen abgelöst werden darf.',
        'Der Wechsel zeigt, dass der Bundespräsident den Kanzler auch gegen die Mehrheit bestimmen kann.',
        'Der Wechsel zeigt, dass der Bundestag eine Regierung stürzen kann, ohne eine neue zu bilden.',
      ],
      'Art. 67 verlangt die Wahl eines Nachfolgers durch die Mehrheit der Mitglieder. Ob ein Wechsel ohne Neuwahl politisch überzeugt, ist eine andere Frage.',
    ),
    'kanzler',
  ],
  [
    'grundrechte-quelle',
    'Das Grundgesetz stellt die Grundrechte an den Anfang. Sie sollen Menschen vor Übergriffen schützen und zugleich die Staatsorgane binden.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Sätze des Grundgesetzes von 1949 verbürgen dem Einzelnen Freiheiten, welche verpflichten die Staatsgewalt? Markiere.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 1, 2 und 5 (Auszüge)', 1949, 'BGBl. 1949, S. 1'),
      categories: ['Freiheit des Einzelnen', 'Bindung des Staates'],
      segments: [
        { text: 'Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt.', category: 'Bindung des Staates' },
        { text: 'Die nachfolgenden Grundrechte binden Gesetzgebung, Verwaltung und Rechtsprechung als unmittelbar geltendes Recht.', category: 'Bindung des Staates' },
        { text: 'Jeder hat das Recht auf die freie Entfaltung seiner Persönlichkeit, soweit er nicht die Rechte anderer verletzt […].', category: 'Freiheit des Einzelnen' },
        { text: 'Jeder hat das Recht seine Meinung in Wort, Schrift und Bild frei zu äußern und zu verbreiten […].', category: 'Freiheit des Einzelnen' },
      ],
      context: 'Art. 1 Abs. 1 und 3, Art. 2 Abs. 1, Art. 5 Abs. 1.',
      solution: 'Freiheiten: Persönlichkeitsentfaltung, Meinungsfreiheit; Bindung: Achtungs- und Schutzpflicht, Bindung aller Gewalten',
      explanation: 'Anders als in Weimar gelten die Grundrechte unmittelbar und binden alle drei Gewalten. Der Staat muss achten und schützen.',
    }),
    'grundrechte',
  ],
  [
    'prinzipien',
    'Art. 20 des Grundgesetzes nennt Grundsätze der staatlichen Ordnung. Diese Grundsätze lassen sich an Beispielen wiederfinden.',
    classify(
      'Art. 20 des Grundgesetzes der Bundesrepublik: Welches Staatsprinzip zeigt sich vor allem an diesem Beispiel?',
      ['Demokratie', 'Rechtsstaat', 'Sozialstaat', 'Bundesstaat'],
      [
        ['Das Volk wählt in regelmäßigen Abständen seine Vertretung', 0],
        ['Gerichte heben eine rechtswidrige Verfügung einer Behörde auf', 1],
        ['Eine Versicherung sichert gegen Armut im Alter ab', 2],
        ['Die Länder beschließen über eigene Schulgesetze', 3],
      ],
      'Demokratie, Rechtsstaat, Sozialstaat und Bundesstaat ergänzen sich und sind in ihrem Kern nach Art. 79 Abs. 3 nicht änderbar.',
    ),
    'prinzipien',
  ],
  [
    'ewigkeit',
    'Eine Verfassung regelt, wie sie geändert werden kann. Artikel 79 des Grundgesetzes enthält dazu drei Absätze.',
    mc(
      'Was unterscheidet Art. 79 Abs. 3 GG von den Änderungsregeln der Weimarer Verfassung?',
      'Er entzieht Kerngrundsätze jeder Änderung, auch mit verfassungsändernder Mehrheit.',
      [
        'Er verlangt für Änderungen an diesen Grundsätzen zusätzlich eine Volksabstimmung.',
        'Er hebt für diese Grundsätze die nötige Mehrheit von zwei Dritteln auf drei Viertel an.',
        'Er verbietet jede Änderung am Wortlaut aller Grundrechtsartikel.',
      ],
      'In Weimar konnte eine Zweidrittelmehrheit grundsätzlich alles ändern. Die „Ewigkeitsklausel“ zieht Lehren aus 1933.',
    ),
  ],
  [
    'antwort-weimar',
    'Die Mitglieder des Parlamentarischen Rates hatten Erfahrungen mit der Weimarer Republik und ihrem Ende. Viele Regelungen reagieren darauf.',
    match(
      'Ordne jeder Schwäche der Weimarer Republik die Antwort des Grundgesetzes von 1949 zu.',
      [
        ['Präsident regiert mit Notverordnungen', 'Das Staatsoberhaupt erhält vor allem repräsentative Aufgaben'],
        ['Regierungen werden ohne Ersatz gestürzt', 'Ein Kanzler fällt nur, wenn ein Nachfolger gewählt wird'],
        ['Feinde der Ordnung nutzen die Freiheit', 'Ein Gericht kann verfassungswidrige Parteien verbieten'],
        ['Grundrechte gelten nur eingeschränkt', 'Grundrechte binden alle Gewalten unmittelbar'],
      ],
      'Volksentscheide ergänzen die Gesetzgebung des Bundes',
      'Die Antworten des Grundgesetzes zielen auf stabile Regierungen, geschützte Rechte und eine abwehrbereite Ordnung.',
    ),
    'weimar-antwort',
  ],
  [
    'stabilitaet',
    'Verfassungen können Instabilität nur begrenzt verhindern. Manche Regeln wirken auf die Bildung von Regierungen und Parlamenten.',
    multi(
      'Welche zwei Regelungen der Bundesrepublik erschweren kurzlebige Regierungen und Zersplitterung des Bundestags? Wähle beide.',
      ['Kanzlersturz nur durch Wahl eines Nachfolgers', 'Sperrklausel im Wahlrecht'],
      ['Volksentscheide über Bundesgesetze', 'Direktwahl des Präsidenten', 'Auflösung des Bundestags auf Wunsch des Präsidenten'],
      'Die Sperrklausel (heute 5 %) hält Kleinstparteien fern; das konstruktive Misstrauensvotum bindet den Sturz an eine neue Mehrheit.',
    ),
    'stabilitaet',
  ],
  [
    'beteiligung',
    'Die Wahlbeteiligung bei Bundestagswahlen war unterschiedlich hoch. Sie kann ein Hinweis auf Interesse und Mobilisierung sein, sagt aber nicht alles über die Zustimmung.',
    bars({
      question: 'Wahlbeteiligung bei Bundestagswahlen (auf 5 % gerundet): 1949 80 %, 1953 85 %, 1972 90 %, 1990 80 %. Baue das Säulendiagramm.',
      categories: ['1949', '1953', '1972', '1990'],
      data: [80, 85, 90, 80],
      yMax: 100,
      step: 5,
      yLabel: 'Prozent',
      solution: '80 %, 85 %, 90 %, 80 %',
      explanation: 'Am höchsten war die Beteiligung 1972 in einer umstrittenen Wahl um die Ostpolitik. Aussagegrenze: Die Quote zeigt nicht, warum Menschen wählten oder wegblieben.',
    }),
    'beteiligung',
  ],
  [
    'alltag-anspruch',
    'Die Verfassung verspricht Gleichberechtigung. Im Alltag der 1950er Jahre blieben Vorrechte bestehen, die Gerichte und Gesetzgeber erst nach und nach änderten.',
    classify(
      'Bundesrepublik der 1950er Jahre: Anspruch des Grundgesetzes oder damalige Wirklichkeit?',
      ['Anspruch der Verfassung', 'Wirklichkeit'],
      [
        ['Männer und Frauen sind gleichberechtigt', 0],
        ['Niemand darf wegen seines Glaubens benachteiligt werden', 0],
        ['Bis 1959 hat der Vater in Erziehungsfragen das letzte Wort', 1],
        ['Homosexuelle Handlungen zwischen Männern bleiben strafbar', 1],
      ],
      'Art. 3 GG formuliert den Anspruch. Der väterliche Stichentscheid wurde erst 1959 aufgehoben, § 175 galt noch lange verschärft.',
    ),
    'anspruch',
  ],
  [
    'neubeginn',
    'Historiker diskutieren, ob der Weststaat ein Neubeginn oder eine Wiederherstellung alter Verhältnisse war. Beide Fragen haben Befunde auf ihrer Seite.',
    mc(
      'Befund: Die Verfassung zog Lehren aus Weimar; zugleich kehrten viele frühere NS-Funktionsträger in Ämter zurück. Welches Sachurteil ist gedeckt?',
      'Neu war die Ordnung in ihren Institutionen, bei Personen gab es starke Kontinuitäten.',
      [
        'Der Weststaat setzte den NS-Staat im Wesentlichen fort, weil viele Funktionsträger blieben.',
        'Die neue Verfassung zeigt, dass 1949 auch das Personal weitgehend ausgetauscht war.',
        'Die personellen Kontinuitäten zeigen, dass die Verfassung kaum Wirkung entfaltet hat.',
      ],
      'Institutionen und Personal folgen unterschiedlichen Logiken. Ein Urteil muss beide Ebenen auseinanderhalten.',
    ),
    'neubeginn',
  ],
  [
    'praesident',
    'Der Bundespräsident wird nach dem Grundgesetz nicht direkt vom Volk gewählt. Die Verfassungsväter und -mütter wollten damit eine Lehre ziehen.',
    mc(
      'Der Parlamentarische Rat wollte keine Volkswahl des Staatsoberhaupts. Welche Begründung passt zu den Erfahrungen mit Weimar?',
      'Ein direkt gewählter Präsident könnte sich als Gegenmacht zum Parlament verstehen.',
      [
        'Die Volkswahl sollte auf den Kanzler übergehen, damit er vom Parlament unabhängig wird.',
        'Hitler war 1933 selbst durch eine Volkswahl Reichspräsident geworden.',
        'Die Westmächte hatten 1948 einen von ihnen ernannten Präsidenten vorgeschrieben.',
      ],
      'Hindenburg hatte als Volkspräsident eine Legitimation neben dem Parlament. Das Grundgesetz sollte diese Doppelung vermeiden.',
    ),
    'weimar-antwort',
  ],
  [
    'kommentar',
    'Verfassungen werden unterschiedlich bewertet. Zustimmung und Kritik beziehen sich oft auf verschiedene Maßstäbe.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Debattenbeitrag: Markiere, was das Grundgesetz als Fortschritt lobt und was eine Grenze benennt.',
      source: example('Aus einer Kursdebatte über das Grundgesetz'),
      categories: ['Fortschritt', 'Grenze'],
      segments: [
        { text: 'Gerichte können die Regierung nun an die Verfassung binden.', category: 'Fortschritt' },
        { text: 'Die Würde des Menschen steht an erster Stelle.', category: 'Fortschritt' },
        { text: 'Die Menschen im Osten konnten über diesen Text nicht mitentscheiden.', category: 'Grenze' },
        { text: 'Über das Grundgesetz stimmten die Landtage ab, nicht das Volk.', category: 'Grenze' },
        { text: 'Die Beratungen begannen 1948 in Bonn.' },
      ],
      solution: 'Fortschritt: Bindung durch Gerichte, Menschenwürde; Grenzen: fehlende Mitwirkung im Osten, keine Volksabstimmung',
      explanation: 'Die Jahresangabe ist eine Information ohne Urteil. Lob und Kritik beziehen sich auf Rechtsschutz und Legitimation.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// 3 SED-Diktatur und Teilung: Gründung, Verfassung, Herrschaftsanspruch, Wahlen
// ---------------------------------------------------------------------------
const DDR = topic('ddr-diktatur', 'Sozialistische Einheitspartei Deutschlands', [
  [
    'weg-zur-macht',
    'In der sowjetischen Besatzungszone wurden Parteien und Verwaltung schrittweise auf die Führung einer Partei ausgerichtet. 1949 entstand ein eigener Staat.',
    sort(
      'Ordne die Schritte zur Macht der SED zwischen 1946 und 1952 (früheste zuerst).',
      [
        'KPD und SPD werden in der Ostzone zur SED vereinigt',
        'Die Deutsche Demokratische Republik wird gegründet',
        'Bei der ersten Volkskammerwahl steht nur eine Einheitsliste zur Wahl',
        'Die Länder werden durch Bezirke ersetzt',
      ],
      'April 1946 SED, Oktober 1949 DDR, Oktober 1950 Volkskammerwahl, 1952 Bezirke. Die Macht wurde Schritt für Schritt zentralisiert.',
    ),
    'aufbau',
  ],
  [
    'wahlrecht49',
    'Die Verfassung der DDR von 1949 regelte, wie die Volkskammer gewählt werden und wer Kandidaten aufstellen sollte. Die erste Wahl fand erst im Oktober 1950 statt.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was verspricht die DDR-Verfassung von 1949 den Wählern, und wo knüpft sie Kandidaturen an Bedingungen? Markiere.',
      source: original('Deutscher Volksrat', 'Verfassung der DDR, Art. 13, 51, 53 und 54 (Auszüge)', 1949, 'in Kraft seit 7.10.1949, GBl. DDR 1949, S. 5'),
      categories: ['Versprechen an Wähler', 'Bedingung für Kandidaturen'],
      segments: [
        { text: 'Die Abgeordneten werden in allgemeiner, gleicher, unmittelbarer und geheimer Wahl nach den Grundsätzen des Verhältniswahlrechtes auf die Dauer von vier Jahren gewählt.', category: 'Versprechen an Wähler' },
        { text: 'Wahlvorschläge für die Volkskammer dürfen nur die Vereinigungen aufstellen, die nach ihrer Satzung die demokratische Gestaltung des staatlichen und gesellschaftlichen Lebens der gesamten Republik erstreben und deren Organisation das ganze Staatsgebiet umfaßt.', category: 'Bedingung für Kandidaturen' },
        { text: 'Wahlvorschläge zur Volkskammer können nur von solchen Vereinigungen eingereicht werden, die den Voraussetzungen des Artikel 13 Abs. 2 entsprechen.', category: 'Bedingung für Kandidaturen' },
        { text: 'Die Wahl findet an einem Sonntag oder gesetzlichen Feiertag statt.' },
        { text: 'Wahlfreiheit und Wahlgeheimnis werden gewährleistet.', category: 'Versprechen an Wähler' },
      ],
      solution: 'Versprechen: allgemeine und geheime Wahl, Wahlfreiheit; Bedingung: nur bestimmte Vereinigungen dürfen Kandidaten aufstellen',
      explanation: 'Die Zusagen klingen demokratisch. Was als „demokratische Gestaltung“ galt, bestimmte in der Praxis die SED; so ließ sich die Auswahl vor der Wahl begrenzen.',
    }),
    'verfassung-wahl',
  ],
  [
    'gewalteneinheit',
    'Die Verfassung von 1968 beschreibt die Volkskammer als oberstes Machtorgan. Sie verknüpft Beschließen und Ausführen in einem Prinzip.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle belegt, dass die DDR-Verfassung von 1968 die Gewaltenteilung zurückweist?',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 47 und 48 (Auszüge)', 1968, 'GBl. DDR I 1968, S. 199'),
      statement: 'Gesetzgebung und Ausführung sollen nicht getrennt sein.',
      segments: [
        { text: 'Die Volkskammer ist das oberste staatliche Machtorgan der Deutschen Demokratischen Republik.' },
        { text: 'Sie entscheidet in ihren Plenarsitzungen über die Grundfragen der Staatspolitik.' },
        { text: 'Die Volkskammer ist das einzige verfassungs- und gesetzgebende Organ in der Deutschen Demokratischen Republik.' },
        { text: 'Die Volkskammer verwirklicht in ihrer Tätigkeit den Grundsatz der Einheit von Beschlußfassung und Durchführung.', evidence: true },
      ],
      solution: 'Grundsatz der Einheit von Beschlussfassung und Durchführung',
      explanation: 'Die Einheit von Beschließen und Ausführen ersetzt die Gewaltenteilung. Kontrolle durch eine unabhängige Instanz ist so nicht vorgesehen.',
    }),
    'gewaltenteilung',
  ],
  [
    'machtzentrum',
    'Die Verfassung nannte die Volkskammer das oberste Machtorgan. Die wichtigen Entscheidungen fielen aber in der Führung der SED.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Herrschaft in der DDR',
        year: 'vereinfacht',
        boxes: [
          { id: 'buero', label: 'Politbüro|der SED', row: 0, col: 1 },
          { id: 'kammer', label: 'Volks-|kammer', row: 1, col: 0 },
          { id: 'rat', label: 'Minister-|rat', row: 1, col: 2 },
          { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 1, group: true },
        ],
        relations: [
          { from: 'volk', to: 'kammer', kind: 'waehlt' },
          { from: 'kammer', to: 'rat', kind: 'waehlt' },
          { from: 'buero', to: 'rat', kind: 'weist' },
          { from: 'buero', to: 'kammer', kind: 'weist' },
        ],
      },
      categories: ['Machtzentrum', 'formales Staatsorgan'],
      answers: { buero: 'Machtzentrum', kammer: 'formales Staatsorgan', rat: 'formales Staatsorgan' },
      question: 'Herrschaft in der DDR: Ordne die drei Organe ein. Wo wurde tatsächlich entschieden, was war vor allem Verfassungsform?',
      solution: 'Machtzentrum: Politbüro; formale Staatsorgane: Volkskammer, Ministerrat',
      explanation: 'Die Staatsorgane führten Beschlüsse der Partei aus. Die Wahlen boten keine Auswahl zwischen Regierungen.',
    }),
    'machtzentrum',
  ],
  [
    'mandate-vorab',
    'Bei Wahlen zur Volkskammer standen die Kandidaten auf einer gemeinsamen Liste. Sie vereinte die SED, die anderen zugelassenen Parteien und Massenorganisationen.',
    classify(
      'Befund: Bei den Volkskammerwahlen der DDR stand vor der Wahl fest, wie viele Mandate jede Partei und Organisation erhielt. Ist die Folgerung damit gedeckt?',
      ['gedeckt', 'nicht gedeckt'],
      [
        ['Die Stimmabgabe entschied nicht über die Stärke der Gruppen', 0],
        ['Die SED konnte ihren Vorrang schon vorab absichern', 0],
        ['Mehrere Listenpartner sorgten für offenen Wettbewerb', 1],
        ['Die Wählenden verschoben mit ihrem Votum die Sitze', 1],
      ],
      'Wer die Sitzverteilung vorab festlegt, nimmt der Wahl ihre Aufgabe. Mehrere Listenpartner ersetzen keinen Wettbewerb.',
    ),
    'wahl',
  ],
  [
    'wahlfaelschung',
    'Bei der Kommunalwahl im Mai 1989 meldete die DDR eine Zustimmung von 98,85 %. Oppositionelle Gruppen zählten in Wahllokalen mit und erhoben den Vorwurf der Fälschung.',
    multi(
      'Welche zwei Umstände sprechen dagegen, das gemeldete Ergebnis der DDR-Kommunalwahl 1989 von 98,85 % als freie Zustimmung zu lesen? Wähle beide.',
      ['Es gab keine konkurrierenden Listen', 'Wer die Wahlkabine nutzte, konnte auffallen'],
      ['Gewählt wurden nur Vertretungen auf örtlicher Ebene', 'Auf der Liste standen Mitglieder mehrerer Parteien', 'Auf der Liste standen auch Mitglieder von Massenorganisationen'],
      'Ohne echte Auswahl und ohne geschütztes Wahlgeheimnis misst das Ergebnis nicht, wie Menschen wirklich dachten.',
    ),
    'wahl',
  ],
  [
    'forschungsbegriffe',
    'Die Forschung sucht nach Begriffen, die den Diktaturcharakter der DDR benennen und zugleich Gesellschaft und Alltag erfassen. Jeder Begriff setzt einen eigenen Schwerpunkt.',
    match(
      'Ordne jedem Forschungsbegriff zur Herrschaft in der DDR die Person zu, die ihn vertreten hat.',
      [
        ['durchherrschte Gesellschaft', 'Jürgen Kocka'],
        ['Konsensdiktatur', 'Martin Sabrow'],
        ['partizipative (partizipatorische) Diktatur', 'Mary Fulbrook'],
        ['Fürsorgediktatur', 'Konrad Jarausch'],
      ],
      'Hannah Arendt',
      'Die Begriffe stammen u. a. von Kocka (1994), Jarausch (1998) und Fulbrook (2005) und setzen voraus, dass die DDR eine Diktatur war; sie heben Durchdringung, Zustimmungsformen, Mitwirkung oder Sozialpolitik hervor.',
    ),
    'begriffe',
  ],
  [
    'kocka-deutung',
    'Jürgen Kocka hat 1994 im Aufsatz „Ein deutscher Sonderweg“ (APuZ) die DDR als „durchherrschte Gesellschaft“ beschrieben. Zugleich betonte er, dass sie mehr war als ein Produkt der Herrschaft.',
    mc(
      'Kocka nennt die DDR eine „durchherrschte Gesellschaft“. Was meint er damit vor allem?',
      'Partei und Staat drangen tief in Wirtschaft, Kultur und Alltag ein und lenkten sie.',
      [
        'Die SED konnte die Lebensbereiche nach Plan und ohne Widerstände steuern.',
        'Die Herrschaft blieb auf die Politik beschränkt, Wirtschaft und Kultur folgten eigenen Regeln.',
        'Die Gesellschaft wurde im Kern durch Terror und offene Gewalt zusammengehalten.',
      ],
      'Der Begriff betont Lenkung und Durchdringung. Kocka hält aber fest, dass es Grenzen dieses Zugriffs gab.',
    ),
    'kocka',
  ],
  [
    'konsens',
    'Der Historiker Martin Sabrow hat den Begriff „Konsensdiktatur“ eingebracht und 2024 in der Berliner Zeitung erläutert. Er fragt, warum diese Herrschaft auf die Zustimmung der Beherrschten angewiesen war.',
    mc(
      'Welche Aussage trifft, bezogen auf die DDR, den Gedanken der „Konsensdiktatur“ am besten?',
      'Die Herrschaft stützte sich auch auf sichtbare Zustimmung, die sie selbst erzeugte.',
      [
        'Die Herrschaft war eine Demokratie, weil die Mehrheit regelmäßig zustimmte.',
        'Die Zustimmung war so breit, dass die Herrschaft Überwachung und Zwang kaum brauchte.',
        'Die Herrschaft beruhte auf einer frei ausgehandelten Übereinkunft zwischen SED und Bevölkerung.',
      ],
      'Zustimmung wurde organisiert und eingefordert, etwa durch Aufmärsche und Wahlrituale. Sie ersetzt keine freie Wahl und keinen Rechtsschutz.',
    ),
    'konsens',
  ],
  [
    'anspruch-praxis',
    'Zwischen dem Text von 1949 und der Praxis lagen große Unterschiede. Sie zeigen sich bei Wahlen, Justiz und Grenzen.',
    classify(
      'Ordne zu: Stammt die Aussage aus der DDR-Verfassung von 1949 oder beschreibt sie die Praxis in der DDR?',
      ['Verfassungstext', 'Praxis'],
      [
        ['Jeder Bürger ist berechtigt, auszuwandern', 0],
        ['Das Streikrecht der Gewerkschaften ist gewährleistet', 0],
        ['Wer ohne Erlaubnis flieht, begeht eine Straftat', 1],
        ['Gewerkschaften handeln als verlängerter Arm der Partei', 1],
        ['Die Wahlen sind allgemein, gleich, unmittelbar und geheim', 0],
        ['Kandidaten stehen auf einer vorab abgestimmten Liste', 1],
      ],
      'Die Verfassung versprach Rechte, die in der Praxis beschränkt oder beseitigt wurden.',
    ),
    'anspruch',
  ],
  [
    'gleichschaltung',
    'Die SED baute ihre Macht über Parteien, Verwaltung, Massenorganisationen und Sicherheitsorgane aus. Die Mechanismen griffen ineinander.',
    cause(
      'Aufbau der SED-Herrschaft: Verbinde jede Maßnahme mit ihrer Wirkung.',
      [
        ['Andere Parteien werden an den Führungsanspruch gebunden', 'Eine Opposition im Parlament entsteht nicht'],
        ['Funktionäre werden von der Parteiführung ausgesucht', 'Die Verwaltung folgt den Vorgaben der Partei'],
        ['Jugend und Betriebe werden in Massenorganisationen erfasst', 'Die Führung erreicht den Alltag vieler Menschen'],
        ['Wahlen erhalten eine gemeinsame Liste', 'Das Ergebnis lässt sich vorab festlegen'],
      ],
      'Demokratische Formen blieben erhalten, ihr Inhalt wurde aber ersetzt.',
    ),
    'mechanismen',
  ],
  [
    'zwangsvereinigung',
    'Im April 1946 schlossen sich in der Ostzone KPD und SPD zusammen. Ein Teil der Sozialdemokraten widersetzte sich und wurde unter Druck gesetzt oder verfolgt.',
    mc(
      'Befund zur Gründung der SED 1946: Viele Sozialdemokraten wurden unter Druck gesetzt, Gegner verhaftet; in den Westsektoren Berlins lehnte eine Urabstimmung die sofortige Vereinigung ab. Welches Urteil ist gedeckt?',
      'Die Vereinigung war in der Ostzone nicht frei, weil Gegner unter Druck standen.',
      [
        'Die Vereinigung war frei, weil führende Sozialdemokraten wie Otto Grotewohl ihr zustimmten.',
        'Die Vereinigung entsprang vor allem dem Wunsch nach Einheit der Arbeiterparteien, Druck spielte kaum mit.',
        'Die Urabstimmung in Berlin zeigt, dass auch in der Ostzone eine Mehrheit zugestimmt hatte.',
      ],
      'Freiwilligkeit verlangt, dass auch ein Nein möglich ist. Der Druck der Besatzungsmacht und die Verfolgung von Gegnern sprechen dagegen.',
    ),
    'zwangsvereinigung',
  ],
  [
    'gruendungsdeutung',
    'Die Gründung der DDR wurde verschieden begründet. Die SED stellte sie als Antwort auf den Weststaat dar, westliche Stimmen als sowjetisches Werk.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundenen Stimmen zur Gründung der DDR 1949: Markiere, was als Rechtfertigung der SED und was als westliche Kritik zu lesen ist.',
      source: example('Aus zwei Leserbriefen zur Gründung der DDR'),
      context: 'Erfundene Stimmen aus dem Jahr 1949, für diese Aufgabe 2026 geschrieben.',
      categories: ['Rechtfertigung', 'Kritik'],
      segments: [
        { text: 'Erst hat der Westen gespalten, nun müssen wir antworten.', category: 'Rechtfertigung' },
        { text: 'Unser Staat steht für Frieden und Antifaschismus.', category: 'Rechtfertigung' },
        { text: 'Ohne freie Wahl kann niemand im Namen des Volkes sprechen.', category: 'Kritik' },
        { text: 'Hinter dem neuen Staat steht die sowjetische Besatzungsmacht.', category: 'Kritik' },
        { text: 'Die Gründung fand im Oktober statt.' },
      ],
      solution: 'Rechtfertigung: Antwort auf den Westen, Friedensstaat; Kritik: fehlende freie Wahl, sowjetischer Einfluss',
      explanation: 'Beide Seiten deuten dieselbe Gründung. Die Frage der Legitimität hängt an freien Wahlen.',
    }),
  ],
  [
    'daten-herrschaft',
    'Die Herrschaft der Partei veränderte über die Jahrzehnte ihre Formen. Auch an der Spitze der Partei gab es in dieser Zeit einen Wechsel.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen der SED-Herrschaft auf den Zeitstrahl.',
      axis: { min: 1945, max: 1985, step: 1, tickStep: 10 },
      events: [
        { label: 'Vereinigung zur SED', year: 1946, tolerance: 1 },
        { label: 'Aufbau des Sozialismus beschlossen', year: 1952, tolerance: 1 },
        { label: 'Neue sozialistische Verfassung', year: 1968, tolerance: 1 },
        { label: 'Honecker löst Ulbricht ab', year: 1971, tolerance: 1 },
      ],
      solution: '1946 SED, 1952 Aufbau des Sozialismus, 1968 neue Verfassung, 1971 Führungswechsel',
      explanation: 'Die SED entstand 1946, beschloss 1952 den „planmäßigen Aufbau“, gab dem Staat 1968 eine neue Verfassung und wechselte 1971 die Spitze.',
    }),
    'aufbau',
  ],
  [
    'blockparteien',
    'Neben der SED bestanden weitere Parteien. Sie erkannten die führende Rolle der SED an.',
    mc(
      'Warum machten die weiteren Parteien die DDR nicht zu einem Mehrparteiensystem im demokratischen Sinn?',
      'Sie erkannten die Führung der SED an und konkurrierten nicht um die Regierung.',
      [
        'Sie stellten keine Abgeordneten in der Volkskammer und blieben außerhalb des Parlaments.',
        'Sie waren verboten und konnten ihre Arbeit nur im Untergrund fortsetzen.',
        'Sie bildeten die parlamentarische Opposition, wurden aber in Abstimmungen stets überstimmt.',
      ],
      'Die „Blockparteien“ hatten Mitglieder und Ämter, aber keine eigene Machtperspektive.',
    ),
    'blockparteien',
  ],
])
// ---------------------------------------------------------------------------
// 4 Herrschaft in der DDR: Krisen 1953 und 1961
// ---------------------------------------------------------------------------
const STAAT = topic('ddr-staat', 'Aufstand vom 17. Juni 1953', [
  [
    'juni-tage',
    'Im Sommer 1953 folgten auf eine Kurswende der Partei Streiks und Demonstrationen. Die sowjetische Besatzungsmacht griff ein und behielt ihre Sonderregeln wochenlang bei.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Stationen des Sommers 1953 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1953-06-01', max: '1953-07-15', step: 'day' },
      events: [
        { label: 'SED beschließt den „Neuen Kurs“', date: '1953-06-09', tolerance: 2 },
        { label: 'Streiks und Proteste im ganzen Land', date: '1953-06-17', tolerance: 1 },
        { label: 'Ausnahmezustand in Berlin endet', date: '1953-07-11', tolerance: 3 },
      ],
      solution: '9. Juni, 17. Juni, 11. Juli 1953',
      explanation: 'Zwischen Kurswende und Aufstand lagen nur wenige Tage. Der Ausnahmezustand in Ost-Berlin wurde erst im Juli aufgehoben.',
    }),
    ['juni-ablauf', 'ausnahme'],
  ],
  [
    'bitterfeld',
    'Im Kreis Bitterfeld schickte eine Streikleitung am 17. Juni 1953 ein Telegramm mit Forderungen an die Regierung in Ost-Berlin. Sie gingen über Lohnfragen weit hinaus.',
    source({
      mode: 'text',
      question: 'Leitfrage: Worum ging es den Streikenden in Bitterfeld am 17. Juni 1953? Ordne die Forderungen zu.',
      source: original('Streikkomitee des Kreises Bitterfeld', 'Telegramm an die Regierung der DDR (Auszug)', 1953, '17.6.1953'),
      categories: ['Regierungsmacht', 'Rechte und Freiheit', 'Lebenslage'],
      segments: [
        { text: 'Rücktritt der sogenannten Deutschen Demokratischen Regierung, die sich durch Wahlmanöver an die Macht gebracht hat', category: 'Regierungsmacht' },
        { text: 'Bildung einer provisorischen Regierung aus den fortschrittlichen Werktätigen', category: 'Regierungsmacht' },
        { text: 'Freie, geheime, direkte Wahlen in vier Monaten', category: 'Rechte und Freiheit' },
        { text: 'Freilassung sämtlicher politischer Gefangener […]', category: 'Rechte und Freiheit' },
        { text: 'Sofortige Normalisierung des Lebensstandards', category: 'Lebenslage' },
        { text: 'Keine Repressalien gegen einen Streikenden', category: 'Rechte und Freiheit' },
      ],
      solution: 'Regierungsmacht: Rücktritt, provisorische Regierung; Rechte: freie Wahlen, Gefangene, keine Repressalien; Lebenslage: Lebensstandard',
      explanation: 'Der Protest verband wirtschaftliche Sorgen mit Forderungen nach Regierungswechsel, freien Wahlen und Rechtsschutz.',
    }),
    'forderungen',
  ],
  [
    'mauerbeschluss',
    'Am 12. August 1961 beschloss der Ministerrat der DDR Maßnahmen an den Grenzen zu West-Berlin. Am Tag darauf wurde der Beschluss veröffentlicht.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie rechtfertigt der Ministerrat der DDR 1961 die Grenzsperrung, und was bedeutet sie für die Menschen? Markiere.',
      source: original('Ministerrat der DDR', 'Beschluss vom 12. August 1961 (Auszug)', 1961, 'GBl. DDR II 1961, veröffentlicht am 13.8.1961'),
      categories: ['Rechtfertigung', 'Folge für Menschen'],
      segments: [
        { text: 'Zur Unterbindung der feindlichen Tätigkeit der revanchistischen und militaristischen Kräfte Westdeutschlands und Westberlins wird eine solche Kontrolle an den Grenzen […] eingeführt, wie sie an den Grenzen jedes souveränen Staates üblich ist.', category: 'Rechtfertigung' },
        { text: 'Es ist an den Westberliner Grenzen eine verläßliche Bewachung und eine wirksame Kontrolle zu gewährleisten, um der Wühltätigkeit den Weg zu verlegen.', category: 'Rechtfertigung' },
        { text: 'Diese Grenzen dürfen von Bürgern der Deutschen Demokratischen Republik nur noch mit besonderer Genehmigung passiert werden.', category: 'Folge für Menschen' },
        { text: 'Solange Westberlin nicht in eine entmilitarisierte neutrale Freie Stadt verwandelt ist, bedürfen Bürger der Hauptstadt […] für das Überschreiten der Grenzen nach Westberlin einer besonderen Bescheinigung.', category: 'Folge für Menschen' },
        { text: 'Für den Transitverkehr zwischen Westberlin und Westdeutschland durch die Deutsche Demokratische Republik wird an den bisherigen Bestimmungen durch diesen Beschluß nichts geändert.' },
      ],
      solution: 'Rechtfertigung: Feindschaft des Westens, „Wühltätigkeit“; Folge: Genehmigungspflicht',
      explanation: 'Der Text nennt äußere Feinde und spricht von normaler Grenzkontrolle. Tatsächlich traf die Sperrung vor allem die eigene Bevölkerung.',
    }),
    'mauer-begruendung',
  ],
  [
    'neuer-kurs',
    'Im Juni 1953 nahm die SED-Führung unter Druck aus Moskau mehrere harte Maßnahmen zurück. Die erhöhten Arbeitsnormen ließ sie zunächst bestehen.',
    mc(
      'Befund: Die SED nahm am 9. Juni 1953 Härten zurück, ließ aber höhere Arbeitsnormen bestehen. Warum konnte die Kurswende die Unruhe noch verstärken?',
      'Sie gestand Fehler ein, half aber den Arbeitern in ihrer drängendsten Sorge nicht.',
      [
        'Sie verschärfte zugleich den Druck auf Bauern und Selbstständige, die nun zu streiken begannen.',
        'Sie kündigte Reformen an, die die Führung in Moskau bald wieder verbot.',
        'Sie versprach freie Wahlen, ließ aber offen, wann sie stattfinden sollten.',
      ],
      'Das Eingeständnis zeigte Schwäche, und die unveränderten Normen empörten die Bauarbeiter, mit denen die Proteste am 16. Juni begannen.',
    ),
    'juni-ablauf',
  ],
  [
    'ursachen-juni',
    'Der Aufstand hatte mehrere Ursachen und einen aktuellen Anlass. Auch sein Ende hatte Gründe.',
    cause(
      'Verbinde jede Bedingung rund um den 17. Juni 1953 mit ihrer Wirkung.',
      [
        ['Der „Aufbau des Sozialismus“ seit 1952 verschärft Belastungen', 'Versorgungsmängel und Unzufriedenheit wachsen'],
        ['Höhere Arbeitsnormen ohne mehr Lohn', 'Bauarbeiter legen die Arbeit nieder'],
        ['Druck auf Kirchen, Bauern und Selbstständige', 'Viele verlassen das Land in Richtung Westen'],
        ['Sowjetische Truppen rücken in die Städte ein', 'Der Protest verliert rasch an Kraft'],
      ],
      'Die Krise war länger angelegt. Niedergeschlagen wurde der Aufstand vor allem durch die Besatzungsmacht.',
    ),
    'ursachen53',
  ],
  [
    'deutungen53',
    'Über den 17. Juni wurde lange gestritten. Die SED stellte ihn als vom Westen gesteuerten Putsch dar, die spätere Forschung sieht eine Erhebung aus eigenen Gründen.',
    classify(
      '17. Juni 1953: SED-Darstellung oder Befund der Forschung?',
      ['SED-Darstellung', 'Befund der Forschung'],
      [
        ['Westliche Agenten haben den Aufstand organisiert', 0],
        ['Es handelte sich um einen „faschistischen Putsch“', 0],
        ['Die Proteste entstanden in vielen Orten aus eigenen Gründen', 1],
        ['Arbeiter stellten neben Lohnfragen politische Forderungen', 1],
      ],
      'Die SED-Deutung schob die Verantwortung nach außen. Sie diente dazu, die eigene Politik zu entlasten.',
    ),
    'deutung53',
  ],
  [
    'panzer-karte',
    'Auch in anderen Staaten des sowjetischen Machtbereichs kam es zu Reformbewegungen und Protesten, die gewaltsam beendet wurden. Der Blick auf mehrere Staaten zeigt, wie eng der Spielraum in diesem Bündnis war.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'In welchen Staaten griffen 1953, 1956 und 1968 sowjetische Truppen (1968 mit Verbündeten) gegen Aufstände oder Reformen ein? Tippe alle drei an.',
      regions: ['ddr', 'ungarn', 'tschechoslowakei', 'polen', 'oesterreich', 'jugoslawien', 'frankreich', 'daenemark'],
      targets: ['ddr', 'ungarn', 'tschechoslowakei'],
      names: true,
      solution: 'DDR (1953), Ungarn (1956), Tschechoslowakei (1968)',
      explanation: 'Die Eingriffe zeigen, dass Reformen im Ostblock an die sowjetische Führungsmacht gebunden blieben.',
    }),
    'eingriffe',
  ],
  [
    'kette-53-61',
    'Zwischen 1952 und 1961 lagen Phasen der Verschärfung und der Rücknahme. Die Flucht in den Westen blieb ein Dauerproblem.',
    sort(
      'Ordne die Stationen der DDR von 1952 bis 1961 (früheste zuerst).',
      [
        'Die SED beschließt den „planmäßigen Aufbau des Sozialismus“',
        'Unter Druck verkündet die Partei einen „Neuen Kurs“',
        'Sowjetische Truppen beenden die Massenproteste',
        'Die Grenze in Berlin wird abgeriegelt',
      ],
      'Juli 1952 Aufbau des Sozialismus, 9. Juni 1953 Neuer Kurs, 17. Juni 1953 Aufstand, 13. August 1961 Abriegelung.',
    ),
    'juni-ablauf',
  ],
  [
    'ausnahme-folge',
    'Am 17. Juni 1953 übernahm der sowjetische Militärkommandant in Ost-Berlin die Befugnisse. Versammlungen wurden verboten und eine nächtliche Sperrstunde eingeführt.',
    mc(
      'Befund: Am 17. Juni 1953 verhängte die sowjetische Besatzungsmacht über Ost-Berlin und viele Kreise der DDR den Ausnahmezustand. Was folgt daraus für die Stellung der SED?',
      'Die Führung konnte ihre Herrschaft in dieser Lage nicht aus eigener Kraft sichern.',
      [
        'Die Führung hatte die Macht damit auf Dauer an eine neue Regierung verloren.',
        'Die Führung hatte die Besatzungsmacht zum Abzug ihrer Truppen aufgefordert.',
        'Die Führung stützte sich in dieser Lage vor allem auf freie Zustimmung.',
      ],
      'Der Ausnahmezustand machte die Besatzungsmacht zum Herrn der Lage. Die SED blieb im Amt, war dabei aber auf sowjetische Gewalt angewiesen.',
    ),
    'ausnahme',
  ],
  [
    'niederlage-gruende',
    'Die Erhebung endete rasch. Zu den Gründen gehören äußere Gewalt und Bedingungen auf der Seite der Protestierenden.',
    multi(
      'Welche zwei Umstände erklären am besten, warum der Aufstand in der DDR 1953 scheiterte? Wähle beide.',
      ['Sowjetische Truppen griffen ein', 'Eine landesweite gemeinsame Führung fehlte'],
      ['Die Proteste blieben auf Ost-Berlin beschränkt', 'Die Streikenden verlangten nur niedrigere Normen und keine politischen Änderungen', 'Die Führung erfüllte die wichtigsten Forderungen rasch'],
      'Die Proteste waren breit, aber nicht zentral koordiniert. Gegen die Besatzungsmacht hatten sie keine Aussicht.',
    ),
    'scheitern53',
  ],
  [
    'arrangement',
    'Nach dem Mauerbau blieb der Weg in den Westen über Berlin weitgehend versperrt. Viele Menschen stellten sich auf ein Leben in der DDR ein.',
    mc(
      'Befund: In der DDR sank nach 1961 die Fluchtzahl stark, und viele richteten sich ein. Welches Urteil über die Zustimmung zur DDR ist dadurch gedeckt?',
      'Die Anpassung kann aus fehlendem Ausweg entstehen und beweist keine Zustimmung.',
      [
        'Sinkende Fluchtzahlen beweisen, dass die Bevölkerung die SED nun frei gewählt hätte.',
        'Sinkende Fluchtzahlen zeigen, dass nach 1961 niemand mehr den Westen wünschte.',
        'Sinkende Fluchtzahlen zeigen, dass sich die Lebensverhältnisse an den Westen angeglichen hatten.',
      ],
      'Wenn Weggehen kaum möglich ist, sagt Bleiben wenig über Überzeugung aus. Für ein Urteil braucht man weitere Quellen.',
    ),
    'arrangement',
  ],
  [
    'zwaenge',
    'Wer in der DDR blieb, musste sich mit den Verhältnissen arrangieren. Die Partei stellte Vorteile und Nachteile in Aussicht.',
    match(
      'DDR nach dem Mauerbau: Ordne jedem Anliegen die Bedingung zu, die viele erlebten.',
      [
        ['Ein Studienplatz', 'Politisches Verhalten konnte über die Zulassung mitentscheiden'],
        ['Eine Reise in den Westen', 'Sie war nur in Ausnahmen und mit Genehmigung möglich'],
        ['Offene Kritik am Parteikurs', 'Sie konnte berufliche Nachteile oder Haft nach sich ziehen'],
        ['Ein Ausreiseantrag', 'Er führte oft zu Schikanen und langem Warten'],
      ],
      'Er wurde in der Regel ohne Nachfragen bewilligt',
      'Die Beispiele zeigen, wie Anpassung durch Anreize und Nachteile erzeugt wurde.',
    ),
    'zwaenge',
  ],
  [
    'gedenken',
    'Gedenktage halten nicht nur Ereignisse fest, sie deuten sie auch. Über den Aufstand von 1953 wurde in beiden deutschen Staaten sehr verschieden gesprochen.',
    mc(
      'Von 1954 bis 1990 war der 17. Juni in der Bundesrepublik Feiertag. Welche Funktion hatte er vor allem?',
      'Er erinnerte an den Aufstand und hielt das Ziel der Einheit öffentlich wach.',
      [
        'Er feierte den Beitritt der Bundesrepublik zur westlichen Verteidigung.',
        'Er diente als gemeinsamer Feiertag beider deutscher Staaten im Zeichen der Versöhnung.',
        'Er bestätigte die Anerkennung der DDR als gleichberechtigten zweiten Staat.',
      ],
      'Gedenktage sind auch politische Deutungen. In der DDR blieb der Aufstand bis 1989 tabuisiert.',
    ),
    'gedenken',
  ],
  [
    'aufsatz',
    'Bei historischen Deutungen sollten Angaben von Wertungen getrennt werden. Das gilt auch für Texte zum Aufstand.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Kursbeitrag über die DDR-Krisen 1953 und 1961: Markiere überprüfbare Angaben und Deutungen.',
      source: example('Aus einem Kursbeitrag über 1953 und 1961'),
      categories: ['Angabe', 'Deutung'],
      segments: [
        { text: 'Am 17. Juni 1953 verhängte die Besatzungsmacht den Ausnahmezustand.', category: 'Angabe' },
        { text: 'Die Mauer entstand 1961.', category: 'Angabe' },
        { text: 'Der Aufstand war ein Weckruf, den die Führung bewusst überhörte.', category: 'Deutung' },
        { text: 'Mit der Mauer gestand die SED ihr Scheitern ein.', category: 'Deutung' },
        { text: 'Doch was bedeuteten diese Jahre für die Menschen in der DDR?' },
      ],
      solution: 'Angaben: Ausnahmezustand, Mauerbau 1961; Deutungen: Weckruf, Eingeständnis',
      explanation: 'Angaben lassen sich an Quellen prüfen, Deutungen brauchen eine Begründung. Der letzte Satz sagt über die Krisen nichts aus.',
    }),
  ],
  [
    'zweimal-krise',
    'Die Krisen von 1953 und 1961 hatten verwandte Ursachen, aber verschiedene Antworten der Führung. Ein Vergleich zeigt, was sich unterschied.',
    classify(
      'Trifft das auf die DDR-Krise 1953, die Krise 1961 oder auf beide zu?',
      ['nur 1953', 'nur 1961', 'beide'],
      [
        ['Streiks und Massenproteste auf den Straßen', 0],
        ['Die Führung sperrt den Weg nach West-Berlin', 1],
        ['Viele Menschen verlassen die DDR oder sind unzufrieden', 2],
        ['Die SED sichert ihre Herrschaft mit Zwang', 2],
      ],
      '1953 kam der Druck als offener Protest, 1961 vor allem als Abwanderung. Beide Male antwortete die Führung nicht mit freien Wahlen, sondern mit Zwang.',
    ),
    'vergleich-krisen',
  ],
])

// ---------------------------------------------------------------------------
// 5 Sicherheitsorgane und Überwachung: nur MfS
// ---------------------------------------------------------------------------
const SICHERHEIT = topic('sicherheitsorgane', 'Ministerium für Staatssicherheit', [
  [
    'mfs-zeit',
    'Das Ministerium für Staatssicherheit entstand kurz nach der Staatsgründung und wurde erst während der Revolution von 1989/90 aufgelöst. Über vier Jahrzehnte wuchs sein Apparat stark an.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen des Ministeriums für Staatssicherheit der DDR auf den Zeitstrahl.',
      axis: { min: 1945, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Ministerium wird gegründet', year: 1950, tolerance: 1 },
        { label: 'Erich Mielke wird Minister', year: 1957, tolerance: 1 },
        { label: 'Richtlinie zur „Zersetzung“', year: 1976, tolerance: 2 },
        { label: 'Bürger besetzen die Zentrale', year: 1990, tolerance: 1 },
      ],
      solution: '1950, 1957, 1976, 1990',
      explanation: 'Das Ministerium wurde 1950 gebildet, Mielke führte es ab 1957, 1976 erschien die Richtlinie, im Januar 1990 drangen Demonstrierende in die Berliner Zentrale ein.',
    }),
    'mfs-zeit',
  ],
  [
    'befehlskette',
    'Das MfS war eng an die Führung der SED gebunden. Es arbeitete mit hauptamtlichen und inoffiziellen Mitarbeitern.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Überwachung in der DDR',
        year: 'vereinfacht',
        boxes: [
          { id: 'sed', label: 'SED-|Führung', row: 0, col: 1 },
          { id: 'mfs', label: 'MfS', row: 1, col: 1 },
          { id: 'im', label: 'Inoffizielle|Mitarbeiter', row: 2, col: 0 },
          { id: 'bev', label: 'Bevölkerung', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'sed', to: 'mfs', kind: 'weist', missing: true },
          { from: 'mfs', to: 'im', kind: 'weist', missing: true },
          { from: 'mfs', to: 'bev', kind: 'ueberwacht', missing: true },
          { from: 'im', to: 'bev', kind: 'ueberwacht', missing: true },
        ],
      },
      kinds: ['weist', 'ueberwacht'],
      question: 'Überwachung in der DDR: Wer gab Weisungen, wer überwachte wen? Vervollständige das vereinfachte Schema.',
      solution: 'SED weist das MfS an; das MfS weist die IM an; MfS und IM überwachen die Bevölkerung.',
      explanation: 'Das MfS unterstand der Partei und nutzte inoffizielle Mitarbeiter, um Informationen aus dem Alltag zu gewinnen.',
    }),
    'aufbau-mfs',
  ],
  [
    'richtlinie',
    'Die Richtlinie 1/76 des MfS vom Januar 1976 regelte die Bearbeitung von Gegnern in „Operativen Vorgängen“. Sie war als geheim eingestuft.',
    source({
      mode: 'text',
      question: 'Leitfrage: Worauf zielen die in der Richtlinie 1/76 des MfS genannten Formen der Zersetzung? Markiere.',
      source: original('Ministerium für Staatssicherheit', 'Richtlinie 1/76, Abschnitt 2.6.2 (Auszug)', 1976, 'Bundesarchiv, MfS, AGM, Nr. 198, Bl. 307–367'),
      categories: ['Ansehen und Selbstvertrauen', 'Beziehungen in der Gruppe'],
      segments: [
        { text: 'systematische Diskreditierung des öffentlichen Rufes, des Ansehens und des Prestiges […]', category: 'Ansehen und Selbstvertrauen' },
        { text: 'systematische Organisierung beruflicher und gesellschaftlicher Mißerfolge zur Untergrabung des Selbstvertrauens einzelner Personen […]', category: 'Ansehen und Selbstvertrauen' },
        { text: 'Erzeugen von Mißtrauen und gegenseitigen Verdächtigungen innerhalb von Gruppen […]', category: 'Beziehungen in der Gruppe' },
        { text: 'örtliches und zeitliches Unterbinden bzw. Einschränken der gegenseitigen Beziehungen der Mitglieder einer Gruppe […]', category: 'Beziehungen in der Gruppe' },
      ],
      solution: 'Ansehen: Ruf, Misserfolge; Gruppe: Misstrauen, Beziehungen unterbinden',
      explanation: 'Die Zersetzung sollte Menschen isolieren und Gruppen von innen schwächen, oft ohne Gerichtsverfahren.',
    }),
    'zersetzung',
  ],
  [
    'woerterbuch',
    'Das MfS beschrieb seine Methoden in einem internen Wörterbuch. Der Eintrag zur „Zersetzung“ erläutert Ziele und Mittel.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle aus dem Wörterbuch des MfS belegt, dass es schon vor einer Tat eingreifen wollte?',
      source: original('Ministerium für Staatssicherheit', 'Wörterbuch zur politisch-operativen Arbeit, „Zersetzung“', 1985, '2. Auflage, S. 464'),
      statement: 'Das Ziel war, Handlungen zu verhindern, bevor sie geschahen.',
      segments: [
        { text: 'Ziel der Z. ist die Zersplitterung, Lähmung, Desorganisierung und Isolierung feindlich-negativer Kräfte, um dadurch feindlich-negative Handlungen einschließlich deren Auswirkungen vorbeugend zu verhindern, wesentlich einzuschränken oder gänzlich zu unterbinden […].', evidence: true },
        { text: 'Hauptkräfte der Durchführung der Z. sind die IM.' },
        { text: 'Die Durchführung der Z. ist einheitlich und straff zu leiten, ihre Ergebnisse sind zu dokumentieren.' },
        { text: 'Die politische Brisanz der Z. stellt hohe Anforderungen hinsichtlich der Wahrung der Konspiration.' },
      ],
      solution: 'Ziel: vorbeugend verhindern',
      explanation: '„Vorbeugend“ zeigt: Bekämpft wurden Menschen schon wegen vermuteter Gefahr. Ein Rechtsstaat bestraft dagegen Taten nach Gesetz und Verfahren.',
    }),
    'zersetzung',
  ],
  [
    'leise-methoden',
    '1975 unterzeichnete die DDR die KSZE-Schlussakte, die auch Menschenrechte nennt. In den folgenden Jahren beriefen sich Bürger und westliche Medien darauf.',
    mc(
      'Warum setzte das MfS in der Honecker-Zeit zunehmend auf verdeckte „Zersetzung“ statt auf offene Prozesse?',
      'Sie traf Kritiker, ohne das internationale Ansehen der DDR stark zu belasten.',
      [
        'Die KSZE-Schlussakte verbot der DDR, Kritiker weiterhin vor Gericht zu stellen.',
        'Das Strafrecht der DDR enthielt keine Bestimmungen mehr gegen politische Kritik.',
        'Sie war als milderes Mittel gedacht, das Kritiker zur Mitarbeit gewinnen sollte.',
      ],
      'Haft und Prozesse konnten im Ausland Aufsehen erregen. Verdeckter Druck war für Außenstehende schwerer zu erkennen.',
    ),
    'leise',
  ],
  [
    'personal',
    'Das Ministerium stützte sich auf eigenes Personal und auf heimliche Zuträger aus Betrieben, Schulen und Nachbarschaft. Beide Gruppen hatten verschiedene Aufgaben.',
    bars({
      question: 'MfS 1989, gerundet: rund 90.000 hauptamtliche und 190.000 inoffizielle Mitarbeiter (höhere Angabe). Baue das Diagramm in Tausend.',
      categories: ['hauptamtlich', 'inoffiziell'],
      data: [90, 190],
      yMax: 200,
      step: 10,
      yLabel: 'Tausend',
      solution: '90.000 und 190.000 (Angaben in Tausend: 90, 190)',
      explanation: 'Die Zahlen zeigen das Ausmaß. Aussagegrenze: Die Zählweise für inoffizielle Mitarbeiter ist strittig, niedrigere Angaben liegen bei rund 110.000.',
    }),
    'zahlen-mfs',
  ],
  [
    'zahlenstreit',
    'Inoffizielle Mitarbeiter wurden beim MfS in verschiedenen Kategorien geführt. Nicht alle lieferten Berichte über andere Menschen.',
    mc(
      'Für das MfS 1989 nennen Darstellungen 189.000 inoffizielle Mitarbeiter, andere rund 110.000. Was folgt daraus für den Umgang mit Statistiken?',
      'Man muss prüfen, welche Gruppen mitgezählt wurden, bevor man Zahlen vergleicht.',
      [
        'Beide Zahlen sind wertlos, deshalb lässt sich über die Überwachung nichts sagen.',
        'Die höhere Zahl ist sicher richtig, weil sie in mehr Darstellungen vorkommt.',
        'Die niedrigere Zahl beweist, dass die Überwachung nur wenige Menschen betraf.',
      ],
      'Unterschiede entstehen durch verschiedene Definitionen. Auch die niedrigere Zahl belegt eine weitreichende Überwachung.',
    ),
    'zahlen-mfs',
  ],
  [
    'offen-verdeckt',
    'Die Repression in der DDR zeigte sich in offenen und in verdeckten Formen. Beide konnten Menschen schwer schädigen.',
    classify(
      'Repression in der DDR: offene Strafverfolgung oder verdeckte Zersetzung?',
      ['offene Verfolgung', 'verdeckte Zersetzung'],
      [
        ['Verhaftung und Prozess wegen „staatsfeindlicher Hetze“', 0],
        ['Verurteilung wegen „Republikflucht“', 0],
        ['Gerüchte über eine Zielperson im Kollegenkreis streuen', 1],
        ['Termine und Reisen heimlich verhindern lassen', 1],
      ],
      'Offene Verfahren nutzten Strafgesetze, die Zersetzung wirkte im Verborgenen, sodass Betroffene den Urheber oft nicht erkannten.',
    ),
    'methoden-mfs',
  ],
  [
    'folgen-ueberwachung',
    'Die Überwachung wirkte nicht nur auf Verdächtige. Wer mit Spitzeln rechnen musste, verhielt sich vorsichtiger.',
    cause(
      'Verbinde jede Praxis des MfS mit ihrer wahrscheinlichen Wirkung.',
      [
        ['Niemand weiß sicher, wer für das MfS berichtet', 'Menschen sind in Gesprächen vorsichtiger'],
        ['Zielpersonen erleben Misserfolge ohne erkennbaren Grund', 'Sie zweifeln an sich und an ihrem Umfeld'],
        ['Oppositionelle Gruppen werden durchsetzt', 'Streit und Misstrauen lähmen die Gruppe'],
        ['Briefe und Telefonate werden kontrolliert', 'Die private Verständigung wird unsicher'],
      ],
      'Die Unsicherheit selbst gehörte zur Herrschaft: Sie bremste offene Verständigung.',
    ),
    'folgen-mfs',
  ],
  [
    'grenzen-macht',
    'Das MfS wuchs bis in die 1980er Jahre stark. Wie viel Macht ein Überwachungsapparat tatsächlich hat, lässt sich an seinen Zielen und Ergebnissen prüfen.',
    multi(
      'Welche zwei Befunde sprechen gegen die Vorstellung einer allmächtigen Stasi in der DDR? Wähle beide.',
      ['1989 konnte sie die Massenproteste nicht stoppen', 'Trotz Überwachung entstanden unabhängige Gruppen'],
      ['Das MfS erfuhr von den Gruppen erst im Herbst 1989', 'Die SED hatte die Überwachung schon Anfang 1989 eingestellt', 'Das MfS überwachte nur Menschen mit Westkontakten'],
      'Überwachung war weitreichend, aber nicht allwissend. Unter veränderten Bedingungen setzten sich Menschen offen durch.',
    ),
    'grenzen-mfs',
  ],
  [
    'instrumente',
    'Das MfS kannte mehrere Instrumente der Bearbeitung. Manche dienten der Aufklärung, andere dem Zwang.',
    match(
      'Ordne jedem Instrument des Ministeriums für Staatssicherheit der DDR seine Funktion zu.',
      [
        ['Inoffizieller Mitarbeiter', 'berichtet verdeckt aus dem eigenen Umfeld'],
        ['Operativer Vorgang', 'bündelt Überwachung und Maßnahmen gegen Verdächtige'],
        ['Untersuchungshaftanstalt', 'hält Festgenommene zu Verhören fest'],
        ['Hauptverwaltung A', 'spioniert im Ausland'],
      ],
      'leitet die Außenpolitik der DDR',
      'Das MfS war zugleich Geheimpolizei, Ermittlungsorgan und Auslandsnachrichtendienst.',
    ),
    'instrumente',
  ],
  [
    'rechtsstaat-mfs',
    'Das MfS hatte eigene Ermittlungs- und Haftbefugnisse. In einem Rechtsstaat unterliegen solche Befugnisse besonderen Anforderungen.',
    mc(
      'Das MfS ermittelte selbst, hielt Untersuchungsgefangene fest und unterstand der Parteiführung. Welches rechtsstaatliche Prinzip fehlte besonders?',
      'Eine unabhängige Kontrolle, die Geheimdienst und Ermittlungen begrenzt.',
      [
        'Eine gesetzliche Errichtung, denn das Ministerium entstand ohne Beschluss der Volkskammer.',
        'Ein geschriebenes Strafrecht, denn die DDR verurteilte Kritiker ohne gesetzliche Grundlage.',
        'Eine politische Weisungsbindung, denn das MfS handelte unabhängig von der Parteiführung.',
      ],
      'Rechtsstaatlichkeit verlangt, dass auch Sicherheitsorgane an Gesetz und Richter gebunden sind.',
    ),
  ],
  [
    'ablauf-vorgang',
    'Das MfS wollte Maßnahmen planmäßig vorbereiten und ihre Ergebnisse festhalten. So entstanden umfangreiche Akten.',
    sort(
      'Ordne die Schritte, mit denen das MfS der DDR gegen eine Zielperson vorging (zuerst oben).',
      [
        'Informationen über die Zielperson sammeln',
        'Die Informationen auswerten und Ziele festlegen',
        'Maßnahmen gegen die Person durchführen',
        'Die Ergebnisse dokumentieren',
      ],
      'Das Wörterbuch verlangt eine gründliche Analyse, klare Ziele und die Dokumentation der Ergebnisse.',
    ),
    'vorgang',
  ],
  [
    'schild-schwert',
    'Das Ministerium beschrieb sich selbst als „Schild und Schwert“. Die Formel zeigt, wem es dienen wollte.',
    write(
      'Das MfS der DDR nannte sich „Schild und Schwert“ – wessen? Nenne die Organisation.',
      ['Partei', 'der Partei', 'SED', 'der SED', 'die SED', 'die Partei'],
      'Es verstand sich als Werkzeug der SED, nicht als Organ, das der ganzen Gesellschaft diente.',
    ),
    'aufbau-mfs',
  ],
  [
    'akten',
    'Die Akten des MfS wurden 1989/90 teilweise vernichtet, ein großer Teil blieb erhalten. Sie sind Quellen mit besonderer Entstehung.',
    mc(
      'Warum muss man die Akten des MfS der DDR quellenkritisch lesen?',
      'Sie zeigen die Sicht der Überwacher, die Zwecke verfolgten und Fehler machen konnten.',
      [
        'Sie sind neutrale Protokolle und deshalb ohne Prüfung als Tatsachen zu übernehmen.',
        'Sie wurden 1989/90 gezielt umgeschrieben und sind für die Forschung deshalb wertlos.',
        'Sie geben vor allem wieder, was die Betroffenen selbst zu Protokoll geben wollten.',
      ],
      'Berichte entstanden zur Verfolgung von Zielen; sie müssen mit anderen Quellen verglichen werden.',
    ),
    'akten',
  ],
])

// ---------------------------------------------------------------------------
// 6 Alltag unter Unfreiheit: Anpassung, Nischen, Jugend, Kirche
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag-unfreiheit', 'Alltag in der DDR', [
  [
    'jugendgesetz',
    'Das Jugendgesetz der DDR von 1974 legte Ziele der Erziehung und Rechte junger Menschen fest. Es beschreibt, was der Staat von der Jugend erwartete.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen belegen, dass die DDR mit dem Jugendgesetz von 1974 die Überzeugungen der Jugend formen wollte?',
      source: original('Volkskammer der DDR', 'Jugendgesetz, § 1 (Auszug)', 1974, 'GBl. DDR I 1974, S. 45'),
      statement: 'Der Staat verlangte von jungen Menschen eine bestimmte Gesinnung.',
      segments: [
        { text: 'Vorrangige Aufgabe bei der Gestaltung der entwickelten sozialistischen Gesellschaft ist es, alle jungen Menschen zu Staatsbürgern zu erziehen, die den Ideen des Sozialismus treu ergeben sind […].', evidence: true },
        { text: 'Die Jugend trägt selbst hohe Verantwortung für ihre Entwicklung zu sozialistischen Persönlichkeiten.', evidence: true },
        { text: 'Aufgabe jedes jungen Bürgers ist es, auf sozialistische Art zu arbeiten, zu lernen und zu leben […].', evidence: true },
        { text: 'Sie sollen sich gesund und leistungsfähig halten.' },
      ],
      context: '§ 1 Abs. 1 und 2.',
      solution: '„Treu ergeben“, „sozialistische Persönlichkeiten“, „auf sozialistische Art“',
      explanation: 'Das Gesetz verlangte nicht bloß Regeltreue, sondern Gesinnung. Damit griff der Staat in Überzeugungen ein.',
    }),
    'jugendgesetz',
  ],
  [
    'verfassung-zusage',
    'Die Verfassung von 1968 enthält Zusagen und Pflichten nebeneinander. Beides prägte den Alltag.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was sagt die DDR-Verfassung von 1968 zu, und was verlangt sie? Markiere.',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 20, 23 und 24 (Auszüge)', 1968, 'GBl. DDR I 1968, S. 199'),
      categories: ['Zusage', 'Pflicht'],
      segments: [
        { text: 'Gewissens- und Glaubensfreiheit sind gewährleistet.', category: 'Zusage' },
        { text: 'Jeder Bürger ist zum Dienst und zu Leistungen für die Verteidigung der Deutschen Demokratischen Republik entsprechend den Gesetzen verpflichtet.', category: 'Pflicht' },
        { text: 'Die Jugend wird in ihrer gesellschaftlichen und beruflichen Entwicklung besonders gefördert.', category: 'Zusage' },
        { text: 'Gesellschaftlich nützliche Tätigkeit ist eine ehrenvolle Pflicht für jeden arbeitsfähigen Bürger.', category: 'Pflicht' },
      ],
      solution: 'Zusage: Glaubensfreiheit, Förderung der Jugend; Pflicht: Dienst zur Verteidigung, gesellschaftlich nützliche Tätigkeit',
      explanation: 'Die Glaubensfreiheit stand im Spannungsverhältnis zur Wehrpflicht und zur atheistischen Staatsideologie.',
    }),
    'zusagen',
  ],
  [
    'verhaltensweisen',
    'Zwischen Zustimmung und offenem Widerspruch lagen viele Verhaltensweisen. Menschen konnten sie je nach Lage wechseln.',
    classify(
      'Alltag in der DDR: Anpassung, Rückzug ins Private oder offene Verweigerung?',
      ['Anpassung', 'Rückzug ins Private', 'Verweigerung'],
      [
        ['Der FDJ beitreten, um studieren zu dürfen', 0],
        ['Bei der Maifeier mitgehen, ohne an sie zu glauben', 0],
        ['Die Freizeit vor allem auf der Datsche verbringen', 1],
        ['Kritische Fragen nur im Freundeskreis besprechen', 1],
        ['Den Dienst mit der Waffe ablehnen und Bausoldat werden', 2],
        ['Unterschriften gegen eine staatliche Maßnahme sammeln', 2],
      ],
      'Die Grenzen sind fließend. Entscheidend ist, wie offen das Verhalten der Erwartung des Staates widersprach.',
    ),
    'verhalten',
  ],
  [
    'deutungsbegriffe',
    'Die Forschung beschreibt den Alltag mit verschiedenen Begriffen. Jeder rückt etwas anderes in den Blick.',
    match(
      'Ordne jedem Forschungsbegriff zur DDR seinen Schwerpunkt zu.',
      [
        ['„Nischengesellschaft“ (Günter Gaus)', 'Rückzug in private Bereiche neben der Politik'],
        ['„Eigen-Sinn“ (Thomas Lindenberger u. a.)', 'eigene Deutungen und Spielräume im Herrschaftsalltag'],
        ['„Fürsorgediktatur“ (Konrad Jarausch)', 'Sozialleistungen und Bevormundung gehören zusammen'],
        ['„partizipative Diktatur“ (Mary Fulbrook)', 'viele Menschen wirken auf verschiedenen Ebenen mit'],
      ],
      'Herrschaft allein durch Terror von oben',
      'Die Begriffe widersprechen sich nicht vollständig; sie betonen verschiedene Seiten der Herrschaft.',
    ),
    'begriffe',
  ],
  [
    'nischen',
    'Günter Gaus, der erste Leiter der Ständigen Vertretung in Ost-Berlin, sprach 1983 im Buch „Wo Deutschland liegt“ von einer „Nischengesellschaft“. Gemeint sind private Rückzugsräume.',
    mc(
      'Welche Kritik trifft die Deutung der DDR als „Nischengesellschaft“ am ehesten?',
      'Auch Rückzugsräume konnten von Partei, Betrieb und MfS erreicht werden.',
      [
        'In Wahrheit leisteten die meisten Menschen in der DDR offen Widerstand.',
        'Der Begriff passt nur auf die 1950er Jahre, als die Herrschaft noch locker war.',
        'Private Treffen waren in der DDR grundsätzlich verboten und fanden kaum statt.',
      ],
      'Nischen waren real, aber nicht herrschaftsfrei. Wer nur auf sie schaut, unterschätzt den Zugriff des Staates.',
    ),
    'nischen',
  ],
  [
    'eigensinn',
    'Der Begriff „Eigen-Sinn“ stammt aus der Alltagsgeschichte. Thomas Lindenberger und andere haben ihn 1999 im Band „Herrschaft und Eigen-Sinn in der Diktatur“ auf das Leben in der DDR angewandt.',
    mc(
      'Eine Arbeitsbrigade nutzt die von oben vorgegebene Organisation für gemeinsame Ausflüge und gegenseitige Hilfe. Wie passt dieses Beispiel aus der DDR zum Konzept „Eigen-Sinn“?',
      'Menschen deuten Vorgaben um und nutzen sie eigen, ohne das System offen anzugreifen.',
      [
        'Die Brigade leistet damit bewussten politischen Widerstand gegen die SED.',
        'Die Brigade zeigt, dass die staatliche Organisationsform ihr Ziel erreicht hat.',
        'Die Brigade entzieht sich damit der Kontrolle von Betrieb und Partei.',
      ],
      'Eigen-Sinn meint weder reine Unterwerfung noch Widerstand, sondern eigene Bedeutungen innerhalb der Herrschaft.',
    ),
    'eigensinn',
  ],
  [
    'lebenslauf',
    'Die Partei begleitete Kinder und Jugendliche über Organisationen und Rituale. Viele Schritte waren zwar formal freiwillig.',
    sort(
      'Ordne die typischen Stationen im Leben eines Jungen in der DDR (früheste zuerst).',
      [
        'Mitgliedschaft bei den Jungpionieren',
        'Mitgliedschaft bei den Thälmann-Pionieren',
        'Aufnahme in die Freie Deutsche Jugend',
        'Dienst in der Nationalen Volksarmee',
      ],
      'Jungpioniere (ab 1. Klasse), Thälmann-Pioniere (ab 4. Klasse), FDJ (ab etwa 14), Wehrdienst (ab 18).',
    ),
    'laufbahn',
  ],
  [
    'anpassungsdruck',
    'Der Alltag bot Anreize und Nachteile. Daraus entstanden Verhaltensweisen, die man nicht mit Überzeugung gleichsetzen darf.',
    cause(
      'Alltag in der DDR: Verbinde jede Bedingung mit ihrer wahrscheinlichen Folge.',
      [
        ['Studienplätze hängen auch am politischen Verhalten', 'Jugendliche treten Organisationen bei, um Chancen zu wahren'],
        ['Kirchen öffnen ihre Räume für Gespräche', 'Kritische Gruppen finden einen geschützten Ort'],
        ['Waren sind häufig knapp', 'Menschen tauschen Güter und Leistungen unter sich'],
        ['Westfernsehen ist vielerorts zu empfangen', 'Viele vergleichen ihr Leben mit dem im Westen'],
      ],
      'Verhalten ließ sich auch aus Vorsicht und Nutzen erklären, nicht nur aus Glauben an das System.',
    ),
    'druck',
  ],
  [
    'daten-alltag',
    'Viele Regelungen prägten das Leben junger Menschen. Sie wurden zu verschiedenen Zeiten eingeführt.',
    timeline({
      mode: 'place',
      question: 'Jugend in der DDR: Lege die vier Einführungen auf den Zeitstrahl.',
      axis: { min: 1950, max: 1990, step: 1, tickStep: 10 },
      events: [
        { label: 'Jugendweihe wird eingeführt', year: 1955, tolerance: 2 },
        { label: 'Bausoldaten ohne Waffe möglich', year: 1964, tolerance: 2 },
        { label: 'Neues Jugendgesetz', year: 1974, tolerance: 1 },
        { label: 'Wehrunterricht an Schulen', year: 1978, tolerance: 1 },
      ],
      solution: '1955, 1964, 1974, 1978',
      explanation: 'Die Jugendweihe kam in den 1950er Jahren, die Bausoldaten 1964, das Jugendgesetz 1974, der Wehrunterricht 1978.',
    }),
    'daten-alltag',
  ],
  [
    'kirche',
    'Die Kirchen blieben die wichtigsten Einrichtungen, die nicht von der SED beherrscht wurden. Ihr Verhältnis zum Staat schwankte zwischen Anpassung und Spannung.',
    multi(
      'Welche zwei Funktionen konnten Kirchen in der DDR für kritische Menschen haben? Wähle beide.',
      ['Sie boten Räume für Gespräche', 'Sie gaben unabhängigen Gruppen Schutz'],
      ['Sie bildeten eine zugelassene Oppositionspartei', 'Sie waren rechtlich vor jeder Überwachung geschützt', 'Sie entschieden im Auftrag des Staates über Ausreisen'],
      'Kirchenräume ermöglichten Friedens- und Umweltgruppen Treffen. Zugleich gab es staatlichen Druck und auch Anpassung.',
    ),
    'kirche',
  ],
  [
    'jugendweihe',
    'Die Jugendweihe wurde zum staatlich geförderten Ritual für 14-Jährige. Wer nicht teilnahm, konnte Nachteile haben.',
    mc(
      'Befund: In der DDR nahmen fast alle Jugendlichen an der Jugendweihe teil, und Nichtteilnahme konnte Nachteile bringen. Welches Urteil ist gedeckt?',
      'Die hohe Teilnahme zeigt auch Druck und Gewohnheit, nicht allein Überzeugung.',
      [
        'Die hohe Teilnahme beweist, dass die Familien den Staat aus Überzeugung stützten.',
        'Die hohe Teilnahme zeigt, dass die Jugendweihe gesetzlich vorgeschrieben war.',
        'Die hohe Teilnahme belegt, dass die Kirchen für Familien kaum noch eine Rolle spielten.',
      ],
      'Teilnahmezahlen messen Verhalten, nicht Überzeugung. Manche feierten zugleich Konfirmation und Jugendweihe.',
    ),
    'jugendweihe',
  ],
  [
    'eingabe',
    'Bürger konnten sich mit Eingaben an Behörden wenden. Solche Schreiben nutzten oft Zusagen des Staates als Argument.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundene Eingabe aus der DDR: Markiere, wo sich der Verfasser auf Zusagen beruft und wo er eine Bitte äußert.',
      source: example('Eingabe an den Rat des Kreises über eine Wohnung'),
      context: 'Der Text ist erfunden und wurde 2026 für diese Aufgabe geschrieben.',
      categories: ['Berufung auf Zusage', 'Bitte'],
      segments: [
        { text: 'Sie haben beschlossen, jungen Familien bei Wohnraum zu helfen.', category: 'Berufung auf Zusage' },
        { text: 'Die Partei versichert, dass sie für das Wohl der Menschen arbeitet.', category: 'Berufung auf Zusage' },
        { text: 'Wir bitten um eine größere Wohnung.', category: 'Bitte' },
        { text: 'Antworten Sie uns bitte bald.', category: 'Bitte' },
        { text: 'Wir wohnen seit zwei Jahren zu dritt in einem Zimmer.' },
      ],
      solution: 'Zusagen: Beschluss, Versicherung der Partei; Bitten: größere Wohnung, Antwort',
      explanation: 'Wer sich auf offizielle Zusagen berief, nutzte die Sprache des Staates, um Ansprüche durchzusetzen.',
    }),
    'eingabe',
  ],
  [
    'bausoldat',
    'Seit 1964 konnten junge Männer in der DDR aus Gewissensgründen einen Dienst als „Bausoldat“ leisten. Die Regelung und ihre Anwendung im Leben sollte man getrennt betrachten.',
    classify(
      'Bausoldaten in der DDR: Gehört die Aussage zur Regelung des Dienstes oder zu möglichen Folgen für den weiteren Lebensweg?',
      ['Regelung des Dienstes', 'Folge im Lebensweg'],
      [
        ['Ein Wehrdienst ohne Waffe ist möglich', 0],
        ['Die Baueinheiten gehören zur Nationalen Volksarmee', 0],
        ['Ein gewünschter Studienplatz wird verwehrt', 1],
        ['Der berufliche Aufstieg wird erschwert', 1],
      ],
      'Der Staat ließ eine Ausnahme zu. Sie blieb aber Dienst in der Armee, und wer sie nutzte, musste mit Nachteilen rechnen.',
    ),
    'bausoldat',
  ],
  [
    'anspruch-gleichheit',
    'Die DDR förderte die Berufstätigkeit von Frauen und baute die Kinderbetreuung stark aus. Die Gleichberechtigung stand auch in der Verfassung.',
    mc(
      'Befund: Die meisten Frauen in der DDR waren berufstätig, Haushalt und Kinder lagen aber weiter vor allem bei ihnen. Welches Sachurteil ist gedeckt?',
      'Gleichberechtigung wurde im Beruf gefördert, die Arbeitsteilung zu Hause änderte sich wenig.',
      [
        'Die Gleichberechtigung war erreicht, weil die meisten Frauen berufstätig waren.',
        'Die Berufstätigkeit führte rasch dazu, dass Männer den halben Haushalt übernahmen.',
        'Die Förderung galt nur kinderlosen Frauen, Mütter sollten zu Hause bleiben.',
      ],
      'Berufstätigkeit allein bedeutet noch keine gleiche Verteilung. Krippen halfen, aber Doppelbelastung blieb.',
    ),
    'frauen',
  ],
  [
    'werbung-alltag',
    'Die SED stellte das Leben in der DDR mit Versprechen dar. Alltagserfahrungen konnten davon abweichen.',
    classify(
      'DDR: Offizielles Versprechen oder Erfahrung im Alltag?',
      ['offizielles Versprechen', 'Erfahrung im Alltag'],
      [
        ['Jeder Jugendliche kann seine Fähigkeiten voll entfalten', 0],
        ['Die Versorgung wird mit jedem Jahr besser', 0],
        ['Für ein neues Auto wartet man oft viele Jahre', 1],
        ['Die Auswahl im Laden reicht nicht immer für den Bedarf', 1],
      ],
      'Der Abstand zwischen Versprechen und Erfahrung nährte Unzufriedenheit, auch wenn viele sich einrichteten.',
    ),
    'versprechen',
  ],
])

// ---------------------------------------------------------------------------
// 7 Wirtschaft im Plan: Anspruch und Wirklichkeit
// ---------------------------------------------------------------------------
const WIRTSCHAFT = topic('wirtschaft-plan', 'Wirtschaft der Deutschen Demokratischen Republik', [
  [
    'verfassung-plan',
    'Die DDR-Verfassung in der Fassung von 1974 beschrieb die Wirtschaftsordnung. Sie verband zentrale Vorgaben mit Aufgaben für Betriebe und Belegschaften.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was legt Art. 9 der DDR-Verfassung von 1974 über die Wirtschaft fest? Markiere.',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 9 Abs. 1, 3 und 5', 1974, 'GBl. DDR I 1974, S. 432'),
      categories: ['Eigentum', 'Planung', 'Mitwirkung unten'],
      segments: [
        { text: 'Die Volkswirtschaft der Deutschen Demokratischen Republik beruht auf dem sozialistischen Eigentum an den Produktionsmitteln.', category: 'Eigentum' },
        { text: 'In der Deutschen Demokratischen Republik gilt der Grundsatz der Leitung und Planung der Volkswirtschaft sowie aller gesellschaftlichen Bereiche.', category: 'Planung' },
        { text: 'Die Volkswirtschaft der Deutschen Demokratischen Republik ist sozialistische Planwirtschaft.', category: 'Planung' },
        { text: 'Die zentrale staatliche Leitung und Planung […] ist mit der Eigenverantwortung der örtlichen Staatsorgane und Betriebe sowie der Initiative der Werktätigen verbunden.', category: 'Mitwirkung unten' },
      ],
      solution: 'Eigentum: sozialistisches Eigentum; Planung: Leitung und Planung; Mitwirkung unten: Eigenverantwortung und Initiative',
      explanation: 'Die Verfassung nannte Eigenverantwortung neben zentraler Planung. In der Praxis hatte die zentrale Vorgabe das Übergewicht.',
    }),
    'planrecht',
  ],
  [
    'planablauf',
    'In der Planwirtschaft legte die Parteiführung die Ziele fest, die staatlichen Stellen arbeiteten sie in Pläne um. Die Betriebe mussten die Vorgaben erfüllen.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Planung in der DDR',
        year: 'vereinfacht',
        boxes: [
          { id: 'pb', label: 'Politbüro', row: 0, col: 1 },
          { id: 'spk', label: 'Plan-|kommission', row: 1, col: 1 },
          { id: 'min', label: 'Fach-|ministerien', row: 2, col: 1 },
          { id: 'vb', label: 'Betriebe', row: 3, col: 1, group: true },
        ],
        relations: [
          { from: 'pb', to: 'spk', kind: 'weist' },
          { from: 'spk', to: 'min', kind: 'weist' },
          { from: 'min', to: 'vb', kind: 'weist' },
        ],
      },
      blanks: ['pb', 'spk', 'min'],
      distractors: ['Markt', 'Bundestag'],
      question: 'Planwirtschaft der DDR: Wer gab die Vorgaben weiter? Setze die Stellen von oben nach unten ein.',
      solution: 'Politbüro, Plankommission, Fachministerien',
      explanation: 'Die Befehlskette verlief von der Partei über den Staat in die Betriebe. Preise und Nachfrage steuerten die Produktion nur wenig.',
    }),
    'planablauf',
  ],
  [
    'schulden',
    'Am 30. Oktober 1989 legten Planungschef Gerhard Schürer und andere dem Politbüro eine Analyse der Wirtschaftslage vor. Sie nennt wachsende Schulden des Staates und hohe Verpflichtungen im Westen.',
    bars({
      question: 'Verbindlichkeiten des Staatshaushalts bei den Banken laut Analyse, auf 10 Milliarden Mark gerundet: 1970: 10, 1980: 40, 1988: 120. Baue das Diagramm.',
      categories: ['1970', '1980', '1988'],
      data: [10, 40, 120],
      yMax: 120,
      step: 10,
      yLabel: 'Mrd. Mark',
      solution: '10, 40, 120 Milliarden Mark',
      explanation: 'Der Staat gab über Jahre mehr aus, als er einnahm. Aussagegrenze: Die Zahlen erfassen den Staatshaushalt, nicht die Schulden im Westen.',
    }),
    'schulden',
  ],
  [
    'akkumulation',
    'Die Analyse von 1989 nennt auch die Investitionen. Der Anteil, der in produktive Bereiche floss, sank deutlich.',
    mc(
      'Befund aus der DDR: Der Anteil der produktiven Investitionen ging von 16,1 % (1970) auf 9,9 % (1988) zurück. Welche Folge ist am ehesten zu erwarten?',
      'Maschinen und Anlagen veralten, weil zu wenig erneuert wird.',
      [
        'Die Betriebe werden produktiver, weil sie mehr neue Anlagen erhalten.',
        'Die Schulden sinken, weil weniger Waren eingeführt werden müssen.',
        'Der Konsum sinkt in gleichem Maß, weil er an die Investitionen gekoppelt ist.',
      ],
      'Wird zu wenig investiert, verschleißen Anlagen. Das bremst die Produktion.',
    ),
    'investitionen',
  ],
  [
    'zielkonflikt-1971',
    'Seit dem VIII. Parteitag 1971 stellte die SED den Konsum und den Wohnungsbau stärker heraus. Sie fasste ihr Programm in einer einprägsamen Formel zusammen.',
    mc(
      'Die SED versprach in der DDR seit 1971 die „Einheit von Wirtschafts- und Sozialpolitik“. Welcher Zielkonflikt lag darin?',
      'Was in Konsum und Soziales floss, fehlte für die Erneuerung von Anlagen und Maschinen.',
      [
        'Höhere Sozialleistungen entlasteten den Staatshaushalt, trieben aber die Preise in die Höhe.',
        'Mehr Wohnungsbau machte die Betriebe von der zentralen Planung der Partei unabhängig.',
        'Stabile Preise für Grundwaren zwangen den Staat, auf Kredite aus dem Westen zu verzichten.',
      ],
      'Konsum, soziale Leistungen und Investitionen konkurrierten um dieselben Mittel. Kredite verschoben den Konflikt, lösten ihn aber nicht.',
    ),
    'zielkonflikt',
  ],
  [
    'analyse-1989',
    'Die Analyse Schürers beschreibt ungewöhnlich offen die Lage. Sie war für die Parteiführung bestimmt und wurde erst später bekannt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Die Analyse von 1989 sah die Herrschaft der SED beim Sparen wie bei Zahlungsunfähigkeit bedroht. Welche Stellen belegen das?',
      source: original('Gerhard Schürer u. a.', 'Analyse der ökonomischen Lage der DDR (Auszug)', 1989, 'Vorlage für das Politbüro, 30.10.1989'),
      statement: 'Die Autoren sahen die Herrschaft in Gefahr.',
      segments: [
        { text: 'Allein ein Stoppen der Verschuldung würde im Jahre 1990 eine Senkung des Lebensstandards um 25 - 30 % erfordern und die DDR unregierbar machen.', evidence: true },
        { text: 'Selbst wenn das der Bevölkerung zugemutet würde, ist das erforderliche exportfähige Endprodukt in dieser Größenordnung nicht aufzubringen.' },
        { text: 'Die Konsequenzen der unmittelbar bevorstehenden Zahlungsunfähigkeit wäre ein Moratorium (Umschuldung), bei der der internationale Währungsfonds bestimmen würde, was in der DDR zu geschehen hat.', evidence: true },
        { text: 'Heute besteht diese Chance nicht mehr.' },
      ],
      solution: 'Sparen mache die DDR „unregierbar“; bei Zahlungsunfähigkeit bestimme der Währungsfonds',
      explanation: 'Die Autoren verbanden Wirtschaft und Machtfrage: Sparen gefährdete die Zustimmung, Schulden gefährdeten die Unabhängigkeit.',
    }),
    'analyse1989',
  ],
  [
    'mittag-schuerer',
    'Schon 1988 hatte Schürer einen Kurswechsel in der Wirtschaftspolitik verlangt. Der Wirtschaftssekretär Günter Mittag wies das zurück, weil damit Parteitagsbeschlüsse infrage gestellt würden.',
    mc(
      'Befund: 1988 wurde Schürers Vorschlag mit Verweis auf Parteitagsbeschlüsse abgelehnt. Was zeigt das über die Planwirtschaft der SED?',
      'Wirtschaftliche Probleme ließen sich nur begrenzt lösen, weil die Partei an ihrer Linie festhielt.',
      [
        'Die Wirtschaft wurde ohne politische Vorgaben allein nach Gewinnrechnung gelenkt.',
        'Die Probleme waren 1988 noch unbekannt und wurden erst nach dem Mauerfall erkannt.',
        'Die Planer setzten sich durch, und die Partei kürzte daraufhin die Sozialausgaben.',
      ],
      'Das Primat der Politik verhinderte eine offene Korrektur.',
    ),
    'mittag',
  ],
  [
    'ursache-wirkung',
    'Probleme der Planwirtschaft hingen miteinander zusammen. Fehlende Preissignale und feste Vorgaben waren dabei wichtig.',
    cause(
      'Planwirtschaft der DDR: Verbinde jede Ursache mit ihrer Wirkung.',
      [
        ['Betriebe müssen vor allem die Plankennziffer erfüllen', 'Qualität und Bedarf geraten in den Hintergrund'],
        ['Preise für Grundwaren werden niedrig gehalten', 'Der Staat muss hohe Zuschüsse zahlen'],
        ['Die Einkommen wachsen schneller als das Warenangebot', 'Geld bleibt übrig, für das es zu wenig zu kaufen gibt'],
        ['Zu wenig Geld fließt in neue Anlagen', 'Produktivität bleibt hinter dem Westen zurück'],
      ],
      'Schürer nannte den Kaufkraftüberhang und den Rückstand in der Produktivität selbst als Probleme.',
    ),
    'zusammenhang',
  ],
  [
    'produktivitaet',
    'Die Analyse verglich die Arbeitsproduktivität mit der Bundesrepublik. Sie gab einen deutlichen Rückstand an.',
    write(
      'Um wie viel Prozent lag die Arbeitsproduktivität der DDR nach der Analyse von 1989 hinter der Bundesrepublik zurück? Gib nur die Zahl an.',
      ['40', '40 %', 'um 40 %', '40 Prozent'],
      'Die Zahl 40 % stammt aus der internen Analyse. Ein hoher Rückstand schränkte den Spielraum für Löhne und Sozialleistungen ein.',
    ),
    'produktivitaet',
  ],
  [
    'reformversuch',
    'In den 1960er Jahren versuchte die DDR mit dem „Neuen Ökonomischen System“, die Planung zu reformieren. Betriebe sollten mehr Spielraum erhalten.',
    sort(
      'Ordne die Stationen der DDR-Wirtschaft (früheste zuerst).',
      [
        'Lebensmittelkarten werden abgeschafft',
        'Das „Neue Ökonomische System“ wird beschlossen',
        'Der VIII. Parteitag stellt den Konsum in den Vordergrund',
        'Die Planer legen die Schuldenanalyse vor',
      ],
      '1958, 1963, 1971, 1989.',
    ),
    'stationen-wirtschaft',
  ],
  [
    'reform-motiv',
    'Das „Neue Ökonomische System“ sah Leistungsprämien und mehr Eigenständigkeit für Betriebe vor. In der Partei wuchs Kritik daran.',
    mc(
      'Warum geriet in der DDR der 1960er Jahre eine Wirtschaftsreform mit mehr Eigenständigkeit für Betriebe in der SED unter Druck?',
      'Sie stärkte Betriebsleitungen und Fachleute und schien den Führungsanspruch zu schwächen.',
      [
        'Sie löste Massenstreiks der Arbeiter aus, die die Partei zum Abbruch zwangen.',
        'Sie gab volkseigene Betriebe in Privatbesitz zurück und stellte so den Sozialismus infrage.',
        'Sie änderte an Plänen und Anreizen nichts und galt deshalb als wirkungslos.',
      ],
      'Mehr Sachverstand unten bedeutete weniger Kontrolle oben. Das widersprach dem Machtanspruch der Partei.',
    ),
    'reform',
  ],
  [
    'begriffe',
    'Zur Beschreibung der DDR-Wirtschaft gehören Fachbegriffe. Sie bezeichnen verschiedene Ebenen und Instrumente.',
    match(
      'Ordne jedem Begriff aus der Wirtschaft der DDR seine Bedeutung zu.',
      [
        ['Kombinat', 'Zusammenschluss volkseigener Betriebe ähnlicher Produktion'],
        ['Fünfjahrplan', 'Vorgabe der Wirtschaftsziele für mehrere Jahre'],
        ['Volkseigener Betrieb', 'Unternehmen in staatlicher Hand'],
        ['Kaufkraftüberhang', 'mehr Geld in Umlauf, als Waren angeboten werden'],
      ],
      'Zusammenschluss privater Bauern mit freier Preisbildung',
      'Die Begriffe zeigen, wie eng Betriebe an staatliche Planung gebunden waren.',
    ),
    'begriffe-wirtschaft',
  ],
  [
    'sozialpolitik-urteil',
    'Die DDR bot Arbeitsplätze und günstige Grundgüter. Die Finanzierung wurde zunehmend problematisch.',
    classify(
      'Sozialpolitik der DDR: Vorteil für viele oder Belastung für den Staat?',
      ['Vorteil für viele', 'Belastung für den Staat'],
      [
        ['Stabile, niedrige Preise für Grundnahrungsmittel', 0],
        ['Sichere Arbeitsplätze', 0],
        ['Hohe Zuschüsse, damit die Preise niedrig bleiben', 1],
        ['Kredite im Westen, um Importe zu bezahlen', 1],
      ],
      'Vorteile und Kosten hängen zusammen. Ein Urteil muss beides berücksichtigen.',
    ),
    ['bilanz', 'einheit'],
  ],
  [
    'versprechen-wirklichkeit',
    'Die Verfassung der DDR beschrieb in der Fassung von 1974 auch die Ziele der Wirtschaft. Am Ende der DDR stand eine tiefe Krise.',
    mc(
      'Die DDR-Verfassung von 1974 nannte einen höheren Lebensstandard als entscheidende Aufgabe. Welches Urteil verbindet diesen Anspruch am besten mit den Befunden von 1989?',
      'Der Anspruch wurde teilweise erfüllt, aber zunehmend auf Kosten der Zukunft finanziert.',
      [
        'Der Anspruch wurde erfüllt, und die Wirtschaft stand 1989 auf festem Grund.',
        'Der Anspruch blieb uneingelöst, weil der Lebensstandard seit 1949 kaum stieg.',
        'Der Anspruch scheiterte vor allem an den Handelsbeschränkungen des Westens.',
      ],
      'Schulden und geringe Investitionen verschoben Kosten in die Zukunft.',
    ),
  ],
  [
    'zeitstrahl-wirtschaft',
    'Wichtige Entscheidungen der DDR-Wirtschaft fielen in verschiedenen Jahrzehnten. Ein Zeitstrahl zeigt die Abstände.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse der DDR-Wirtschaftsgeschichte auf den Zeitstrahl.',
      axis: { min: 1950, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Neues Ökonomisches System', year: 1963, tolerance: 2 },
        { label: 'VIII. Parteitag der SED', year: 1971, tolerance: 1 },
        { label: 'Schürers Analyse an das Politbüro', year: 1989, tolerance: 1 },
      ],
      solution: '1963, 1971, 1989',
      explanation: 'Zwischen dem Reformversuch von 1963 und der Krisenanalyse von 1989 liegt die Zeit der „Einheit“ von Wirtschaft und Soziales.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// 8 Opposition und Friedliche Revolution
// ---------------------------------------------------------------------------
const OPPOSITION = topic('opposition-ost', 'Opposition und Widerstand in der DDR', [
  [
    'versammlung-verfassung',
    'Die Verfassung von 1968 sicherte Versammlungs- und Vereinigungsfreiheit zu, aber mit einer Bedingung. Kritische Gruppen beriefen sich auf solche Zusagen.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was gewährt die DDR-Verfassung von 1968, und woran ist es gebunden? Markiere.',
      source: original('Volkskammer der DDR', 'Verfassung der DDR, Art. 28, 29 und 32', 1968, 'GBl. DDR I 1968, S. 199'),
      categories: ['An Ziele gebunden', 'Zugesagte Mittel', 'Nur innerhalb der DDR'],
      segments: [
        { text: 'Alle Bürger haben das Recht, sich im Rahmen der Grundsätze und Ziele der Verfassung friedlich zu versammeln.', category: 'An Ziele gebunden' },
        { text: 'Die Nutzung der materiellen Voraussetzungen zur ungehinderten Ausübung dieses Rechts, der Versammlungsgebäude, Straßen und Kundgebungsplätze, Druckereien und Nachrichtenmittel wird gewährleistet.', category: 'Zugesagte Mittel' },
        { text: 'Die Bürger der Deutschen Demokratischen Republik haben das Recht auf Vereinigung, um durch gemeinsames Handeln in politischen Parteien, gesellschaftlichen Organisationen, Vereinigungen und Kollektiven ihre Interessen in Übereinstimmung mit den Grundsätzen und Zielen der Verfassung zu verwirklichen.', category: 'An Ziele gebunden' },
        { text: 'Jeder Bürger der Deutschen Demokratischen Republik hat im Rahmen der Gesetze das Recht auf Freizügigkeit innerhalb des Staatsgebietes der Deutschen Demokratischen Republik.', category: 'Nur innerhalb der DDR' },
      ],
      solution: 'An Ziele gebunden: Versammlung, Vereinigung; Mittel: Räume, Plätze, Druckereien; nur innerhalb der DDR: Freizügigkeit',
      explanation: 'Da die Ziele der Verfassung die Führung der SED einschlossen, konnte die Bedingung unabhängige Gruppen ausschließen.',
    }),
    'verfassungsrechte',
  ],
  [
    'wege-einheit',
    'Als sich 1990 die Einheit abzeichnete, standen zwei Wege im Grundgesetz von 1949. Die Volkskammer entschied sich für den Beitritt.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Wege und Ziele zur deutschen Einheit nennt das Grundgesetz von 1949? Markiere.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Präambel, Art. 23 und 146 (Auszüge)', 1949, 'BGBl. 1949, S. 1'),
      categories: ['Ziel', 'Beitritt', 'Neue Verfassung'],
      segments: [
        { text: 'Das gesamte Deutsche Volk bleibt aufgefordert, in freier Selbstbestimmung die Einheit und Freiheit Deutschlands zu vollenden.', category: 'Ziel' },
        { text: 'Dieses Grundgesetz gilt zunächst im Gebiete der Länder Baden, Bayern, […] und Württemberg-Hohenzollern.' },
        { text: 'In anderen Teilen Deutschlands ist es nach deren Beitritt in Kraft zu setzen.', category: 'Beitritt' },
        { text: 'Dieses Grundgesetz verliert seine Gültigkeit an dem Tage, an dem eine Verfassung in Kraft tritt, die von dem deutschen Volke in freier Entscheidung beschlossen worden ist.', category: 'Neue Verfassung' },
      ],
      solution: 'Ziel: Einheit in freier Selbstbestimmung; Beitritt: andere Teile; neue Verfassung: freie Entscheidung des Volkes',
      explanation: 'Der Beitritt nach Art. 23 war schneller, der Weg über Art. 146 hätte eine neue Verfassung verlangt.',
    }),
    'wege-einheit',
  ],
  [
    'gruppen-achtziger',
    'In den 1980er Jahren entstanden Friedens-, Umwelt- und Menschenrechtsgruppen. Viele trafen sich in Räumen der Kirchen.',
    match(
      'Ordne jeder oppositionellen Initiative in der DDR ihr Anliegen zu.',
      [
        ['„Schwerter zu Pflugscharen“', 'Frieden und Abrüstung'],
        ['Umwelt-Bibliothek in Berlin', 'Informationen über Umwelt und Friedensfragen'],
        ['Initiative Frieden und Menschenrechte', 'Verbindung von Frieden und Freiheitsrechten'],
        ['Demokratie Jetzt', 'Aufruf, sich in die eigenen Angelegenheiten einzumischen'],
      ],
      'Wiederherstellung der Monarchie',
      'Die Gruppen blieben anfangs klein. Sie bildeten aber Netze, aus denen 1989 Bürgerbewegungen wurden.',
    ),
    'gruppen',
  ],
  [
    'herbst-ablauf',
    'Im Herbst 1989 wurden aus kleinen Protestgruppen Massenbewegungen. Die Führung verlor schnell die Kontrolle.',
    sort(
      'Ordne die Ereignisse der Friedlichen Revolution in der DDR (früheste zuerst).',
      [
        'Bekanntwerden der Fälschung bei der Kommunalwahl',
        'Große Montagsdemonstration in Leipzig bleibt ohne Gewalt',
        'Großkundgebung auf dem Berliner Alexanderplatz',
        'Freie Wahl der Volkskammer',
      ],
      'Mai 1989 Kommunalwahl, 9. Oktober Leipzig, 4. November Alexanderplatz, 18. März 1990 Volkskammerwahl.',
    ),
    'herbst-ablauf',
  ],
  [
    'leipzig',
    'Am 9. Oktober 1989 zogen in Leipzig etwa 70.000 Menschen über den Innenstadtring. Die Sicherheitskräfte griffen nicht ein.',
    mc(
      'Befund: Am 9. Oktober 1989 blieb in Leipzig die erwartete Gewalt aus. Warum gilt dieser Abend als Wendepunkt?',
      'Die Teilnahme Zehntausender ohne Gegenwehr zeigte, dass Protest möglich war.',
      [
        'An diesem Abend sagte die SED-Führung den Demonstrierenden freie Wahlen zu.',
        'An diesem Abend wurde die Mauer geöffnet, sodass alle Menschen ausreisen konnten.',
        'An diesem Abend stellte sich die sowjetische Armee öffentlich auf die Seite der Proteste.',
      ],
      'Die Erfahrung, dass der Staat nicht zuschlug, senkte die Angst. Die Demonstrationen wuchsen.',
    ),
    'leipzig',
  ],
  [
    'ursachen-revolution',
    'Die Friedliche Revolution hatte mehrere Ursachen. Innere und äußere Entwicklungen wirkten zusammen.',
    cause(
      'Verbinde jede Entwicklung von 1989 mit ihrem Beitrag zum Umbruch in der DDR.',
      [
        ['Ungarn öffnet 1989 die Grenze nach Österreich', 'Die Fluchtbewegung setzt die Führung unter Druck'],
        ['Die Fälschung der Kommunalwahl wird bekannt', 'Vertrauen in offizielle Angaben zerbricht weiter'],
        ['Die Sowjetunion greift nicht mehr militärisch ein', 'Die SED kann sich nicht auf Panzer verlassen'],
        ['Die Versorgung und die Finanzen verschlechtern sich', 'Unzufriedenheit und Reformdruck wachsen'],
      ],
      'Kein einzelner Faktor erklärt den Umbruch allein. Mut der Demonstrierenden und veränderte Bedingungen wirkten zusammen.',
    ),
    'ursachen89',
  ],
  [
    'runder-tisch',
    'Ab dem 7. Dezember 1989 tagte der Zentrale Runde Tisch. Oppositionsgruppen und bisherige Kräfte berieten über den Übergang.',
    multi(
      'Welche zwei Aufgaben erfüllte der Runde Tisch im Winter 1989/90? Wähle beide.',
      ['Er beriet über freie Wahlen', 'Er brachte Opposition und Staatsparteien ins Gespräch'],
      ['Er ersetzte die Volkskammer als Gesetzgeber', 'Er beschloss den Beitritt zur Bundesrepublik', 'Er übernahm anstelle des Ministerrats die Regierung'],
      'Er war keine gewählte Vertretung, aber ein Ort für Aushandlung und Kontrolle der Regierung.',
    ),
    'runder-tisch',
  ],
  [
    'wahl-maerz',
    'Am 18. März 1990 wurde die Volkskammer erstmals frei gewählt. Die Wahlbeteiligung lag bei 93,4 %.',
    bars({
      question: 'Volkskammerwahl 1990, Stimmenanteile auf 5 Prozent gerundet: Allianz für Deutschland 50, SPD 20, PDS 15. Baue das Diagramm.',
      categories: ['Allianz', 'SPD', 'PDS'],
      data: [50, 20, 15],
      yMax: 50,
      step: 5,
      yLabel: 'Prozent',
      solution: 'rund 50 %, 20 %, 15 %',
      explanation: 'Die Allianz, ein Bündnis um die CDU, lag deutlich vorn. Aussagegrenze: Das Ergebnis sagt nicht, aus welchen Gründen die Menschen wählten.',
    }),
    'wahl90',
  ],
  [
    'demokratisierung',
    'Freie Wahlen sind ein Schritt zur Demokratie, aber nicht der einzige. Auch Rechte, Kontrolle und Transparenz gehören dazu.',
    classify(
      'DDR 1989/90: Welche Forderung dient welchem Prinzip?',
      ['freie Willensbildung', 'Kontrolle der Macht'],
      [
        ['Zulassung unabhängiger Parteien und Vereine', 0],
        ['Ende der Zensur in den Medien', 0],
        ['Untersuchung von Amtsmissbrauch führender Funktionäre', 1],
        ['Auflösung des Ministeriums für Staatssicherheit', 1],
      ],
      'Demokratisierung braucht beides: Menschen müssen sich frei äußern, und Herrschaft muss begrenzt werden.',
    ),
    'demokratisierung',
  ],
  [
    'volkskammer-dezember',
    'Am 1. Dezember 1989 änderte die Volkskammer den ersten Artikel der Verfassung. Der Führungsanspruch der SED wurde gestrichen.',
    mc(
      'Warum hatte es so große Bedeutung, dass die Volkskammer im Dezember 1989 die „führende Rolle“ der SED aus der Verfassung strich?',
      'Damit verlor die Partei die verfassungsrechtliche Grundlage ihrer Vorherrschaft.',
      [
        'Damit wurde die DDR Teil der Bundesrepublik und übernahm deren Verfassung.',
        'Damit war die SED verboten und durfte nicht mehr zu Wahlen antreten.',
        'Damit war die DDR bereits ein Rechtsstaat mit frei gewähltem Parlament.',
      ],
      'Die Verfassung hielt die Vorherrschaft bis dahin ausdrücklich fest. Die Änderung öffnete den Weg zum Wettbewerb.',
    ),
    'fuehrungsanspruch',
  ],
  [
    'zeitstrahl-89',
    'Zwischen Sommer 1989 und Frühjahr 1990 verdichteten sich die Ereignisse. Ein Zeitstrahl zeigt die Abstände.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse des Umbruchs in der DDR 1989/90 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1989-09', max: '1990-04', step: 'month' },
      events: [
        { label: 'Gründung von Demokratie Jetzt', date: '1989-09', tolerance: 0 },
        { label: 'Öffnung der Mauer', date: '1989-11', tolerance: 0 },
        { label: 'Runder Tisch beginnt', date: '1989-12', tolerance: 0 },
        { label: 'Freie Volkskammerwahl', date: '1990-03', tolerance: 0 },
      ],
      solution: 'September 1989, November 1989, Dezember 1989, März 1990',
      explanation: 'In nur wenigen Monaten wurde aus Protest eine freie Wahl.',
    }),
  ],
  [
    'gewaltfrei',
    'Die Demonstrierenden riefen häufig „Keine Gewalt!“. Auch die Sicherheitsorgane setzten am Ende nicht auf Gewalt.',
    mc(
      'Warum ist die Bezeichnung „Friedliche Revolution“ für den Umbruch in der DDR 1989 trotz der Macht der Sicherheitsorgane begründet?',
      'Der Umbruch gelang durch Massenprotest ohne bewaffneten Kampf.',
      [
        'Weil die Sicherheitskräfte 1989 an keinem Tag Gewalt gegen Demonstrierende anwandten.',
        'Weil die Sowjetunion ihre Truppen schon vor den Protesten aus der DDR abgezogen hatte.',
        'Weil die SED-Führung die Macht von sich aus und ohne Druck übergab.',
      ],
      'Gewaltverzicht prägte die Bewegung. Das heißt nicht, dass es vorher keine Gewalt gegen Protestierende gab.',
    ),
    'gewaltfrei',
  ],
  [
    'parole',
    'Ein Ruf der Demonstrierenden stellte die Frage, wer in der DDR die Staatsmacht tragen solle. Er wurde im Herbst 1989 zum Kennzeichen der Demonstrationen.',
    write(
      'Wie lautete der bekannte Ruf der Leipziger Demonstrierenden im Herbst 1989, mit dem sie sich selbst als Träger der Staatsmacht bezeichneten?',
      ['Wir sind das Volk', 'Wir sind das Volk!'],
      'Der Ruf kehrte den Anspruch der SED um, im Namen des Volkes zu herrschen.',
    ),
    'parole',
  ],
  [
    'kirche-netz',
    'Die Kirchen waren in der DDR die größten Einrichtungen außerhalb der SED-Organisationen. Ihr Verhältnis zum Staat war immer wieder umstritten.',
    mc(
      'Welches Urteil über die Rolle der Kirchen in der Opposition der DDR ist differenziert?',
      'Kirchen boten vielen Gruppen Schutz, handelten aber nicht einheitlich gegen den Staat.',
      [
        'Die Kirchenleitungen führten die Opposition offen an und lehnten den Dialog ab.',
        'Die Kirchen hielten sich aus Politik heraus und ließen keine Gruppen in ihre Räume.',
        'Die Kirchen waren als Verbündete der SED vor allem ein Werkzeug der Überwachung.',
      ],
      'Schutz, Vermittlung und Zurückhaltung kamen nebeneinander vor.',
    ),
  ],
  [
    'angst',
    'Die Überwachung sollte Kritiker vereinzeln. Als viele Menschen öffentlich protestierten, ließ sich diese Vereinzelung nicht mehr aufrechterhalten.',
    classify(
      'Herbst 1989 in der DDR: Stützt der Befund eher die Herrschaft oder den Protest?',
      ['stützt die Herrschaft', 'stärkt den Protest'],
      [
        ['Menschen fürchten Nachteile und schweigen', 0],
        ['Gruppen werden von Spitzeln durchsetzt', 0],
        ['Zehntausende gehen gemeinsam auf die Straße', 1],
        ['Die Sicherheitskräfte greifen nicht ein', 1],
      ],
      'Der Protest wuchs, als die Angst vor Vereinzelung abnahm.',
    ),
    'angst',
  ],
])

// ---------------------------------------------------------------------------
// 9 Diktaturen in Deutschland: NS-Staat und SED-Staat vergleichen
// ---------------------------------------------------------------------------
const VERGLEICH = topic('vergleich-diktaturen', 'Vergleich von Nationalsozialismus und DDR', [
  [
    'srp-ns',
    'Das Bundesverfassungsgericht beschrieb 1952 im Verfahren gegen die Sozialistische Reichspartei den NS-Staat. Die Beschreibung nennt Merkmale seiner Herrschaft.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Merkmale des NS-Staats nennt das Bundesverfassungsgericht 1952? Markiere.',
      source: original('Bundesverfassungsgericht', 'Urteil zum Verbot der SRP (Auszug)', 1952, 'BVerfGE 2, 1'),
      categories: ['Ideologie', 'Herrschaftsapparat', 'Recht'],
      segments: [
        { text: 'Es ist gekennzeichnet durch die Lehre vom totalen Staat, die Rassendoktrin und den hierarchischen Aufbau: Führer und Gefolgschaft.', category: 'Ideologie' },
        { text: 'Die eine Partei formt und überwacht den seiner Freiheit beraubten Staatsbürger in einem ausgeklügelten politischen System von Blöcken und Zellen.', category: 'Herrschaftsapparat' },
        { text: 'Ausgang und Ziel dieses Systems ist nicht mehr die an der Gerechtigkeit orientierte Rechtsidee, sondern die zum Gesetz erhobene Willkür des Führers.', category: 'Recht' },
        { text: 'Als Träger und Vollstrecker seines Willens erscheint vornehmlich das Staatssicherheitshauptamt (Geheime Staatspolizei) mit seinem Apparat von Konzentrations- und Vernichtungslagern.', category: 'Herrschaftsapparat' },
      ],
      solution: 'Ideologie: totaler Staat, Rassendoktrin; Apparat: Partei, Gestapo und Lager; Recht: Willkür',
      explanation: 'Rassenideologie und Vernichtungslager kennzeichnen den NS-Staat und haben in der DDR keine Entsprechung.',
      context: '„Es“ meint das von der NSDAP geschaffene System.',
    }),
    'ns-merkmale',
  ],
  [
    'art6-boykott',
    'Die DDR-Verfassung von 1949 enthielt einen Strafartikel, den die Justiz sehr weit auslegte. Er richtete sich offiziell gegen Feinde der Demokratie.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der DDR-Verfassung von 1949 eröffnen der Justiz einen weiten Spielraum gegen Kritiker?',
      source: original('Deutscher Volksrat', 'Verfassung der DDR, Art. 6 (Auszug)', 1949, 'in Kraft seit 7.10.1949, GBl. DDR 1949, S. 5'),
      statement: 'Die Vorschrift ist unbestimmt formuliert und lässt sich gegen Kritiker wenden.',
      segments: [
        { text: 'Alle Bürger sind vor dem Gesetz gleichberechtigt.' },
        { text: 'Boykotthetze gegen demokratische Einrichtungen und Organisationen, […] sind Verbrechen im Sinne des Strafgesetzbuches.', evidence: true },
        { text: 'Ausübung demokratischer Rechte im Sinne der Verfassung ist keine Boykotthetze.', evidence: true },
        { text: 'Wer wegen Begehung dieser Verbrechen bestraft ist, kann weder im öffentlichen Dienst noch in leitenden Stellen im wirtschaftlichen und kulturellen Leben tätig sein.' },
      ],
      solution: '„Boykotthetze“ und „im Sinne der Verfassung“',
      explanation: 'Was Boykotthetze ist und was „im Sinne der Verfassung“ liegt, blieb offen. Die Auslegung bestimmte die Partei mit.',
    }),
    'boykotthetze',
  ],
  [
    'kocka-zitat',
    'Der Historiker Jürgen Kocka hielt 1994 den Vergleich der DDR mit anderen Diktaturen für legitim. Er grenzte Vergleichen von Gleichsetzen ab.',
    mc(
      'Jürgen Kocka betonte 1994, Vergleichen bedeute nicht Gleichsetzen. Was verlangt das von einem Vergleich der beiden Diktaturen?',
      'Ähnlichkeiten und Unterschiede feststellen und beide erklären.',
      [
        'Nur die Gemeinsamkeiten sammeln und daraus gleiche Schuld folgern.',
        'Nur die Unterschiede sammeln, weil jede Diktatur einzigartig ist.',
        'Zuerst ein Gesamturteil fällen und danach passende Belege sammeln.',
      ],
      'Ein Vergleich legt Kriterien fest und prüft beide Fälle daran, ohne sie für gleich zu erklären.',
    ),
    'vergleichsmethode',
  ],
  [
    'kriterien',
    'Ein Vergleich braucht Kriterien, die an beide Fälle angelegt werden. Sonst werden Befunde zufällig gegenübergestellt.',
    classify(
      'Gemeinsamkeit oder Unterschied zwischen NS-Diktatur und SED-Diktatur?',
      ['Gemeinsamkeit', 'Unterschied'],
      [
        ['Eine Partei beherrscht Staat und Gesellschaft', 0],
        ['Unabhängige Kontrolle der Regierung fehlt', 0],
        ['Eine Geheimpolizei überwacht Gegner', 0],
        ['Rassenmord an Millionen Menschen', 1],
        ['Entfesselung eines Weltkriegs', 1],
        ['Abhängigkeit von der Sowjetunion', 1],
      ],
      'Gemeinsame Merkmale der Diktatur stehen neben grundlegenden Unterschieden in Ideologie und Verbrechen.',
    ),
    'kriterien',
  ],
  [
    'holocaust',
    'Der Holocaust war der planmäßige Massenmord an den europäischen Juden. Die Opferzahl wird auf mindestens sechs Millionen beziffert.',
    mc(
      'Warum führt die Gleichsetzung der SED-Diktatur mit dem NS-Staat in die Irre?',
      'Sie verwischt den Völkermord und den Vernichtungskrieg des NS-Staats.',
      [
        'Sie übersieht, dass nur der NS-Staat politische Gegner verfolgte.',
        'Sie übersieht, dass die DDR im Unterschied zum NS-Staat freie Wahlen kannte.',
        'Sie ist vor allem deshalb falsch, weil die DDR viel länger bestand.',
      ],
      'Der Vernichtungswille und der Krieg unterscheiden den NS-Staat grundlegend. Das mindert das Unrecht der SED nicht.',
    ),
    'holocaust',
  ],
  [
    'nicht-verharmlosen',
    'Vergleiche zwischen NS-Staat und DDR werden auch in politischen Debatten gezogen. Dabei lohnt es, jede Schlussfolgerung genau zu prüfen.',
    classify(
      'Diskussion über NS-Diktatur und SED-Diktatur: Welche Aussagen sind haltbar, welche sind Fehlschlüsse?',
      ['haltbare Aussage', 'Fehlschluss'],
      [
        ['Auch ohne Völkermord war die SED-Herrschaft Unrecht', 0],
        ['Gemeinsame Methoden heben die Unterschiede nicht auf', 0],
        ['Weil die NS-Verbrechen größer waren, war die DDR harmlos', 1],
        ['Weil beide Diktaturen waren, wiegen ihre Verbrechen gleich', 1],
      ],
      'Jedes Unrecht ist für sich zu beurteilen. Der Vergleich darf weder das eine relativieren noch das andere verharmlosen.',
    ),
    'relativierung',
  ],
  [
    'kennzeichen-match',
    'Beide Diktaturen nutzten Institutionen, um Menschen zu kontrollieren. Die Namen und die Ideologien unterschieden sich.',
    match(
      'Ordne jeder Einrichtung aus NS-Staat oder DDR ihre Zugehörigkeit und Aufgabe zu.',
      [
        ['Gestapo', 'Geheimpolizei des NS-Staats'],
        ['Ministerium für Staatssicherheit', 'Geheimpolizei der DDR'],
        ['Hitlerjugend', 'staatliche Jugendorganisation im NS-Staat'],
        ['Freie Deutsche Jugend', 'staatlich gelenkte Jugendorganisation in der DDR'],
      ],
      'unabhängiges Verfassungsgericht',
      'Ähnliche Funktionen bedeuten nicht gleiche Ziele und gleiche Gewalt.',
    ),
    'einrichtungen',
  ],
  [
    'zeitstrahl-diktaturen',
    'Die beiden deutschen Diktaturen folgten aufeinander. Dazwischen lagen Kriegsende und Besatzungszeit.',
    timeline({
      mode: 'place',
      question: 'Lege Beginn und Ende der NS-Diktatur und der DDR auf den Zeitstrahl.',
      axis: { min: 1930, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Hitler wird Reichskanzler', year: 1933, tolerance: 1 },
        { label: 'Ende des NS-Staats', year: 1945, tolerance: 1 },
        { label: 'Gründung der DDR', year: 1949, tolerance: 1 },
        { label: 'Ende der DDR', year: 1990, tolerance: 1 },
      ],
      solution: '1933, 1945, 1949, 1990',
      explanation: 'Der NS-Staat dauerte zwölf Jahre, die DDR rund vierzig. Die Dauer allein sagt nichts über das Ausmaß der Gewalt.',
    }),
    'dauer',
  ],
  [
    'dauer-urteil',
    'Die DDR bestand deutlich länger als der NS-Staat. Die längere Dauer veränderte das Alltagsleben mit der Herrschaft.',
    multi(
      'Welche zwei Befunde sind bei der Deutung der längeren Dauer der DDR zu beachten? Wähle beide.',
      ['Mehrere Generationen wuchsen in ihr auf', 'Sie war in den sowjetischen Machtbereich eingebunden'],
      ['Die lange Dauer zeigt, dass die Mehrheit die SED frei gewählt hätte', 'Die lange Dauer belegt, dass die Verfolgung nach 1961 weitgehend endete', 'Die lange Dauer macht sie dem NS-Staat in den Verbrechen gleich'],
      'Gewöhnung, Anpassung und äußerer Schutz erklären teils die Stabilität, ohne die Unfreiheit aufzuheben.',
    ),
    'dauer',
  ],
  [
    'ns-ddr-aufstieg',
    'Die beiden Diktaturen entstanden auf verschiedene Weise. Die NS-Herrschaft ging aus einer Republik hervor, die DDR aus der sowjetischen Besatzung.',
    cause(
      'NS-Staat und DDR: Verbinde jeden Ausgangspunkt mit seiner Folge.',
      [
        ['Hitler wird in der Republik zum Kanzler ernannt', 'Eine Partei baut in wenigen Monaten ihre Alleinherrschaft auf'],
        ['Die sowjetische Besatzungsmacht fördert die KPD/SED', 'Die SED wird zur führenden Partei im Osten'],
        ['Der NS-Staat führt einen Angriffskrieg', 'Deutschland wird besiegt und besetzt'],
        ['Deutschland wird in Zonen geteilt', 'Im Osten und Westen entstehen verschiedene Ordnungen'],
      ],
      'Die Herkunft erklärt, warum die DDR weit stärker von einer äußeren Macht abhing als der NS-Staat.',
    ),
    'entstehung',
  ],
  [
    'grenzen-vergleich',
    'Ein Vergleich kann nur beantworten, wonach er fragt. Deshalb ist die Fragestellung entscheidend.',
    sort(
      'Ordne die Schritte eines Vergleichs von NS-Diktatur und SED-Diktatur (zuerst oben).',
      [
        'Eine Vergleichsfrage formulieren',
        'Kriterien festlegen, die für beide Fälle gelten',
        'Befunde zu jedem Fall mit Quellen sammeln',
        'Ähnlichkeiten und Unterschiede erklären und bewerten',
      ],
      'Erst Frage und Kriterien verhindern, dass man nur die passenden Beispiele auswählt.',
    ),
    'methode-schritte',
  ],
  [
    'ideologie',
    'Die Ideologien beider Staaten unterschieden sich. Beide beanspruchten aber Deutungshoheit.',
    classify(
      'NS-Staat, DDR oder beide: Welchem Staat ist das ideologische Merkmal zuzuordnen?',
      ['NS-Staat', 'DDR', 'beide'],
      [
        ['Rassenlehre als Grundlage der Herrschaft', 0],
        ['Führerprinzip', 0],
        ['Berufung auf den Marxismus-Leninismus', 1],
        ['Anspruch, eine Klasse an die Macht zu bringen', 1],
        ['Eine Partei beansprucht die alleinige Deutung', 2],
      ],
      'Der Anspruch auf Deutungshoheit verbindet beide, der Inhalt trennt sie.',
    ),
    'ideologie',
  ],
  [
    'gleiche-funktion',
    'Gestapo und Ministerium für Staatssicherheit waren Geheimpolizeien. Ein Vergleich muss klären, wie weit eine solche Gemeinsamkeit trägt.',
    mc(
      'Befund: Sowohl der NS-Staat als auch die DDR unterhielten eine Geheimpolizei, die Gegner überwachte. Welche Schlussfolgerung ist allein damit gedeckt?',
      'Beide Staaten nutzten ein solches Instrument, über Ziele und Ausmaß der Gewalt ist noch nichts gesagt.',
      [
        'Beide Geheimpolizeien verfolgten dieselben Ziele und gingen gleich gewaltsam vor.',
        'Die Stasi war eine Fortsetzung der Gestapo mit unverändertem Auftrag und Personal.',
        'Die beiden Staaten sind damit in ihrem Charakter als Herrschaft gleichzusetzen.',
      ],
      'Eine gemeinsame Funktion ist ein Befund unter einem Kriterium. Für ein Urteil müssen Ziele, Opfer, Methoden und Ausmaß der Gewalt geprüft werden.',
    ),
  ],
  [
    'gegenwart',
    'Beide Diktaturen werden in Gedenkstätten erinnert. Die Erinnerung muss Opfer ernst nehmen und Unterschiede beachten.',
    mc(
      'Eine Gedenkstätte erinnert an Haft im NS-Staat und in der sowjetischen Besatzungszeit am selben Ort. Was ist sinnvoll?',
      'Beide Phasen getrennt erklären und die Opfer jeweils angemessen würdigen.',
      [
        'Beide Phasen zusammenfassen und die Opferzahlen einfach addieren.',
        'Die sowjetische Haft vor allem als verdiente Folge des NS-Unrechts darstellen.',
        'Vor allem die jüngere Phase zeigen, weil dafür noch Zeitzeugen leben.',
      ],
      'Getrennte Darstellung verhindert Gleichsetzung und Verdrängung.',
    ),
    'gedenken',
  ],
  [
    'kriterium-zuordnen',
    'Vergleichskriterien bündeln Befunde. Erst wenn ein Befund dem passenden Kriterium zugeordnet ist, lassen sich beide Fälle daran prüfen.',
    classify(
      'Vergleich von NS-Staat und DDR: Zu welchem Kriterium gehört der Befund?',
      ['Herrschaft', 'Recht und Justiz', 'Wirtschaft'],
      [
        ['Eine Partei beansprucht die Führung des Staates', 0],
        ['Wahlen bieten keine echte Auswahl', 0],
        ['Richter sollen der politischen Führung dienen', 1],
        ['Kritik kann als Straftat verfolgt werden', 1],
        ['Der Staat lenkt Betriebe durch Pläne', 2],
        ['Rüstung für den Krieg bestimmt die Wirtschaftspolitik', 2],
      ],
      'Kriterien machen den Vergleich nachvollziehbar. Die Ausprägung kann in beiden Staaten verschieden sein.',
    ),
    'kriterienraster',
  ],
])

// ---------------------------------------------------------------------------
// 10 Bundesrepublik: Rechtsstaat und Kritik (ID quellen-diktatur)
// ---------------------------------------------------------------------------
const RECHTSSTAAT = topic('quellen-diktatur', 'Geschichte der Bundesrepublik Deutschland', [
  [
    'spiegel-urteil',
    'Im Herbst 1962 ließ die Bundesanwaltschaft die Redaktion des „Spiegel“ durchsuchen. 1966 entschied das Bundesverfassungsgericht über die Beschwerde des Verlags und äußerte sich grundsätzlich zur Presse.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Aufgaben schreibt das Bundesverfassungsgericht 1966 der freien Presse zu? Markiere.',
      source: original('Bundesverfassungsgericht', 'Teilurteil im Fall „Spiegel“ (Auszug)', 1966, 'BVerfGE 20, 162'),
      categories: ['Informieren', 'Meinung bilden', 'Verbinden, Kontrolle'],
      segments: [
        { text: 'Soll der Bürger politische Entscheidungen treffen, muß er umfassend informiert sein […].', category: 'Informieren' },
        { text: 'In ihr artikuliert sich die öffentliche Meinung; die Argumente klären sich in Rede und Gegenrede, gewinnen deutliche Konturen und erleichtern so dem Bürger Urteil und Entscheidung.', category: 'Meinung bilden' },
        { text: 'In der repräsentativen Demokratie steht die Presse zugleich als ständiges Verbindungs- und Kontrollorgan zwischen dem Volk und seinen gewählten Vertretern in Parlament und Regierung.', category: 'Verbinden, Kontrolle' },
        { text: 'Sie faßt die in der Gesellschaft und ihren Gruppen unaufhörlich sich neu bildenden Meinungen und Forderungen kritisch zusammen, stellt sie zur Erörterung und trägt sie an die politisch handelnden Staatsorgane heran […].', category: 'Verbinden, Kontrolle' },
      ],
      solution: 'Informieren: umfassend informiert; Meinung bilden: Rede und Gegenrede; Verbinden und Kontrolle: Kontrollorgan, Meinungen an den Staat herantragen',
      explanation: 'Das Gericht versteht Pressefreiheit als Voraussetzung demokratischer Entscheidungen, nicht nur als Recht der Zeitungen.',
    }),
    'presse',
  ],
  [
    'radikalenerlass',
    'Am 28. Januar 1972 vereinbarten Bund und Länder Grundsätze zur Verfassungstreue im öffentlichen Dienst. Man nennt sie oft „Radikalenerlass“.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen der Grundsätze von 1972 zeigen, dass schon eine Mitgliedschaft zur Ablehnung im öffentlichen Dienst führen konnte?',
      source: original('Bundeskanzler und Ministerpräsidenten', 'Grundsätze zur Verfassungstreue (Auszug)', 1972, '28.1.1972'),
      statement: 'Eine Mitgliedschaft konnte für eine Ablehnung ausreichen.',
      segments: [
        { text: 'Nach den Beamtengesetzen in Bund und Ländern darf in das Beamtenverhältnis nur berufen werden, wer die Gewähr dafür bietet, dass er jederzeit für die freiheitliche demokratische Grundordnung im Sinne des Grundgesetzes eintritt […].' },
        { text: 'Es handelt sich hierbei um zwingende Vorschriften.' },
        { text: 'Gehört ein Bewerber einer Organisation an, die verfassungsfeindliche Ziele verfolgt, so begründet diese Mitgliedschaft Zweifel daran, ob er jederzeit für die freiheitliche und demokratische Grundordnung eintreten wird.', evidence: true },
        { text: 'Diese Zweifel rechtfertigen in der Regel eine Ablehnung des Einstellungsantrages.', evidence: true },
      ],
      solution: 'Mitgliedschaft begründet Zweifel, Zweifel rechtfertigen in der Regel Ablehnung',
      explanation: 'Schon die Zugehörigkeit reichte in der Regel, ohne dass ein konkretes Verhalten nachgewiesen wurde. Das war der Kern der Kritik.',
    }),
    'radikalenerlass',
  ],
  [
    'erlass-bilanz',
    'Bis zum Ende der Regelung wurden viele Bewerber überprüft. Nur ein kleiner Teil wurde abgelehnt oder entlassen.',
    mc(
      'Befund: Schätzungsweise bis zu 3,5 Millionen Anfragen beim Verfassungsschutz, etwa 1.250 abgelehnte Bewerbungen. Warum blieb der Radikalenerlass in der Bundesrepublik trotzdem umstritten?',
      'Die Überprüfung schuf Misstrauen und konnte politisches Engagement abschrecken.',
      [
        'Die Überprüfung erfasste nur wenige Menschen und blieb deshalb ohne jede Wirkung.',
        'Die Überprüfung traf vor allem Rechtsextreme und verschonte linke Gruppen weitgehend.',
        'Die Überprüfung betraf nur Personen, die bereits eine Straftat begangen hatten.',
      ],
      'Die Zahl der Ablehnungen allein misst die Wirkung nicht: Auch die Regelanfrage selbst konnte einschüchtern.',
    ),
    'bilanz-erlass',
  ],
  [
    'spiegel-ablauf',
    'Die „Spiegel“-Affäre von 1962 löste eine breite Debatte über die Pressefreiheit aus. Viele Menschen protestierten.',
    sort(
      'Ordne die Ereignisse der „Spiegel“-Affäre in der Bundesrepublik 1962 (früheste zuerst).',
      [
        'Redaktionsräume werden durchsucht',
        'Herausgeber Augstein kommt in Untersuchungshaft',
        'Die FDP-Minister treten zurück',
        'Verteidigungsminister Strauß gibt sein Amt auf',
      ],
      'Oktober 1962 Durchsuchung und Haft, 19. November Rücktritt der FDP-Minister, 30. November Verzicht Strauß’ auf das Ministeramt.',
    ),
    'spiegel-ablauf',
  ],
  [
    'parteiverbote',
    'Das Bundesverfassungsgericht verbot in den 1950er Jahren zwei Parteien. Beide Verfahren stützen sich auf Art. 21 des Grundgesetzes.',
    match(
      'Wehrhafte Demokratie in der Bundesrepublik: Ordne jeder Entscheidung ihr Merkmal zu.',
      [
        ['Verbot der SRP (1952)', 'Nachfolgeorganisation mit Nähe zur NS-Ideologie'],
        ['Verbot der KPD (1956)', 'kommunistische Partei, die die Ordnung bekämpfte'],
        ['Grundsätze von 1972', 'Prüfung der Verfassungstreue im öffentlichen Dienst'],
        ['Kontaktsperregesetz (1977)', 'Trennung bestimmter Gefangener von der Außenwelt'],
      ],
      'Parteiverbot durch bloßen Beschluss der Bundesregierung',
      'Die wehrhafte Demokratie griff nach beiden Seiten ein. Das löste auch Kritik aus.',
    ),
    'wehrhaft',
  ],
  [
    'wehrhaft-urteil',
    'Als „wehrhaft“ gilt eine Demokratie, die Mittel gegen ihre Gegner hat. Über ein Parteiverbot entscheidet in der Bundesrepublik allein das Bundesverfassungsgericht.',
    mc(
      'Welches Spannungsverhältnis prägt ein Parteiverbot nach Art. 21 des Grundgesetzes?',
      'Schutz der Ordnung steht gegen Freiheit politischer Betätigung.',
      [
        'Das Recht der Regierung, Konkurrenten auszuschalten, steht gegen das Recht des Parlaments.',
        'Die Macht der Mehrheit steht gegen jede Kritik, die eine Minderheit an Gesetzen übt.',
        'Die Meinungsfreiheit gilt nur für Parteien, die Freiheit der Bürger bleibt unberührt.',
      ],
      'Ein Verbot soll Demokratie sichern, begrenzt aber politische Freiheit. Deshalb entscheidet ein Gericht mit hohen Anforderungen.',
    ),
  ],
  [
    'achtundsechzig',
    'In den 1960er Jahren protestierte die Außerparlamentarische Opposition gegen Notstandsgesetze und Vietnamkrieg. Sie forderte mehr Demokratisierung.',
    cause(
      'Protest in der Bundesrepublik der 1960er Jahre: Verbinde jedes Ereignis mit seiner Folge.',
      [
        ['Eine Große Koalition regiert mit breiter Mehrheit', 'Die Opposition wird außerhalb des Parlaments lauter'],
        ['Benno Ohnesorg wird 1967 von einem Polizisten erschossen', 'Der Studentenprotest radikalisiert sich'],
        ['Die Notstandsgesetze werden beraten', 'Gegner fürchten den Abbau von Grundrechten'],
        ['Teile der Bewegung greifen zu Gewalt', 'Es entstehen terroristische Gruppen wie die RAF'],
      ],
      'Protest, Staat und Radikalisierung wirkten aufeinander. Die große Mehrheit der Protestierenden wurde nicht terroristisch.',
    ),
    'apo',
  ],
  [
    'protest-gewalt',
    'Politischer Protest nutzt verschiedene Mittel. Nicht jedes Mittel ist mit einer Demokratie vereinbar.',
    classify(
      'Bundesrepublik 1968 bis 1977: Demokratischer Protest oder Gewalt?',
      ['demokratischer Protest', 'Gewalt'],
      [
        ['Demonstration gegen die Notstandsgesetze', 0],
        ['Unterschriftensammlung und Flugblätter', 0],
        ['Gründung einer Bürgerinitiative', 0],
        ['Sprengstoffanschlag auf ein Gebäude', 1],
        ['Entführung eines Arbeitgeberpräsidenten', 1],
        ['Mord an einem Generalbundesanwalt', 1],
      ],
      'Demokratie schützt Widerspruch, aber keine Gewalt gegen Menschen.',
    ),
    'protestformen',
  ],
  [
    'raf-zahlen',
    'Eine linksterroristische Gruppe verübte zwischen den 1970er und frühen 1990er Jahren Anschläge. Sie ermordete mehr als 30 Menschen.',
    write(
      'Wie nannte sich die linksterroristische Gruppe, die 1977 Hanns Martin Schleyer entführte? Nenne die Abkürzung.',
      ['RAF', 'Rote Armee Fraktion', 'Rote-Armee-Fraktion'],
      'Die RAF sah sich als Teil eines bewaffneten Kampfes. Ihre Gewalt richtete sich gegen Menschen und gegen den demokratischen Staat.',
    ),
    'raf',
  ],
  [
    'herbst77',
    'Im Herbst 1977 reagierte der Staat auf die Entführung Schleyers. Ein Gesetz erlaubte, Gefangene von der Außenwelt zu trennen.',
    mc(
      'Das Kontaktsperregesetz der Bundesrepublik von 1977 erlaubte, bei bestimmten Gefangenen auch den Verkehr mit Verteidigern zu unterbrechen. Welche rechtsstaatliche Frage stellt sich?',
      'Wie weit dürfen Rechte Beschuldigter zum Schutz vor Gefahr eingeschränkt werden?',
      [
        'Ob ein Staat Gefangene überhaupt festhalten darf, wenn ein Verdacht besteht.',
        'Ob Gesetze in einer Demokratie von der Regierung allein beschlossen werden.',
        'Ob der Bund zur Gefahrenabwehr Befugnisse der Länder übernehmen darf.',
      ],
      'Sicherheit und Verteidigungsrechte standen in Konflikt. Maßnahmen im Ausnahmefall müssen begrenzt und kontrollierbar bleiben.',
    ),
    'kontaktsperre',
  ],
  [
    'widerstandsrecht',
    'Mit der Notstandsverfassung von 1968 wurde Artikel 20 des Grundgesetzes um einen vierten Absatz ergänzt. Er regelt ein Recht für den äußersten Fall.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Grundsätze verbindet Art. 20 des Grundgesetzes mit dem 1968 ergänzten Widerstandsrecht? Markiere.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 20 Abs. 1–3', 1949, 'BGBl. 1949, S. 1'),
      second: {
        source: original('Deutscher Bundestag', 'Grundgesetz, Art. 20 Abs. 4 (mit Zustimmung des Bundesrats ergänzt)', 1968, 'BGBl. I 1968, S. 709'),
        segments: [
          { text: 'Gegen jeden, der es unternimmt, diese Ordnung zu beseitigen, haben alle Deutschen das Recht zum Widerstand, wenn andere Abhilfe nicht möglich ist.', category: 'Schutz der Ordnung' },
        ],
      },
      categories: ['Herrschaft des Volkes', 'Bindung an das Recht', 'Schutz der Ordnung'],
      segments: [
        { text: 'Die Bundesrepublik Deutschland ist ein demokratischer und sozialer Bundesstaat.' },
        { text: 'Alle Staatsgewalt geht vom Volke aus.', category: 'Herrschaft des Volkes' },
        { text: 'Sie wird vom Volke in Wahlen und Abstimmungen und durch besondere Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung ausgeübt.', category: 'Herrschaft des Volkes' },
        { text: 'Die Gesetzgebung ist an die verfassungsmäßige Ordnung, die vollziehende Gewalt und die Rechtsprechung sind an Gesetz und Recht gebunden.', category: 'Bindung an das Recht' },
      ],
      solution: 'Volk: Ausgang und Ausübung der Staatsgewalt; Recht: Bindung der Gewalten; Schutz: Widerstandsrecht',
      explanation: 'Das Recht ist ein letztes Mittel. Solange Gerichte und Parlament arbeiten, ist gewaltsames Handeln dadurch nicht gedeckt.',
    }),
    'widerstand',
  ],
  [
    'jahre-zeitstrahl',
    'Die Bundesrepublik stand mehrfach vor Konflikten zwischen Sicherheit und Freiheit. Sie fielen in verschiedene Jahrzehnte.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Konflikte der Bundesrepublik um Sicherheit und Freiheit auf den Zeitstrahl.',
      axis: { min: 1945, max: 1985, step: 1, tickStep: 10 },
      events: [
        { label: 'Verbot der KPD', year: 1956, tolerance: 1 },
        { label: '„Spiegel“-Affäre', year: 1962, tolerance: 1 },
        { label: 'Notstandsgesetze', year: 1968, tolerance: 1 },
        { label: 'Entführung Schleyers', year: 1977, tolerance: 1 },
      ],
      solution: '1956, 1962, 1968, 1977',
      explanation: 'Vom Parteiverbot bis zum Herbst 1977 stellte sich immer neu die Frage nach den Grenzen des Staates.',
    }),
    'zeit-brd',
  ],
  [
    'umgruendung',
    'Manche Forschende deuten die Jahre um 1968 als „zweite Gründung“ oder „Umgründung“ der Bundesrepublik. Andere warnen vor einer Verklärung.',
    mc(
      'These: Um 1968 habe sich die Bundesrepublik so tief gewandelt, dass man von einer „Umgründung“ sprechen könne. Welche Prüffrage hilft, sie zu beurteilen?',
      'Was änderte sich tatsächlich an Rechten, Verhalten und Institutionen, und seit wann?',
      [
        'Wie viele Menschen haben 1968 die Universität besucht und dort demonstriert?',
        'Ob die Protestierenden sich selbst als Gründer eines neuen Staates bezeichneten.',
        'Ob das Jahr 1968 in heutigen Schulbüchern mit einem eigenen Kapitel vorkommt.',
      ],
      'Eine These zum Wandel braucht Befunde vor und nach dem Ereignis. Manche Veränderungen begannen schon früher.',
    ),
    'umgruendung',
  ],
  [
    'leserbrief',
    'Debatten über Sicherheit und Freiheit nutzen oft starke Worte. Bei der Analyse hilft, Behauptung und Begründung zu trennen.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Leserbrief zu den Notstandsgesetzen der Bundesrepublik von 1968: Markiere Forderung und Begründung.',
      source: example('Leserbrief zu den Notstandsgesetzen'),
      context: 'Der Text ist erfunden und wurde 2026 für diese Aufgabe geschrieben.',
      categories: ['Forderung', 'Begründung'],
      segments: [
        { text: 'Der Bundestag sollte diese Gesetze ablehnen.', category: 'Forderung' },
        { text: 'Denn wenn im Notfall Rechte beschränkt werden dürfen, wächst die Versuchung, den Notfall auszurufen.', category: 'Begründung' },
        { text: 'Die Parlamente müssen auch in der Krise mitreden.', category: 'Forderung' },
        { text: 'Sonst fehlt jede Kontrolle der Regierung.', category: 'Begründung' },
        { text: 'Der Bundestag berät in diesen Wochen über die Gesetze.' },
      ],
      solution: 'Forderungen: ablehnen, mitreden; Begründungen: Missbrauchsgefahr, fehlende Kontrolle',
      explanation: 'Eine Forderung wird erst überprüfbar, wenn man ihre Begründung prüft.',
    }),
    'leserbrief',
  ],
  [
    'notstand-debatte',
    'Die Notstandsgesetze wurden am 30. Mai 1968 beschlossen. Befürworter verwiesen auf Vorsorge und darauf, dass die alliierten Vorbehaltsrechte abgelöst werden sollten.',
    multi(
      'Welche zwei Argumente nannten Gegner der Notstandsgesetze von 1968? Wähle beide.',
      ['Grundrechte könnten im Ernstfall eingeschränkt werden', 'Die Regierung könnte zu viel Macht erhalten'],
      ['Die Gesetze würden das Streikrecht ganz abschaffen', 'Die Gesetze gäben den Westmächten neue Eingriffsrechte', 'Die Gesetze würden die Wehrpflicht erst einführen'],
      'Die Kritik richtete sich auf mögliche Einschränkungen und Machtverschiebungen, nicht auf eine tatsächlich erfolgte Abschaffung der Demokratie.',
    ),
    'notstand',
  ],
])

export const GESCHICHTE_OS_GK_LB3_GENERATORS: Record<string, Topic['generate']> = {
  'ge-gk-lb3-demokratie-diktatur-2__neu': UEBERBLICK,
  'ge-gk-lb3-brd-demokratie__neu': BRD,
  'ge-gk-lb3-ddr-diktatur__neu': DDR,
  'ge-gk-lb3-ddr-staat': STAAT,
  'ge-gk-lb3-sicherheitsorgane': SICHERHEIT,
  'ge-gk-lb3-alltag-unfreiheit': ALLTAG,
  'ge-gk-lb3-quellen-diktatur': RECHTSSTAAT,
  'ge-gk-lb3-wirtschaft-plan': WIRTSCHAFT,
  'ge-gk-lb3-opposition-ost': OPPOSITION,
  'ge-gk-lb3-vergleich-diktaturen': VERGLEICH,
}
