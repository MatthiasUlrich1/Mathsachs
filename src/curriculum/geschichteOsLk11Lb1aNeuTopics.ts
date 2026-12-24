/**
 * Geschichte Oberstufe, Leistungskurs 11, LB1 „Politische Ordnungsvorstellungen und Partizipation“, Teil 1 (Paket OS P5):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Übersetzungen (kind 'translation') sind eigene Übertragungen aus gemeinfreien Ausgaben, die Fundstelle steht in `reference`.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os5.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, historyMapTask, multiSelectTask, pieChartTask } from './taskHelpers'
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
    const dedupeKey = `ge:lk:os5:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os5:fakt:${f}`) : []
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
const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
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
// A  Aufklärung: Staatsideen vor 1789
// ---------------------------------------------------------------------------
const AUFKLAERUNG = topic('aufklaerung', 'Gesellschaftsvertrag', [
  [
    'hobbes-locke',
    'Hobbes und Locke erklären Herrschaft beide aus einer Übereinkunft von Menschen. Daraus ziehen sie verschiedene Folgerungen für das Verhältnis zwischen Regierenden und Regierten.',
    source({
      mode: 'text',
      question: 'Vergleiche Hobbes und Locke: Welche Stellen binden die Untertanen an den Herrscher, welche begrenzen die höchste Gewalt?',
      source: translated('Thomas Hobbes', 'Leviathan, Kap. 17 und 18', 1651, 'Original: „I Authorise and give up my Right …“; „there can happen no breach of Covenant on the part of the Soveraigne“'),
      categories: ['bindet Untertanen', 'begrenzt Gewalt'],
      segments: [
        { text: 'Ich ermächtige diesen Menschen oder diese Versammlung und übertrage ihm mein Recht, mich selbst zu regieren, unter der Bedingung, dass du es ebenso tust.', category: 'bindet Untertanen' },
        { text: 'Wer so ein Gemeinwesen errichtet hat, darf ohne Erlaubnis des Herrschers keinen neuen Vertrag schließen, einem anderen zu gehorchen.', category: 'bindet Untertanen' },
        { text: 'Aufseiten des Herrschers kann es keinen Vertragsbruch geben.', category: 'bindet Untertanen' },
      ],
      second: {
        source: translated('John Locke', 'Two Treatises of Government, II, § 138 und § 149', 1689, 'Original: „The supreme power cannot take from any man …“'),
        segments: [
          { text: 'Die höchste Gewalt darf keinem Menschen einen Teil seines Eigentums ohne dessen Zustimmung nehmen.', category: 'begrenzt Gewalt' },
          { text: 'Die Gesetzgebung ist nur eine zu bestimmten Zwecken anvertraute Gewalt.', category: 'begrenzt Gewalt' },
          { text: 'Beim Volk verbleibt die höchste Macht, die Gesetzgebung abzusetzen oder zu ändern, wenn sie dem Vertrauen zuwiderhandelt.', category: 'begrenzt Gewalt' },
        ],
      },
      solution: 'Hobbes bindet die Untertanen ohne Vorbehalt; Locke bindet die Gewalt an Zweck, Zustimmung und Vertrauen',
      explanation: 'Beide begründen Herrschaft vertraglich. Bei Hobbes ist der Herrscher selbst nicht Vertragspartei, bei Locke ist die Gewalt nur anvertraut und kann zurückgefordert werden.',
    }),
    'locke',
  ],
  [
    'vertretung-quellen',
    'Montesquieu und Rousseau kannten die englische Verfassung und urteilten über gewählte Abgeordnete sehr unterschiedlich. Beide schrieben für Leserinnen und Leser in Monarchien.',
    source({
      mode: 'text',
      question: 'Zwei Positionen zur Volksvertretung: Ordne die Sätze danach, ob sie Vertreter rechtfertigen oder ihre Macht ablehnen.',
      source: translated('Montesquieu', 'De l’esprit des lois, XI, 6', 1748, 'Original: „il faut que le peuple fasse, par ses représentans, tout ce qu’il ne peut faire par lui-même“'),
      categories: ['für Vertreter', 'gegen Vertreter'],
      segments: [
        { text: 'Das Volk muss durch seine Vertreter alles tun, was es nicht selbst tun kann.', category: 'für Vertreter' },
        { text: 'Der große Vorzug der Vertreter ist, dass sie fähig sind, die Angelegenheiten zu erörtern.', category: 'für Vertreter' },
        { text: 'In jedem größeren Ort sollen die Einwohner sich einen Vertreter wählen.', category: 'für Vertreter' },
      ],
      second: {
        source: translated('Jean-Jacques Rousseau', 'Du contrat social, III, 15', 1762, 'Original: „La Souveraineté ne peut être représentée …“'),
        segments: [
          { text: 'Die Souveränität kann nicht vertreten werden, aus demselben Grund, aus dem sie nicht veräußert werden kann.', category: 'gegen Vertreter' },
          { text: 'Jedes Gesetz, das das Volk nicht selbst bestätigt hat, ist nichtig.', category: 'gegen Vertreter' },
          { text: 'Das englische Volk glaubt frei zu sein; es täuscht sich sehr, es ist nur während der Wahl der Parlamentsmitglieder frei.', category: 'gegen Vertreter' },
        ],
      },
      solution: 'Montesquieu: Vertretung als notwendig und vorteilhaft; Rousseau: Souveränität ist nicht vertretbar',
      explanation: 'Montesquieu denkt an große Staaten und an die Beratungsfähigkeit weniger. Rousseau lässt Abgeordnete nur als Beauftragte gelten, die nichts endgültig beschließen dürfen.',
    }),
    'vertretung',
  ],
  [
    'gemeinwille-quelle',
    'Rousseau unterscheidet zwischen dem, was viele Einzelne wollen, und dem, was auf das Gemeinsame zielt. Diese Unterscheidung wird bis heute verschieden ausgelegt.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass Rousseau eine Mehrheitsmeinung nicht ohne Weiteres für den Gemeinwillen hält?',
      source: translated('Jean-Jacques Rousseau', 'Du contrat social, II, 3', 1762, 'Original: „Il y a souvent bien de la différence entre la volonté de tous & la volonté générale“'),
      statement: 'Was viele wollen, muss nicht der Gemeinwille sein.',
      segments: [
        { text: 'Der Gemeinwille ist immer richtig und zielt stets auf den öffentlichen Nutzen.' },
        { text: 'Daraus folgt aber nicht, dass die Beschlüsse des Volkes immer dieselbe Richtigkeit haben.', evidence: true },
        { text: 'Oft besteht ein großer Unterschied zwischen dem Willen aller und dem Gemeinwillen.', evidence: true },
        { text: 'Das Volk wird nie verdorben, aber oft getäuscht.', evidence: true },
        { text: 'Jeder Bürger soll nur nach seiner eigenen Überzeugung stimmen.' },
      ],
      solution: 'Zweiter, dritter und vierter Satz',
      explanation: 'Der „Wille aller“ ist eine Summe von Sonderinteressen. Auch ein getäuschtes Volk kann Schädliches beschließen. Der Gemeinwille ist für Rousseau ein inhaltlicher Maßstab, nicht das Ergebnis einer Auszählung.',
    }),
    'gemeinwille',
  ],
  [
    'federalist',
    'In den USA warben Hamilton, Madison und Jay 1787/88 mit einer Aufsatzreihe für den Verfassungsentwurf. Sie griffen dabei auf die europäische Lehre von der Teilung der Gewalten zurück und entwickelten sie weiter.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen begründen, dass die Gewalten sich gegenseitig in Schach halten müssen, statt auf die Tugend der Amtsträger zu vertrauen?',
      source: translated('James Madison (Publius)', 'The Federalist Nr. 51', 1788, 'Original: „Ambition must be made to counteract ambition.“'),
      statement: 'Sicherheit vor Machtmissbrauch soll aus Gegenkräften entstehen, nicht aus guten Menschen.',
      segments: [
        { text: 'Ehrgeiz muss dem Ehrgeiz entgegenwirken.', evidence: true },
        { text: 'Wenn Menschen Engel wären, wäre keine Regierung nötig.', evidence: true },
        { text: 'Die Abhängigkeit vom Volk ist ohne Zweifel die erste Kontrolle der Regierung.' },
        { text: 'Man muss zuerst die Regierung befähigen, die Regierten zu beherrschen.' },
        { text: 'Die Erfahrung hat die Menschheit gelehrt, dass zusätzliche Vorkehrungen nötig sind.', evidence: true },
      ],
      solution: 'Ehrgeiz gegen Ehrgeiz; Menschen sind keine Engel; zusätzliche Vorkehrungen',
      explanation: 'Madison hält die Wahl durch das Volk für die erste, aber nicht ausreichende Kontrolle. Die Institutionen sollen so gebaut sein, dass Eigeninteresse selbst zur Schranke wird.',
    }),
  ],
  [
    'montesquieu-schema',
    'Montesquieu beschreibt im sechsten Kapitel des elften Buches eine Verfassung, die er an England anlehnt. Ihm kommt es darauf an, dass keine Stelle allein entscheiden kann.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Montesquieus Modell',
        year: '1748',
        boxes: [
          { id: 'monarch', label: 'Monarch', row: 0, col: 1 },
          { id: 'adel', label: 'Kammer des|Adels', row: 1, col: 0 },
          { id: 'kammer', label: 'Kammer der|Vertreter', row: 1, col: 2 },
          { id: 'volk', label: 'Stimm-|berechtigte', row: 2, col: 2, group: true },
          { id: 'gericht', label: 'Richter auf|Zeit', row: 2, col: 0 },
        ],
        relations: [
          { from: 'volk', to: 'kammer', kind: 'waehlt', missing: true },
          { from: 'monarch', to: 'kammer', kind: 'kontrolliert', missing: true },
          { from: 'monarch', to: 'adel', kind: 'kontrolliert', missing: true },
        ],
      },
      kinds: ['waehlt', 'kontrolliert', 'weist'],
      question: 'Ergänze Montesquieus Modell: Wer bestimmt die Vertreter, und wer kann beide Kammern durch sein Verhinderungsrecht bremsen?',
      solution: 'Die Stimmberechtigten wählen die Vertreter; der Monarch kontrolliert beide Kammern durch sein Vetorecht',
      explanation: 'Der Monarch führt aus und darf Gesetze verhindern, aber nicht selbst beschließen. Die Kammern können sich gegenseitig blockieren. Die Richter gehören zu keinem festen Stand und unterstehen keiner der anderen Stellen.',
    }),
    'gewaltenteilung',
  ],
  [
    'drei-denker',
    'Locke, Montesquieu und Rousseau antworten auf unterschiedliche Fragen: woher Herrschaft ihr Recht bezieht, wie man Missbrauch verhindert und wer Gesetze geben darf. Ihre Antworten wurden später in Verfassungen oft miteinander verbunden.',
    classify(
      'Aus der Staatstheorie welches Denkers stammt der Gedanke?',
      ['Locke', 'Montesquieu', 'Rousseau'],
      [
        ['Regierung dient dem Schutz von Leben, Freiheit und Besitz', 0],
        ['Wer anvertraute Macht bricht, verliert sie an das Volk zurück', 0],
        ['Nur eine Gewalt kann eine andere wirksam aufhalten', 1],
        ['Die Verfassung soll nach Größe, Klima und Sitten passen', 1],
        ['Wer dem Gesetz gehorcht, das er selbst gegeben hat, ist frei', 2],
        ['Sonderbünde im Staat verfälschen die Abstimmung', 2],
      ],
      'Locke sichert vorstaatliche Rechte, Montesquieu fragt nach Machtbalance und Passung, Rousseau nach der Selbstgesetzgebung des Volkes.',
    ),
  ],
  [
    'massstaebe',
    'Jede Staatstheorie richtet sich gegen eine bestimmte Gefahr. Wer diese Gefahr benennt, versteht auch die vorgeschlagene Lösung.',
    match(
      'Welche Gefahr soll der Staatsentwurf des jeweiligen Denkers vor allem abwehren?',
      [
        ['Hobbes', 'Bürgerkrieg und Todesfurcht ohne gemeinsame Macht'],
        ['Locke', 'Willkürliche Eingriffe in Rechte und Besitz'],
        ['Montesquieu', 'Vereinigung mehrerer Gewalten in einer Hand'],
        ['Rousseau', 'Abhängigkeit von fremdem Willen'],
      ],
      'Verlust der Kolonien an fremde Mächte',
      'Hobbes schreibt unter dem Eindruck des englischen Bürgerkriegs; Locke verteidigt Rechte gegen die Krone; Montesquieu warnt vor Despotie; Rousseau sucht eine Ordnung, in der niemand einem anderen persönlich unterworfen ist.',
    ),
    'gefahren',
  ],
  [
    'ursache-wirkung',
    'Theorien lassen sich als Begründungsketten lesen. Aus einer Annahme über den Menschen folgt eine Forderung an die Ordnung.',
    cause(
      'Verbinde jede Annahme von Hobbes, Locke, Montesquieu oder Rousseau mit der Folgerung, die der Denker daraus zieht.',
      [
        ['Hobbes: Ohne Zwangsgewalt bleiben Verträge bloße Worte', 'Eine ungeteilte höchste Gewalt ist nötig'],
        ['Locke: Im Naturzustand fehlt ein unparteiischer Richter', 'Menschen schließen sich durch Zustimmung zu einem Gemeinwesen zusammen'],
        ['Montesquieu: Wer Macht hat, neigt zum Missbrauch', 'Die Macht muss die Macht aufhalten'],
        ['Rousseau: Ein Wille lässt sich nicht übertragen', 'Gesetze brauchen die Bestätigung durch das Volk selbst'],
      ],
      'Die Folgerungen hängen an den Annahmen. Wer eine Annahme bestreitet, muss auch die Folgerung neu begründen.',
    ),
    'gefahren',
  ],
  [
    'talmon-befunde',
    'Der Historiker Jacob Talmon sah 1952 in Rousseaus Gemeinwillen eine Wurzel der „totalitären Demokratie“. Andere, etwa der Politikwissenschaftler Iring Fetscher (1960), ordnen Rousseau in eine Geschichte des demokratischen Freiheitsdenkens ein.',
    classify(
      'Talmon las Rousseaus Gemeinwillen als Wurzel einer „totalitären Demokratie“, in der eine angeblich wahre Volksmeinung den Einzelnen zwingt. Stützt die Textstelle diese Lesart, oder spricht sie dagegen?',
      ['stützt Talmon', 'spricht dagegen'],
      [
        ['Wer den Gehorsam verweigert, wird zum Freisein gezwungen', 0],
        ['Der Gemeinwille ist immer richtig', 0],
        ['Teilgesellschaften im Staat soll es möglichst nicht geben', 0],
        ['Gesetze müssen allgemein sein und für alle gleich gelten', 1],
        ['Der Souverän darf keinen Untertan stärker belasten als andere', 1],
        ['Was durch den Vertrag nicht abgetreten ist, bleibt dem Einzelnen', 1],
      ],
      'Das Buch liefert für beide Lesarten Stellen. Ein Urteil muss deshalb erklären, wie es die jeweils anderen Sätze gewichtet.',
    ),
    'rousseau-streit',
  ],
  [
    'talmon-urteil',
    'Ideengeschichtliche Vorwürfe verbinden einen Text mit späteren Ereignissen. Zwischen dem „Contrat social“ und den Diktaturen des 20. Jahrhunderts liegen mehr als 150 Jahre.',
    mc(
      'Maßstab: Ein Urteil über Wirkung braucht Belege für die Wirkung. Was folgt für den Satz „Rousseau hat die Terreur von 1793 verursacht“?',
      'Berufungen der Jakobiner auf Rousseau belegen Rezeption, aber noch keine Verursachung.',
      [
        'Weil Robespierre Rousseau schätzte, ist die Terreur allein aus dessen Buch zu erklären.',
        'Weil Rousseau 1778 starb, konnte sein Denken auf die Revolution gar nicht einwirken.',
        'Weil der „Contrat social“ Freiheit verlangt, ist jede Berufung Gewaltsamer darauf erfunden.',
      ],
      'Rezeption lässt sich an Reden und Schriften zeigen. Für Ursachen müssen daneben Krieg, Bürgerkrieg, Machtkämpfe und Versorgungskrise geprüft werden.',
    ),
    'rousseau-streit',
  ],
  [
    'kant-republik',
    'Immanuel Kant unterscheidet 1795 in „Zum ewigen Frieden“ zwischen der Frage, wie viele herrschen, und der Frage, wie regiert wird. Das Wort „republikanisch“ hat bei ihm deshalb einen besonderen Sinn.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle bestimmt, was eine republikanische Regierungsart von einer despotischen unterscheidet?',
      source: original('Immanuel Kant', 'Zum ewigen Frieden, Erster Definitivartikel', 1795, 'Ausgabe Königsberg 1795'),
      statement: 'Maßgeblich ist das Verhältnis zwischen Gesetzgebung und Ausführung.',
      segments: [
        { text: 'Die bürgerliche Verfassung in jedem Staat soll republikanisch seyn.' },
        { text: 'Der Republikanism ist das Staatsprincip der Absonderung der ausführenden Gewalt (der Regierung) von der Gesetzgebenden;', evidence: true },
        { text: 'der Despotism ist das der eigenmächtigen Vollziehung des Staats von Gesetzen, die er selbst gegeben hat,', evidence: true },
        { text: 'mithin der öffentliche Wille, sofern er von dem Regenten als sein Privatwille gehandhabt wird.', evidence: true },
      ],
      solution: 'Absonderung der ausführenden von der gesetzgebenden Gewalt; Despotie als eigenmächtige Vollziehung selbst gegebener Gesetze, bei der der Regent den öffentlichen Willen als Privatwillen handhabt',
      explanation: 'Kant kann deshalb auch eine Monarchie republikanisch regiert nennen, wenn Gesetzgebung und Ausführung getrennt sind und im Geist einer Repräsentation regiert wird.',
    }),
    'kant',
  ],
  [
    'kant-demokratie',
    'Kant nennt die Demokratie „im eigentlichen Verstande des Worts“ eine Despotie. Sein Urteil steht 1795 im Ersten Definitivartikel und hängt an seinem Begriff der Regierungsart.',
    mc(
      'Kant nennt die unmittelbare Demokratie despotisch. Welche Deutung trifft seinen Gedanken?',
      'Dieselbe Versammlung gibt Gesetze und vollzieht sie auch gegen einzelne, die widersprechen.',
      [
        'Das Volk ist zu ungebildet, um überhaupt ein Recht auf politische Mitwirkung zu haben.',
        'Nur ein erblicher Monarch kann Gesetze geben, die dem Recht der Menschen entsprechen.',
        'Mehrheitsentscheidungen sind stets ungültig, weil Gesetze Einstimmigkeit verlangen.',
      ],
      'Kritisiert wird die fehlende Trennung von Gesetzgebung und Vollziehung, nicht die Beteiligung der Bürger an sich. Kant fordert eine repräsentative Regierungsart.',
    ),
    'kant',
  ],
  [
    'theorien-zeit',
    'Die Entwürfe entstanden über eineinhalb Jahrhunderte. Spätere Autoren kannten die früheren und antworteten auf sie.',
    timeline({
      mode: 'place',
      question: 'Ordne die staatstheoretischen Werke auf dem Zeitstrahl ein.',
      axis: { min: 1630, max: 1810, step: 1, tickStep: 30 },
      events: [
        { label: 'Hobbes, „Leviathan“', year: 1651, tolerance: 6 },
        { label: 'Locke, „Two Treatises“', year: 1689, tolerance: 6 },
        { label: 'Montesquieu, „Geist der Gesetze“', year: 1748, tolerance: 5 },
        { label: 'Rousseau, „Contrat social“', year: 1762, tolerance: 5 },
        { label: 'Kant, „Zum ewigen Frieden“', year: 1795, tolerance: 6 },
      ],
      solution: '1651, 1689, 1748, 1762, 1795',
      explanation: 'Hobbes schreibt nach dem englischen Bürgerkrieg, Locke um die Glorious Revolution, Montesquieu und Rousseau im absolutistischen Frankreich bzw. mit Blick darauf, Kant bereits nach 1789.',
    }),
  ],
  [
    'montesquieu-grenzen',
    'Montesquieu gilt als Ahnherr der Gewaltenteilung. Sein Modell ist aber kein Entwurf einer Demokratie.',
    multi(
      'Welche Sätze Montesquieus zeigen, dass sein Modell keine gleiche Teilhabe aller vorsieht? Wähle alle zutreffenden.',
      [
        'Wer in „Niedrigkeit“ lebt, gilt als ohne eigenen Willen und wählt nicht.',
        'Der Adel erhält eine eigene, erbliche Kammer in der Gesetzgebung.',
        'Das Volk soll nur Vertreter wählen, nicht selbst beschließen.',
      ],
      [
        'Die richterliche Gewalt muss von der gesetzgebenden getrennt sein.',
        'Die ausführende Gewalt darf Beschlüsse der Gesetzgebung verhindern.',
      ],
      'Gewaltenteilung begrenzt Herrschaft; sie sagt noch nichts darüber, wer mitwirken darf. Trennung der Richtergewalt und Veto betreffen die Balance, nicht die Gleichheit.',
    ),
    'montesquieu-teilhabe',
  ],
  [
    'widerstand-locke',
    'Lockes Schrift erschien kurz nach der Glorious Revolution, in der Jakob II. den Thron verlor. Die Frage, wann Gehorsam endet, war damit unmittelbar politisch.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen nennen die Voraussetzung dafür, dass das Volk vom Gehorsam frei wird?',
      context: 'Locke spricht von der Gesetzgebung, in England König und Parlament gemeinsam.',
      source: translated('John Locke', 'Two Treatises of Government, II, § 222', 1689, 'Original: „whenever the legislators endeavour to take away, and destroy the property of the people …“'),
      statement: 'Die Pflicht zum Gehorsam endet, wenn die Gesetzgebung ihren Auftrag in sein Gegenteil verkehrt.',
      segments: [
        { text: 'Menschen treten in die Gesellschaft ein, um ihr Eigentum zu erhalten.' },
        { text: 'Sie wählen eine Gesetzgebung, damit Gesetze als Schutz und Zaun für das Eigentum aller bestehen.' },
        { text: 'Wann immer die Gesetzgeber versuchen, das Eigentum des Volkes zu nehmen oder es unter Willkürherrschaft zu versklaven, versetzen sie sich in den Kriegszustand mit ihm.', evidence: true },
        { text: 'Das Volk ist dann von jedem weiteren Gehorsam entbunden.' },
      ],
      solution: 'Der Satz über Wegnahme des Eigentums und Willkürherrschaft',
      explanation: '„Eigentum“ meint bei Locke Leben, Freiheit und Besitz. Die Grenze ist inhaltlich bestimmt; nicht jeder Fehler der Regierung rechtfertigt Widerstand.',
    }),
  ],
  [
    'ideen-praxis',
    'Ideen der Aufklärung wurden in Verfassungen aufgenommen, verändert und gegeneinander ausgespielt. Ein Vergleich zeigt, welcher Gedanke in welcher Formulierung steckt.',
    classify(
      'Welchem Gedanken der Staatstheorie des 17. und 18. Jahrhunderts steht die Bestimmung am nächsten?',
      ['Locke', 'Montesquieu', 'Rousseau'],
      [
        ['„Ziel jeder politischen Vereinigung ist die Erhaltung der Menschenrechte“', 0],
        ['„Ohne […] festgelegte Gewaltenteilung hat eine Gesellschaft keine Verfassung“', 1],
        ['„Das Gesetz ist der Ausdruck des allgemeinen Willens“', 2],
      ],
      'Die Erklärung von 1789 verbindet in Art. 2, 16 und 6 Elemente verschiedener Theorien, die sich in ihren Büchern nicht ohne Weiteres vertragen.',
    ),
    'erklaerung-art',
  ],
])

// ---------------------------------------------------------------------------
// A1.1  Französische Revolution 1789–1791
// ---------------------------------------------------------------------------
const THEORIE = topic('revolution-1789', 'Französische Revolution', [
  [
    'zeitstrahl',
    'Zwischen dem Zusammentritt der Generalstände und der ersten geschriebenen Verfassung Frankreichs lag wenig mehr als zwei Jahre. In dieser Zeit veränderten sich Träger und Begründung der Herrschaft.',
    timeline({
      mode: 'place',
      question: 'Lege die Wendepunkte von 1789 bis 1791 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1789-01-01', max: '1791-12-01', step: 'month' },
      events: [
        { label: 'Generalstände treten zusammen', date: '1789-05-01', tolerance: 1 },
        { label: 'Zivilverfassung des Klerus', date: '1790-07-01', tolerance: 3 },
        { label: 'Fluchtversuch des Königs', date: '1791-06-01', tolerance: 1 },
        { label: 'Verfassung wird verabschiedet', date: '1791-09-01', tolerance: 1 },
      ],
      solution: 'Mai 1789, Juli 1790, Juni 1791, September 1791',
      explanation: 'Der Streit um die Kirche 1790 und die Flucht 1791 belasteten die neue Ordnung schon, bevor die Verfassung am 3. September 1791 beschlossen war.',
    }),
  ],
  [
    'sommer-1789',
    'Im Sommer 1789 griffen Abgeordnete, die Bevölkerung von Paris und Bauern in verschiedener Weise ein. Die Schritte folgten innerhalb weniger Wochen aufeinander.',
    sort(
      'Ordne die Ereignisse des Jahres 1789 (früheste zuerst).',
      [
        'Der Dritte Stand erklärt sich zur Nationalversammlung',
        'Schwur im Ballhaus, nicht ohne Verfassung auseinanderzugehen',
        'Sturm auf die Bastille',
        'Beschlüsse der Nacht gegen die Feudalordnung',
        'Zug nach Versailles, der König zieht nach Paris',
      ],
      '17. Juni, 20. Juni, 14. Juli, 4./5. August, 5./6. Oktober 1789.',
    ),
  ],
  [
    'gleichheit-zensus',
    'Die Erklärung der Menschen- und Bürgerrechte von 1789 und die Verfassung von 1791 stammen von derselben Versammlung. Ihre Aussagen zur Beteiligung lassen sich nebeneinanderlegen.',
    source({
      mode: 'text',
      question: 'Vergleiche Erklärung und Verfassung: Welche Sätze versprechen Gleichheit, welche machen die Mitwirkung von Bedingungen abhängig?',
      source: translated('Nationalversammlung', 'Erklärung der Menschen- und Bürgerrechte, Art. 6', 1789, 'Original: „La Loi est l’expression de la volonté générale.“'),
      categories: ['Gleichheit', 'Bedingung'],
      segments: [
        { text: 'Alle Bürger haben das Recht, persönlich oder durch ihre Vertreter an der Gesetzgebung mitzuwirken.', category: 'Gleichheit' },
        { text: 'Das Gesetz muss für alle gleich sein, ob es schützt oder straft.', category: 'Gleichheit' },
        { text: 'Alle Bürger sind zu allen Würden und Ämtern nach ihren Fähigkeiten gleich zugelassen.', category: 'Gleichheit' },
      ],
      second: {
        source: translated('Nationalversammlung', 'Verfassung vom 3. September 1791, Titel III (Aktivbürger)', 1791, 'Original: „Pour être citoyen actif, il faut …“'),
        segments: [
          { text: 'Man muss eine direkte Steuer in Höhe von mindestens drei Arbeitstagen zahlen.', category: 'Bedingung' },
          { text: 'Man darf nicht in Dienstverhältnissen als Hausbediensteter stehen.', category: 'Bedingung' },
          { text: 'Man muss das fünfundzwanzigste Lebensjahr vollendet haben.', category: 'Bedingung' },
        ],
      },
      solution: 'Art. 6 verspricht allen Bürgern Mitwirkung; die Verfassung knüpft die Wahl an Steuer, Stellung und Alter',
      explanation: 'Rechtsgleichheit und politische Teilhabe wurden getrennt: „Aktivbürger“ wählten Wahlmänner, die übrigen blieben Bürger ohne Wahlrecht.',
    }),
    'zensus',
  ],
  [
    'aktivbuerger',
    'Die Verfassung von 1791 unterschied zwischen Aktiv- und Passivbürgern. Rund 4,3 Millionen Männer durften als Aktivbürger in den Urversammlungen wählen.',
    classify(
      'Wer durfte nach der Verfassung von 1791 in der Urversammlung wählen? Alle wohnen seit Langem am Ort und haben den Bürgereid geleistet, soweit zugelassen.',
      ['darf wählen', 'darf nicht wählen'],
      [
        ['Handwerksmeister, 30, zahlt Steuer von zehn Arbeitstagen', 0],
        ['Bäuerin, 40, führt den Hof und zahlt hohe Steuern', 1],
        ['Kammerdiener, 45, zahlt die verlangte Steuer', 1],
        ['Tagelöhner, 50, zahlt keine direkte Steuer', 1],
        ['Kaufmannssohn, 23, zahlt hohe Steuern', 1],
        ['Protestantischer Winzer, 28, zahlt Steuer von vier Arbeitstagen', 0],
      ],
      'Maßgeblich waren Geschlecht, Alter ab 25, Steuerleistung und wirtschaftliche Selbstständigkeit. Die Konfession spielte für das Wahlrecht keine Rolle mehr.',
    ),
    'zensus',
  ],
  [
    'schema-1791',
    'Die Verfassung von 1791 ließ Frankreich ein Königreich bleiben, band aber den König an das Gesetz. Zwischen Wählern und Abgeordneten stand eine weitere Stufe.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Verfassung von 1791',
        year: '1791',
        boxes: [
          { id: 'koenig', label: 'König der|Franzosen', row: 0, col: 0 },
          { id: 'minister', label: 'Minister', row: 1, col: 0 },
          { id: 'nv', label: 'National-|versammlung', row: 0, col: 2 },
          { id: 'wahlmaenner', label: 'Wahlmänner', row: 1, col: 2 },
          { id: 'aktiv', label: 'Aktivbürger', row: 2, col: 1, group: true },
        ],
        relations: [
          { from: 'aktiv', to: 'wahlmaenner', kind: 'waehlt', missing: true },
          { from: 'wahlmaenner', to: 'nv', kind: 'waehlt', missing: true },
          { from: 'koenig', to: 'minister', kind: 'ernennt', missing: true },
          { from: 'koenig', to: 'nv', kind: 'kontrolliert', missing: true },
        ],
      },
      kinds: ['waehlt', 'ernennt', 'kontrolliert', 'loest'],
      question: 'Ergänze die Machtbeziehungen der Verfassung von 1791, einschließlich des aufschiebenden Vetos.',
      solution: 'Aktivbürger wählen Wahlmänner, diese die Nationalversammlung; der König ernennt die Minister und hemmt Gesetze durch sein Veto',
      explanation: 'Das Parlament konnte der König nicht auflösen. Sein Veto wirkte nur aufschiebend: Beschlossen zwei folgende Wahlperioden dasselbe, galt das Gesetz als bestätigt.',
    }),
    'veto',
  ],
  [
    'koenig-grenzen',
    'In der alten Ordnung galt der König selbst als Quelle des Rechts. Die Verfassung von 1791 bestimmte seine Stellung neu.',
    multi(
      'Welche Bestimmungen von 1791 begrenzten den König tatsächlich? Wähle alle zutreffenden.',
      [
        'Er regiert nur durch das Gesetz, über dem keine Autorität steht.',
        'Er kann die gesetzgebende Versammlung nicht auflösen.',
        'Sein Widerspruch gegen Gesetze wirkt nur auf Zeit.',
      ],
      [
        'Er wird alle zwei Jahre von den Aktivbürgern neu gewählt.',
        'Seine Minister werden von der Nationalversammlung bestimmt.',
      ],
      'Das Königtum blieb erblich, und der König wählte seine Minister selbst. Die Grenzen lagen in Gesetzesbindung, fehlendem Auflösungsrecht und bloß aufschiebendem Veto.',
    ),
    'veto',
  ],
  [
    'feudal-dekret',
    'In der Nacht vom 4. auf den 5. August 1789 verzichteten Abgeordnete auf Vorrechte. Die ausformulierten Dekrete folgten in den Tagen danach.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass die Feudalordnung für viele Bauern nicht sofort und kostenlos endete?',
      source: translated('Nationalversammlung', 'Dekrete vom 4. August 1789 und folgende, Art. 1', 1789, 'Original: „L’Assemblée Nationale détruit entièrement le régime féodal“'),
      statement: 'Ein Teil der Abgaben musste freigekauft und bis dahin weiter gezahlt werden.',
      segments: [
        { text: 'Die Nationalversammlung zerstört die Feudalherrschaft vollständig.' },
        { text: 'Rechte, die auf persönlicher Unfreiheit beruhen, werden ohne Entschädigung abgeschafft.' },
        { text: 'Alle übrigen werden für ablösbar erklärt, Preis und Art der Ablösung legt die Versammlung fest.', evidence: true },
        { text: 'Diese nicht aufgehobenen Rechte werden bis zur Ablösung weiter erhoben.', evidence: true },
      ],
      solution: 'Ablösbarkeit und weitere Erhebung bis zur Zahlung',
      explanation: 'Der erste Satz klingt umfassend, die Einzelregelung schützte die Ansprüche der Grundherren als Eigentum. Unruhen auf dem Land hielten an, erst 1793 entfielen die Zahlungen ganz.',
    }),
    'feudal',
  ],
  [
    'gouges',
    'Olympe de Gouges veröffentlichte 1791 eine Erklärung der Rechte der Frau und Bürgerin. Sie folgte im Aufbau der Erklärung von 1789.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen leiten aus den Pflichten der Frauen ein Recht auf politische Mitsprache ab?',
      source: translated('Olympe de Gouges', 'Erklärung der Rechte der Frau und Bürgerin, Art. 1, 3, 6, 10', 1791, 'Original: „La Femme naît libre et demeure égale à l’homme en droits.“'),
      statement: 'Wer dem Strafrecht voll unterliegt, muss auch öffentlich sprechen und mitentscheiden dürfen.',
      segments: [
        { text: 'Die Frau wird frei geboren und bleibt dem Mann an Rechten gleich.' },
        { text: 'Die Frau hat das Recht, das Schafott zu besteigen;', evidence: true },
        { text: 'sie muss gleichermaßen das Recht haben, die Rednertribüne zu besteigen.', evidence: true },
        { text: 'Die gesellschaftlichen Unterschiede dürfen nur auf dem gemeinsamen Nutzen beruhen.' },
        { text: 'Der Ursprung aller Souveränität liegt wesentlich in der Nation, […]' },
      ],
      solution: 'Schafott und Rednertribüne',
      explanation: 'De Gouges misst die Revolution an ihrem eigenen Anspruch: Gleiche Verantwortlichkeit vor dem Gesetz begründet gleiche politische Rechte. Die Verfassung von 1791 ging darauf nicht ein.',
    }),
    'frauen',
  ],
  [
    'ursachenkette',
    'Aus einzelnen Entscheidungen der Jahre 1789 bis 1791 entstanden Konflikte, die niemand so geplant hatte. Die Neuordnung der Kirche und das Verhalten des Königs sind Beispiele dafür.',
    cause(
      'Französische Revolution 1789 bis 1791: Verbinde jede Entscheidung oder Handlung mit ihrer Folge.',
      [
        ['Kirchengut wird zur Verfügung der Nation gestellt', 'Der Staat übernimmt die Besoldung der Geistlichen'],
        ['Geistliche müssen auf die Verfassung schwören', 'Klerus und Gläubige spalten sich in zwei Lager'],
        ['Der König versucht, heimlich Paris zu verlassen', 'Sein Bekenntnis zur neuen Ordnung wird unglaubwürdig'],
        ['Die Nationalgarde schießt auf dem Marsfeld auf Demonstranten', 'Gemäßigte und radikale Anhänger der Revolution brechen miteinander'],
      ],
      'Die Konflikte um Religion und Monarchie wirkten über 1791 hinaus und erklären, warum die Verfassung von Beginn an schwach verankert war.',
    ),
  ],
  [
    'deutungen',
    'Über Ursachen und Charakter der Revolution wird seit dem 19. Jahrhundert gestritten. Die Deutungen setzen bei verschiedenen Kräften an.',
    match(
      'Ursachen und Charakter der Französischen Revolution: Ordne jedem Historiker sinngemäß seine Deutung zu.',
      [
        ['Alexis de Tocqueville (1856)', 'Die Zentralisierung begann schon im Ancien Régime'],
        ['Georges Lefebvre (1939)', 'Auch die Bauern führten eine eigene Revolution'],
        ['Albert Soboul', 'Das Bürgertum stürzte die feudale Ordnung im Klassenkampf'],
        ['François Furet (1965/1978)', 'Politik und Ideen zählen; 1793 kam es zur „Entgleisung“'],
      ],
      'Die Revolution war allein ein Aufstand hungernder Städter',
      'Tocqueville betont Kontinuität, Lefebvre mehrere Trägergruppen, Soboul steht für die marxistische, Furet für die revisionistische Deutung.',
    ),
    'deutung-1789',
  ],
  [
    'befund-furet',
    'Nach marxistischer Deutung war 1789 eine bürgerliche Revolution gegen den Adel. Ihre Kritiker prüfen, ob sich die beiden Gruppen so scharf trennen lassen.',
    mc(
      'Befund: Viele Adlige und wohlhabende Bürger teilten vor 1789 Besitzformen, Lektüre und Reformwünsche. Was lässt sich damit prüfen?',
      'Ob sich 1789 wirklich als Kampf zweier klar getrennter Klassen beschreiben lässt.',
      [
        'Dass es 1789 überhaupt keinen Konflikt um Vorrechte und Steuern gegeben hat.',
        'Dass die Bauern an den Ereignissen des Sommers 1789 nicht beteiligt waren.',
        'Dass die Verfassung von 1791 allen Männern das gleiche Wahlrecht gewährte.',
      ],
      'Gemeinsamkeiten der Eliten schwächen die Annahme eines reinen Klassengegensatzes. Den Streit um Vorrechte hebt der Befund nicht auf.',
    ),
    'deutung-1789',
  ],
  [
    'urteil-monarchie',
    'Die Verfassunggebende Versammlung wollte Freiheit sichern und Unruhe begrenzen. An welchem Maßstab man ihr Werk misst, entscheidet über das Urteil.',
    classify(
      'Prüfe die Aussagen über die Verfassung von 1791: Sachurteil aus den Bestimmungen oder Werturteil mit eigenem Maßstab?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Sie knüpfte das Wahlrecht an Steuerleistung und Selbstständigkeit', 0],
        ['Sie trennte Gesetzgebung und Ausführung zwischen Versammlung und König', 0],
        ['Ihr Wahlrecht war eine unerträgliche Ungerechtigkeit', 1],
        ['Ein König mit Vetorecht hatte in einem freien Staat nichts zu suchen', 1],
        ['Ihr Veto konnte ein Gesetz verzögern, aber nicht endgültig verhindern', 0],
        ['Sie war für ihre Zeit ein bewundernswert kluger Ausgleich', 1],
      ],
      'Ein Sachurteil lässt sich am Text prüfen. Ein Werturteil braucht zusätzlich einen offengelegten Maßstab, etwa gleiche Teilhabe oder Stabilität.',
    ),
  ],
  [
    'veto-quelle',
    'Kaum eine Frage wurde 1789 so heftig beraten wie das Vetorecht des Königs. Die Lösung der Verfassung war ein Kompromiss.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass der Wille der Wählerschaft sich am Ende auch gegen den König durchsetzen konnte?',
      source: translated('Nationalversammlung', 'Verfassung von 1791, Titel III, Kap. III (Sanktion)', 1791, 'Original: „ce refus n’est que suspensif“'),
      statement: 'Am Ende konnte sich die Wählerschaft auch gegen den König durchsetzen.',
      segments: [
        { text: 'Die Dekrete der gesetzgebenden Körperschaft werden dem König vorgelegt, der ihnen seine Zustimmung verweigern kann.' },
        { text: 'Verweigert der König seine Zustimmung, so ist diese Weigerung nur aufschiebend.' },
        { text: 'Wenn die beiden folgenden Wahlperioden dasselbe Dekret im gleichen Wortlaut erneut vorlegen, gilt die Zustimmung des Königs als erteilt.', evidence: true },
        { text: 'Die Zustimmung des Königs wird durch die Formel ausgedrückt: Der König stimmt zu und wird ausführen lassen.' },
      ],
      solution: 'Zwei folgende Wahlperioden ersetzen die Zustimmung',
      explanation: 'Zwischen zwei Wahlen und der Wiedervorlage konnten Jahre vergehen. Im Krisenjahr 1792 nutzte Ludwig XVI. das Veto und verschärfte damit den Konflikt.',
    }),
    'veto',
  ],
  [
    'souveraenitaet',
    'Die Erklärung von 1789 sagt, bei wem die Souveränität liegt. Sie legt damit noch nicht fest, wer für die Nation handelt.',
    mc(
      'Art. 3 der Erklärung der Rechte von 1789 sieht den Ursprung aller Souveränität in der Nation. Welche Folgerung ist damit vereinbar?',
      'Ein König darf handeln, aber nur mit Befugnissen, die von der Nation ausgehen.',
      [
        'Jeder einzelne Franzose muss über jedes Gesetz selbst abstimmen dürfen.',
        'Die Monarchie war mit diesem Artikel unmittelbar abgeschafft.',
        'Die alten drei Stände bleiben Träger der höchsten Gewalt im Staat.',
      ],
      'Der Artikel entzieht Ständen und Dynastie den eigenen Herrschaftsanspruch. Vertretung und erbliches Königtum blieben 1791 möglich.',
    ),
  ],
  [
    'krise-ausgang',
    'Ludwig XVI. berief die Generalstände ein, weil der Staat vor dem Bankrott stand. Aus dem Streit um Steuern wurde ein Streit um die Verfassung.',
    mc(
      'Warum wurde die Frage, ob nach Ständen oder nach Köpfen abgestimmt wird, 1789 zur Machtfrage?',
      'Nach Köpfen konnte der Dritte Stand mit wenigen Verbündeten die Mehrheit erreichen.',
      [
        'Nach Ständen hätten Adel und Klerus ihre Steuerfreiheit sofort verloren.',
        'Nach Köpfen hätte der König jeden Beschluss allein aufheben können.',
        'Nach Ständen wären die Bauern mit eigenen Vertretern beteiligt gewesen.',
      ],
      'Der Dritte Stand hatte schon doppelt so viele Abgeordnete erhalten. Das nützte nur, wenn nicht jeder Stand eine einzige Stimme führte.',
    ),
  ],
  [
    'le-chapelier',
    'Im Juni 1791 verbot das Gesetz Le Chapelier Zusammenschlüsse von Meistern und Gesellen desselben Gewerbes. Die Zünfte waren kurz zuvor abgeschafft worden.',
    mc(
      'Das Gesetz Le Chapelier verbot im Juni 1791 Zusammenschlüsse von Meistern und Gesellen desselben Gewerbes. Was zeigt das über das Freiheitsverständnis der Nationalversammlung?',
      'Freiheit meinte den einzelnen Bürger ohne Verbände zwischen ihm und dem Staat.',
      [
        'Freiheit schloss das Recht der Gesellen ein, gemeinsam höhere Löhne zu erkämpfen.',
        'Freiheit verlangte, die alten Zünfte unter staatlicher Aufsicht wieder herzustellen.',
        'Freiheit galt nur für den Adel, dessen Verbände weiter ausdrücklich erlaubt blieben.',
      ],
      'Die Abgeordneten sahen in Verbänden neue Sonderrechte, die den Gemeinwillen verfälschen könnten. Für Lohnarbeiter bedeutete das, dass gemeinsames Handeln verboten war.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A1.2  Republik und Terreur 1792–1799
// ---------------------------------------------------------------------------
const TERREUR = topic('terreur', 'Terrorherrschaft', [
  [
    'robespierre-gesetz',
    'Im Herbst 1793 führte Frankreich Krieg nach außen und im Inneren. In dieser Lage entstanden Gesetze gegen „Verdächtige“ und Reden, die das Vorgehen begründeten.',
    source({
      mode: 'text',
      question: 'Vergleiche Rede und Gesetz: Welche Sätze rechtfertigen den Terror, welche bestimmen, wen er treffen kann?',
      source: translated('Maximilien Robespierre', 'Rede über die Grundsätze der politischen Moral', 1794, '5. Februar 1794; Original: „La terreur n’est autre chose que la justice prompte, sévère, inflexible“'),
      categories: ['Rechtfertigung', 'Verdächtige'],
      segments: [
        { text: 'Die Triebfeder der Volksregierung in der Revolution ist zugleich die Tugend und der Schrecken.', category: 'Rechtfertigung' },
        { text: 'Die Tugend, ohne die der Schrecken verhängnisvoll ist; der Schrecken, ohne den die Tugend machtlos ist.', category: 'Rechtfertigung' },
        { text: 'Der Schrecken ist nichts anderes als die rasche, strenge, unbeugsame Gerechtigkeit.', category: 'Rechtfertigung' },
      ],
      second: {
        source: translated('Nationalkonvent', 'Dekret über die Verdächtigen, Art. 2', 1793, '17. September 1793; Original: „Sont réputés gens suspects …“'),
        segments: [
          { text: 'Wer sich durch Verhalten, Beziehungen, Reden oder Schriften als Anhänger der Tyrannei oder des Föderalismus und als Feind der Freiheit gezeigt hat.', category: 'Verdächtige' },
          { text: 'Wem eine Bescheinigung staatsbürgerlicher Gesinnung verweigert worden ist.', category: 'Verdächtige' },
          { text: 'Ehemalige Adlige und ihre Angehörigen, die nicht beständig ihre Treue zur Revolution bewiesen haben.', category: 'Verdächtige' },
        ],
      },
      solution: 'Robespierre begründet den Schrecken mit der Tugend; das Dekret erfasst Gesinnung, fehlende Bescheinigung und Herkunft',
      explanation: 'Die Rede erhebt den Terror zu einem Mittel der Gerechtigkeit. Das Gesetz knüpft nicht an bewiesene Taten an und macht damit sehr viele Menschen angreifbar.',
    }),
    'terror-recht',
  ],
  [
    'verdaechtig-massstab',
    'Das Gesetz über die Verdächtigen ordnete an, bestimmte Personen in Haft zu nehmen. Die Überwachungsausschüsse der Gemeinden stellten die Listen auf.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Kriterien erlauben eine Verhaftung, ohne dass eine strafbare Handlung bewiesen sein muss?',
      source: translated('Nationalkonvent', 'Dekret über die Verdächtigen, Art. 1 bis 3', 1793, '17. September 1793'),
      statement: 'Verdacht und Gesinnung ersetzen den Nachweis einer Tat.',
      segments: [
        { text: 'Alle verdächtigen Personen, die noch in Freiheit sind, werden in Haft genommen.' },
        { text: 'Verdächtig ist, wer sich durch Beziehungen oder Reden als Anhänger der Tyrannei gezeigt hat.', evidence: true },
        { text: 'Verdächtig ist, wem ein Zeugnis über seine Bürgergesinnung verweigert worden ist.', evidence: true },
        { text: 'Die Überwachungsausschüsse stellen, jeder in seinem Bezirk, die Liste der Verdächtigen auf und erlassen die Haftbefehle.' },
        { text: 'Verdächtig sind Angehörige des alten Adels, die ihre Anhänglichkeit an die Revolution nicht beständig gezeigt haben.', evidence: true },
      ],
      solution: 'Beziehungen und Reden, verweigertes Zeugnis, fehlende Anhänglichkeit des alten Adels',
      explanation: 'Die Kriterien sind dehnbar und kehren die Beweislast um. Im Juni 1794 folgte ein Gesetz, das zudem Verteidiger und Zeugenaussagen vor dem Revolutionstribunal beseitigte.',
    }),
    'terror-recht',
  ],
  [
    'verfassungen-93-95',
    'Die Verfassung von 1793 wurde nie angewendet. Die Verfassung von 1795 entstand nach dem Sturz Robespierres und sollte eine Wiederholung verhindern.',
    source({
      mode: 'text',
      question: 'Vergleiche 1793 und 1795: Welche Sätze geben dem Volk weitgehende Ansprüche, welche begrenzen sie auf rechtliche Gleichheit und Ordnung?',
      source: translated('Nationalkonvent', 'Erklärung der Rechte, 24. Juni 1793, Art. 21 und 35', 1793, 'Original: „Les secours publics sont une dette sacrée.“'),
      categories: ['weite Ansprüche', 'enge Grenzen'],
      segments: [
        { text: 'Die öffentliche Unterstützung ist eine heilige Schuld.', category: 'weite Ansprüche' },
        { text: 'Die Gesellschaft schuldet den Bedürftigen den Unterhalt, indem sie ihnen Arbeit verschafft oder den Arbeitsunfähigen die Mittel zum Leben sichert.', category: 'weite Ansprüche' },
        { text: 'Verletzt die Regierung die Rechte des Volkes, so ist der Aufstand das heiligste Recht und die unerlässlichste Pflicht.', category: 'weite Ansprüche' },
      ],
      second: {
        source: translated('Nationalkonvent', 'Verfassung vom 5. Fructidor III, Erklärung Art. 3 und 18', 1795, 'Original: „L’égalité consiste en ce que la loi est la même pour tous“'),
        segments: [
          { text: 'Die Gleichheit besteht darin, dass das Gesetz für alle dasselbe ist, ob es schützt oder straft.', category: 'enge Grenzen' },
          { text: 'Kein Einzelner und keine Teilversammlung von Bürgern darf sich die Souveränität anmaßen.', category: 'enge Grenzen' },
          { text: 'Die Gleichheit lässt keinen Unterschied der Geburt und keine Vererbung von Gewalten zu.', category: 'enge Grenzen' },
        ],
      },
      solution: '1793: Unterstützung und Aufstandsrecht; 1795: Rechtsgleichheit ohne Geburtsvorrechte und Absage an Teilversammlungen',
      explanation: '1795 verschwinden Unterstützungsanspruch und Aufstandsrecht. Die Ablehnung erblicher Vorrechte bleibt: Zurück zur Ständeordnung wollte der Konvent nicht.',
    }),
    'verfassungen',
  ],
  [
    'schema-1795',
    'Die Verfassung von 1795 verteilte die Macht auf zwei Kammern und ein fünfköpfiges Direktorium. Der Rat der Fünfhundert schlug Gesetze vor, der Rat der Alten nahm sie an oder verwarf sie.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Direktorialverfassung',
        year: '1795',
        boxes: [
          { id: 'fuenfhundert', label: 'Rat der|Fünfhundert', row: 1, col: 0 },
          { id: 'alte', label: 'Rat der Alten', row: 1, col: 2 },
          { id: 'direktorium', label: 'Direktorium|(5 Personen)', row: 0, col: 1 },
          { id: 'wahl', label: 'Wahl-|versammlungen', row: 2, col: 1, group: true },
        ],
        relations: [
          { from: 'wahl', to: 'fuenfhundert', kind: 'waehlt', missing: true },
          { from: 'wahl', to: 'alte', kind: 'waehlt', missing: true },
          { from: 'alte', to: 'direktorium', kind: 'waehlt', missing: true },
        ],
      },
      kinds: ['waehlt', 'ernennt', 'loest'],
      question: 'Ergänze, wie die beiden Räte und das Direktorium 1795 zustande kamen. Der Rat der Fünfhundert legte für das Direktorium nur eine Liste vor.',
      solution: 'Wahlversammlungen wählen beide Räte; der Rat der Alten wählt das Direktorium aus der Liste der Fünfhundert',
      explanation: 'Keine Stelle konnte die andere auflösen. Die Teilung sollte eine neue Alleinherrschaft verhindern, führte aber bei Konflikten in die Blockade und zu Eingriffen des Militärs.',
    }),
    'direktorium',
  ],
  [
    'zeitstrahl',
    'Zwischen dem Sturz der Monarchie und der Herrschaft Napoleon Bonapartes lagen gut sieben Jahre. Die Machtverhältnisse wechselten mehrfach.',
    timeline({
      mode: 'place',
      question: 'Lege die Einschnitte zwischen Monarchie und Napoleon auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1792-01-01', max: '1800-03-01', step: 'month' },
      events: [
        { label: 'Sturm auf die Tuilerien', date: '1792-08-01', tolerance: 3 },
        { label: 'Dekret über die Verdächtigen', date: '1793-09-01', tolerance: 3 },
        { label: 'Sturz Robespierres', date: '1794-07-01', tolerance: 3 },
        { label: 'Staatsstreich Bonapartes', date: '1799-11-01', tolerance: 3 },
      ],
      solution: 'August 1792, September 1793, Juli 1794, November 1799',
      explanation: 'Die schärfste Phase des Terrors umfasste nur etwa ein Jahr. Das Direktorium regierte danach länger als Konvent und Ausschüsse in der Terrorzeit.',
    }),
  ],
  [
    'eskalation',
    'Zwischen Sommer 1792 und Sommer 1794 folgten Krieg, Aufstände und Machtkämpfe aufeinander. Die Reihenfolge ist für jede Erklärung wichtig.',
    sort(
      'Ordne die Schritte der Jahre 1792 bis 1794 (früheste zuerst).',
      [
        'Ausrufung der Republik',
        'Hinrichtung Ludwigs XVI.',
        'Ausschaltung der Girondisten durch Druck der Pariser Sektionen',
        'Dekret über die Verdächtigen',
        'Gesetz vom 22. Prairial gegen „Feinde des Volkes“',
        'Sturz Robespierres am 9. Thermidor',
      ],
      'September 1792, Januar 1793, Juni 1793, September 1793, Juni 1794, Juli 1794.',
    ),
  ],
  [
    'gruppen-ziele',
    'Die Revolutionäre waren keine Einheit. Girondisten, Bergpartei, Sansculotten und die Sieger des Thermidor verfolgten verschiedene Ziele.',
    classify(
      'Französische Republik 1792 bis 1794: Welche Gruppe verfolgte das Ziel vor allem?',
      ['Girondisten', 'Bergpartei', 'Sansculotten'],
      [
        ['Den Einfluss von Paris auf den Konvent begrenzen', 0],
        ['Freien Handel gegen staatliche Preisvorgaben verteidigen', 0],
        ['Die Macht im Krieg in Konventsausschüssen bündeln', 1],
        ['Ein Bündnis mit dem Pariser Volk zur Rettung der Republik schließen', 1],
        ['Höchstpreise für Brot und Strafen für Wucherer durchsetzen', 2],
        ['Abgeordnete durch die Versammlungen des Viertels kontrollieren', 2],
      ],
      'Die Bergpartei stützte sich auf die Sansculotten, teilte aber nicht alle ihre Forderungen. 1794 ließ sie auch deren Wortführer hinrichten.',
    ),
    'gruppen',
  ],
  [
    'begriffe',
    'Zur Regierung im Krieg gehörten neue Einrichtungen und Zwangsmaßnahmen. Sie griffen tief in Leben und Wirtschaft ein.',
    match(
      'Französische Kriegsregierung 1793/94: Ordne jeder Einrichtung oder Maßnahme ihren Zweck zu.',
      [
        ['Levée en masse', 'Die ganze Bevölkerung für den Krieg verpflichten'],
        ['Allgemeines Maximum', 'Preise und Löhne nach oben begrenzen'],
        ['Wohlfahrtsausschuss', 'Die Regierung in der Krise bündeln'],
        ['Revolutionstribunal', 'Politische Gegner aburteilen'],
      ],
      'Dem König ein Einspruchsrecht gegen Gesetze sichern',
      'Die Maßnahmen verbanden Kriegsführung, Versorgungspolitik und Verfolgung. Gerade diese Verbindung ist in der Forschung zum Terror strittig.',
    ),
  ],
  [
    'streit-argumente',
    'Historiker wie Albert Soboul erklärten den Terror vor allem aus Krieg und Gegenrevolution. François Furet sah seine Wurzeln dagegen in der politischen Vorstellungswelt der Revolution selbst.',
    classify(
      'Stützt der Befund eher die Erklärung aus den Umständen oder die aus der politischen Ideologie?',
      ['Umstände', 'Ideologie'],
      [
        ['Die Verschärfungen folgen auf Niederlagen und Aufstände', 0],
        ['Fremde Heere stehen 1793 auf französischem Boden', 0],
        ['Versorgungsnot treibt die Pariser Sektionen zum Druck auf den Konvent', 0],
        ['Der Terror erreicht seinen Höhepunkt, als sich die Kriegslage bessert', 1],
        ['Gegner gelten nicht als Opposition, sondern als Feinde des Volkes', 1],
        ['Redner erklären den Schrecken zur Folge der Tugend', 1],
      ],
      'Keine Befundgruppe entscheidet den Streit allein. Viele neuere Darstellungen verbinden Lage, Denkweisen und die Konkurrenz um die Macht.',
    ),
    'terror-streit',
  ],
  [
    'fleurus',
    'Die Schlacht bei Fleurus am 26. Juni 1794 brachte Frankreich eine deutliche militärische Entlastung. Das Prairialgesetz war wenige Wochen zuvor erlassen worden.',
    mc(
      'Befund: Im Juni und Juli 1794 stiegen die Todesurteile in Paris, obwohl die Kriegslage sich besserte. Welches Urteil ist gedeckt?',
      'Die Kriegsgefahr allein erklärt diese letzte Welle des Terrors nicht.',
      [
        'Der Krieg spielte für den Terror zu keinem Zeitpunkt irgendeine Rolle.',
        'Die Siege hatten die Aufstände im Inneren Frankreichs sofort beendet.',
        'Die Siege zeigen, dass erst die Todesurteile in Paris den Erfolg bei Fleurus ermöglichten.',
      ],
      'Der Befund begrenzt die Reichweite der Umständethese für den Sommer 1794. Für 1793 bleibt die Bedrohung ein wichtiger Faktor.',
    ),
    'terror-streit',
  ],
  [
    'prairial',
    'Das Gesetz vom 22. Prairial (10. Juni 1794) veränderte das Verfahren vor dem Revolutionstribunal. Danach begann die sogenannte Große Terreur.',
    multi(
      'Was bestimmte das Prairialgesetz für die Angeklagten? Wähle alle zutreffenden Punkte.',
      [
        'Ein Verteidiger wird ihnen nicht gewährt.',
        'Zeugen müssen nicht gehört werden.',
        'Als Urteil bleiben nur Freispruch oder Tod.',
      ],
      [
        'Vor dem Urteil entscheidet eine Volksabstimmung.',
        'Gegen das Urteil ist Berufung beim Konvent möglich.',
      ],
      'Ohne Verteidigung, Zeugen und abgestufte Strafen war das Tribunal kein Gericht mehr, das Schuld prüfte, sondern ein Werkzeug der Verfolgung.',
    ),
  ],
  [
    'sansculotten-frauen',
    'Olympe de Gouges hatte gleiche Rechte für Frauen gefordert und die Politik der Bergpartei angegriffen. Im November 1793 wurde sie hingerichtet; kurz zuvor hatte der Konvent die politischen Frauenklubs verboten.',
    mc(
      'Was zeigt der Ausschluss der Frauen 1793 für den Anspruch der Republik auf Gleichheit?',
      'Auch die radikale Republik verstand politische Gleichheit als Sache der Männer.',
      [
        'Die Bergpartei gab den Frauen das Wahlrecht, das die Girondisten verweigerten.',
        'Die Frauen hatten sich an der Revolution zu keiner Zeit selbst beteiligt.',
        'Erst das Direktorium schloss die Frauen von den politischen Rechten aus.',
      ],
      'Frauen hatten sich seit 1789 in Protesten, Klubs und Schriften beteiligt. Die Verfassung von 1793 gab ihnen dennoch kein Stimmrecht.',
    ),
  ],
  [
    'ursachen-direktorium',
    'Das Direktorium wollte zugleich die Rückkehr des Königtums und die Rückkehr der Terrorherrschaft verhindern. Dabei griff es selbst mehrfach in Wahlergebnisse ein.',
    cause(
      'Verbinde Ursache und Folge für die Jahre 1795 bis 1799.',
      [
        ['Wahlen stärken Royalisten im Gesetzgeber', 'Die Regierung lässt 1797 Wahlergebnisse mit Truppen aufheben'],
        ['Die Regierung stützt sich immer öfter auf das Militär', 'Erfolgreiche Generale gewinnen politisches Gewicht'],
        ['Die Verfassung erschwert ihre eigene Änderung stark', 'Reformer setzen auf einen Staatsstreich'],
      ],
      'Wiederholte Verfassungsbrüche von oben höhlten die Ordnung aus, bevor Bonaparte sie im November 1799 beseitigte.',
    ),
  ],
  [
    'terror-urteil',
    'Robespierre stellte den Schrecken der Volksregierung dem Schrecken eines Despoten gegenüber. Dieser Vergleich lässt sich an Maßstäben prüfen.',
    mc(
      'Maßstab Rechtsstaat: Welches Urteil über die Begründung „Terror für die Freiheit“ ist folgerichtig?',
      'Ein gutes Ziel ersetzt weder Beweise noch ein faires Verfahren für Beschuldigte.',
      [
        'Weil die Ziele republikanisch waren, galten die Urteile als rechtsstaatlich.',
        'Weil Krieg herrschte, kann man an die Verfahren gar keinen Maßstab anlegen.',
        'Weil die Angeklagten die Revolution bekämpften, durfte man auf Beweise verzichten.',
      ],
      'Der Maßstab fragt nach Bindung an Recht, Verteidigung und Verhältnismäßigkeit. Die Lage kann erklären, warum so gehandelt wurde, rechtfertigt es damit aber nicht.',
    ),
  ],
  [
    'despotie-vergleich',
    'Gegner warfen der Revolutionsregierung vor, wie ein Despot mit Furcht zu regieren. Robespierre griff diesen Vorwurf in seiner Rede selbst auf.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Mit welchen Stellen versucht Robespierre, den Schrecken der Republik vom Schrecken eines Despoten abzugrenzen?',
      source: translated('Maximilien Robespierre', 'Rede über die Grundsätze der politischen Moral', 1794, '5. Februar 1794; Original: „On a dit que la terreur était le ressort du gouvernement despotique.“'),
      statement: 'Nicht das Mittel, sondern der Zweck soll den Unterschied machen.',
      segments: [
        { text: 'Man hat gesagt, der Schrecken sei die Triebfeder der despotischen Regierung.' },
        { text: 'Gleicht also die eure dem Despotismus?' },
        { text: 'Ja, so wie das Schwert in den Händen der Freiheitshelden dem gleicht, mit dem die Schergen der Tyrannei bewaffnet sind.', evidence: true },
        { text: 'Bändigt durch den Schrecken die Feinde der Freiheit, und ihr werdet als Gründer der Republik Recht haben.', evidence: true },
      ],
      solution: 'Gleiches Schwert in anderen Händen; Schrecken gegen Feinde der Freiheit als Recht der Gründer',
      explanation: 'Robespierre räumt die Gleichheit der Mittel ein und verlegt die Rechtfertigung in Träger und Ziel. Wer zu den „Feinden“ zählt, bestimmt dabei die Regierung selbst.',
    }),
  ],
  [
    'anspruch-praxis',
    'Die Verfassung von 1793 sah eine weitgehende Beteiligung der Urversammlungen vor. Regiert wurde Frankreich in dieser Zeit aber durch den Konvent und seine Ausschüsse.',
    classify(
      'Steht es im Verfassungstext von 1793 oder gehört es zur Regierungspraxis 1793/94?',
      ['Verfassungstext', 'Regierungspraxis'],
      [
        ['Urversammlungen können gegen ein Gesetzesvorhaben Einspruch erheben', 0],
        ['Bedürftige haben Anspruch auf Arbeit oder Unterhalt', 0],
        ['Aufstand ist Pflicht, wenn die Regierung Volksrechte verletzt', 0],
        ['Ein Ausschuss des Konvents bündelt die Regierungsmacht', 1],
        ['Der Konvent amtiert weiter, ohne dass neu gewählt wird', 1],
        ['Menschen werden allein auf Verdacht hin eingesperrt', 1],
      ],
      'Die demokratischste Verfassung der Revolution blieb Papier. Sie wurde angenommen, aber bis zum Frieden zurückgestellt und nie angewendet.',
    ),
    'verfassungen',
  ],
])

// ---------------------------------------------------------------------------
// A1.3  Liberalismus, Nationalismus, Konservatismus 1815–1848
// ---------------------------------------------------------------------------
const IDEEN = topic('ideen', 'Vormärz', [
  [
    'fuerst-volk',
    'Nach 1815 stand der Deutsche Bund für die Ordnung der Fürsten. Gegner dieser Ordnung beriefen sich auf das Volk, etwa beim Hambacher Fest 1832.',
    source({
      mode: 'text',
      question: 'Vergleiche Bundesrecht und Festrede: Wo liegt nach den Stellen die Staatsgewalt beim Fürsten, wo wird sie dem Volk zugesprochen?',
      source: original('Deutscher Bund', 'Wiener Schlussakte, Art. 57', 1820, 'Schlussakte der Wiener Ministerkonferenzen vom 15. Mai 1820'),
      categories: ['Fürst', 'Volk'],
      segments: [
        { text: 'Da der deutsche Bund, mit Ausnahme der freien Städte, aus souverainen Fürsten besteht, so muß dem hierdurch gegebenen Grundbegriffe zufolge die gesammte Staats-Gewalt in dem Oberhaupte des Staats vereinigt bleiben,', category: 'Fürst' },
        { text: 'und der Souverain kann durch eine landständische Verfassung nur in der Ausübung bestimmter Rechte an die Mitwirkung der Stände gebunden werden.', category: 'Fürst' },
      ],
      second: {
        source: original('Johann Georg August Wirth', 'Rede auf dem Hambacher Fest (Auszug)', 1832, 'Das Nationalfest der Deutschen zu Hambach, Neustadt 1832'),
        segments: [
          { text: '[…] In dem Augenblicke, wo die deutsche Volkshoheit in ihr gutes Recht eingesetzt seyn wird, in dem Augenblicke ist der innigste Völkerbund geschlossen,', category: 'Volk' },
          { text: 'denn das Volk liebt, wo die Könige hassen, das Volk vertheidigt, wo die Könige verfolgen, […]', category: 'Volk' },
        ],
      },
      solution: 'Schlussakte: gesamte Staatsgewalt beim Oberhaupt, Stände nur bei einzelnen Rechten; Wirth: Volkshoheit als gutes Recht',
      explanation: 'Das sogenannte monarchische Prinzip ließ Verfassungen zu, aber keine Teilung der Souveränität. Wirth verbindet Volkssouveränität mit Völkerfreundschaft.',
    }),
    'volk-fuerst',
  ],
  [
    'pressgesetz',
    'Die Karlsbader Beschlüsse von 1819 wurden nach der Ermordung des Schriftstellers August von Kotzebue gefasst. Zu ihnen gehörte ein Bundesgesetz über die Presse.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass gerade Zeitungen und kürzere Schriften vor dem Druck kontrolliert wurden?',
      source: original('Deutscher Bund', 'Bundes-Pressgesetz, § 1', 1819, 'Protokolle der Bundesversammlung, 20. September 1819'),
      statement: 'Schnell und billig verbreitbare Texte unterlagen der Vorzensur.',
      segments: [
        { text: 'So lange als der gegenwärtige Beschluß in Kraft bleiben wird,' },
        { text: 'dürfen Schriften, die in der Form täglicher Blätter oder heftweise erscheinen, deßgleichen solche, die nicht über 20 Bogen im Druck stark sind,', evidence: true },
        { text: 'in keinem deutschen Bundesstaate ohne Vorwissen und vorgängige Genehmhaltung der Landesbehörden zum Druck befördert werden.', evidence: true },
        { text: 'Schriften, die nicht in eine der hier namhaft gemachten Classen gehören, werden fernerhin nach den in den einzelnen Bundesstaaten erlassenen oder noch zu erlassenden Gesetzen behandelt.' },
      ],
      solution: 'Zeitungen, Hefte und Schriften bis 20 Bogen; Druck nur mit vorheriger Genehmigung',
      explanation: '20 Bogen entsprechen bei üblichem Format mehreren hundert Seiten. Dicke, teure Bücher erreichten wenige, Zeitungen und Flugschriften viele.',
    }),
    'karlsbad',
  ],
  [
    'burke',
    'Edmund Burke kritisierte 1790 die Französische Revolution. Seine Schrift wurde zu einem Grundtext konservativen Denkens, auch in Deutschland.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass für Burke eine Generation den Staat nicht nach eigenem Belieben neu entwerfen darf?',
      source: translated('Edmund Burke', 'Reflections on the Revolution in France', 1790, 'Original: „a partnership not only between those who are living …“'),
      statement: 'Der Staat ist ein Erbe, das auch Tote und Ungeborene angeht.',
      segments: [
        { text: 'Die Gesellschaft ist in der Tat ein Vertrag.' },
        { text: 'Da die Ziele einer solchen Gemeinschaft nicht in vielen Generationen erreicht werden können,' },
        { text: 'wird sie eine Gemeinschaft nicht nur zwischen den Lebenden, sondern zwischen den Lebenden, den Toten und denen, die noch geboren werden.', evidence: true },
        { text: 'Der Vertrag jedes einzelnen Staates ist nur eine Klausel im großen Urvertrag der ewigen Gesellschaft.' },
      ],
      solution: 'Gemeinschaft der Lebenden, Toten und Ungeborenen',
      explanation: 'Burke gebraucht das Wort Vertrag, gibt ihm aber einen anderen Sinn als die Vertragstheorie: Er ist nicht kündbar und bindet über Generationen.',
    }),
    'konservativ',
  ],
  [
    'stroemungen',
    'Liberale, nationale und konservative Ideen antworteten auf die Revolution und auf die Herrschaft Napoleons. Viele Zeitgenossen verbanden zwei dieser Ideen miteinander.',
    classify(
      'Welche politische Strömung der Zeit zwischen 1815 und 1848 spricht hier vor allem?',
      ['liberal', 'national', 'konservativ'],
      [
        ['Eine Verfassung soll die Regierung binden und Rechte sichern', 0],
        ['Ohne Pressefreiheit gibt es keine öffentliche Kontrolle', 0],
        ['Wer dieselbe Sprache spricht, gehört in einen Staat', 1],
        ['Die Zersplitterung in Kleinstaaten schwächt unser Volk', 1],
        ['Gewachsene Ordnungen sind klüger als Entwürfe am Reißbrett', 2],
        ['Die Herrschaft des Fürsten ruht auf Gottes Ordnung', 2],
      ],
      'Liberale fragen nach Rechten und Begrenzung der Macht, Nationale nach der Zugehörigkeit, Konservative nach Herkommen und Autorität.',
    ),
  ],
  [
    'stationen',
    'Zwischen dem Wiener Kongress und der Revolution von 1848 wechselten Aufbruch und Unterdrückung. Die Bewegungen reagierten auf Ereignisse im In- und Ausland.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen vom Wiener Kongress bis in den Vormärz auf den Zeitstrahl.',
      axis: { min: 1812, max: 1844, step: 1, tickStep: 5 },
      events: [
        { label: 'Schlussakte des Wiener Kongresses', year: 1815, tolerance: 0 },
        { label: 'Karlsbader Beschlüsse', year: 1819, tolerance: 1 },
        { label: 'Julirevolution in Paris', year: 1830, tolerance: 1 },
        { label: 'Hambacher Fest', year: 1832, tolerance: 0 },
        { label: 'Rheinkrise mit Frankreich', year: 1840, tolerance: 1 },
      ],
      solution: '1815, 1819, 1830, 1832, 1840',
      explanation: 'Die Julirevolution gab der Opposition Auftrieb, die Rheinkrise 1840 belebte den Nationalismus auch in seiner gegen Frankreich gerichteten Form.',
    }),
  ],
  [
    'reaktionen',
    'Regierungen und Opposition reagierten aufeinander. Jeder Anstoß zog eine Gegenbewegung nach sich.',
    cause(
      'Deutscher Bund 1819 bis 1840: Verbinde jedes Ereignis mit seiner Folge.',
      [
        ['Ein Student ermordet 1819 den Schriftsteller Kotzebue', 'Der Bund verschärft Zensur und Überwachung der Universitäten'],
        ['Die Julirevolution in Frankreich stürzt 1830 den König', 'In mehreren deutschen Staaten erhält die Opposition Auftrieb'],
        ['Zehntausende versammeln sich 1832 in Hambach', 'Der Bund verbietet politische Vereine und Volksfeste weitgehend'],
        ['Frankreich beansprucht 1840 die Rheingrenze', 'Lieder und Vereine beschwören die Verteidigung des Rheins'],
      ],
      'Repression hielt die Ideen nicht auf, verlagerte sie aber oft in Vereine für Turnen, Singen und Wissenschaft.',
    ),
  ],
  [
    'orte-route',
    'Studenten, Minister und Bürger trafen sich an verschiedenen Orten: auf einer Burg in Thüringen, in einem böhmischen Kurort und auf einem Schloss in der Pfalz. Aus der Abfolge lässt sich ablesen, wie Regierungen und Opposition aufeinander reagierten.',
    map({
      mode: 'route',
      map: 'mitteleuropa',
      question: 'Verbinde die drei Orte in der zeitlichen Reihenfolge: Burschenschaftsfest, Ministerkonferenz gegen die Opposition, Volksfest für Freiheit und Einheit.',
      places: [
        { id: 'hambach', name: 'Hambach', lon: 8.12, lat: 49.33 },
        { id: 'karlsbad', name: 'Karlsbad', lon: 12.87, lat: 50.23 },
        { id: 'wartburg', name: 'Wartburg', lon: 10.31, lat: 50.97 },
      ],
      route: ['wartburg', 'karlsbad', 'hambach'],
      solution: 'Wartburg (1817), Karlsbad (1819), Hambach (1832)',
      explanation: 'Auf das Wartburgfest und den Mord an Kotzebue antworteten die Regierungen in Karlsbad. Hambach zeigte 13 Jahre später, dass die Opposition fortbestand.',
    }),
  ],
  [
    'karlsbad-massnahmen',
    'Die Beschlüsse von 1819 waren die Antwort der Regierungen, voran Österreichs und Preußens, auf Unruhe unter Studenten und auf ein Attentat. Der Bund erhielt damit ein Instrument gegen die Opposition in den Einzelstaaten.',
    multi(
      'Welche Maßnahmen beschloss der Deutsche Bund 1819 mit den Karlsbader Beschlüssen und ihrer Umsetzung? Wähle alle zutreffenden.',
      [
        'Vorzensur für Zeitungen und kürzere Schriften',
        'Staatliche Aufsicht über Universitäten und Lehrende',
        'Eine zentrale Untersuchungsstelle gegen „Umtriebe“',
      ],
      [
        'Ein gewähltes Bundesparlament zur Kontrolle der Fürsten',
        'Die Auflösung aller Landesverfassungen in Süddeutschland',
      ],
      'Zensur, Universitätsgesetz und die Untersuchungskommission in Mainz wirkten zusammen. Die süddeutschen Verfassungen blieben bestehen.',
    ),
    'karlsbad',
  ],
  [
    'rotteck',
    'Der badische Liberale Karl von Rotteck wandte sich 1832 an die Anhänger der deutschen Einigung. Sein Satz wurde oft zitiert. Noch 1832 wurde Rotteck zwangsweise in den Ruhestand versetzt.',
    mc(
      'Rotteck will „lieber Freiheit ohne Einheit als Einheit ohne Freiheit“. Welche Haltung drückt das aus?',
      'Die Rechte der Bürger haben Vorrang, falls Einheit nur von oben zu haben ist.',
      [
        'Ein deutscher Nationalstaat ist grundsätzlich und für alle Zeit abzulehnen.',
        'Die Einheit muss zuerst kommen, die Verfassung kann später folgen.',
        'Freiheit ist nur in einem Großstaat unter preußischer Führung möglich.',
      ],
      'Rotteck lehnt nicht die Einheit an sich ab, sondern eine Einheit ohne Freiheit. 1862 bis 1871 stellte sich diese Rangfrage erneut.',
    ),
    'vorrang',
  ],
  [
    'partner-gegner',
    'Im Vormärz traten liberale und nationale Forderungen oft gemeinsam auf. Beide richteten sich gegen die Ordnung von 1815.',
    mc(
      'Befunde: In Hambach fordern Redner Volksfreiheit und Einheit; 1840 wird der Nationalruf gegen Frankreich laut. Welches Urteil ist gedeckt?',
      'Nationale Ideen konnten die Freiheit stützen, sich aber auch gegen andere Völker richten.',
      [
        'Liberalismus und Nationalismus waren von Anfang an unvereinbare Gegner.',
        'Der Nationalismus blieb bis 1848 stets friedlich und völkerverbindend.',
        'Nach 1840 spielten liberale Forderungen in Deutschland keine Rolle mehr.',
      ],
      'Beide Befunde gehören zusammen. Ob Nation als Gemeinschaft freier Bürger oder als Abgrenzung verstanden wurde, entschied über das Verhältnis zur Freiheit.',
    ),
  ],
  [
    'art57-pruefen',
    'Artikel 57 der Wiener Schlussakte von 1820 schrieb das monarchische Prinzip für die Bundesstaaten fest. Er erlaubte Ständevertretungen, begrenzte aber ihre Stellung.',
    classify(
      'Das monarchische Prinzip (Wiener Schlussakte, Art. 57) lässt die gesamte Staatsgewalt beim Fürsten. Ist die Regelung damit vereinbar?',
      ['vereinbar', 'unvereinbar'],
      [
        ['Neue Steuern brauchen die Zustimmung der Landstände', 0],
        ['Der Landtag berät Gesetzentwürfe der Regierung', 0],
        ['Der Fürst bleibt Inhaber der gesamten Staatsgewalt', 0],
        ['Alle Staatsgewalt geht vom Volk aus', 1],
        ['Der Landtag kann den Fürsten absetzen', 1],
        ['Fürst und Parlament teilen sich die Souveränität', 1],
      ],
      'Mitwirkung bei der Ausübung einzelner Rechte war möglich. Unzulässig war jede Regelung, die die Quelle der Gewalt vom Fürsten weg verlagerte.',
    ),
    'volk-fuerst',
  ],
  [
    'begriffe',
    'Die politische Sprache des Vormärz verwendete Begriffe, die auch heute vorkommen, aber anders gemeint sein konnten. Wer Quellen liest, muss den zeitgenössischen Gebrauch klären.',
    match(
      'Deutscher Bund und Vormärz: Ordne jedem Begriff seine damalige Bedeutung zu.',
      [
        ['Monarchisches Prinzip', 'Die Staatsgewalt liegt ungeteilt beim Fürsten'],
        ['Konstitution', 'Geschriebene Ordnung, die auch Regierende bindet'],
        ['Volkssouveränität', 'Herrschaft braucht ihren Ursprung im Volk'],
        ['Restauration', 'Wiederherstellung und Sicherung der alten Ordnung'],
      ],
      'Gleiches und allgemeines Wahlrecht für Frauen und Männer',
      'Liberale verlangten meist eine Verfassung, nicht unbedingt Volkssouveränität; diese forderten vor allem Demokraten.',
    ),
  ],
  [
    'demokraten-liberale',
    'Die Opposition des Vormärz war nicht einheitlich. Gemäßigte Liberale und entschiedene Demokraten trennte besonders die Frage, wer politisch mitwirken soll.',
    classify(
      'Vormärz: Ist das eher eine Position gemäßigter Liberaler oder entschiedener Demokraten?',
      ['gemäßigt liberal', 'demokratisch'],
      [
        ['Wahlrecht an Besitz und Bildung binden', 0],
        ['Reformen mit den Fürsten vereinbaren', 0],
        ['Konstitutionelle Monarchie als Ziel', 0],
        ['Gleiches Wahlrecht für alle Männer', 1],
        ['Volkssouveränität bis hin zur Republik', 1],
        ['Volksbewaffnung statt stehender Fürstenheere', 1],
      ],
      'Die Grenze verlief nicht immer scharf. 1848 trat der Gegensatz offen hervor und schwächte die Bewegung.',
    ),
  ],
  [
    'burke-vertrag',
    'Vertragstheoretiker der Aufklärung begründeten das Recht, eine Ordnung zu ändern. Konservative Denker hielten dem die Dauer gewachsener Einrichtungen entgegen.',
    mc(
      'Was trennt Burkes Verständnis des Gesellschaftsvertrags am deutlichsten von dem Lockes?',
      'Er bindet über Generationen und lässt sich von den Lebenden nicht einfach neu fassen.',
      [
        'Er kommt ohne jede Vorstellung von Eigentum und gewachsenem Recht aus.',
        'Er sieht den Monarchen als alleinigen Partner, der an gar nichts gebunden ist.',
        'Er verlangt, jede Generation müsse der Verfassung neu ausdrücklich zustimmen.',
      ],
      'Burke verteidigt Reformen, die an Überliefertes anknüpfen, und verwirft den vollständigen Neubau aus Grundsätzen.',
    ),
    'konservativ',
  ],
  [
    'nationen',
    'In Hambach kamen neben Deutschen auch Gäste aus Polen und Frankreich zusammen. Wirth sprach über das Verhältnis der Völker zueinander.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen ein Nationalverständnis, das anderen Völkern dieselben Rechte zugesteht?',
      source: original('Johann Georg August Wirth', 'Rede auf dem Hambacher Fest (Auszug)', 1832, 'Das Nationalfest der Deutschen zu Hambach, Neustadt 1832'),
      statement: 'Die Freiheit der eigenen Nation wird mit der Freiheit anderer verbunden.',
      segments: [
        { text: 'Das Land, das unsere Sprache spricht, das Land, wo unsere Hoffnung wohnt, […]' },
        { text: '[…] das Volk gönnt das, was es selbst mit seinem Herzblut zu erringen trachtet, […] auch dem Brudervolke:', evidence: true },
        { text: 'das deutsche Volk gönnt daher diese hohen, unschätzbaren Güter auch seinen Brüdern in Polen, Ungarn, Italien und Spanien.', evidence: true },
        { text: 'Fluch, ewigen Fluch darum allen solchen Verräthern!' },
      ],
      solution: 'Freiheit, Aufklärung, Nationalität und Volkshoheit auch für Brudervölker',
      explanation: 'Dieser frühe Nationalismus verstand sich oft als Bund freier Völker. 1848 zerbrach die Eintracht an Streitfragen wie den polnischen Gebieten.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// A1.4  Revolution 1848/49: Kräfte
// ---------------------------------------------------------------------------
const AKTEURE = topic('akteure', 'Deutsche Revolution 1848/1849', [
  [
    'manifest-koenig',
    'Kurz vor und nach dem März 1848 äußerten sich sehr verschiedene Stimmen zum Bürgertum und zur Revolution. Das Kommunistische Manifest erschien im Februar 1848, der König schrieb im Dezember an seinen Vertrauten Bunsen.',
    source({
      mode: 'text',
      question: 'Vergleiche Manifest und Königsbrief: Wo wird die bürgerliche Revolution vorläufig unterstützt, wo die Revolution grundsätzlich verworfen?',
      source: original('Karl Marx und Friedrich Engels', 'Manifest der Kommunistischen Partei, Abschnitt IV', 1848, 'London, Februar 1848'),
      categories: ['Unterstützung', 'Verwerfung'],
      segments: [
        { text: 'In Deutschland kämpft die Kommunistische Partei, sobald die Bourgeoisie revolutionär auftritt, gemeinsam mit der Bourgeoisie gegen die absolute Monarchie, […]', category: 'Unterstützung' },
        { text: 'Auf Deutschland richten die Kommunisten ihre Hauptaufmerksamkeit, weil Deutschland am Vorabend einer bürgerlichen Revolution steht […]', category: 'Unterstützung' },
      ],
      second: {
        source: original('Friedrich Wilhelm IV.', 'Brief an Bunsen, Dezember 1848 (Auszug)', 1848, 'Ranke, Aus dem Briefwechsel Friedrich Wilhelms IV. mit Bunsen'),
        segments: [
          { text: 'Die aber, die Sie – leider meinen, verunehrt überschwänglich mit ihrem Ludergeruch der Revolution von 1848, der albernsten, dümmsten, schlechtesten […]', category: 'Verwerfung' },
          { text: 'Einen solchen imaginären Reif, aus Dreck und Letten gebacken, soll ein legitimer König von Gottes Gnaden […] sich geben lassen, […]?', category: 'Verwerfung' },
          { text: 'Die Krone, die die Ottonen, die Hohenstaufen, die Habsburger getragen, kann natürlich ein Hohenzoller tragen; sie ehrt ihn überschwänglich mit tausendjährigem Glanze.' },
        ],
      },
      solution: 'Manifest: Bündnis mit dem Bürgertum auf Zeit; König: Krone aus der Revolution ist wertlos',
      explanation: 'Das Bürgertum stand zwischen beiden Polen: Der König sah in ihm die Revolution, die Kommunisten eine Zwischenstation auf dem Weg zu ihr.',
    }),
  ],
  [
    'bunsen',
    'Der König von Preußen beriet schon im Dezember 1848 brieflich über ein mögliches Angebot der Kaiserkrone. Die Nationalversammlung wählte ihn erst im März 1849.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen begründen die Ablehnung damit, dass die Krone von den falschen Gebern käme?',
      source: original('Friedrich Wilhelm IV.', 'Brief an Bunsen, Dezember 1848 (Auszug)', 1848, 'Ranke, Aus dem Briefwechsel Friedrich Wilhelms IV. mit Bunsen'),
      statement: 'Eine Versammlung aus der Revolution kann keine legitime Krone vergeben.',
      segments: [
        { text: 'Ich will weder der Fürsten Zustimmung zu der Wahl, noch die Krone. […]' },
        { text: 'Die Krone, die ein Hohenzoller nehmen dürfte, […] ist keine, die eine, wenn auch mit fürstlicher Zustimmung eingesetzte, aber in die revolutionäre Saat geschossene Versammlung macht […]', evidence: true },
        { text: 'sondern eine, die den Stempel Gottes trägt, […]', evidence: true },
        { text: 'Die Krone, die die Ottonen, die Hohenstaufen, die Habsburger getragen, kann natürlich ein Hohenzoller tragen; sie ehrt ihn überschwänglich mit tausendjährigem Glanze.' },
      ],
      solution: 'Keine Krone aus einer revolutionär entstandenen Versammlung, sondern nur eine von Gottes Gnaden',
      explanation: 'Selbst die Zustimmung der Fürsten hätte dem König nicht genügt. Daneben sprachen außenpolitische Sorgen, vor allem um Österreich, gegen die Annahme.',
    }),
    'krone',
  ],
  [
    'akteur-ziel',
    'Die Revolution wurde von Gruppen mit verschiedenen Erwartungen getragen und bekämpft. Nicht jedes Ziel ließ sich mit den anderen vereinbaren.',
    classify(
      'Revolution von 1848/49: Welchem Lager lag das Ziel am nächsten?',
      ['Liberale', 'Demokraten', 'Fürsten'],
      [
        ['Verfassung mit den Regierungen vereinbaren, Ordnung wahren', 0],
        ['Mitsprache von Besitz und Bildung in verantwortlichen Ministerien', 0],
        ['Republik oder volle Volkssouveränität', 1],
        ['Allgemeines Wahlrecht und Volksbewaffnung', 1],
        ['Zeit gewinnen und das Heer in der Hand behalten', 2],
        ['Verfassungen allenfalls selbst und von oben gewähren', 2],
      ],
      'Die Liberalen standen in einer doppelten Front: gegen die alten Gewalten und gegen eine Weitertreibung der Revolution.',
    ),
  ],
  [
    'doppelfront',
    'Viele Liberale fürchteten 1848 neben der Rückkehr des alten Systems auch Unruhen der ärmeren Bevölkerung. Handwerker, Bauern und Arbeiter hatten eigene Forderungen.',
    mc(
      'Was beschreibt die „doppelte Frontstellung“ des liberalen Bürgertums 1848 am genauesten?',
      'Es wollte die Macht der Fürsten begrenzen und zugleich eine soziale Umwälzung verhindern.',
      [
        'Es kämpfte zugleich gegen die Nationalversammlung und gegen die neuen Märzministerien.',
        'Es wollte die Fürsten stürzen und zugleich die Arbeiterschaft an die Macht bringen.',
        'Es forderte die Einheit ohne Österreich und zugleich den Anschluss Österreichs.',
      ],
      'Aus dieser Lage suchten viele Liberale die Verständigung mit den Regierungen, auf deren Truppen sie im Konfliktfall angewiesen blieben.',
    ),
    'fronten',
  ],
  [
    'maerzministerien',
    'Im März 1848 beriefen viele Fürsten liberale Minister und versprachen Verfassungsreformen. Die Barrikadenkämpfe endeten in vielen Städten rasch.',
    multi(
      'Was blieb 1848 trotz der liberalen Märzministerien in der Hand der alten Gewalten? Wähle alle zutreffenden Punkte.',
      [
        'Der Befehl über die stehenden Heere',
        'Die eingespielte Beamtenschaft der Staaten',
        'Die Throne der meisten regierenden Fürsten',
      ],
      [
        'Die Wahl der Frankfurter Abgeordneten durch die Fürsten',
        'Die Entscheidung über den Text der Reichsverfassung allein',
      ],
      'Die Revolution hatte die Regierungen zum Nachgeben gezwungen, aber ihre Machtmittel nicht ersetzt. Das entschied die Jahre 1848 und 1849 mit.',
    ),
  ],
  [
    'wende',
    'Zwischen März 1848 und Juli 1849 verschob sich das Kräfteverhältnis. Der Aufstieg der Bewegung und die Gegenschläge der Regierungen überlagerten sich.',
    timeline({
      mode: 'place',
      question: 'Lege die Wendepunkte von Revolution und Gegenrevolution auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1848-01-01', max: '1849-09-01', step: 'month' },
      events: [
        { label: 'Nationalversammlung tritt zusammen', date: '1848-05-01', tolerance: 1 },
        { label: 'Truppen nehmen Wien wieder ein', date: '1848-10-01', tolerance: 1 },
        { label: 'König lehnt die Kaiserkrone ab', date: '1849-04-01', tolerance: 1 },
        { label: 'Rastatt kapituliert', date: '1849-07-01', tolerance: 1 },
      ],
      solution: 'Mai 1848, Oktober 1848, April 1849, Juli 1849',
      explanation: 'Schon im Herbst 1848, als die Versammlung noch über die Verfassung beriet, gewannen die Regierungen in Wien und Berlin die Macht zurück.',
    }),
  ],
  [
    'ketten',
    'Die Ereignisse des Jahres 1848 griffen ineinander. Die Entscheidungen einer Gruppe veränderten die Möglichkeiten der anderen.',
    cause(
      'Revolution von 1848/49: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Im Februar stürzt in Paris die Monarchie', 'Versammlungen in Deutschland erheben die Märzforderungen'],
        ['Die Versammlung billigt im September den Waffenstillstand von Malmö', 'In Frankfurt kommt es zu blutigen Unruhen gegen ihre Mehrheit'],
        ['Die Zentralgewalt hat weder eigenes Heer noch Verwaltung', 'Ihre Anordnungen hängen vom Willen der Einzelstaaten ab'],
        ['Preußens Truppen rücken im November in Berlin ein', 'Die Krone erlässt im Dezember selbst eine Verfassung'],
      ],
      'Die Abhängigkeit von den Machtmitteln der Staaten zeigt, warum Beschlüsse in Frankfurt allein die Lage nicht entschieden.',
    ),
  ],
  [
    'reihenfolge',
    'Vom Ausbruch bis zum Ende der Kämpfe vergingen rund sechzehn Monate. Die Verfassungsberatungen dauerten den größten Teil dieser Zeit.',
    sort(
      'Ordne die Vorgänge der Revolution von 1848/49 (früheste zuerst).',
      [
        'Barrikadenkämpfe in Berlin',
        'Wahl des Reichsverwesers durch die Nationalversammlung',
        'Unruhen in Frankfurt nach der Malmö-Abstimmung',
        'Oktroyierte Verfassung in Preußen',
        'Verkündung der Reichsverfassung',
        'Maiaufstand in Dresden',
      ],
      'März 1848, Juni 1848, September 1848, Dezember 1848, März 1849, Mai 1849.',
    ),
  ],
  [
    'kampagne-karte',
    'Im Mai und Juni 1849 griffen Anhänger der Reichsverfassung vielerorts zu den Waffen. In Sachsen, in der Pfalz und vor allem in Baden kam es zu Aufständen, die Truppen niederschlugen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Die Reichsverfassungskampagne 1849 hatte Schwerpunkte in der sächsischen Hauptstadt und in der badischen Festung der letzten Kämpfer. Tippe beide Orte an.',
      places: [
        { id: 'dresden', name: 'Dresden', lon: 13.74, lat: 51.05 },
        { id: 'rastatt', name: 'Rastatt', lon: 8.2, lat: 48.86 },
        { id: 'hamburg', name: 'Hamburg', lon: 9.99, lat: 53.55 },
        { id: 'muenchen', name: 'München', lon: 11.58, lat: 48.14 },
        { id: 'koenigsberg', name: 'Königsberg', lon: 20.5, lat: 54.71 },
      ],
      targets: ['dresden', 'rastatt'],
      names: true,
      solution: 'Dresden und Rastatt',
      explanation: 'In Dresden wurde der Aufstand im Mai 1849 niedergeschlagen. Mit der Übergabe Rastatts am 23. Juli 1849 endeten die Kämpfe.',
    }),
  ],
  [
    'forschung',
    'Warum die Revolution ihre Ziele verfehlte und ob „gescheitert“ das richtige Wort ist, wird bis heute diskutiert. Die Antworten hängen davon ab, woran man die Revolution misst.',
    match(
      'Die Revolution von 1848/49 wird verschieden gedeutet. Ordne jeder Position ihren Kern zu.',
      [
        ['Hans-Ulrich Wehler (1987)', 'Die industrielle Revolution gelang, die politische scheiterte'],
        ['Wolfgang J. Mommsen (1998)', 'Schon der Buchtitel: eine ungewollte Revolution'],
        ['Lewis Namier und A. J. P. Taylor', 'Deutschland stand am Wendepunkt und wendete sich nicht'],
        ['Verbreitete Sicht nach 1871', 'Die Reichsgründung berichtigte die Irrtümer von 1848'],
      ],
      'Die Revolution scheiterte allein am Widerstand Frankreichs',
      'Die Positionen messen an verschiedenen Maßstäben: an den Zielen von 1848, an den Absichten der Handelnden oder an den langfristigen Folgen.',
    ),
    'forschung-48',
  ],
  [
    'verrat-pruefen',
    'Die These vom Verrat des Bürgertums erklärt das Scheitern vor allem mit der Furcht und Nachgiebigkeit der Liberalen. Sie lässt sich an Befunden prüfen.',
    classify(
      'Scheiterte 1848/49 am „Verrat“ des Bürgertums? Stützt der Befund diese These oder spricht er für weitere Ursachen?',
      ['stützt die These', 'weitere Ursachen'],
      [
        ['Liberale rufen im September 1848 Truppen gegen Aufständische zu Hilfe', 0],
        ['Viele Liberale lehnen aus Furcht vor Unruhen eine Volksbewaffnung ab', 0],
        ['Die Heere gehorchen weiterhin den Fürsten', 1],
        ['Österreich und Preußen gewinnen ihre Handlungsfähigkeit zurück', 1],
        ['Verfassung, Einheit und soziale Frage stellen sich gleichzeitig', 1],
        ['Die Großmächte sehen einen deutschen Nationalstaat mit Misstrauen', 1],
      ],
      'Das Verhalten der Liberalen ist ein Faktor. Es erklärt aber nicht, warum die alten Gewalten über Heer und Verwaltung verfügten.',
    ),
    'forschung-48',
  ],
  [
    'quellenwert',
    'Der Brief an Bunsen war nicht für die Öffentlichkeit bestimmt. Die Antwort an die Delegation der Nationalversammlung im April 1849 war es dagegen sehr wohl.',
    mc(
      'Zur Kaiserkrone verwies Friedrich Wilhelm IV. öffentlich auf das fehlende Einverständnis der Fürsten, privat verwarf er sie als Frucht der Revolution. Was folgt für die Quellenkritik?',
      'Adressat und Öffentlichkeit prägen, welche Gründe ein Urheber nennt.',
      [
        'Die private Äußerung ist wertlos, weil sie niemand damals lesen konnte.',
        'Die öffentliche Antwort ist gefälscht, weil sie anders formuliert ist.',
        'Beide Texte beweisen, dass der König die Krone eigentlich annehmen wollte.',
      ],
      'Die öffentliche Antwort ließ eine Tür offen und schonte das Gegenüber. Der Brief zeigt die grundsätzliche Ablehnung, die dahinterstand.',
    ),
  ],
  [
    'soziale-kraefte',
    'Neben den Debatten in Parlamenten trieben soziale Nöte die Bewegung an. Missernten, Teuerung und der Druck auf das Handwerk hatten die Stimmung schon vor 1848 verschärft.',
    match(
      'Revolution von 1848/49: Ordne jeder Gruppe ihre typische Forderung oder Sorge zu.',
      [
        ['Bauern', 'Feudale Lasten und Vorrechte der Grundherren beseitigen'],
        ['Handwerksmeister', 'Schutz vor Gewerbefreiheit und Fabrikkonkurrenz'],
        ['Gesellen und Arbeiter', 'Arbeit, Lohn und das Recht, sich zu vereinigen'],
        ['Liberales Bürgertum', 'Verfassung, Pressefreiheit und verantwortliche Minister'],
      ],
      'Rückkehr zum Absolutismus ohne jede Ständevertretung',
      'Als viele Bauern ihre Lasten ablösen konnten, verlor die Bewegung auf dem Land an Schwung.',
    ),
  ],
  [
    'hundehalsband',
    'Nach dem 3. April 1849 erläuterte Friedrich Wilhelm IV. in einem Brief an den König von Hannover, was er zwei Abgeordneten geantwortet hatte. Die beiden hatten ihm vorab geschrieben. Im Brief verwendet er ein drastisches Bild.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen bestreiten, dass die Nationalversammlung überhaupt etwas zu vergeben hatte?',
      source: original('Friedrich Wilhelm IV.', 'Brief an Ernst August von Hannover, 5. April 1849 (Auszug)', 1849, 'zitiert nach Schönbrunn, Geschichte in Quellen 5, München 1980, S. 177'),
      statement: 'Wer keine Krone besitzt, kann auch keine anbieten.',
      segments: [
        { text: '[…] ich erklärte ihnen, von einer eigentlichen Antwort könne notwendigerweise gar nicht die Rede gegenüber dieser Deputation sein.' },
        { text: 'Man nähme nur das an und schlüge nur das aus, was angeboten werden könne.', evidence: true },
        { text: 'Die Paulskirche aber habe keine Krone anzubieten und ich folglich keine auszuschlagen und anzunehmen.', evidence: true },
        { text: 'Diese so genannte Krone sei aber schon an sich keine Krone, wohl aber ein Hundehalsband, mit dem man mich an die Revolution von 48 ketten wolle.', evidence: true },
      ],
      solution: 'Nur Anbietbares kann man annehmen; die Paulskirche habe keine Krone; die sogenannte Krone sei gar keine',
      explanation: 'Der König bestritt nicht nur die Annehmbarkeit, sondern schon das Angebot. Sein Bild vom Halsband zeigt, dass er die Krone als Bindung an die Revolution ansah.',
    }),
    'krone',
  ],
  [
    'zentralgewalt',
    'Die Nationalversammlung schuf im Juni 1848 eine vorläufige Regierung, bevor die Verfassung fertig war. An ihre Spitze trat als Reichsverweser Erzherzog Johann von Österreich.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Provisorische Zentralgewalt',
        year: '1848',
        boxes: [
          { id: 'verweser', label: 'Reichs-|verweser', row: 0, col: 1 },
          { id: 'ministerium', label: 'Reichs-|ministerium', row: 1, col: 2 },
          { id: 'versammlung', label: 'National-|versammlung', row: 1, col: 0 },
          { id: 'staaten', label: 'Einzelstaaten|mit Heeren', row: 2, col: 1, group: true },
        ],
        relations: [
          { from: 'versammlung', to: 'verweser', kind: 'waehlt', missing: true },
          { from: 'verweser', to: 'ministerium', kind: 'ernennt', missing: true },
        ],
      },
      kinds: ['waehlt', 'ernennt', 'weist'],
      question: 'Ergänze, wie die vorläufige Regierung 1848 zustande kam. Beachte, welche Verbindung zu den Heeren fehlte.',
      solution: 'Die Nationalversammlung wählt den Reichsverweser, dieser ernennt das Reichsministerium',
      explanation: 'Ein Pfeil zu den Truppen fehlt nicht zufällig: Die Zentralgewalt hatte kein eigenes Heer und war auf die Regierungen der Einzelstaaten angewiesen.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// A1.5  Die Paulskirchenverfassung von 1849
// ---------------------------------------------------------------------------
const RECHT = topic('paulskirche', 'Paulskirchenverfassung', [
  [
    'organe-pfeile',
    'Die Verfassung von 1849 sah einen Reichstag aus zwei Häusern vor. Die beiden Häuser sollten auf verschiedenen Wegen zustande kommen.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Reichsverfassung 1849',
        year: '1849',
        boxes: [
          { id: 'kaiser', label: 'Kaiser der|Deutschen', row: 0, col: 1 },
          { id: 'staatenhaus', label: 'Staatenhaus', row: 1, col: 0 },
          { id: 'volkshaus', label: 'Volkshaus', row: 1, col: 2 },
          { id: 'staaten', label: 'Regierungen|und Landtage', row: 2, col: 0 },
          { id: 'waehler', label: 'Männliche|Wähler', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'staaten', to: 'staatenhaus', kind: 'entsendet', missing: true },
          { from: 'waehler', to: 'volkshaus', kind: 'waehlt', missing: true },
          { from: 'kaiser', to: 'volkshaus', kind: 'loest', missing: true },
        ],
      },
      kinds: ['waehlt', 'entsendet', 'loest', 'ernennt'],
      question: 'Reichsverfassung von 1849: Wie kommen die beiden Häuser des Reichstags zusammen, und welches Haus kann der Kaiser auflösen?',
      solution: 'Regierungen und Landtage entsenden das Staatenhaus, Männer wählen das Volkshaus, der Kaiser kann das Volkshaus auflösen',
      explanation: 'Die Mitglieder des Staatenhauses wurden je zur Hälfte von Regierungen und Volksvertretungen der Staaten bestimmt (§ 88). Das verband Föderalismus und Volksvertretung.',
    }),
    'haeuser',
  ],
  [
    'pressefreiheit-vergleich',
    'Die Pressefreiheit war eine zentrale Forderung des Vormärz. Die Grundrechte der Paulskirche antworteten auf die Erfahrungen seit 1819.',
    source({
      mode: 'text',
      question: 'Vergleiche 1819 und 1849: Welche Stellen erlauben staatliche Kontrolle vor dem Erscheinen, welche schließen sie aus?',
      source: original('Deutscher Bund', 'Bundes-Pressgesetz, § 1 (Auszug)', 1819, 'Beschluss vom 20. September 1819'),
      categories: ['Kontrolle vorab', 'schließt sie aus'],
      segments: [
        { text: 'So lange als der gegenwärtige Beschluß in Kraft bleiben wird, […]' },
        { text: '[…] dürfen Schriften, die in der Form täglicher Blätter oder heftweise erscheinen, […] in keinem deutschen Bundesstaate ohne Vorwissen und vorgängige Genehmhaltung der Landesbehörden zum Druck befördert werden.', category: 'Kontrolle vorab' },
      ],
      second: {
        source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, § 143', 1849, 'Reichs-Gesetz-Blatt 1849'),
        segments: [
          { text: 'Jeder Deutsche hat das Recht, durch Wort, Schrift, Druck und bildliche Darstellung seine Meinung frei zu äußern.' },
          { text: 'Die Preßfreiheit darf unter keinen Umständen und in keiner Weise durch vorbeugende Maaßregeln, namentlich Censur, […] beschränkt, suspendirt oder aufgehoben werden.', category: 'schließt sie aus' },
          { text: 'Ueber Preßvergehen, welche von Amts wegen verfolgt werden, wird durch Schwurgerichte geurtheilt.' },
          { text: 'Ein Preßgesetz wird vom Reiche erlassen werden.' },
        ],
      },
      solution: '1819: Druck nur mit Genehmigung; 1849: keine vorbeugenden Maßregeln',
      explanation: 'Missbrauch sollte 1849 erst nachträglich und vor Geschworenen verfolgt werden. Das verlegt die Grenze vom Zensor zum Gericht.',
    }),
    'presse',
  ],
  [
    'gleichheit',
    'Die Grundrechte begannen mit Bestimmungen über Staatsbürgerschaft und Gleichheit. Ständische Unterschiede waren in vielen Staaten bis dahin rechtlich verankert.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen beseitigen rechtliche Vorteile, die allein an der Geburt hingen?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, § 137 (Auszug)', 1849, 'Reichs-Gesetz-Blatt 1849'),
      statement: 'Die Geburt in einen Stand soll vor dem Gesetz nichts mehr bedeuten.',
      segments: [
        { text: 'Vor dem Gesetz gilt kein Unterschied der Stände. Der Adel als Stand ist aufgehoben.', evidence: true },
        { text: 'Alle Standesvorrechte sind abgeschafft.', evidence: true },
        { text: 'Kein Staatsangehöriger darf von einem auswärtigen Staate einen Orden annehmen.' },
        { text: 'Die Wehrpflicht ist für Alle gleich; Stellvertretung bei derselben findet nicht Statt.' },
      ],
      solution: 'Aufhebung des Adels als Stand und aller Standesvorrechte',
      explanation: 'Auch die gleiche Wehrpflicht ohne Stellvertreter beendet einen Vorteil, er hing aber am Geld, nicht an der Geburt.',
    }),
  ],
  [
    'veto',
    'Ob der Kaiser Gesetze endgültig oder nur vorläufig verhindern dürfe, war bis zuletzt umstritten. Die Entscheidung fiel erst im März 1849.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass sich der Reichstag am Ende gegen die Reichsregierung durchsetzen konnte?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, § 101 (Auszug)', 1849, 'Reichs-Gesetz-Blatt 1849'),
      statement: 'Das Einspruchsrecht wirkte nur aufschiebend.',
      segments: [
        { text: 'Ein Reichstagsbeschluß, welcher die Zustimmung der Reichsregierung nicht erlangt hat, darf in derselben Sitzungsperiode nicht wiederholt werden.' },
        { text: 'Ist von dem Reichstage in drei sich unmittelbar folgenden ordentlichen Sitzungsperioden derselbe Beschluß unverändert gefaßt worden,', evidence: true },
        { text: 'so wird derselbe, auch wenn die Zustimmung der Reichsregierung nicht erfolgt, mit dem Schlusse des dritten Reichstages zum Gesetz.', evidence: true },
      ],
      solution: 'Dreimaliger gleicher Beschluss wird ohne Zustimmung Gesetz',
      explanation: 'Die Regelung ähnelt dem aufschiebenden Veto der französischen Verfassung von 1791, verlangt aber drei Sitzungsperioden.',
    }),
    'veto49',
  ],
  [
    'bereiche',
    'Die Verfassung regelte Grundrechte, Reichsorgane und das Verhältnis zwischen Reich und Einzelstaaten. Sie umfasste fast zweihundert Paragrafen.',
    classify(
      'Zu welchem Bereich der Frankfurter Reichsverfassung von 1849 gehört die Bestimmung?',
      ['Grundrechte', 'Reichsorgane', 'Reich und Staaten'],
      [
        ['Die Freiheit der Person ist unverletzlich', 0],
        ['Es besteht fernerhin keine Staatskirche', 0],
        ['Der Kaiser regiert durch von ihm ernannte, verantwortliche Minister', 1],
        ['Das Volkshaus besteht aus den Abgeordneten des Volkes', 1],
        ['Das Reich bildet ein Zoll- und Handelsgebiet', 2],
        ['Nur das Reich vertritt Deutschland gegenüber dem Ausland', 2],
      ],
      'Die Grundrechte galten auch gegenüber den Einzelstaaten. Außenvertretung und Zollgebiet gingen auf das Reich über.',
    ),
  ],
  [
    'bindung-staaten',
    '§ 130 bestimmte, dass die Grundrechte den Verfassungen der Einzelstaaten „zur Norm dienen“ sollten. Der Paragraf leitet den Abschnitt über die Rechte des Volkes ein.',
    mc(
      'Die Grundrechte von 1849 durften von keinem Einzelstaat aufgehoben oder beschränkt werden. Welche Wirkung sollte das haben?',
      'Bürger hätten überall im Reich denselben Mindestschutz gegen ihren Staat gehabt.',
      [
        'Die Einzelstaaten hätten ihre Verfassungen und Regierungen vollständig verloren.',
        'Die Grundrechte hätten nur gegenüber Behörden des Reiches Geltung gehabt.',
        'Jeder Staat hätte selbst wählen dürfen, welche Rechte er übernehmen wollte.',
      ],
      'Rechtseinheit bei fortbestehenden Staaten: Die Grundrechte setzten Grenzen, lösten die Länder aber nicht auf.',
    ),
  ],
  [
    'oesterreich',
    '§ 2 verlangte: Teilt ein deutsches Land das Staatsoberhaupt mit einem nichtdeutschen, braucht es eine eigene Verfassung und Verwaltung. Für die Habsburgermonarchie hatte das große Folgen.',
    mc(
      '§ 2 der Reichsverfassung von 1849 verlangte: Ein deutsches Land, dessen Herrscher auch nichtdeutsche Länder regiert, braucht eigene Verfassung und Verwaltung. Warum konnte Österreich so kaum beitreten?',
      'Es hätte die Einheit seines Vielvölkerstaates auf eine bloße Personalunion lockern müssen.',
      [
        'Es hätte den Kaisertitel sofort an die Nationalversammlung abtreten müssen.',
        'Es hätte alle deutschsprachigen Gebiete an Preußen abtreten müssen.',
        'Es hätte für seine Länder das Wahlrecht der Männer abschaffen müssen.',
      ],
      'Die österreichische Regierung wollte den Gesamtstaat erhalten. Damit lief die Entscheidung auf eine Lösung ohne Österreich zu.',
    ),
    'oesterreich',
  ],
  [
    'pakt',
    'In der Nationalversammlung fehlte den Anhängern eines erblichen preußischen Kaisertums zunächst die Mehrheit. Ein Teil der Linken stimmte schließlich zu.',
    cause(
      'Nationalversammlung 1848/49: Verbinde jede politische Lage mit ihrer Folge für den Verfassungstext.',
      [
        ['Erbkaiserliche brauchen Stimmen der Linken', 'Sie stützen das gleiche Wahlrecht der Männer'],
        ['Österreich will seinen Gesamtstaat nicht teilen', 'Die Mehrheit richtet das Reich ohne Österreich ein'],
        ['Liberale wollen eine starke Spitze über den Staaten', 'Die Kaiserwürde wird erblich'],
      ],
      'Die Verfassung war ein Kompromiss: Erbkaisertum gegen demokratisches Wahlrecht.',
    ),
    'oesterreich',
  ],
  [
    'daten',
    'Die Grundrechte wurden vorab als Reichsgesetz verkündet, weil die Versammlung sie nicht bis zum Abschluss der ganzen Verfassung zurückhalten wollte. Die Beratungen zogen sich über viele Monate.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der Verfassungsarbeit in Frankfurt 1848/49 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1848-02-01', max: '1849-08-01', step: 'month' },
      events: [
        { label: 'Erste Sitzung in der Paulskirche', date: '1848-05-01', tolerance: 1 },
        { label: 'Grundrechte als Gesetz verkündet', date: '1848-12-01', tolerance: 1 },
        { label: 'Reichsverfassung verkündet', date: '1849-03-01', tolerance: 1 },
        { label: 'Rumpfparlament wird aufgelöst', date: '1849-06-01', tolerance: 1 },
      ],
      solution: 'Mai 1848, Dezember 1848, März 1849, Juni 1849',
      explanation: 'Die ausführliche Grundrechtsberatung kostete Zeit, in der die Regierungen wieder erstarkten. Ob das ein Fehler war, ist umstritten.',
    }),
  ],
  [
    'verantwortung',
    'Die §§ 73 und 74 regelten das Verhältnis zwischen Kaiser und Ministern. Solche Regeln kennen auch andere konstitutionelle Monarchien.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen machen für das Regieren des Kaisers jemand anderen verantwortlich?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, §§ 73 und 74', 1849, 'Reichs-Gesetz-Blatt 1849'),
      statement: 'Ohne Minister, die die Verantwortung übernehmen, gilt keine Regierungshandlung.',
      segments: [
        { text: 'Die Person des Kaisers ist unverletzlich.' },
        { text: 'Der Kaiser übt die ihm übertragene Gewalt durch verantwortliche, von ihm ernannte Minister aus.', evidence: true },
        { text: 'Alle Regierungshandlungen des Kaisers bedürfen zu ihrer Gültigkeit der Gegenzeichnung von wenigstens einem der Reichsminister,', evidence: true },
        { text: 'welcher dadurch die Verantwortung übernimmt.', evidence: true },
      ],
      solution: 'Verantwortliche Minister und Gegenzeichnung',
      explanation: 'Die Minister wurden vom Kaiser ernannt, nicht vom Parlament gewählt. Ob sie bei fehlendem Vertrauen gehen mussten, ließ der Text offen.',
    }),
  ],
  [
    'parlamentarisch',
    'In einer parlamentarischen Regierung hängt die Amtsführung der Regierung vom Vertrauen der Volksvertretung ab. Der Text von 1849 spricht von verantwortlichen Ministern.',
    mc(
      'War das Reich von 1849 nach dem Verfassungstext eine parlamentarische Monarchie?',
      'Nicht ausdrücklich: Minister sind verantwortlich, ein Sturz durch Misstrauen fehlt.',
      [
        'Ja, denn das Volkshaus wählte nach dem Text den Kanzler und alle Minister.',
        'Nein, denn der Reichstag durfte an der Gesetzgebung gar nicht mitwirken.',
        'Ja, denn der Kaiser brauchte für jede Ernennung die Zustimmung beider Häuser.',
      ],
      'Die Praxis hätte sich in diese Richtung entwickeln können. Festgeschrieben war die Abhängigkeit der Regierung von der Mehrheit nicht.',
    ),
  ],
  [
    'modern',
    'Manche Bestimmungen von 1849 finden sich dem Gedanken nach in späteren deutschen Verfassungen wieder. Zu anderen gab es später bewusst abweichende Lösungen.',
    multi(
      'Welche Gedanken von 1849 kennt auch das Grundgesetz der Bundesrepublik? Wähle alle zutreffenden.',
      [
        'Grundrechte binden auch die Gliedstaaten',
        'Eine Zensur findet nicht statt',
        'Es besteht keine Staatskirche',
      ],
      [
        'Das Staatsoberhaupt vererbt sein Amt',
        'Nur Männer wählen die Volksvertretung',
      ],
      'Grundrechtsschutz, Zensurverbot und Trennung von Staat und Kirche wirken fort. Erbmonarchie und Ausschluss der Frauen gehören zur Zeit von 1849.',
    ),
  ],
  [
    'urteil-zukunft',
    'Die Verfassung trat nie wirksam in Kraft. Ihre Grundrechte wurden 1851 vom Deutschen Bund ausdrücklich aufgehoben.',
    classify(
      'Urteile über die Frankfurter Reichsverfassung von 1849: Misst die Aussage an der Durchsetzung oder an der Nachwirkung?',
      ['Durchsetzung', 'Nachwirkung'],
      [
        ['Sie blieb wirkungslos, weil die großen Staaten sie ablehnten', 0],
        ['Ohne Heer und Verwaltung war sie bloß ein Entwurf', 0],
        ['Ihr Grundrechtskatalog wurde später zum Vorbild', 1],
        ['1919 und 1949 knüpfte man an ihre Ideen an', 1],
      ],
      'Beide Maßstäbe sind berechtigt, führen aber zu verschiedenen Urteilen. Ein Gesamturteil muss sagen, welchen es anlegt.',
    ),
  ],
  [
    'wahlgesetz',
    'Das Reichswahlgesetz von 1849 sah für das Volkshaus das allgemeine, gleiche, direkte und geheime Wahlrecht der Männer vor. Es kam nie zur Anwendung.',
    mc(
      'Warum war das Männerwahlrecht des Reichswahlgesetzes von 1849 für seine Zeit weitreichend, aber nicht demokratisch im heutigen Sinn?',
      'Es löste die Wahl vom Besitz, schloss aber die Frauen als Wählerinnen aus.',
      [
        'Es gab jedem Stimmberechtigten je nach Steuerleistung ein anderes Gewicht.',
        'Es ließ die Abgeordneten durch die Regierungen der Staaten auswählen.',
        'Es erlaubte nur adligen Männern, sich zur Wahl zu stellen oder zu wählen.',
      ],
      'Gleiches Stimmgewicht ohne Zensus war 1849 ungewöhnlich. Allgemein hieß damals jedoch nur: allgemein für Männer, mit Altersgrenze und weiteren Ausschlüssen.',
    ),
  ],
  [
    'religion',
    'Vor 1848 waren Staat und anerkannte Kirchen in vielen Ländern eng verbunden. Die Grundrechte ordneten dieses Verhältnis neu.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen beenden die Vorrangstellung einer Religionsgemeinschaft im Staat?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, §§ 144 und 147 (Auszug)', 1849, 'Reichs-Gesetz-Blatt 1849'),
      statement: 'Keine Kirche soll vom Staat bevorzugt werden.',
      segments: [
        { text: 'Jeder Deutsche hat volle Glaubens- und Gewissensfreiheit.' },
        { text: 'Jede Religionsgesellschaft ordnet und verwaltet ihre Angelegenheiten selbstständig, bleibt aber den allgemeinen Staatsgesetzen unterworfen.' },
        { text: 'Keine Religionsgesellschaft genießt vor andern Vorrechte durch den Staat;', evidence: true },
        { text: 'es besteht fernerhin keine Staatskirche.', evidence: true },
        { text: 'Neue Religionsgesellschaften dürfen sich bilden; […]' },
      ],
      solution: 'Keine Vorrechte und keine Staatskirche',
      explanation: 'Glaubensfreiheit schützt den Einzelnen; erst das Verbot von Vorrechten und Staatskirche stellt die Gemeinschaften einander gleich.',
    }),
    'bereich',
  ],
  [
    'prinzipien',
    'Hinter einzelnen Paragrafen stehen allgemeine Verfassungsprinzipien. Man erkennt sie daran, was eine Bestimmung schützt oder verteilt.',
    match(
      'Frankfurter Reichsverfassung von 1849: Ordne jeder Bestimmung das Prinzip zu, das in ihr steckt.',
      [
        ['„Der Adel als Stand ist aufgehoben.“', 'Rechtsgleichheit'],
        ['„Die Freiheit der Person ist unverletzlich.“', 'Schutz vor Willkür'],
        ['„Das Staatenhaus wird gebildet aus den Vertretern der deutschen Staaten.“', 'Föderalismus'],
        ['„Alle Regierungshandlungen des Kaisers bedürfen … der Gegenzeichnung“', 'Ministerverantwortung'],
      ],
      'Räteherrschaft',
      'Die Verfassung verband Freiheitsrechte mit bundesstaatlicher Ordnung und einer an Gegenzeichnung gebundenen Monarchie.',
    ),
    'bereich',
  ],
])

// ---------------------------------------------------------------------------
// A1.6  Der Weg zum Reich im Vergleich zu 1848/49
// ---------------------------------------------------------------------------
const VERGLEICH = topic('vergleich', 'Preußischer Verfassungskonflikt', [
  [
    'macht-freiheit',
    'Im September 1862 sprach der neue Ministerpräsident Bismarck vor der Budgetkommission. Fünf Jahre später gab sich die Nationalliberale Partei ein Programm.',
    source({
      mode: 'text',
      question: 'Vergleiche beide Stellen: Wo entscheidet über Deutschlands Zukunft die Macht, wo sollen Einheit und Freiheit zusammengehören?',
      source: original('Otto von Bismarck', 'Rede in der Budgetkommission (Bericht, Auszug)', 1862, 'Sitzung vom 30. September 1862'),
      categories: ['Macht zuerst', 'Einheit mit Freiheit'],
      segments: [
        { text: 'Nicht auf Preußens Liberalismus sieht Deutschland, sondern auf seine Macht;', category: 'Macht zuerst' },
        { text: 'Bayern, Württemberg, Baden mögen dem Liberalismus indulgieren, darum wird ihnen doch keiner Preußens Rolle anweisen; […]', category: 'Macht zuerst' },
      ],
      second: {
        source: original('Nationalliberale Partei', 'Gründungsprogramm (Auszug)', 1867, 'Programm vom 12. Juni 1867'),
        segments: [
          { text: 'Deshalb ist unser Wahlspruch: Der deutsche Staat und die deutsche Freiheit müssen gleichzeitig mit denselben Mitteln errungen werden.', category: 'Einheit mit Freiheit' },
          { text: 'Die Einigung des ganzen Deutschlands unter einer und derselben Verfassung ist uns die höchste Aufgabe der Gegenwart.' },
        ],
      },
      solution: 'Bismarck: Macht, nicht Liberalismus; Nationalliberale: Staat und Freiheit gleichzeitig',
      explanation: 'Auch die Nationalliberalen stellten die Einigung obenan, wollten die Freiheit aber nicht auf später verschieben. 1848 hatten viele Liberale ebenfalls beides zugleich gesucht.',
    }),
    'ziele',
  ],
  [
    'indemnitaet',
    'Von 1862 an regierte Bismarck ohne gesetzlich festgestellten Haushalt. Nach dem Sieg über Österreich legte die Regierung 1866 ein Gesetz vor, das als Indemnität bezeichnet wird.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle zeigt, dass die Regierung die frühere Verwaltung nachträglich so behandelt haben will, als wäre sie rechtmäßig gewesen?',
      source: original('Preußen', 'Indemnitätsgesetz, Art. 2 (Auszug)', 1866, 'Gesetz vom 14. September 1866'),
      statement: 'Die Regierung wird rückwirkend von ihrer Verantwortung entlastet.',
      segments: [
        { text: 'Der Staatsregierung wird in Bezug auf die seit dem Beginn des Jahres 1862 ohne gesetzlich festgestellten Staatshaushalts-Etat geführte Verwaltung, […] Indemnität ertheilt,' },
        { text: 'dergestalt, daß es rücksichtlich der Verantwortlichkeit der Staatsregierung so gehalten werden soll,', evidence: true },
        { text: 'wie wenn die Verwaltung in der erwähnten Zeit auf Grund gesetzlich festgestellter und rechtzeitig publizirter Staatshaushalts-Etats geführt worden wäre.', evidence: true },
      ],
      solution: 'Gleichstellung mit einer Verwaltung nach ordnungsgemäßem Haushalt',
      explanation: 'Die Regierung lässt sich für das Regieren ohne Haushaltsgesetz nachträglich entlasten; ein Schuldeingeständnis sprach Bismarck damit nicht aus. Das Abgeordnetenhaus stimmte mit großer Mehrheit zu.',
    }),
    'indemnitaet',
  ],
  [
    'selbstkritik',
    'Der Historiker Hermann Baumgarten rief die Liberalen 1866 zur Selbstprüfung auf. Sein Aufsatz wurde in den Debatten um eine Zusammenarbeit mit Bismarck viel beachtet.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen werben dafür, lieber einen Teil wirklich umzusetzen als nur vieles zu fordern?',
      source: original('Hermann Baumgarten', 'Der deutsche Liberalismus. Eine Selbstkritik (Auszug)', 1866, 'Preußische Jahrbücher, Herbst 1866'),
      statement: 'Liberale sollen regieren und nicht nur opponieren.',
      segments: [
        { text: 'Der Liberalismus muß regierungsfähig werden.', evidence: true },
        { text: 'Wer darin eine Verkümmerung der liberalen Größe findet, daß er, statt als Opposition ein Unbegrenztes zu fordern, als Regierung ein Geringes tun soll, dem kann ich freilich nicht helfen.', evidence: true },
        { text: 'Aber einen Abfall vom Liberalismus wird doch wohl niemand die Forderung zu nennen wagen, daß der Liberalismus endlich eine seine Gedanken selbst realisierende Macht werde.', evidence: true },
        { text: 'Ich bin weit davon entfernt, eine Grenze ziehen zu wollen, über die er diese Macht nicht ausdehnen solle: […]' },
      ],
      solution: 'Regierungsfähig werden, statt als Opposition Unbegrenztes zu fordern',
      explanation: 'Baumgarten zieht eine Lehre aus 1848 und dem Verfassungskonflikt. Kritiker sahen darin eine Anpassung an die Machtverhältnisse.',
    }),
    'spaltung',
  ],
  [
    'bedingung',
    'Die Nationalliberalen begründeten in ihrem Programm, warum sie nun mit der preußischen Regierung zusammenarbeiten konnten. Die Partei ging 1867 aus der Fortschrittspartei und anderen Liberalen hervor.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen nennen, was die Regierung getan haben musste, damit die Mitwirkung möglich wurde?',
      source: original('Nationalliberale Partei', 'Gründungsprogramm (Auszug)', 1867, 'Programm vom 12. Juni 1867'),
      statement: 'Die Zusammenarbeit war an das Einlenken der Regierung gebunden.',
      segments: [
        { text: 'Um dieses Zweckes willen waren wir zur Mitwirkung bereit;' },
        { text: 'möglich wurde sie erst dadurch, daß die Regierung von der Verletzung des Verfassungsrechtes abließ,', evidence: true },
        { text: 'die von der liberalen Partei so nachdrücklich verteidigten Grundsätze anerkannte,', evidence: true },
        { text: 'daß sie die Indemnität nachsuchte und erhielt.', evidence: true },
        { text: 'Die Mitwirkung zu sichern, konnten die durch den Verfassungsstreit bedingten Gruppierungen innerhalb der Partei nicht genügen.' },
      ],
      solution: 'Ende des Verfassungsbruchs, Anerkennung der Grundsätze, Bitte um Indemnität',
      explanation: 'Aus Sicht der Partei war das kein bedingungsloses Einschwenken. Die Fortschrittspartei beurteilte dieselben Vorgänge anders und lehnte die Vorlage ab.',
    }),
    'spaltung',
  ],
  [
    'wege-vergleich',
    'Die Paulskirche suchte 1848/49 die Einheit durch eine gewählte Versammlung. 1864 bis 1871 entstand der Nationalstaat durch Kriege und Verträge der Regierungen.',
    classify(
      'Deutsche Einigung: Kennzeichnet das eher den Weg von 1848/49 oder den von 1866–1871?',
      ['1848/49', '1866–1871'],
      [
        ['Eine gewählte Versammlung entwirft die Verfassung', 0],
        ['Die Zentralgewalt hat kein eigenes Heer', 0],
        ['Die Krone wird von Abgeordneten angeboten', 0],
        ['Ein Krieg gegen Frankreich führt die süddeutschen Staaten heran', 1],
        ['Die Regierungen schließen die Verträge über den Beitritt', 1],
        ['Die Fürsten tragen dem König von Preußen die Kaiserwürde an', 1],
      ],
      'Deshalb spricht man von einer Reichsgründung „von oben“. Der Reichstag wirkte dennoch mit und behielt ein breites Wahlrecht.',
    ),
    'weg-von-oben',
  ],
  [
    'stationen',
    'Zwischen 1860 und 1871 folgten Heeresreform, Verfassungskonflikt und Kriege dicht aufeinander. Die Liberalen mussten sich mehrfach neu positionieren.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen des Liberalismus im Verfassungskonflikt auf den Zeitstrahl.',
      axis: { min: 1856, max: 1874, step: 1, tickStep: 3 },
      events: [
        { label: 'Fortschrittspartei entsteht', year: 1861, tolerance: 0 },
        { label: 'Bismarck wird Ministerpräsident', year: 1862, tolerance: 0 },
        { label: 'Indemnitätsgesetz', year: 1866, tolerance: 0 },
        { label: 'Nationalliberales Programm', year: 1867, tolerance: 0 },
        { label: 'Reichsgründung', year: 1871, tolerance: 0 },
      ],
      solution: '1861, 1862, 1866, 1867, 1871',
      explanation: 'Die Fortschrittspartei war 1861 aus dem Liberalismus hervorgegangen. 1866/67 spaltete sich die Bewegung an der Haltung zu Bismarck.',
    }),
  ],
  [
    'kette',
    'Der Verfassungskonflikt begann mit einer Heeresreform und endete erst nach dem Krieg von 1866. Seine Stufen hingen voneinander ab.',
    cause(
      'Preußischer Verfassungskonflikt 1862 bis 1867: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Abgeordneten lehnen 1862 die Mittel für die Heeresreform ab', 'Der König beruft Bismarck an die Spitze der Regierung'],
        ['Bismarck beruft sich auf eine Lücke in der Verfassung', 'Die Regierung gibt ohne beschlossenen Haushalt Geld aus'],
        ['Preußen siegt 1866 bei Königgrätz', 'Teile der Liberalen suchen die Verständigung'],
        ['Die Indemnitätsvorlage wird zur Abstimmung gestellt', 'Die liberale Bewegung zerfällt in zwei Lager'],
      ],
      'Der militärische Erfolg veränderte die Bewertung: Was vorher als Verfassungsbruch galt, erschien manchen nun als Preis der Einheit.',
    ),
  ],
  [
    'kriegsroute',
    'Die Einigung wurde durch drei Kriege innerhalb weniger Jahre vorbereitet. Ihre Schauplätze liegen weit auseinander, in Schleswig, in Böhmen und in Frankreich.',
    map({
      mode: 'route',
      map: 'mitteleuropa',
      question: 'Verbinde die Schlachtorte in der Reihenfolge der drei Einigungskriege.',
      places: [
        { id: 'sedan', name: 'Sedan', lon: 4.94, lat: 49.7 },
        { id: 'koeniggraetz', name: 'Königgrätz', lon: 15.83, lat: 50.21 },
        { id: 'dueppel', name: 'Düppel', lon: 9.76, lat: 54.91 },
      ],
      route: ['dueppel', 'koeniggraetz', 'sedan'],
      solution: 'Düppel (1864), Königgrätz (1866), Sedan (1870)',
      explanation: 'Jeder Sieg veränderte die Kräfteverhältnisse. 1848/49 hatte die Nationalversammlung weder Armee noch Außenpolitik, die solche Schritte hätte tragen können.',
    }),
  ],
  [
    'planung',
    'Ob Bismarck die drei Kriege von Anfang an geplant hat, ist umstritten. Er selbst schrieb in seinen Erinnerungen als Rückblickender über seine Politik.',
    mc(
      'Ein Historiker sagt: „Bismarck nutzte Gelegenheiten, ohne alle vorauszuplanen.“ Welcher Befund spricht am ehesten dafür?',
      'Lage und Bündnisse änderten sich, und er reagierte mehrfach mit neuen Lösungen.',
      [
        'Seine späteren Erinnerungen stellen die Politik als von Beginn an folgerichtig dar.',
        'Er wurde erst 1862 Ministerpräsident und war vorher Gesandter Preußens gewesen.',
        'Die Kriege endeten alle mit einem für Preußen vorteilhaften Friedensschluss.',
      ],
      'Spätere Darstellungen neigen zur Ordnung im Nachhinein. Zeitnahe Entscheidungen unter wechselnden Umständen sagen mehr über Spielräume aus.',
    ),
  ],
  [
    'rangfrage',
    'Die Spaltung der Liberalen 1866/67 wird mit der Formel „Einheit vor Freiheit“ beschrieben. Ein Urteil darüber braucht einen Maßstab.',
    match(
      'Streit der Liberalen um Einheit und Freiheit nach 1866: Ordne jedem Maßstab die passende Begründung zu.',
      [
        ['Verfassungstreue', 'Ein nachträgliches Ja billigt das Regieren ohne Haushalt'],
        ['Gestaltungsmacht', 'Wer mitregiert, kann Gesetze und Institutionen prägen'],
        ['Nationale Einheit', 'Der Nationalstaat ist Voraussetzung für weitere Reformen'],
        ['Langzeitfolgen', 'Macht ohne Kontrolle gewöhnt an das Regieren von oben'],
      ],
      'Der Sieg beweist allein schon, dass der Weg rechtmäßig war',
      'Jeder Maßstab führt zu anderen Gewichtungen. Erfolg allein beantwortet die Frage nach Recht und Folgen nicht.',
    ),
  ],
  [
    'urteil-einheit',
    'Die Zusammenarbeit der Nationalliberalen mit Bismarck wurde schon damals verschieden beurteilt. Das Gründungsprogramm nennt selbst offene Mängel und Ziele.',
    mc(
      'Urteil: „Die Nationalliberalen haben 1867 ihre Grundsätze verraten.“ Welche Antwort prüft es am sorgfältigsten?',
      'Sie misst an erklärten Zielen: Die Partei hielt Freiheit fest, machte aber Zugeständnisse.',
      [
        'Sie bestätigt es, weil jede Zusammenarbeit mit der Regierung Verrat ist.',
        'Sie verwirft es, weil der Erfolg der Einigung jedes Mittel rechtfertigt.',
        'Sie bestätigt es, weil die Partei nie mehr Reformen verlangt hat.',
      ],
      'Ein faires Urteil vergleicht Versprechen und Handeln und benennt, woran es misst. Die Partei forderte weiter Ausbau der Verfassung.',
    ),
  ],
  [
    'lehren-1848',
    'Viele, die 1866 über Bismarck stritten, hatten die Revolution von 1848 selbst erlebt. Deren Ausgang prägte ihre Erwartungen.',
    multi(
      'Welche Erfahrungen von 1848/49 konnten Liberale 1866 zur Zusammenarbeit mit Bismarck bewegen? Wähle alle zutreffenden.',
      [
        'Ohne Heer und Verwaltung blieben Parlamentsbeschlüsse wirkungslos',
        'Ohne Preußens Zustimmung war die Reichsverfassung gescheitert',
        'Eine reine Opposition hatte den Nationalstaat nicht herbeiführen können',
      ],
      [
        'Das allgemeine Männerwahlrecht hatte sich 1848 als unmöglich erwiesen',
        'Frankreich hatte 1849 die deutsche Verfassung militärisch beseitigt',
      ],
      'Aus Sicht vieler Liberaler zeigte sich: Ohne die preußische Macht kein Nationalstaat. Das erklärt ihr Handeln, ohne es zu bewerten.',
    ),
    'lehren',
  ],
  [
    'vergleich-wahlrecht',
    'Das Volkshaus der Paulskirche sollte nach allgemeinem, gleichem Männerwahlrecht gewählt werden. Der Norddeutsche Bund führte 1867 ein ebenfalls weites Wahlrecht für den Reichstag ein.',
    mc(
      '1849 wie 1867 sah man ein weites Männerwahlrecht vor. Was zeigt das für den Vergleich der Wege zur Einheit?',
      'Auch die Einigung von oben übernahm ein Element der Bewegung von 1848.',
      [
        'Der Weg von oben war in jeder Hinsicht demokratischer als der von 1848.',
        'Bismarck wollte 1867 die Verfassung der Paulskirche vollständig wiederherstellen.',
        'Die Liberalen hatten das weite Wahlrecht 1848 noch grundsätzlich abgelehnt.',
      ],
      'Bismarck erhoffte sich von breiten Schichten auch Stimmen gegen die liberale Opposition. Das Wahlrecht allein sagt wenig über die Macht des Parlaments.',
    ),
    'wahlrecht-weg',
  ],
  [
    'kritik-lager',
    'Die Gegner der Indemnität gründeten ihre Kritik auf das Budgetrecht: Der Landtag sollte über Einnahmen und Ausgaben entscheiden. Die Befürworter sahen in der Vorlage dagegen ein Friedensangebot.',
    classify(
      '1866 bat Bismarcks Regierung den Landtag nachträglich um Indemnität. Gehört das Argument eher zu Befürwortern oder Gegnern dieser Vorlage?',
      ['dafür', 'dagegen'],
      [
        ['Die Regierung hat ihr Fehlverhalten eingestanden, nun kann man aufbauen', 0],
        ['Die Einheit ist in greifbarer Nähe und verlangt Mitarbeit', 0],
        ['Nachträgliches Billigen lädt zur Wiederholung ein', 1],
        ['Das Budgetrecht darf nicht gegen militärische Erfolge getauscht werden', 1],
      ],
      'Beide Lager beriefen sich auf liberale Ziele. Sie gewichteten Rechtsprinzip und Handlungschance verschieden.',
    ),
    'spaltung',
  ],
  [
    'bismarck-quelle',
    'Die Rede Bismarcks liegt als Bericht über die Kommissionssitzung vor, nicht als von ihm autorisierter Text. Sie nennt auch die Lehre, die er aus 1848/49 zog.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle deutet 1848/49 als Irrtum über das Mittel der Politik?',
      source: original('Otto von Bismarck', 'Rede in der Budgetkommission (Bericht, Auszug)', 1862, 'Sitzung vom 30. September 1862'),
      statement: 'Die Fragen der Zeit werden nicht im Parlament entschieden.',
      segments: [
        { text: 'Preußen muß seine Kraft zusammenfassen und zusammenhalten auf den günstigen Augenblick, der schon einige Male verpaßt ist;' },
        { text: 'nicht durch Reden und Majoritätsbeschlüsse werden die großen Fragen der Zeit entschieden – das ist der große Fehler von 1848 und 1849 gewesen –', evidence: true },
        { text: 'sondern durch Eisen und Blut.', evidence: true },
        { text: 'Die vorjährige Bewilligung sei erfolgt; aus welchen Gründen, sei gleichgültig; […]' },
      ],
      solution: 'Reden und Mehrheiten entscheiden nicht; 1848/49 habe darin geirrt',
      explanation: 'Der Bericht wechselt zwischen direkter und indirekter Rede. Wortgenau ist er nicht in jeder Passage, der Gedanke ist aber klar erkennbar.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// A1.7  Strukturen der Reichsverfassung von 1871
// ---------------------------------------------------------------------------
const STRUKTUREN = topic('strukturen', 'Verfassung des Deutschen Reiches 1871', [
  [
    'gesetzgebung-vergleich',
    'Beide Verfassungen regelten, wer ein Gesetz verhindern konnte. Die Antworten von 1849 und 1871 unterschieden sich deutlich.',
    source({
      mode: 'text',
      question: 'Vergleiche die Verfassungen von 1849 und 1871: Wo kann sich das gewählte Parlament im Streit um ein Gesetz letztlich durchsetzen, wo ist die Zustimmung eines zweiten Organs unverzichtbar?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, § 101 (Auszug)', 1849, 'Reichs-Gesetz-Blatt 1849'),
      categories: ['Parlament siegt', 'Zustimmung nötig'],
      segments: [
        { text: 'Ist von dem Reichstage in drei sich unmittelbar folgenden ordentlichen Sitzungsperioden derselbe Beschluß unverändert gefaßt worden, so wird derselbe, auch wenn die Zustimmung der Reichsregierung nicht erfolgt, […] zum Gesetz.', category: 'Parlament siegt' },
      ],
      second: {
        source: original('Deutsches Reich', 'Reichsverfassung, Art. 2 und 5 (Auszug)', 1871, 'Reichsgesetzblatt 1871, Nr. 16'),
        segments: [
          { text: 'Innerhalb dieses Bundesgebietes übt das Reich das Recht der Gesetzgebung nach Maßgabe des Inhalts dieser Verfassung und mit der Wirkung aus, daß die Reichsgesetze den Landesgesetzen vorgehen.' },
          { text: 'Die Reichsgesetzgebung wird ausgeübt durch den Bundesrath und den Reichstag. Die Uebereinstimmung der Mehrheitsbeschlüsse beider Versammlungen ist zu einem Reichsgesetze erforderlich und ausreichend.', category: 'Zustimmung nötig' },
        ],
      },
      solution: '1849: Beschluss nach dreimal auch ohne Regierung Gesetz; 1871: Bundesrat muss zustimmen',
      explanation: 'Der Bundesrat vertrat die Regierungen der Einzelstaaten. Damit konnte 1871 kein Gesetz gegen ihre Mehrheit zustande kommen.',
    }),
    'gesetzgebung',
  ],
  [
    'preussen-veto',
    'Art. 6 wies Preußen 17 Stimmen im Bundesrat zu. Art. 78 legte eine Schwelle fest, mit der sich Verfassungsänderungen verhindern ließen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle erlaubt es dem größten Bundesstaat, mit seinen 17 Stimmen jede Verfassungsänderung zu verhindern?',
      source: original('Deutsches Reich', 'Reichsverfassung, Art. 78 (Auszug)', 1871, 'Reichsgesetzblatt 1871, Nr. 16'),
      statement: 'Eine Minderheit im Bundesrat kann Änderungen blockieren.',
      segments: [
        { text: 'Veränderungen der Verfassung erfolgen im Wege der Gesetzgebung.' },
        { text: 'Sie gelten als abgelehnt, wenn sie im Bundesrathe 14 Stimmen gegen sich haben.', evidence: true },
        { text: 'Diejenigen Vorschriften der Reichsverfassung, durch welche bestimmte Rechte einzelner Bundesstaaten in deren Verhältniß zur Gesammtheit festgestellt sind, können nur mit Zustimmung des berechtigten Bundesstaates abgeändert werden.' },
      ],
      solution: 'Ab 14 Gegenstimmen ist die Änderung abgelehnt',
      explanation: 'Auch andere Staaten konnten sich zusammentun. Preußen allein konnte jedoch jede Änderung stoppen.',
    }),
    'preussen',
  ],
  [
    'krieg',
    'Die Verfassung bestimmte, wer das Reich nach außen vertritt und unter welchen Bedingungen Krieg erklärt werden darf. Art. 11 nennt dabei mehrere Zuständigkeiten.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle bindet eine Kriegserklärung an ein weiteres Organ, und wann entfällt die Bindung?',
      source: original('Deutsches Reich', 'Reichsverfassung, Art. 11 (Auszug)', 1871, 'Reichsgesetzblatt 1871, Nr. 16'),
      statement: 'Ohne Zustimmung der Staatenvertretung kein Angriffskrieg.',
      segments: [
        { text: 'Der Kaiser hat das Reich völkerrechtlich zu vertreten, im Namen des Reichs Krieg zu erklären und Frieden zu schließen,' },
        { text: 'Zur Erklärung des Krieges im Namen des Reichs ist die Zustimmung des Bundesrathes erforderlich,', evidence: true },
        { text: 'es sei denn, daß ein Angriff auf das Bundesgebiet oder dessen Küsten erfolgt.', evidence: true },
        { text: 'Insoweit die Verträge mit fremden Staaten sich auf solche Gegenstände beziehen, welche nach Artikel 4. in den Bereich der Reichsgesetzgebung gehören, […]' },
      ],
      solution: 'Zustimmung des Bundesrates nötig, außer bei einem Angriff',
      explanation: 'Der Reichstag wurde bei der Kriegserklärung nicht genannt. Über Geld und Gesetze hatte er aber Einfluss.',
    }),
  ],
  [
    'gegenzeichnung',
    'Die Verfassung von 1871 verteilte die Macht auf Kaiser, Bundesrat und Reichstag. Anordnungen des Kaisers brauchten zusätzlich die Unterschrift des Reichskanzlers.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Reichsverfassung 1871',
        year: '1871',
        boxes: [
          { id: 'kaiser', label: 'Kaiser', row: 0, col: 1 },
          { id: 'kanzler', label: 'Reichs-|kanzler', row: 1, col: 0 },
          { id: 'bundesrat', label: 'Bundesrat', row: 1, col: 2 },
          { id: 'reichstag', label: 'Reichstag', row: 2, col: 1 },
          { id: 'maenner', label: 'Männer|ab 25', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'kaiser', to: 'kanzler', kind: 'ernennt', missing: true },
          { from: 'bundesrat', to: 'reichstag', kind: 'loest', missing: true },
          { from: 'maenner', to: 'reichstag', kind: 'waehlt', missing: true },
        ],
      },
      kinds: ['ernennt', 'loest', 'waehlt', 'kontrolliert'],
      question: 'Reichsverfassung von 1871: Ergänze die Verbindungen für Kanzleramt, Auflösung des Reichstags (mit Zustimmung des Kaisers) und Wahl.',
      solution: 'Kaiser ernennt den Kanzler; Bundesrat löst den Reichstag auf; Männer ab 25 wählen den Reichstag',
      explanation: 'Ein Misstrauensvotum gegen den Kanzler sah die Verfassung nicht vor. Seine Stellung hing am Vertrauen des Kaisers.',
    }),
    'kanzler',
  ],
  [
    'merkmale',
    'Die Verfassung verband Elemente, die auf Mitbestimmung zielten, mit starken Rechten der Regierungen und des Monarchen. Zeitgenossen nannten das eine konstitutionelle Monarchie.',
    classify(
      'Reichsverfassung von 1871: Stärkt die Bestimmung eher die Mitbestimmung oder die obrigkeitliche Führung?',
      ['Mitbestimmung', 'Obrigkeit'],
      [
        ['Der Reichstag wird in allgemeinen, direkten und geheimen Wahlen gewählt', 0],
        ['Gesetze brauchen die Zustimmung des Reichstags', 0],
        ['Abgeordnete sind nicht an Aufträge gebunden und geschützt', 0],
        ['Der Kanzler wird allein vom Kaiser ernannt', 1],
        ['Preußen kann Verfassungsänderungen blockieren', 1],
        ['Die Kriegserklärung steht beim Kaiser mit dem Bundesrat', 1],
      ],
      'Beide Seiten gehörten zum selben System. Das erklärt, warum die Einordnung in der Forschung umstritten ist.',
    ),
  ],
  [
    'organe-aufgaben',
    'Die Verfassung verteilte Zuständigkeiten auf Kaiser, Bundesrat, Reichstag und Kanzler. Der Kaisertitel stand dem König von Preußen zu.',
    match(
      'Ordne jedem Organ seine Aufgabe nach der Reichsverfassung von 1871 zu.',
      [
        ['Kaiser', 'Beruft und schließt Bundesrat und Reichstag'],
        ['Bundesrat', 'Vertritt die Mitgliedstaaten bei der Gesetzgebung'],
        ['Reichstag', 'Schlägt Gesetze vor und leitet Petitionen weiter'],
        ['Reichskanzler', 'Führt den Vorsitz im Bundesrat'],
      ],
      'Wählt den Kaiser auf Lebenszeit',
      'Art. 12, 5, 23 und 15 regeln diese Aufgaben. Die Kaiserwürde war an die preußische Krone gebunden.',
    ),
  ],
  [
    'reichstag-rechte',
    'Der Reichstag war mehr als ein Beratungsgremium, aber weniger als ein Parlament, das die Regierung bildet. Seine Rechte stehen verstreut in mehreren Artikeln.',
    multi(
      'Welche Rechte hatte der Reichstag nach der Reichsverfassung von 1871? Wähle alle zutreffenden.',
      [
        'Gesetze im Rahmen der Reichszuständigkeit vorschlagen',
        'Mitbeschließen, ohne sein Ja kein Reichsgesetz',
        'Eingegangene Petitionen an den Bundesrat weiterleiten',
      ],
      [
        'Den Reichskanzler durch ein Misstrauensvotum stürzen',
        'Den Kaiser wählen und im Amt bestätigen',
        'Sich selbst vor Ablauf der Wahlperiode auflösen',
      ],
      'Art. 5 und 23 nennen diese Rechte. Die Regierungsbildung blieb dem Parlament verschlossen.',
    ),
    'reichstag',
  ],
  [
    'auflösung',
    'Die Legislaturperiode dauerte zunächst drei Jahre. Art. 24 regelte, wie der Reichstag vorzeitig aufgelöst werden konnte.',
    mc(
      'Nach der Verfassung von 1871 konnte der Bundesrat mit Zustimmung des Kaisers den Reichstag auflösen. Warum gilt das als Druckmittel?',
      'Die Regierungsseite konnte bei Widerstand Neuwahlen ansetzen und auf andere Mehrheiten hoffen.',
      [
        'Der Kaiser durfte nach der Auflösung auf Dauer ohne Reichstag regieren.',
        'Nach einer Auflösung entschied allein der Kanzler über die neuen Abgeordneten.',
        'Die Auflösung beendete zugleich das Wahlrecht der Männer für die folgende Zeit.',
      ],
      'Neuwahlen mussten binnen 60 Tagen stattfinden. Bismarck nutzte dieses Mittel, um Mehrheiten zu verändern.',
    ),
    'reichstag',
  ],
  [
    'forschung-regime',
    'Die Einordnung des Kaiserreichs ist umstritten: Obrigkeitsstaat, konstitutionelle Monarchie oder ein System auf dem Weg zur Parlamentarisierung. Die Antworten hängen davon ab, ob man Normen oder Praxis untersucht.',
    match(
      'Wie ist das Kaiserreich von 1871 einzuordnen? Ordne jeder Deutung ihr Argument zu.',
      [
        ['Kanzlerdiktatur (Deutung der Bismarckzeit)', 'Die Führung lag weitgehend beim Kanzler'],
        ['Manfred Rauh (1977)', 'Das Reich bewegte sich auf eine Parlamentsherrschaft zu'],
        ['Margaret Anderson (2000)', 'Die Wahlpraxis übte demokratisches Verhalten ein'],
        ['Obrigkeitsstaat', 'Heer und Bürokratie blieben der Kontrolle entzogen'],
      ],
      'Der Reichstag bestimmte seit 1871 die Regierung allein',
      'Die Perspektiven messen Unterschiedliches: Verfassungsnormen, Praxis und langfristigen Wandel.',
    ),
    'forschung',
  ],
  [
    'praxis-befund',
    'Die Verfassung von 1871 blieb bis 1918 im Kern bestehen. Die politische Praxis veränderte sich aber: Parteien, Vereine und Wahlkämpfe gewannen an Gewicht.',
    classify(
      'Kaiserreich 1871 bis 1918: Stützt der Befund eher die Obrigkeitsstaat- oder die Parlamentarisierungsdeutung?',
      ['Obrigkeit', 'Parlamentarisierung'],
      [
        ['Die Regierung bleibt formal nicht vom Reichstag abhängig', 0],
        ['Das Heer steht unter dem Befehl der Krone', 0],
        ['Ohne Mehrheit im Reichstag kommt kaum ein Gesetz durch', 1],
        ['Parteien werden vor Gesetzen immer häufiger gefragt', 1],
      ],
      'Erst im Oktober 1918 wurde die Regierung vom Vertrauen des Reichstags abhängig gemacht.',
    ),
    'forschung',
  ],
  [
    'oktober',
    'Gegen Ende des Ersten Weltkriegs wurde die Verfassung umgestaltet. Die Reform betraf vor allem das Verhältnis zwischen Regierung, Parlament und Monarch.',
    mc(
      'Was veränderte die Verfassungsreform vom Oktober 1918 gegenüber 1871?',
      'Die Regierung wurde vom Vertrauen des Reichstags abhängig gemacht.',
      [
        'Der Kaiser wurde fortan vom Reichstag für vier Jahre gewählt.',
        'Der Bundesrat erhielt ein endgültiges Veto gegen jede Wahl.',
        'Die Männer verloren das gleiche Wahlrecht zum Reichstag.',
      ],
      'Damit wurde aus der konstitutionellen eine parlamentarische Monarchie, allerdings erst kurz vor der Revolution.',
    ),
  ],
  [
    'stufen',
    'Vom Norddeutschen Bund über die Reichsgründung bis zur Reform von 1918 verschoben sich die Gewichte mehrfach. Nicht jede Verschiebung änderte den Verfassungstext.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der deutschen Verfassungsentwicklung vom Norddeutschen Bund bis 1918 auf den Zeitstrahl.',
      axis: { min: 1860, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Norddeutscher Bund', year: 1867, tolerance: 1 },
        { label: 'Reichsverfassung', year: 1871, tolerance: 1 },
        { label: 'Bismarck wird entlassen', year: 1890, tolerance: 2 },
        { label: 'Parlamentarisierung', year: 1918, tolerance: 1 },
      ],
      solution: '1867, 1871, 1890, 1918',
      explanation: 'Die Verfassung von 1871 übernahm viel vom Norddeutschen Bund. Bismarcks Entlassung änderte die Praxis, nicht den Text.',
    }),
  ],
  [
    'bundesstaat',
    'Das Reich war ein Bund von Fürsten und Freien Städten. Die Staaten behielten eigene Regierungen, Verfassungen und Wahlrechte.',
    mc(
      'Weshalb ließ sich das Reich nicht allein als Nationalstaat „des Volkes“ beschreiben?',
      'Den Bund trugen Fürsten und Städte; der gewählte Reichstag war nur ein Teil der Ordnung.',
      [
        'Es besaß keinen Reichstag, sondern nur eine Versammlung der Fürsten.',
        'Die Einzelstaaten waren 1871 vollständig aufgelöst und neu gegliedert worden.',
        'Die Verfassung ließ den Reichstag von den Regierungen ernennen.',
      ],
      'Die Präambel nennt die Fürsten, die den Bund schließen. Der gewählte Reichstag brachte dennoch eine nationale Vertretung hinzu.',
    ),
  ],
  [
    'preussen-macht',
    'Preußen stellte das größte Gebiet und den größten Teil der Bevölkerung. Seine Stellung beruhte auf mehreren Regelungen zugleich.',
    multi(
      'Welche Regelungen der Reichsverfassung von 1871 sicherten Preußens Vormacht? Wähle alle zutreffenden.',
      [
        'Der König von Preußen führt den Titel Deutscher Kaiser',
        'Die 17 Bundesratsstimmen genügen, um Änderungen zu verhindern',
        'Bei Streit im Bundesrat über Heer, Marine oder Verbrauchsabgaben entscheidet Preußens Stimme, wenn sie das Bestehende erhalten will',
      ],
      [
        'Preußen allein wählt alle Abgeordneten des Reichstags',
        'Die übrigen Staaten hatten keine eigenen Regierungen mehr',
      ],
      'Art. 11, 78 und 5 zeigen, dass die Vormacht in mehreren Bausteinen verankert war.',
    ),
    'preussen',
  ],
  [
    'mandat',
    'Art. 29 erklärte die Mitglieder des Reichstags zu Vertretern des ganzen Volkes. Andere Ordnungen binden Vertreter an Weisungen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle schließt ein gebundenes Mandat der Abgeordneten aus?',
      source: original('Deutsches Reich', 'Reichsverfassung, Art. 29 und 30 (Auszug)', 1871, 'Reichsgesetzblatt 1871, Nr. 16'),
      statement: 'Abgeordnete entscheiden frei und sind ihren Wählern nicht weisungsgebunden.',
      segments: [
        { text: 'Die Mitglieder des Reichstages sind Vertreter des gesammten Volkes' },
        { text: 'und an Aufträge und Instruktionen nicht gebunden.', evidence: true },
        { text: 'Kein Mitglied des Reichstages darf zu irgend einer Zeit wegen seiner Abstimmung […] gerichtlich oder disziplinarisch verfolgt […] werden.' },
      ],
      solution: 'Nicht an Aufträge und Instruktionen gebunden',
      explanation: 'Das freie Mandat gehört zum Repräsentativprinzip. Der zweite Satz schützt zusätzlich die Freiheit der Rede.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Ordnungen: Monarchie, Republik, Räte, Diktatur
// ---------------------------------------------------------------------------
const ORDNUNGEN = topic('ordnungen', 'Staatsform', [
  [
    'notverordnung',
    'Die Weimarer Verfassung gab dem Reichspräsidenten für Krisen besondere Befugnisse und nannte zugleich Gegenrechte des Parlaments. Ob diese genügten, ist eine Frage nach der Reichweite der Kontrolle.',
    source({
      mode: 'text',
      question: 'Artikel 48 der Weimarer Verfassung regelt Notmaßnahmen: Welche Sätze erweitern die Macht des Reichspräsidenten, welche binden sie an den Reichstag?',
      source: original('Deutsches Reich', 'Weimarer Reichsverfassung, Art. 48 (Auszug)', 1919, 'Reichsgesetzblatt 1919'),
      categories: ['Macht', 'Kontrolle'],
      segments: [
        { text: 'Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die zur Wiederherstellung der öffentlichen Sicherheit und Ordnung nötigen Maßnahmen treffen, […]', category: 'Macht' },
        { text: 'Zu diesem Zwecke darf er vorübergehend die in den Artikeln 114, 115, 117, 118, 123, 124 und 153 festgesetzten Grundrechte ganz oder zum Teil außer Kraft setzen.', category: 'Macht' },
        { text: 'Von allen gemäß Abs. 1 oder Abs. 2 dieses Artikels getroffenen Maßnahmen hat der Reichspräsident unverzüglich dem Reichstag Kenntnis zu geben.', category: 'Kontrolle' },
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.', category: 'Kontrolle' },
      ],
      solution: 'Macht: Maßnahmen und Aussetzen von Grundrechten; Kontrolle: Unterrichtung und Aufhebung auf Verlangen',
      explanation: 'Die Kontrolle stand im Text, war aber zu umgehen: Nach Artikel 25 konnte der Präsident den Reichstag auflösen, der die Aufhebung verlangte. Im Juli 1930 geschah das.',
    }),
    'notrecht',
  ],
  [
    'weber-quelle',
    'Der Soziologe Max Weber unterschied Arten, wie Herrschaft als berechtigt gelten kann. Er beschrieb gedachte Reintypen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen begründen Gehorsam mit der Person eines außergewöhnlichen Führers?',
      source: original('Max Weber', 'Wirtschaft und Gesellschaft, Drei reine Typen (Auszug)', 1922, 'Tübingen 1922'),
      statement: 'Herrschaft kann sich auf persönliche Ausstrahlung stützen.',
      segments: [
        { text: 'Es gibt drei reine Typen legitimer Herrschaft.' },
        { text: 'rationalen Charakters: auf dem Glauben an die Legalität gesatzter Ordnungen […] (legale Herrschaft),' },
        { text: 'oder 2. traditionalen Charakters: auf dem Alltagsglauben an die Heiligkeit von jeher geltender Traditionen […] (traditionale Herrschaft),' },
        { text: 'charismatischen Charakters: auf der außeralltäglichen Hingabe an die Heiligkeit oder die Heldenkraft oder die Vorbildlichkeit einer Person […]', evidence: true },
      ],
      solution: 'Hingabe an Heiligkeit, Heldenkraft oder Vorbildlichkeit einer Person',
      explanation: 'Die Typen sind Werkzeuge des Vergleichs. Reale Herrschaft mischt sie meist.',
    }),
    'weber',
  ],
  [
    'weber-typen',
    'Max Weber nahm an, dass charismatische Herrschaft nicht in reiner Form von Dauer ist. Mit dem Alltag nimmt sie Züge der beiden anderen Typen an, er sprach von Veralltäglichung.',
    classify(
      'Nach Weber „veralltäglicht“ sich die Herrschaft eines außergewöhnlichen Führers. Weist der Fall zur legalen oder zur traditionalen Herrschaft, oder bleibt er charismatisch?',
      ['legal', 'traditional', 'charismatisch'],
      [
        ['Eine Wahlordnung mit festen Amtsrechten regelt nun die Nachfolge', 0],
        ['Aus dem Gefolge wird eine Behörde mit Zuständigkeiten und Regeln', 0],
        ['Das Amt geht an den Sohn, weil die Familie als berufen gilt', 1],
        ['Die Worte des Gründers werden als alter Brauch befolgt', 1],
        ['Der Führer verlangt Gehorsam, weil er selbst Siege verheißt', 2],
        ['Bleiben Erfolge aus, verliert die Person ihre Gefolgschaft', 2],
      ],
      'Die Typen beschreiben Richtungen eines Wandels. Ein wirklicher Fall kann mehrere Züge zugleich tragen.',
    ),
  ],
  [
    'idealtyp',
    'Weber nannte seine Typen „rein“. Er entwickelte sie als Werkzeug, um Formen der Herrschaft in der Geschichte zu vergleichen.',
    mc(
      'Max Weber beschrieb „reine“ Typen der Herrschaft. Was folgt, wenn man wirkliche Ordnungen an solchen Idealtypen untersucht?',
      'Abweichungen sind kein Fehler der Ordnung, sondern zeigen, was zu erklären bleibt.',
      [
        'Jeder Staat muss genau einem Typ zugeordnet und so bewertet werden.',
        'Der Typ, der am besten passt, ist zugleich der moralisch beste.',
        'Wo ein Merkmal abweicht, taugt der Vergleich überhaupt nicht.',
      ],
      'Ein Idealtyp ist ein Messinstrument und kein Werturteil. Er hebt bestimmte Züge hervor und macht Unterschiede sichtbar.',
    ),
  ],
  [
    'ermaechtigung',
    'Das Gesetz vom März 1933 wird meist Ermächtigungsgesetz genannt. Die Verfassung von Weimar hatte diese Aufgabe dem Reichstag zugewiesen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle hebt die Trennung zwischen Regierung und Gesetzgebung auf?',
      source: original('Deutsches Reich', 'Gesetz zur Behebung der Not von Volk und Reich, Art. 1 (Auszug)', 1933, 'Reichsgesetzblatt 1933, Teil I'),
      statement: 'Die Regierung wird selbst zum Gesetzgeber.',
      segments: [
        { text: 'Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren' },
        { text: 'auch durch die Reichsregierung beschlossen werden.', evidence: true },
      ],
      solution: 'Die Reichsregierung darf selbst Gesetze beschließen',
      explanation: 'Zusammen mit dem Terror gegen Gegner wurde so eine Diktatur möglich. Die Form eines Gesetzes sagt nichts über die Rechtsstaatlichkeit aus.',
    }),
    'diktatur',
  ],
  [
    'kommune',
    'Karl Marx beschrieb 1871 die Pariser Kommune als Modell einer Ordnung der Arbeitenden. Spätere Räte beriefen sich auf solche Ideen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen sichern, dass Gewählte ständig an ihre Wähler gebunden bleiben?',
      source: original('Karl Marx', 'Der Bürgerkrieg in Frankreich (Auszug)', 1871, 'deutsche Ausgabe Berlin 1891, Abschnitt III'),
      statement: 'Gewählte sollen jederzeit abberufen werden können.',
      segments: [
        { text: 'Die Kommune sollte nicht eine parlamentarische, sondern eine arbeitende Körperschaft sein, vollziehend und gesetzgebend zu gleicher Zeit.' },
        { text: 'Die Kommune bildete sich aus den […] gewählten Stadträten. Sie waren verantwortlich und jederzeit absetzbar.', evidence: true },
        { text: '[…] die Abgeordneten sollten jederzeit absetzbar und an die bestimmten Instruktionen ihrer Wähler gebunden sein.', evidence: true },
      ],
      solution: 'Jederzeit absetzbar und an Instruktionen gebunden',
      explanation: 'Abberufbarkeit und gebundenes Mandat stehen im Gegensatz zum freien Mandat eines Parlaments. Die Verbindung von Vollziehung und Gesetzgebung hebt die Gewaltenteilung auf.',
    }),
  ],
  [
    'vergleich-raete',
    'Die Weimarer Nationalversammlung entschied sich 1919 gegen ein Rätesystem und für ein gewähltes Parlament. Der Rätekongress hatte im Dezember 1918 bereits für Wahlen gestimmt.',
    source({
      mode: 'text',
      question: 'Vergleiche Kommune-Modell und Art. 21 der Weimarer Verfassung: Wo sind Abgeordnete an Weisungen gebunden, wo frei?',
      source: original('Karl Marx', 'Der Bürgerkrieg in Frankreich (Auszug)', 1871, 'deutsche Ausgabe Berlin 1891, Abschnitt III'),
      categories: ['gebunden', 'frei'],
      segments: [
        { text: '[…] die Abgeordneten sollten jederzeit absetzbar und an die bestimmten Instruktionen ihrer Wähler gebunden sein.', category: 'gebunden' },
        { text: 'Die wenigen, aber wichtigen Funktionen, welche dann noch für eine Zentralregierung übrigblieben, […]' },
      ],
      second: {
        source: original('Deutsches Reich', 'Weimarer Reichsverfassung, Art. 21', 1919, 'Reichsgesetzblatt 1919'),
        segments: [
          { text: 'Die Abgeordneten sind Vertreter des ganzen Volkes.' },
          { text: 'Sie sind nur ihrem Gewissen unterworfen und an Aufträge nicht gebunden.', category: 'frei' },
        ],
      },
      solution: 'Kommune: an Instruktionen gebunden; Weimar: nur dem Gewissen unterworfen',
      explanation: 'Das gebundene Mandat soll Herrschaft nah an der Basis halten, das freie Mandat erlaubt Beratung und Kompromiss.',
    }),
    'raete',
  ],
  [
    'anspruch',
    'Viele Ordnungen berufen sich auf das Volk. Ein Urteil darüber braucht Befunde zur Praxis, nicht nur Sätze, mit denen sich eine Ordnung selbst beschreibt.',
    classify(
      'Maßstab „Herrschaft durch das Volk“: Belegt die Aussage nur den Anspruch einer Ordnung, oder ist sie ein Befund über ihre Praxis?',
      ['nur Anspruch', 'Praxisbefund'],
      [
        ['DDR-Verfassung 1949: „Alle Staatsgewalt geht vom Volke aus.“', 0],
        ['Die sowjetische Verfassung von 1936 verspricht Redefreiheit', 0],
        ['Die Führung der SED erklärt die DDR zum Staat der Werktätigen', 0],
        ['1989 zählen Beobachter mehr Nein-Stimmen, als amtlich gemeldet', 1],
        ['1928 führt eine Wahl zum Wechsel der Reichsregierung', 1],
        ['1969 führt eine Bundestagswahl zu einem neuen Kanzler', 1],
      ],
      'Ein Verfassungssatz ist eine Quelle für den Anspruch. Ob er eingelöst wurde, zeigen Wahlen, Wechsel, Gerichtsurteile und Berichte aus der Praxis.',
    ),
    'gewalten',
  ],
  [
    'doppelstaat',
    'Der Jurist Ernst Fraenkel floh 1938 aus Deutschland und veröffentlichte 1941 in den USA seine Analyse der NS-Herrschaft. Er wandte sich gegen die Vorstellung, sie sei in allen Bereichen gleich willkürlich gewesen.',
    classify(
      'Fraenkels „Doppelstaat“: Im Normenstaat gelten Gesetze weiter, im Maßnahmenstaat handelt die Führung ohne rechtliche Schranken. Wohin gehört das Beispiel aus der NS-Zeit?',
      ['Normenstaat', 'Maßnahmenstaat'],
      [
        ['Ein Gericht entscheidet über einen Kaufvertrag nach dem Gesetzbuch', 0],
        ['Ein Finanzamt berechnet die Steuer eines Betriebs nach Vorschrift', 0],
        ['Ein Patentamt prüft eine Erfindung nach den bisherigen Regeln', 0],
        ['Die Gestapo verhängt „Schutzhaft“ ohne Richter und Anklage', 1],
        ['Nach einem Freispruch bringt die Polizei den Mann ins Lager', 1],
        ['Eine Zeitung wird ohne jedes Verfahren auf Dauer verboten', 1],
      ],
      'Beide Bereiche bestanden nebeneinander. Fraenkel betonte, dass die Instanzen des Maßnahmenstaates den Normenstaat immer weiter zurückdrängten.',
    ),
  ],
  [
    'aristoteles',
    'Aristoteles ordnete Verfassungen im 4. Jahrhundert vor Christus nach Zahl der Herrschenden und nach deren Ziel: dem Gemeinwohl oder dem eigenen Vorteil. Seine Einteilung prägte die politische Theorie über Jahrhunderte.',
    match(
      'Ordne die Verfassungsform nach Aristoteles zu.',
      [
        ['Einer herrscht für das Gemeinwohl', 'Königtum'],
        ['Einer herrscht zum eigenen Vorteil', 'Tyrannis'],
        ['Wenige herrschen zum eigenen Vorteil', 'Oligarchie'],
        ['Viele herrschen für das Gemeinwohl', 'Politie'],
      ],
      'Republik der Räte',
      'Aristoteles nannte die fehlerhafte Herrschaft der Vielen Demokratie. Sein Wortgebrauch weicht vom heutigen deutlich ab.',
    ),
    'aristoteles',
  ],
  [
    'aristoteles-urteil',
    'Aristoteles nannte die Herrschaft der Vielen zum eigenen Vorteil „Demokratie“ und bewertete sie als Abweichung. Die gute Herrschaft der Vielen nannte er anders.',
    mc(
      'Aristoteles nannte eine fehlerhafte Herrschaft der Vielen „Demokratie“. Was zeigt das für den Umgang mit Begriffen?',
      'Ein Begriff muss aus seiner Zeit erklärt werden, bevor man ihn vergleicht.',
      [
        'Die Athener hatten keine Form der Herrschaft durch das Volk.',
        'Heutige Demokratien sind nach diesem Maßstab zwingend fehlerhaft.',
        'Begriffe ändern sich nie, nur die Bewertung der Herrschenden.',
      ],
      'Heute meint Demokratie auch Rechtsstaat, Schutz von Minderheiten und gleiche Rechte. Aristoteles kannte keine solchen Garantien.',
    ),
    'aristoteles',
  ],
  [
    'bewertung',
    'Jeder Maßstab beleuchtet nur eine Seite einer Ordnung. Ein Urteil wird stärker, wenn es sagt, was der gewählte Maßstab nicht erfasst.',
    match(
      'Urteile über das Kaiserreich von 1871: Ordne jeder Feststellung zu, was sie allein noch offenlässt.',
      [
        ['Männer wählen den Reichstag gleich', 'Ob die Gewählten die Regierung stürzen können'],
        ['Gerichte binden die Verwaltung', 'Wer beim Erlass der Gesetze mitreden darf'],
        ['Der Reichstag beschließt den Haushalt', 'Ob das Heer seiner Kontrolle unterliegt'],
        ['Ein Nationalstaat ist entstanden', 'Wie frei die Einzelnen in ihm leben können'],
      ],
      'Wie viele Menschen im Reich leben',
      'Wahlrecht, Rechtsschutz, Budgetrecht und Einheit sind verschiedene Befunde. Keiner ersetzt die anderen.',
    ),
    'massstab',
  ],
  [
    'kommunalwahl',
    'Am 7. Mai 1989 fanden in der DDR Kommunalwahlen statt. Die Führung meldete 98,85 Prozent Zustimmung zur Einheitsliste. Teile der Bevölkerung bezweifelten diese Zahl schon damals.',
    multi(
      'Die DDR-Führung meldete im Mai 1989 eine Zustimmung von 98,85 Prozent. Welche Befunde eignen sich, diese Zahl zu prüfen? Wähle alle zutreffenden.',
      [
        'Mitschriften von Beobachtern der Auszählung in einzelnen Wahllokalen',
        'Vergleich dieser Ergebnisse mit den amtlichen Zahlen derselben Lokale',
        'Interne Unterlagen darüber, was die Wahlleitungen nach oben meldeten',
      ],
      [
        'Der Verfassungssatz, dass die Volksvertretungen frei gewählt werden',
        'Die Erklärung der Führung, es habe keine Fälschung gegeben',
      ],
      'Beobachter stellten Abweichungen zu den amtlichen Ergebnissen fest. Ihre Befunde gelten für die beobachteten Lokale und machen die Gesamtzahl unglaubwürdig.',
    ),
  ],
  [
    'doppelstaat-urteil',
    'Im nationalsozialistischen Deutschland arbeiteten Zivilgerichte weiter, und viele alte Gesetze blieben in Kraft. Zugleich konnte die Polizei Menschen ohne Urteil einsperren.',
    mc(
      'Im NS-Staat blieben viele Verträge einklagbar, zugleich herrschte Polizeiwillkür. Was folgt für die Frage, ob er ein Rechtsstaat war?',
      'Geltende Regeln in Teilen genügen nicht, wenn die Führung sie jederzeit durchbrechen kann.',
      [
        'Er war ein Rechtsstaat, solange Gerichte die meisten privaten Streitfälle entschieden.',
        'Er kannte in keinem Bereich Recht, deshalb kann es auch keine Verträge gegeben haben.',
        'Die Frage bleibt offen, weil Recht und Willkür niemals nebeneinander bestehen können.',
      ],
      'Der Maßstab Rechtsstaat verlangt, dass auch die Staatsführung an Recht gebunden ist und dass Betroffene sich wehren können.',
    ),
    'gewalten',
  ],
  [
    'entwicklung',
    'Ordnungen wandeln sich durch Reform, Revolution oder Aushöhlung. Die Weimarer Republik endete 1933 ohne förmliche Abschaffung ihrer Verfassung.',
    cause(
      'Deutschland 1918 und 1933: Verbinde jeden Vorgang mit seiner Folge für die Staatsordnung.',
      [
        ['Der Reichstag überträgt 1933 die Gesetzgebung an die Regierung', 'Die Gewaltenteilung wird faktisch aufgehoben'],
        ['Im Oktober 1918 wird die Regierung vom Reichstag abhängig', 'Aus der Monarchie wird eine parlamentarische Ordnung'],
        ['Im November 1918 bricht die Monarchie zusammen', 'Arbeiter- und Soldatenräte übernehmen Verantwortung'],
      ],
      'Wandel verläuft nicht zwingend vom Schlechteren zum Besseren. Er kann auch Sicherungen beseitigen.',
    ),
    'wandel',
  ],
])

// ---------------------------------------------------------------------------
// Partizipation: Wahlrecht, Petition, Protest
// ---------------------------------------------------------------------------
const PARTIZIPATION = topic('partizipation', 'Wahlrecht', [
  [
    'petition',
    'Bitten und Beschwerden an die Obrigkeit sind alt. Die Paulskirchenverfassung und das Grundgesetz sichern dafür ein Recht.',
    source({
      mode: 'text',
      question: 'Vergleiche 1849 und 1949: Welche Stellen nennen, an wen man sich wenden darf, und welche erlauben das gemeinsame Vorgehen?',
      source: original('Frankfurter Nationalversammlung', 'Verfassung des Deutschen Reiches, § 159 (Auszug)', 1849, 'Reichs-Gesetz-Blatt 1849'),
      categories: ['Adressaten', 'gemeinsam'],
      segments: [
        { text: 'Jeder Deutsche hat das Recht, sich mit Bitten und Beschwerden schriftlich an die Behörden, an die Volksvertretungen und an den Reichstag zu wenden.', category: 'Adressaten' },
        { text: 'Dieses Recht kann sowohl von Einzelnen als von Corporationen und von Mehreren im Vereine ausgeübt werden; […]', category: 'gemeinsam' },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 17', 1949, 'Grundgesetz für die Bundesrepublik Deutschland'),
        segments: [
          { text: 'Jedermann hat das Recht,' },
          { text: 'sich einzeln oder in Gemeinschaft mit anderen', category: 'gemeinsam' },
          { text: 'schriftlich mit Bitten oder Beschwerden an die zuständigen Stellen und an die Volksvertretung zu wenden.', category: 'Adressaten' },
        ],
      },
      solution: '1849: Behörden, Volksvertretungen, Reichstag; 1949: zuständige Stellen und Volksvertretung; beide auch gemeinsam',
      explanation: 'Petitionen öffnen einen Weg zwischen den Wahlen. 1849 schützte der Wortlaut „jeden Deutschen“, 1949 „jedermann“.',
    }),
    'petition',
  ],
  [
    'aufruf1918',
    'Kurz nach der Revolution veröffentlichte der Rat der Volksbeauftragten im November 1918 einen Aufruf, der auch das Wahlrecht neu regelte. Er kündigte außerdem eine verfassunggebende Versammlung an.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen weiten den Kreis der Wählenden über Männer hinaus aus und senken die Altersgrenze?',
      source: original('Rat der Volksbeauftragten', 'Aufruf an das deutsche Volk (Auszug)', 1918, '12. November 1918'),
      statement: 'Frauen wählen mit, und zwar schon ab 20 Jahren.',
      segments: [
        { text: 'Alle Wahlen zu öffentlichen Körperschaften sind fortan nach dem gleichen, geheimen, direkten, allgemeinen Wahlrecht' },
        { text: 'auf Grund des proportionalen Wahlsystems' },
        { text: 'für alle mindestens 20 Jahre alten männlichen und weiblichen Personen zu vollziehen.', evidence: true },
      ],
      solution: 'Alle mindestens 20 Jahre alten männlichen und weiblichen Personen',
      explanation: 'Im Januar 1919 wählten Frauen erstmals eine Nationalversammlung. Bis dahin lag die Altersgrenze für den Reichstag bei 25 Jahren.',
    }),
    'frauen',
  ],
  [
    'versammlung',
    'Demonstrationen sind Teil politischer Teilhabe. Das Grundgesetz schützt die Versammlung und lässt für bestimmte Fälle Grenzen zu.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen des Grundgesetzes zeigen, dass man sich ohne Genehmigung versammeln darf und welche Bedingungen dabei gelten?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 8', 1949, 'Grundgesetz für die Bundesrepublik Deutschland'),
      statement: 'Friedliche Versammlungen ohne Waffen brauchen grundsätzlich keine Erlaubnis.',
      segments: [
        { text: 'Alle Deutschen haben das Recht,' },
        { text: 'sich ohne Anmeldung oder Erlaubnis', evidence: true },
        { text: 'friedlich und ohne Waffen zu versammeln.', evidence: true },
        { text: 'Für Versammlungen unter freiem Himmel kann dieses Recht durch Gesetz oder auf Grund eines Gesetzes beschränkt werden.' },
      ],
      solution: 'Ohne Anmeldung oder Erlaubnis, friedlich und ohne Waffen',
      explanation: 'Für Versammlungen unter freiem Himmel erlaubt der zweite Absatz Einschränkungen, etwa eine Anmeldepflicht.',
    }),
    'protest',
  ],
  [
    'dreiklassen-kreis',
    'In Preußen wählte man die zweite Kammer bis 1918 nach dem Dreiklassenwahlrecht. Wer mehr Steuern zahlte, kam in eine höhere Klasse.',
    pie({
      question: 'Preußen 1908: In der ersten Klasse waren rund 4 % der Wahlberechtigten, in der dritten rund 82 %, der Rest in der zweiten. Stelle die Verteilung im Kreisdiagramm dar.',
      categories: ['1. Klasse', '2. Klasse', '3. Klasse'],
      percents: [4, 14, 82],
      snapPercent: 2,
      solution: '1. Klasse 4 %, 2. Klasse 14 %, 3. Klasse 82 %',
      explanation: 'Jede Klasse bestimmte gleich viele Wahlmänner. Die wenigen Wähler der ersten Klasse hatten damit ein weit größeres Gewicht.',
    }),
    'dreiklassen',
  ],
  [
    'gewicht',
    'Beim preußischen Dreiklassenwahlrecht wählten die Urwähler zunächst Wahlmänner. Jede Klasse stellte gleich viele von ihnen.',
    mc(
      'Preußisches Dreiklassenwahlrecht: Rund 4 Prozent und rund 82 Prozent der Wähler stellen jeweils ein Drittel der Wahlmänner. Welche Aussage folgt daraus?',
      'Eine Stimme in der ersten Klasse hatte rechnerisch rund zwanzigmal so viel Gewicht.',
      [
        'Die erste Klasse wählte viermal so viele Abgeordnete wie die dritte Klasse.',
        'Die Wahlberechtigten der dritten Klasse hatten überhaupt keine Stimme.',
        'Das Stimmgewicht war gleich, weil jede Klasse gleich viele Wahlmänner stellte.',
      ],
      '82 geteilt durch 4 ergibt rund 20. Das Gewicht hing am Steueraufkommen und nicht an der Person.',
    ),
    'dreiklassen',
  ],
  [
    'osterbotschaft',
    'Im April 1917, mitten im Krieg, äußerte sich Wilhelm II. als König von Preußen zum Dreiklassenwahlrecht. Anderthalb Jahre später war die Monarchie gestürzt, und eine neue Regierung regelte die Wahl.',
    source({
      mode: 'text',
      question: 'Vergleiche Osterbotschaft (1917) und Aufruf der Volksbeauftragten (1918): Welche Sätze stellen eine Reform erst in Aussicht, welche setzen sie sofort in Kraft?',
      source: original('Wilhelm II.', 'Osterbotschaft an den Reichskanzler (Auszug)', 1917, '7. April 1917'),
      categories: ['in Aussicht', 'sofort'],
      segments: [
        { text: 'Der Gesetzentwurf wird ferner die unmittelbare und geheime Wahl der Abgeordneten vorzusehen haben.', category: 'in Aussicht' },
        { text: '[…] damit bei der Rückkehr unserer Krieger diese für die innere Gestaltung Preußens grundlegende Arbeit schnell im Wege der Gesetzgebung durchgeführt werde.', category: 'in Aussicht' },
      ],
      second: {
        source: original('Rat der Volksbeauftragten', 'Aufruf an das deutsche Volk (Auszug)', 1918, '12. November 1918'),
        segments: [
          { text: 'Alle Wahlen zu öffentlichen Körperschaften sind fortan nach dem gleichen, geheimen, direkten, allgemeinen Wahlrecht […] zu vollziehen.', category: 'sofort' },
          { text: 'Auch für die Konstituierende Versammlung, über die nähere Bestimmung noch erfolgen wird, gilt dieses Wahlrecht.', category: 'sofort' },
        ],
      },
      solution: '1917: Gesetzentwurf und Durchführung nach Kriegsende angekündigt; 1918: Wahlrecht gilt fortan',
      explanation: 'Die Zusage von 1917 blieb ein Versprechen: Das Dreiklassenwahlrecht wurde bis zum Ende der Monarchie nicht ersetzt.',
    }),
    'dreiklassen-merkmale',
  ],
  [
    'wahlkreise',
    'Die Wahlkreise des Reichstags wurden seit der Gründung nicht an die Bevölkerungsbewegung angepasst. Viele Menschen zogen in dieser Zeit in die Industrie- und Großstadtregionen.',
    mc(
      'Um 1912 wählten in Schaumburg-Lippe rund 12 000, in Teltow-Charlottenburg rund 300 000 Wähler je einen Abgeordneten. Was zeigt das für die „gleiche“ Wahl?',
      'Eine Stimme je Person garantiert kein gleiches Gewicht, wenn Wahlkreise unverändert bleiben.',
      [
        'Die Wahl war ungleich, weil Wähler in Städten nach dem Gesetz weniger Stimmen erhielten.',
        'Das Gewicht blieb überall gleich, weil jeder Wahlkreis genau einen Abgeordneten stellte.',
        'Die Zahlen betreffen allein das Dreiklassenwahlrecht und sagen über den Reichstag nichts.',
      ],
      'Formale Gleichheit und tatsächliches Stimmgewicht sind getrennt zu prüfen. Benachteiligt waren vor allem Parteien mit städtischer Wählerschaft.',
    ),
    'geheim',
  ],
  [
    'formal-real',
    'Ein Recht auf dem Papier und seine Nutzung können auseinanderfallen. Gründe sind Druck, fehlende Informationen, Armut oder Ausschlüsse.',
    classify(
      'Politische Teilhabe: Geht es um die formale Berechtigung oder um die Möglichkeit, sie zu nutzen?',
      ['formal', 'tatsächlich'],
      [
        ['Ein Gesetz setzt das Wahlalter auf 25 Jahre fest', 0],
        ['Eine Verfassung gewährt Männern das Stimmrecht', 0],
        ['Arbeitgeber drohen bei falscher Stimme mit Entlassung', 1],
        ['Die Wahl findet an einem Arbeitstag weit entfernt statt', 1],
        ['Zeitungen der Opposition werden beschlagnahmt', 1],
      ],
      'Wer Teilhabe beurteilt, sollte beides prüfen: das Recht und die Bedingungen seiner Ausübung.',
    ),
    'formal',
  ],
  [
    'stufen',
    'Das Wahlrecht wurde in Deutschland in Stufen erweitert. Neue Gruppen kamen dabei mehrfach durch Umbrüche hinzu.',
    timeline({
      mode: 'place',
      question: 'Lege die Stufen des Wahlrechts auf den Zeitstrahl.',
      axis: { min: 1840, max: 2000, step: 1, tickStep: 40 },
      events: [
        { label: 'Preußen führt drei Klassen ein', year: 1849, tolerance: 4 },
        { label: 'Reichstag: Männer ab 25', year: 1871, tolerance: 4 },
        { label: 'Frauen erhalten das Wahlrecht', year: 1918, tolerance: 4 },
        { label: 'Wahlalter sinkt auf 18', year: 1970, tolerance: 4 },
      ],
      solution: '1849, 1871, 1918, 1970',
      explanation: 'Jede Stufe verschob die Grenze der Berechtigten. Sie hob nicht alle Ungleichheiten zugleich auf.',
    }),
  ],
  [
    'ursachen',
    'Veränderungen beim Wahlrecht hatten unterschiedliche Anlässe: Revolution, Kriegsfolgen, Forderungen von Bewegungen. Manche Änderungen kamen von oben, andere wurden von unten durchgesetzt.',
    cause(
      'Wahlrecht in Deutschland 1849 bis 1970: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Monarchie bricht 1918 zusammen', 'Frauen dürfen an der Wahl zur Nationalversammlung teilnehmen'],
        ['Preußens Regierung will 1849 Ruhe nach der Revolution', 'Sie verordnet ein Wahlrecht nach Steuerklassen'],
        ['Die Paulskirche braucht 1849 Stimmen der Linken', 'Sie beschließt ein gleiches Wahlrecht für Männer'],
        ['Jüngere Menschen fordern um 1968 mehr Mitsprache', 'Das Wahlalter wird auf 18 Jahre gesenkt'],
      ],
      'Teilhabe wurde nicht einfach geschenkt. Sie hing an Kräfteverhältnissen und an Forderungen.',
    ),
  ],
  [
    'formen',
    'Teilhabe lässt sich an mehreren Stellen messen: am Kreis der Berechtigten, an der Ausübung des Rechts und an der Macht der gewählten Vertretung. Befunde zur einen Stelle belegen die anderen nicht.',
    classify(
      'Reichstag im Kaiserreich: Sagt der Befund etwas darüber, wer wählen darf, wie das Recht genutzt wird oder was die Gewählten bewirken?',
      ['Berechtigung', 'Nutzung', 'Einfluss'],
      [
        ['Wählen dürfen Männer ab 25 Jahren', 0],
        ['Frauen haben kein Stimmrecht', 0],
        ['Die Wahlbeteiligung steigt von knapp 51 auf fast 85 Prozent', 1],
        ['Parteien führen Wahlkämpfe bis in ländliche Gegenden', 1],
        ['Der Reichstag wählt den Reichskanzler nicht', 2],
        ['Ohne Zustimmung des Reichstags entsteht kein Gesetz', 2],
      ],
      'Eine steigende Beteiligung zeigt Mobilisierung. Ob die Macht des Parlaments ebenso wuchs, muss an anderen Befunden geprüft werden.',
    ),
    'formen',
  ],
  [
    'protest-beurteilen',
    'Im März 1920 brachte ein Generalstreik den Putsch um Wolfgang Kapp zum Scheitern. Im Herbst 1989 demonstrierten in Leipzig Zehntausende gegen die Herrschaft der SED.',
    mc(
      'Generalstreik gegen den Kapp-Putsch 1920 und Leipziger Demonstrationen 1989: Welcher Vergleich ist tragfähig?',
      'Beide entzogen Machthabern die Gefolgschaft; Ziel und angegriffene Ordnung sind getrennt zu prüfen.',
      [
        'Beide verteidigten eine frei gewählte Regierung und sind deshalb in gleicher Weise zu bewerten.',
        'Nur der Streik war politische Teilhabe, weil eine Demonstration niemals eine Wahl ersetzen kann.',
        'Beide lassen sich nicht vergleichen, weil sie zu verschiedenen Staaten und Jahrzehnten gehören.',
      ],
      '1920 ging es darum, eine gewählte Regierung gegen Putschisten zu halten, 1989 darum, eine Diktatur zu öffnen. Die Form des Protests allein entscheidet das Urteil nicht.',
    ),
  ],
  [
    'frauen-deutung',
    'Das Frauenwahlrecht wurde im November 1918 eingeführt. Ob man es vor allem aus dem Umbruch erklärt oder aus früheren Kämpfen, hängt davon ab, welche Befunde man gewichtet.',
    classify(
      'Frauenwahlrecht 1918: Stützt der Befund eher die Erklärung aus dem Umbruch oder die aus einer langen Bewegung?',
      ['Umbruch', 'lange Bewegung'],
      [
        ['Ein Aufruf der Revolutionsregierung führt es ein', 0],
        ['Vor 1918 fand es im Reichstag keine Mehrheit', 0],
        ['Die Neuregelung folgt Tage nach dem Sturz der Monarchie', 0],
        ['Frauen gründen schon 1902 einen Verein für ihr Stimmrecht', 1],
        ['Die SPD fordert es seit 1891 in ihrem Erfurter Programm', 1],
        ['Frauenorganisationen werben vor dem Krieg öffentlich dafür', 1],
      ],
      'Beide Erklärungen ergänzen sich: Die Forderung war lange vorbereitet, durchgesetzt wurde sie in einer Lage, in der die alten Widerstände ihre Macht verloren hatten.',
    ),
    'grundsaetze',
  ],
  [
    'anderson-these',
    'Die Historikerin Margaret Anderson untersuchte die Wahlpraxis im Kaiserreich. Sie argumentiert, dass Männer durch wiederholte Wahlen demokratisches Verhalten einübten, obwohl die Regierung nicht vom Parlament abhing.',
    multi(
      'Margaret Anderson (2000) meint: Die Reichstagswahlen übten demokratisches Verhalten ein. Welche Befunde stützen diese These unmittelbar? Wähle alle zutreffenden.',
      [
        'Die Wahlbeteiligung stieg über die Jahrzehnte stark an',
        'Parteien warben im Wahlkampf auch in ländlichen Gegenden',
        'Wähler legten Protest gegen Druck bei der Stimmabgabe ein',
      ],
      [
        'Der Kaiser ernannte und entließ den Reichskanzler',
        'Das Heer blieb dem Befehl der Krone unterstellt',
      ],
      'Die These betrifft das Verhalten der Wähler. Befunde zur Spitze des Reiches zeigen Grenzen der Ordnung, stützen die These aber nicht.',
    ),
    'reihenfolge',
  ],
  [
    'zwei-wahlrechte',
    'Im Kaiserreich galten für Reichstag und preußisches Abgeordnetenhaus verschiedene Regeln. Wer in Preußen lebte, erlebte beide.',
    mc(
      'Ein Arbeiter in Berlin um 1900 wählte zum Reichstag und zum Landtag. Was trifft zu?',
      'Beim Reichstag zählte seine Stimme gleich, beim Landtag je nach Steuerklasse.',
      [
        'Er durfte zum Reichstag wählen, zum Landtag aber gar nicht.',
        'Beide Wahlen folgten dem gleichen Wahlrecht für alle Männer.',
        'Zum Landtag wählte er geheim, zum Reichstag dagegen öffentlich.',
      ],
      'Deshalb wurde das preußische Wahlrecht heftig kritisiert. Die Sozialdemokratie forderte seine Abschaffung.',
    ),
    'zwei',
  ],
])

// ---------------------------------------------------------------------------
// Überblick: Ordnung und Partizipation 1789–1990
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ordnung-partizipation', 'Demokratisierung', [
  [
    'volk-ddr-gg',
    'Beide deutschen Staaten nach 1949 beriefen sich auf das Volk. Entscheidend ist, wie die Macht ausgeübt und kontrolliert wurde.',
    source({
      mode: 'text',
      question: 'Vergleiche beide Verfassungen von 1949: Welche Stellen nennen den Ursprung der Gewalt, welche ihre Ausübung durch Organe?',
      source: original('Deutsche Demokratische Republik', 'Verfassung, Art. 3 (Auszug)', 1949, 'Verfassung vom 7. Oktober 1949'),
      categories: ['Ursprung', 'Ausübung'],
      segments: [
        { text: 'Alle Staatsgewalt geht vom Volke aus.', category: 'Ursprung' },
        { text: 'Jeder Bürger hat das Recht und die Pflicht zur Mitgestaltung in seiner Gemeinde, seinem Kreise, seinem Lande und in der Deutschen Demokratischen Republik.' },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 20 (Auszug)', 1949, 'Grundgesetz vom 23. Mai 1949'),
        segments: [
          { text: 'Alle Staatsgewalt geht vom Volke aus.', category: 'Ursprung' },
          { text: 'Sie wird vom Volke in Wahlen und Abstimmungen und durch besondere Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung ausgeübt.', category: 'Ausübung' },
        ],
      },
      solution: 'Beide: Ursprung im Volk; nur das Grundgesetz nennt hier getrennte Organe der Ausübung',
      explanation: 'Derselbe Satz steht in beiden Texten. Wirklichkeit und Kontrolle entschieden über den Unterschied: In der DDR gab es keine freien Wahlen.',
    }),
    'volk',
  ],
  [
    'erklaerung',
    'Die Erklärung der Menschen- und Bürgerrechte von 1789 verband das Gesetz mit dem Willen aller Bürger. Sie entstand zu Beginn der Französischen Revolution.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle erlaubt neben der persönlichen auch die vertretene Mitwirkung?',
      source: translated('Nationalversammlung', 'Erklärung der Menschen- und Bürgerrechte, Art. 6', 1789, 'Original: „La loi est l’expression de la volonté générale …“'),
      statement: 'Bürger können durch Vertreter an der Gesetzgebung mitwirken.',
      segments: [
        { text: 'Das Gesetz ist der Ausdruck des allgemeinen Willens.' },
        { text: 'Alle Bürger haben das Recht, persönlich', evidence: true },
        { text: 'oder durch ihre Vertreter an seiner Gestaltung mitzuwirken.', evidence: true },
      ],
      solution: 'Persönlich oder durch Vertreter',
      explanation: 'Die Rechte galten jedoch nicht für alle gleich: Frauen waren ausgeschlossen, und das Wahlrecht von 1791 verlangte Steuerleistung.',
    }),
    'repraesentation',
  ],
  [
    'weimar-wahl',
    'Die Weimarer Verfassung schrieb Wahlgrundsätze für den Reichstag fest. Sie entstand nach Revolution und Kriegsniederlage.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zeigen, dass Frauen wählen und jede Stimme geschützt abgegeben wird?',
      source: original('Deutsches Reich', 'Weimarer Reichsverfassung, Art. 22 (Auszug)', 1919, 'Reichsgesetzblatt 1919'),
      statement: 'Geheime Wahl für Männer und Frauen.',
      segments: [
        { text: 'Die Abgeordneten werden in allgemeiner, gleicher, unmittelbarer und geheimer Wahl', evidence: true },
        { text: 'von den über zwanzig Jahre alten Männern und Frauen', evidence: true },
        { text: 'nach den Grundsätzen der Verhältniswahl gewählt.' },
      ],
      solution: 'Geheime Wahl; Männer und Frauen',
      explanation: 'Damit schuf die Verfassung breitere Teilhabe als das Kaiserreich. Ob die Republik Bestand hatte, hing von weiteren Faktoren ab.',
    }),
    'weimar',
  ],
  [
    'laengsschnitt',
    'Zwischen 1789 und 1990 wechselten in Deutschland und Europa mehrfach Ordnungen. Einige Schritte erweiterten, andere beseitigten Teilhabe.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen von Ordnung und Teilhabe auf den Zeitstrahl.',
      axis: { min: 1780, max: 2000, step: 1, tickStep: 50 },
      events: [
        { label: 'Erklärung der Rechte', year: 1789, tolerance: 6 },
        { label: 'Paulskirche', year: 1849, tolerance: 6 },
        { label: 'Kaiserreich', year: 1871, tolerance: 6 },
        { label: 'Weimarer Verfassung', year: 1919, tolerance: 6 },
        { label: 'NS-Diktatur beginnt', year: 1933, tolerance: 4 },
        { label: 'Deutsche Einheit', year: 1990, tolerance: 6 },
      ],
      solution: '1789, 1849, 1871, 1919, 1933, 1990',
      explanation: 'Die Abfolge zeigt Fortschritte und Brüche. 1933 wurde Teilhabe beseitigt, die 1919 erreicht war.',
    }),
  ],
  [
    'ausschluss',
    'Wer mitwirken durfte, änderte sich. Jede Ordnung zog Grenzen, die zu ihrer Zeit auch begründet wurden.',
    match(
      'Ordne jeder Ordnung eine typische Grenze der Teilhabe zu.',
      [
        ['Französische Verfassung 1791', 'Wahlrecht an Steuerleistung gebunden'],
        ['Kaiserreich 1871', 'Frauen ohne Wahlrecht zum Reichstag'],
        ['DDR', 'Keine Wahl zwischen konkurrierenden Listen'],
        ['Preußisches Abgeordnetenhaus', 'Stimmen nach Steuerklassen gewichtet'],
      ],
      'Wahlrecht allein für den Adel',
      'Ausschluss zeigt sich in verschiedenen Formen: als Verbot, als Zensus, als Gewichtung oder als fehlende Auswahl.',
    ),
    'grenzen',
  ],
  [
    'fortschritt',
    'Eine verbreitete Sicht erzählt die Geschichte als stetigen Zuwachs an Teilhabe. Diese Deutung lässt sich an Befunden prüfen.',
    classify(
      'These: In Deutschland wuchs die politische Teilhabe seit 1848 stetig. Stützt der Befund die These oder widerspricht er ihr?',
      ['stützt', 'widerspricht'],
      [
        ['Frauen erhalten 1918 das Wahlrecht', 0],
        ['Das Wahlalter sinkt 1970 auf 18 Jahre', 0],
        ['Nach 1849 erstarkt die Obrigkeit wieder', 1],
        ['1933 werden freie Wahlen abgeschafft', 1],
        ['In der DDR gibt es nur Einheitslisten', 1],
      ],
      'Fortschritte gab es, aber nicht auf geradem Weg. Ein Urteil muss Rückschritte einbeziehen.',
    ),
    'fortschritt',
  ],
  [
    'forschung-weg',
    'Über den Weg zur Demokratie in Deutschland streiten Historikerinnen und Historiker. Die Deutungen unterscheiden sich im Maßstab und im Zeitraum, den sie betrachten.',
    match(
      'Der deutsche Weg zur Demokratie: Ordne jeder Position ihren Kern zu.',
      [
        ['Heinrich August Winkler (2000)', 'Ein langer Weg, der erst spät im Westen ankommt'],
        ['David Blackbourn und Geoff Eley (1980)', 'Das Bild eines deutschen Sonderwegs führt in die Irre'],
        ['Margaret Anderson (2000)', 'Schon die Wahlen des Kaiserreichs übten Demokratie ein'],
        ['Hans-Ulrich Wehler', 'Obrigkeitliche Traditionen prägten eine deutsche Abweichung'],
      ],
      'Die Demokratie bestand seit 1789 ohne Unterbrechung',
      'Winkler erzählt rückblickend von 1990 her, Anderson fragt nach der Praxis vor 1914. Der gewählte Endpunkt prägt das Urteil.',
    ),
    ['urteil-fortschritt', 'methode'],
  ],
  [
    'vergleichsfragen',
    'Ein Längsschnitt vergleicht Ordnungen über lange Zeit. Wählt man dafür nur einen Maßstab, werden manche Unterschiede sichtbar und andere unsichtbar.',
    multi(
      'Jemand misst alle deutschen Ordnungen von 1849 bis 1990 nur daran, wie viele Menschen wählen durften. Was übersieht dieser Maßstab? Wähle alle zutreffenden.',
      [
        'Ob zwischen konkurrierenden Listen frei gewählt werden konnte',
        'Ob die Gewählten die Regierung tatsächlich bestimmen konnten',
        'Ob Gerichte die Einzelnen vor Eingriffen des Staates schützten',
      ],
      [
        'Ob Frauen vom Wahlrecht ausgeschlossen waren',
        'Ob ein Mindestalter junge Menschen ausschloss',
      ],
      'Der Umfang des Wahlrechts ist nur eine Seite. In der DDR durften fast alle Erwachsenen abstimmen, eine freie Auswahl hatten sie nicht.',
    ),
    'fragen',
  ],
  [
    'wege-wandel',
    'Ordnungen entstehen durch Revolution, Reform, Krieg oder Einigung. Die Wege hängen mit der späteren Form zusammen.',
    cause(
      'Umbrüche 1792 bis 1989: Verbinde jedes Ereignis mit der Folge für die Ordnung.',
      [
        ['Die Revolution stürzt 1792 die französische Monarchie', 'Eine Republik wird ausgerufen'],
        ['Die Kriege von 1864 bis 1871 gelingen', 'Ein Nationalstaat unter Preußen entsteht'],
        ['Der Erste Weltkrieg geht verloren', 'In Deutschland fällt die Monarchie'],
        ['Die DDR-Bürger protestieren 1989 friedlich', 'Die Herrschaft der SED zerbricht'],
      ],
      'Umbrüche eröffnen Möglichkeiten. Was daraus wird, entscheidet sich danach.',
    ),
  ],
  [
    'sonderweg',
    'Die These vom deutschen Sonderweg erklärt, warum die Demokratie in Deutschland 1933 zerstört werden konnte, mit langfristigen Abweichungen von Westeuropa. David Blackbourn und Geoff Eley widersprachen ihr 1980.',
    classify(
      'Sonderweg-These: Deutschland sei vom westlichen Weg zur Demokratie abgewichen. Spricht das Argument für diese Deutung oder gegen sie?',
      ['für Sonderweg', 'Kritik daran'],
      [
        ['Vordemokratische Eliten behielten im Kaiserreich viel Macht', 0],
        ['Nach 1848 ordnete sich das Bürgertum der Obrigkeit unter', 0],
        ['Die Wurzeln von 1933 reichen weit ins 19. Jahrhundert zurück', 0],
        ['Einen einzigen westlichen Normalweg hat es nicht gegeben', 1],
        ['Das Bürgertum prägte Wirtschaft, Recht und Öffentlichkeit', 1],
        ['Krisen entspringen eher der Moderne als deutschen Eigenheiten', 1],
      ],
      'Der Streit dreht sich um den Vergleichsmaßstab und um die Gewichtung der Befunde. Beide Seiten können sich auf einzelne Beobachtungen stützen.',
    ),
    ['abfolge', 'methode'],
  ],
  [
    'wrv-gg',
    'Die Weimarer Verfassung und das Grundgesetz regeln, wie die Verfassung geändert werden kann. Der Parlamentarische Rat beriet 1948 und 1949 vor dem Hintergrund der Jahre nach 1933.',
    source({
      mode: 'text',
      question: 'Vergleiche Weimar (Art. 76) und Grundgesetz (Art. 79 Abs. 3): Welche Stelle erlaubt Änderungen durch Gesetz, welche stellt dafür eine Mehrheitshürde auf, welche entzieht Grundsätze jeder Mehrheit?',
      source: original('Deutsches Reich', 'Weimarer Reichsverfassung, Art. 76 (Auszug)', 1919, 'Reichsgesetzblatt 1919'),
      categories: ['erlaubt', 'Hürde', 'geschützt'],
      segments: [
        { text: 'Die Verfassung kann im Wege der Gesetzgebung geändert werden.', category: 'erlaubt' },
        { text: 'Jedoch kommen Beschlüsse des Reichstags auf Abänderung der Verfassung nur zustande, wenn zwei Drittel der gesetzlichen Mitgliederzahl anwesend sind und wenigstens zwei Drittel der Anwesenden zustimmen.', category: 'Hürde' },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 79 Abs. 3', 1949, 'Grundgesetz vom 23. Mai 1949'),
        segments: [
          { text: 'Eine Änderung dieses Grundgesetzes, durch welche die Gliederung des Bundes in Länder, die grundsätzliche Mitwirkung der Länder bei der Gesetzgebung oder die in den Artikeln 1 und 20 niedergelegten Grundsätze berührt werden, ist unzulässig.', category: 'geschützt' },
        ],
      },
      solution: 'Weimar: Änderung durch Gesetz mit Zweidrittelhürde; Grundgesetz: bestimmte Grundsätze unantastbar',
      explanation: 'Weimar verlangte nur besondere Mehrheiten. Das Grundgesetz begrenzt auch die Mehrheit selbst; eine Gewähr gegen den Bruch der Verfassung ist das allein nicht.',
    }),
    'aenderung',
  ],
  [
    'ereignis-form',
    'Zu verschiedenen Zeiten wurde unterschiedlich begründet, wer herrschen darf. Von der Antwort hing oft ab, wer mitreden konnte.',
    match(
      'Ordne jeder Ordnung ihre Begründung zu.',
      [
        ['Absolute Monarchie', 'Herrschaft von Gottes Gnaden'],
        ['Französische Republik 1793', 'Souveränität des Volkes'],
        ['NS-Diktatur', 'Wille eines „Führers“ über dem Recht'],
        ['Bundesrepublik', 'Volkssouveränität und Schutz der Menschenwürde'],
      ],
      'Herrschaft ausschließlich nach Los',
      'Die Begründung zeigt, woraus eine Ordnung ihr Recht ableitet. Sie garantiert noch nicht, dass Macht kontrolliert wird.',
    ),
    'begruendung',
  ],
  [
    'methode',
    'Wer von einem Sonderweg spricht, vergleicht Deutschland mit einem anderen Verlauf. Meist dienen Großbritannien, Frankreich oder die USA als Gegenbild.',
    mc(
      'Die Sonderweg-These misst Deutschland an einem westlichen Weg zur Demokratie. Welcher Einwand trifft diesen Vergleichsmaßstab?',
      'Auch im Westen verliefen die Wege verschieden und brüchig; ein Normalweg ist erst zu begründen.',
      [
        'Länder lassen sich grundsätzlich nicht vergleichen, weil jede Geschichte völlig einzigartig ist.',
        'Vergleichen darf man erst, wenn alle Länder im selben Jahr eine Demokratie erreicht haben.',
        'Ein Maßstab ist überflüssig, weil sich die Abweichung schon aus den Ereignissen selbst ergibt.',
      ],
      'Vergleiche bleiben nötig. Sie brauchen aber offene Kriterien und dürfen auch beim Vergleichsland Brüche und Ausschlüsse nicht übersehen.',
    ),
    'methode',
  ],
  [
    'festrede',
    'Reden zu Jubiläen erzählen die Verfassungsgeschichte oft als geraden Aufstieg. Eine solche Erzählung lässt sich Satz für Satz an Befunden prüfen.',
    source({
      mode: 'evidence',
      question: 'Die (erfundene) Festrede von 2026 erzählt eine Fortschrittsgeschichte. Welche Sätze halten den Befunden aus den Jahren 1849 bis 1933 nicht stand?',
      source: { author: 'TaskTrophy', title: 'Festrede zum Verfassungstag (erfunden)', year: 2026, reference: 'erfundener Beispieltext', kind: 'example' },
      statement: 'Diese Sätze werden durch Rückschritte widerlegt.',
      segments: [
        { text: 'Seit 1849 sind die Rechte der Menschen in Deutschland Jahr für Jahr gewachsen.', evidence: true },
        { text: '1919 wählten Frauen erstmals eine Nationalversammlung.' },
        { text: 'Kein Recht, das einmal in einer Verfassung stand, ging je wieder verloren.', evidence: true },
        { text: 'Das Grundgesetz bindet seit 1949 auch die Gesetzgebung an die Grundrechte.' },
      ],
      solution: 'Stetiges Wachstum und unverlierbare Rechte',
      explanation: 'Die Grundrechte von 1849 wurden schon 1851 aufgehoben, und 1933 setzte die Diktatur Weimarer Rechte außer Kraft. Die beiden anderen Sätze sind belegbar.',
    }),
    'staatsform',
  ],
  [
    'gesamturteil',
    'Die Reichsgründung von 1871 wurde schon von Zeitgenossen verschieden bewertet. Auch heutige Urteile fallen je nach Maßstab unterschiedlich aus.',
    mc(
      'Urteil A nennt 1871 einen Erfolg (Maßstab: Einheit), Urteil B ein Defizit (Maßstab: Verantwortung der Regierung). Wie ist damit umzugehen?',
      'Beide können zutreffen; zu prüfen sind die Befunde und die Begründung der Maßstabswahl.',
      [
        'Nur eines kann stimmen, denn eine Gründung ist nicht zugleich Erfolg und Defizit.',
        'Urteil B gilt, weil heutige Demokratien die Verantwortung vor dem Parlament kennen.',
        'Urteil A gilt, weil viele Zeitgenossen die Einheit höher schätzten als alles andere.',
      ],
      'Ein Werturteil legt seinen Maßstab offen. Zwischen Maßstäben muss argumentiert werden, die Sachbefunde allein entscheiden das nicht.',
    ),
    'gesamturteil',
  ],
])

export const GESCHICHTE_OS_LK11_LB1A_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb1-aufklaerung-ideen': AUFKLAERUNG,
  'ge-lk11-lb1-theorie': THEORIE,
  'ge-lk11-lb1-fallstudie-1': TERREUR,
  'ge-lk11-lb1-ideen': IDEEN,
  'ge-lk11-lb1-akteure': AKTEURE,
  'ge-lk11-lb1-recht': RECHT,
  'ge-lk11-lb1-vergleich': VERGLEICH,
  'ge-lk11-lb1-strukturen': STRUKTUREN,
  'ge-lk11-lb1-ordnungen__neu': ORDNUNGEN,
  'ge-lk11-lb1-partizipation__neu': PARTIZIPATION,
  'ge-lk11-lb1-ordnung-partizipation__neu': UEBERBLICK,
}
