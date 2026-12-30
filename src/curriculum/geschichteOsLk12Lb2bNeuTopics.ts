/**
 * Geschichte Oberstufe, Leistungskurs 12, LB2 (Paket OS P15, Katalog A4.7–A4.14): Antifaschismus als Staatsdoktrin,
 * Umgang der Bundesrepublik mit NS-Verbrechen, Deutungen des Krieges, Erbe von 1848 und „Erbe und Tradition“,
 * DDR-Identitäten, Oder-Neiße-Grenze, europäische Erinnerung, Geschichte in digitalen Medien.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os15.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices } from './biologieHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, historyMapTask, multiSelectTask, type HistoryMapTaskInput } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
type Ref = [label: string, url: string]
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, eigene Quelle für das Fachwissen] */
type Item = [key: string, wissen: string, build: Build, ref?: Ref]

function topic(name: string, standard: Ref, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, ref] = items[Math.floor(rng() * items.length)]!
    const [label, url] = ref ?? standard
    const dedupeKey = `ge:lk:os15:${name}:${key}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, `ge:lk:os15:fakt:${name}-${key}`], fachwissen: bioFw(wissen, label, url) }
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

const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

const translated = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})

/** Selbst geschriebener Beispieltext von 2026. */
const invented = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ---------------------------------------------------------------------------
// A4.7  Antifaschismus als Staatsdoktrin der DDR
// ---------------------------------------------------------------------------
const SCHWUR = original('Befreite Häftlinge des Konzentrationslagers Buchenwald', 'Schwur von Buchenwald (Auszüge)', 1945, 'deutsche Fassung, gesprochen bei der Totengedenkfeier am 19. April 1945')
const VERFASSUNG_1968 = original('Deutsche Demokratische Republik', 'Verfassung der DDR, Fassung von 1968 (Auszüge)', 1968, 'Verfassung vom 6. April 1968, Präambel, Art. 1 und 6')

const MUENKLER: Ref = ['bpb: Münkler, Antifaschismus als Gründungsmythos (APuZ 1998)', 'https://www.bpb.de/shop/zeitschriften/apuz/archiv/538682/antifaschismus-und-antifaschistischer-widerstand-als-politischer-gruendungsmythos-der-ddr/']
const BUCHENWALD: Ref = ['Gedenkstätte Buchenwald: Der Schwur von Buchenwald', 'https://www.buchenwald.de/geschichte/themen/dossiers/schwur-von-buchenwald']
const DDR_1968: Ref = ['documentarchiv: Verfassung der DDR 1968', 'http://www.documentarchiv.de/ddr/verfddr1968.html']

const THEORIE = topic('antifa', MUENKLER, [
  [
    'schwur-teile',
    'Wenige Tage nach der Befreiung des Lagers versammelten sich die überlebenden Häftlinge zu einer Totenfeier. Der dort verlesene Text wurde später zu einem wichtigen Bezugspunkt des Gedenkens.',
    source({
      mode: 'text',
      question: 'Schwur von Buchenwald, April 1945: Ordne die Sätze danach, ob sie auf das Lager zurückblicken, danken oder eine Aufgabe für die Zukunft stellen.',
      source: SCHWUR,
      categories: ['Rückblick', 'Dank', 'Auftrag'],
      segments: [
        { text: '51 000 Väter-Brüder-Söhne starben einen qualvollen Tod, weil sie Kämpfer gegen das faschistische Mordregime waren.', category: 'Rückblick' },
        { text: 'Wir danken den verbündeten Armeen der Amerikaner, Engländer, Sowjets und allen Freiheitsarmeen, die uns und der gesamten Welt den Frieden und das Leben erkämpfen.', category: 'Dank' },
        { text: 'Wir stellen den Kampf erst ein, wenn auch der letzte Schuldige vor den Richtern der Völker steht!', category: 'Auftrag' },
        { text: 'Die Vernichtung des Nazismus mit seinen Wurzeln ist unsere Losung. Der Aufbau einer neuen Welt des Friedens und der Freiheit ist unser Ziel.', category: 'Auftrag' },
      ],
      solution: 'Tod der Kämpfer: Rückblick; Dank an die Armeen: Dank; Schuldige vor Gericht und Neuaufbau: Auftrag',
      explanation: 'Der Schwur verbindet Totengedenken mit einem politischen Programm, an das die spätere DDR anknüpfen konnte. Er bezeichnet die Toten als Kämpfer gegen das Regime. Viele wurden jedoch als Juden, Sinti und Roma oder aus anderen Gründen verfolgt und kommen in dieser Formel nicht eigens vor.',
    }),
    BUCHENWALD,
  ],
  [
    'selbstbefreiung',
    'Auf dem Ettersberg bei Weimar entstand in den 1950er-Jahren eine nationale Gedenkstätte mit einem großen Figurendenkmal. Die Darstellung der letzten Lagertage diente dort auch der politischen Deutung.',
    mc('Die 1958 eingeweihte Gedenkstätte Buchenwald feierte das Kriegsende im Lager als Selbstbefreiung der Häftlinge. Die Forschung hält diese Darstellung für stark überzeichnet. Welche Funktion hatte sie für die DDR?', 'Sie ließ die deutschen Kommunisten als Sieger aus eigener Kraft erscheinen', ['Sie stellte die Rote Armee als eigentliche Befreierin des Lagers heraus', 'Sie zeigte alle Häftlingsgruppen gleichrangig als Verfolgte und Kämpfer', 'Sie wies die Verantwortung für das Lager allen Deutschen gemeinsam zu'], 'Im April 1945 erreichte die US-Armee das Lager, in diesen Tagen übernahmen auch Häftlinge dort die Kontrolle. Die DDR rückte den Anteil der kommunistischen Häftlinge in den Mittelpunkt. Münkler sieht darin auch einen eigenen Anspruch gegenüber der Sowjetunion.'),
    MUENKLER,
  ],
  [
    'verfassung-erledigt',
    'Verfassungen halten fest, wie ein Staat sich selbst verstehen will. Die zweite Verfassung der DDR spricht in Vorspruch und ersten Artikeln auch über die Vergangenheit und über den anderen deutschen Staat.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung von 1968: These: „Die DDR erklärt das NS-Erbe im eigenen Land für erledigt und sieht die Gefahr im Westen.“ Markiere die zwei Stellen, die das zusammen belegen.',
      source: VERFASSUNG_1968,
      statement: 'Die Verfassung entlastet den eigenen Staat und belastet den Westen.',
      segments: [
        { text: '[…] in Ansehung der geschichtlichen Tatsache, daß der Imperialismus unter Führung der USA im Einvernehmen mit Kreisen des westdeutschen Monopolkapitals Deutschland gespalten hat, um Westdeutschland zu einer Basis des Imperialismus und des Kampfes gegen den Sozialismus aufzubauen, […]', evidence: true },
        { text: 'Die Deutsche Demokratische Republik ist ein sozialistischer Staat deutscher Nation.' },
        { text: 'Sie ist die politische Organisation der Werktätigen in Stadt und Land, die gemeinsam unter Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei den Sozialismus verwirklichen.' },
        { text: 'Die Deutsche Demokratische Republik hat getreu den Interessen des deutschen Volkes und der internationalen Verpflichtung aller Deutschen auf ihrem Gebiet den deutschen Militarismus und Nazismus ausgerottet […]', evidence: true },
      ],
      solution: 'Vorwurf an den westdeutschen Staat im Vorspruch; „ausgerottet“ in Artikel 6',
      explanation: 'Artikel 6 erklärt die Aufgabe im Innern für erfüllt, der Vorspruch weist die Gefahr dem Westen zu. Für eigene Mitverantwortung bleibt so kein Platz.',
    }),
    DDR_1968,
  ],
  [
    'sieger',
    'Die SED begründete den neuen Staat mit dem Widerstand gegen den Nationalsozialismus. Der Politikwissenschaftler Herfried Münkler untersuchte diese Erzählung 1998 als Gründungsmythos.',
    mc('Warum konnte der Antifaschismus als Gründungsmythos viele Menschen in der DDR entlasten?', 'Wer den neuen Staat mittrug, durfte sich auf der Seite der Sieger der Geschichte sehen', ['Der Widerstand wurde offiziell als Leistung des gesamten deutschen Volkes gefeiert', 'Die Entnazifizierung galt als Freispruch für alle, die nicht angeklagt worden waren', 'Die Wiedergutmachung an den Verfolgten galt in der DDR als vollständig geleistet'], 'Nach Münkler lag die Entlastung in der Identifikation mit dem Widerstand. Der Schriftsteller Stephan Hermlin sprach rückblickend vom Gefühl, zu den „Siegern der Geschichte“ zu gehören.'),
  ],
  [
    'ausblendung-juden',
    'Die kommunistische Bewegung hatte schon in den 1930er-Jahren eine Erklärung des Faschismus formuliert. Sie prägte, welche Verfolgten in der DDR im Mittelpunkt des Gedenkens standen.',
    mc('Warum stand in der Erinnerungspolitik der DDR der Mord an den europäischen Juden nicht im Zentrum?', 'Die Faschismustheorie sah den NS-Staat vor allem als Herrschaft des Großkapitals', ['Die DDR verstand den Völkermord als Frage, die nur die Bundesrepublik betreffe', 'Die Belege für den Völkermord lagen der DDR-Forschung fast nur im Westen vor', 'Die Sowjetunion hatte den Völkermord in Nürnberg nicht zur Anklage zugelassen'], 'Münkler sieht die Entlastung auch darin, dass der Völkermord an den Juden in dieser Deutung kaum Platz hatte. Als vorbildlich galten vor allem die kommunistischen Widerstandskämpfer.'),
  ],
  [
    'erinnert-verschwiegen',
    'Jede staatliche Erinnerung wählt aus. In der DDR gab es Gedenkorte, Lieder und Feiern für manche Personen und Ereignisse, andere waren heikel.',
    classify('DDR-Gedenkkultur: Wurde das öffentlich herausgestellt oder weitgehend ausgeblendet?', ['herausgestellt', 'ausgeblendet'], [
      ['Der Widerstand kommunistischer Häftlinge in den Lagern', 0],
      ['Der KPD-Vorsitzende Ernst Thälmann als Held', 0],
      ['Die Rote Armee als Befreierin vom Faschismus', 0],
      ['Der Pakt zwischen Hitler und Stalin mit seinen Geheimabsprachen', 1],
      ['Die sowjetischen Speziallager auf dem Gelände früherer KZ', 1],
    ], 'Herausgestellt wurde, was die Führungsrolle der Kommunisten und das Bündnis mit der Sowjetunion stützte. Was dieses Bild gestört hätte, blieb weitgehend tabu.'),
  ],
  [
    'anspruch-forschung',
    'Historische Aussagen können die Selbstdarstellung eines Staates wiedergeben oder diese Darstellung untersuchen. Beides kann ähnlich klingen.',
    classify('Antifaschismus in der DDR: Ist der Satz ein Anspruch der SED oder ein Urteil der späteren Forschung?', ['SED-Anspruch', 'Forschung'], [
      ['Auf unserem Gebiet sind Militarismus und Nazismus ausgerottet', 0],
      ['Im Westen leben die alten Kräfte unter neuen Vorzeichen fort', 0],
      ['Die antifaschistische Erzählung diente auch der Herrschaftssicherung', 1],
      ['Weite Teile der Bevölkerung konnten sich durch sie entlastet fühlen', 1],
    ], 'Die SED beanspruchte mit solchen Aussagen Wahrheit für den eigenen Staat. Die Forschung untersucht dagegen, welche Funktion solche Behauptungen erfüllten.'),
  ],
  [
    'ursache-wirkung',
    'Der Antifaschismus war mehr als Gedenken. Er wurde herangezogen, um politische Entscheidungen der SED zu begründen.',
    cause('DDR und Antifaschismus: Welche Folge gehört zu welcher Grundlage?', [
      ['Führende Kommunisten hatten im NS-Staat Haft oder Exil erlebt', 'Die SED leitet daraus moralisch ihren Führungsanspruch ab'],
      ['Faschismus gilt als Ergebnis des Monopolkapitalismus', 'Enteignungen erscheinen als antifaschistische Maßnahme'],
      ['Der Westen gilt als Fortsetzung des alten Systems', 'Die Mauer wird „antifaschistischer Schutzwall“ genannt'],
      ['Der Nazismus gilt im eigenen Land offiziell als beseitigt', 'Über Mitläufer in der DDR wird wenig öffentlich gesprochen'],
    ], 'Der Bezug auf den Widerstand rechtfertigte Herrschaft, Wirtschaftsumbau und Abgrenzung. Zugleich begrenzte er die Fragen nach eigener Schuld.'),
  ],
  [
    'zeitleiste',
    'Die antifaschistische Erzählung wurde über Jahrzehnte in Texten, Orten und Verfassungen festgeschrieben. Auf dem Ettersberg bei Weimar entstand eine nationale Mahn- und Gedenkstätte.',
    timeline({
      mode: 'place',
      question: 'Antifaschismus in Ostdeutschland: Setze die Ereignisse auf die Zeitleiste.',
      axis: { min: 1940, max: 1975, step: 1, tickStep: 5 },
      events: [
        { label: 'Schwur der befreiten Häftlinge', year: 1945, tolerance: 1 },
        { label: 'Erste Verfassung der DDR', year: 1949, tolerance: 1 },
        { label: 'Eröffnung: Gedenkstätte Buchenwald', year: 1958, tolerance: 3 },
        { label: 'Verfassung: „sozialistischer Staat“', year: 1968, tolerance: 3 },
      ],
      solution: 'Schwur 1945, Verfassung 1949, Gedenkstätte 1958, neue Verfassung 1968',
      explanation: 'Zwischen Kriegsende und großer Gedenkstätte lagen gut zehn Jahre, in denen der Staat seine Deutung festlegte.',
    }),
    BUCHENWALD,
  ],
  [
    'begriffe',
    'Wer über Erinnerungspolitik spricht, braucht Begriffe, die Selbstverständnis, Orte und Forderungen unterscheiden. Einige davon stammen aus der Forschung, andere aus der politischen Debatte.',
    match('Erinnerungspolitik nach 1945: Ordne den Begriffen die Erklärungen zu.', [
      ['Gründungsmythos', 'Erzählung, die den Ursprung eines Staates mit Sinn ausstattet'],
      ['Staatsdoktrin', 'Amtlich verbindliche Leitlehre eines Staates'],
      ['Speziallager', 'Haftort der sowjetischen Besatzungsmacht nach 1945'],
      ['Schlussstrich', 'Forderung, die Vergangenheit nicht weiter aufzurollen'],
    ], 'Gesetz zur Entschädigung der Verfolgten', 'Ein Mythos in diesem Sinn muss nicht frei erfunden sein. Entscheidend ist, dass er Vergangenes so deutet, dass es die Gegenwart begründet.'),
  ],
  [
    'gedenkorte',
    'Auf dem Gebiet der DDR entstanden nationale Gedenkstätten an Orten früherer Konzentrationslager. Weitere Orte erinnern an Krieg und Nachkriegsjustiz.',
    match('Orte der Erinnerung: Was geschah dort?', [
      ['Buchenwald', 'KZ bei Weimar, nach 1945 sowjetisches Speziallager'],
      ['Sachsenhausen', 'KZ am Rand von Berlin, später ebenfalls Speziallager'],
      ['Ravensbrück', 'Größtes Frauen-Konzentrationslager auf deutschem Gebiet'],
      ['Seelower Höhen', 'Schlachtfeld vor Berlin im Frühjahr 1945'],
    ], 'Ort des Prozesses gegen die Hauptkriegsverbrecher', 'Die DDR ehrte in den Lager-Gedenkstätten vor allem den Widerstand. Die Geschichte der Speziallager wurde dort erst nach 1989 dargestellt.'),
    BUCHENWALD,
  ],
  [
    'verordnet',
    'Ein Gedenken kann von vielen Menschen getragen oder von oben vorgegeben sein. Für die DDR wird häufig vom „verordneten“ Antifaschismus gesprochen.',
    multi('Welche zwei Befunde sprechen dafür, dass der Antifaschismus in der DDR „von oben“ vorgegeben war?', ['Die Parteiführung bestimmte, welcher Widerstand als vorbildlich galt', 'Gedenken war an feste Rituale und staatliche Gedenkstätten gebunden'], ['Viele Überlebende der Lager beteiligten sich selbst an den Gedenkfeiern', 'Auch in manchen Familien wurde an Verfolgte und Widerstand erinnert'], '„Verordnet“ meint, dass Deutung und Form des Gedenkens politisch festgelegt waren. Persönliche Überzeugung einzelner Menschen schließt das nicht aus.'),
  ],
  [
    'westdeutscher',
    'Ein Gründungsmythos kann nach innen Menschen an den Staat binden und nach außen Grenzen ziehen. Der Historiker Bernd Faulenbach spitzte zu, in der DDR sei „Hitler gleichsam ein Westdeutscher geworden“.',
    classify('Antifaschismus in der DDR: Dient das vor allem der Entlastung nach innen oder der Abgrenzung nach außen?', ['Entlastung nach innen', 'Abgrenzung nach außen'], [
      ['Wer beim Aufbau mithilft, darf sich zu den Siegern der Geschichte zählen', 0],
      ['Frühere Mitläufer finden ohne öffentliche Rechenschaft einen Platz im Staat', 0],
      ['Die Bundesrepublik gilt als Erbin der Kräfte, die Hitler getragen hatten', 1],
      ['Der Führung in Bonn wird vorgehalten, alte Eliten im Amt zu belassen', 1],
    ], 'Beides gehört zusammen: Indem die Nachfolge des NS-Staates dem Westen zugewiesen wird, erscheint die eigene Gesellschaft entlastet.'),
  ],
  [
    'verbraucht',
    'Ein Gründungsmythos kann in Krisen Zusammenhalt stiften. Ob er das leistet, hängt auch davon ab, wie er zuvor verwendet wurde.',
    mc('Warum gab der antifaschistische Gründungsmythos der DDR 1989 nach Münkler kaum noch Rückhalt?', 'Er war durch den ständigen Gebrauch zur Rechtfertigung der Herrschaft abgenutzt', ['Er hatte den kommunistischen Widerstand seit den 1970er-Jahren kaum noch erwähnt', 'Er war im Zuge von Gorbatschows Reformpolitik von Moskau verworfen worden', 'Er sprach nur die Generation an, die selbst im Widerstand gewesen war'], 'Der Mythos sollte integrieren, wurde aber zugleich als Werkzeug gegen Kritik eingesetzt. Dadurch verlor er an Glaubwürdigkeit.'),
  ],
  [
    'verfassungswandel',
    'Die DDR gab sich zwei Jahrzehnte nach ihrer Gründung eine neue Verfassung. Ein Vergleich zeigt, wie sich Selbstbild und Umgang mit der Vergangenheit im Verfassungstext verschoben.',
    classify('DDR-Verfassungen: Gehört die Aussage zur Fassung von 1949 oder zu der von 1968?', ['1949', '1968'], [
      ['Deutschland ist eine unteilbare demokratische Republik', 0],
      ['Boykotthetze gegen demokratische Einrichtungen gilt als Verbrechen', 0],
      ['Die DDR ist ein sozialistischer Staat deutscher Nation', 1],
      ['Auf ihrem Gebiet wurde der deutsche Nazismus ausgerottet', 1],
    ], 'Zuerst gab sich der Staat als Teil eines unteilbaren Deutschlands. Später beschreibt er sich als sozialistisch und erklärt die Aufgabe gegenüber dem Nazismus für erledigt.'),
    ['documentarchiv: Verfassung der DDR 1949', 'http://www.documentarchiv.de/ddr/verfddr1949.html'],
  ],
])

// ---------------------------------------------------------------------------
// A4.8  Bundesrepublik: der Umgang mit NS-Verbrechen
// ---------------------------------------------------------------------------
const ADENAUER_1949 = original('Konrad Adenauer', 'Erste Regierungserklärung (Auszüge)', 1949, 'Deutscher Bundestag, Plenarprotokoll 1/5 vom 20. September 1949')
const VERJAEHRUNG_1965 = original('Bundesrepublik Deutschland', 'Gesetz über die Berechnung strafrechtlicher Verjährungsfristen, § 1', 1965, 'Gesetz vom 13. April 1965, BGBl. I S. 315, ursprüngliche Fassung')

const AUSCHWITZ_PROZESS: Ref = ['bpb: Urteil im Frankfurter Auschwitz-Prozess', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/314099/urteil-im-frankfurter-auschwitz-prozess/']
const ULM: Ref = ['bpb: Beginn des Ulmer Einsatzgruppen-Prozesses', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/547752/28-april-1958-beginn-ulmer-einsatzgruppen-prozess/']
const VERJAEHRUNG: Ref = ['bpb: Das Ende der Verjährungsdebatte', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/293285/das-ende-der-verjaehrungsdebatte-warum-mord-nicht-verjaehrt/']
const REGIERUNG_1949: Ref = ['Deutscher Bundestag: Plenarprotokoll 1/5', 'https://dserver.bundestag.de/btp/01/01005.pdf']

const GEWALT = topic('aufarbeitung', AUSCHWITZ_PROZESS, [
  [
    'adenauer-teile',
    'Die erste Bundesregierung trat vier Jahre nach Kriegsende ihr Amt an. Viele Menschen waren bis dahin von Entnazifizierungsverfahren betroffen gewesen.',
    source({
      mode: 'text',
      question: 'Adenauer, Regierungserklärung 1949: Geht es im jeweiligen Satz um die Entnazifizierung, um Strafe oder um Nachsicht?',
      source: ADENAUER_1949,
      categories: ['Entnazifizierung', 'Strafe', 'Nachsicht'],
      segments: [
        { text: 'Durch die Denazifizierung ist viel Unglück und viel Unheil angerichtet worden.', category: 'Entnazifizierung' },
        { text: 'Die wirklich Schuldigen an den Verbrechen, die in der nationalsozialistischen Zeit und im Kriege begangen worden sind, sollen mit aller Strenge bestraft werden.', category: 'Strafe' },
        { text: 'Aber im übrigen dürften wir nicht mehr zwei Klassen von Menschen in Deutschland unterscheiden: die politisch Einwandfreien und die Nichteinwandfreien.', category: 'Entnazifizierung' },
        { text: 'Der Krieg und auch die Wirren der Nachkriegszeit haben eine so harte Prüfung für viele gebracht und solche Versuchungen, daß man für manche Verfehlungen und Vergehen Verständnis aufbringen muß.', category: 'Nachsicht' },
      ],
      solution: 'Unheil und zwei Klassen: Entnazifizierung; Schuldige bestrafen: Strafe; Verständnis für Vergehen: Nachsicht',
      explanation: 'Adenauer trennt eine kleine Gruppe „wirklich Schuldiger“ von der großen Mehrheit. Für diese kündigt er ein Ende der Unterscheidung an.',
    }),
    REGIERUNG_1949,
  ],
  [
    'adenauer-grenze',
    'Eine Regierungserklärung wirbt um Zustimmung im Parlament und spricht zugleich zum Ausland. Dort wurde damals aufmerksam verfolgt, wie die junge Republik mit der Vergangenheit und mit neuen Feinden der Demokratie umgeht.',
    source({
      mode: 'evidence',
      question: 'Adenauer, 1949: These: „Die Nachsicht hat für den Regierungschef eine Grenze.“ Markiere die zwei Stellen, die das belegen.',
      source: ADENAUER_1949,
      statement: 'Gegen heutige Feinde des Staates und gegen Judenfeindschaft zieht Adenauer eine klare Linie.',
      segments: [
        { text: 'Durch die Denazifizierung ist viel Unglück und viel Unheil angerichtet worden.' },
        { text: 'Wenn die Bundesregierung so entschlossen ist, dort, wo es ihr vertretbar erscheint, Vergangenes vergangen sein zu lassen, […] so ist sie andererseits doch unbedingt entschlossen, aus der Vergangenheit die nötigen Lehren gegenüber allen denjenigen zu ziehen, die an der Existenz unseres Staates rütteln, mögen sie nun zum Rechtsradikalismus oder zum Linksradikalismus zu rechnen sein.', evidence: true },
        { text: 'Die Befürchtungen, meine Damen und Herren, die namentlich in der ausländischen Presse über rechtsradikale Umtriebe in Deutschland laut geworden sind, sind ganz bestimmt weit übertrieben.' },
        { text: 'Lassen Sie mich in diesem Zusammenhang ein Wort zu hier und da anscheinend hervorgetretenen antisemitischen Bestrebungen sagen. Wir verurteilen diese Bestrebungen auf das schärfste.', evidence: true },
      ],
      solution: 'Lehren gegenüber Radikalen; Verurteilung antisemitischer Bestrebungen',
      explanation: 'Die Grenze gilt heutigen Gegnern des Staates und heutiger Judenfeindschaft. Die Abgrenzung richtet sich auf die Gegenwart, während über vergangene Schuld großzügig hinweggegangen werden soll.',
    }),
    REGIERUNG_1949,
  ],
  [
    'verjaehrung-gesetz',
    'Straftaten können nach dem Strafrecht verjähren, dann ist keine Verfolgung mehr möglich. Mitte der 1960er-Jahre stritt der Bundestag darüber, was mit den schwersten Taten der NS-Zeit geschehen sollte.',
    source({
      mode: 'text',
      question: 'Verjährungsgesetz von 1965: Legt der Satz die Berechnung fest, begründet er sie oder zieht er ihr eine Grenze?',
      source: VERJAEHRUNG_1965,
      categories: ['Berechnung', 'Begründung', 'Grenze'],
      segments: [
        { text: '(1) Bei der Berechnung der Verjährungsfrist für die Verfolgung von Verbrechen, die mit lebenslangem Zuchthaus bedroht sind, bleibt die Zeit vom 8. Mai 1945 bis zum 31. Dezember 1949 außer Ansatz.', category: 'Berechnung' },
        { text: 'In dieser Zeit hat die Verjährung der Verfolgung dieser Verbrechen geruht.', category: 'Begründung' },
        { text: '(2) Absatz 1 gilt nicht für Taten, deren Verfolgung beim Inkrafttreten dieses Gesetzes bereits verjährt ist.', category: 'Grenze' },
      ],
      solution: 'Absatz 1, Satz 1: Berechnung; Satz 2: Begründung; Absatz 2: Grenze',
      explanation: 'Das Gesetz schob den Beginn der Frist hinaus und begründete das mit der Besatzungszeit. Bereits verjährte Taten lebten nicht wieder auf. 1969 verlängerte der Bundestag die Frist für Mord auf 30 Jahre, 1979 hob er sie auf.',
    }),
    ['Bundesverfassungsgericht, BVerfGE 25, 269 (mit Wortlaut von 1965)', 'https://www.servat.unibe.ch/dfr/bv025269.html'],
  ],
  [
    'zeitleiste',
    'Die strafrechtliche Aufarbeitung verlief in Schüben. Prozesse, Debatten im Bundestag und spätere Urteile verteilen sich über mehr als ein halbes Jahrhundert.',
    timeline({
      mode: 'place',
      question: 'NS-Verbrechen vor Gericht und im Bundestag: Setze die Ereignisse auf die Zeitleiste.',
      axis: { min: 1950, max: 2020, step: 1, tickStep: 10 },
      events: [
        { label: 'Ulmer Einsatzgruppen-Prozess', year: 1958, tolerance: 3 },
        { label: 'Urteil im Auschwitz-Prozess', year: 1965, tolerance: 2 },
        { label: 'Mord verjährt nicht mehr', year: 1979, tolerance: 4 },
        { label: 'Urteil gegen John Demjanjuk', year: 2011, tolerance: 4 },
      ],
      solution: 'Ulm 1958, Frankfurt 1965, Ende der Mordverjährung 1979, Demjanjuk 2011',
      explanation: 'Die Frist für Mord wurde 1965 und 1969 zunächst nur hinausgeschoben und erst 1979 aufgehoben. Zwischen dem Ulmer Verfahren und diesem Beschluss lagen gut zwei Jahrzehnte.',
    }),
    VERJAEHRUNG,
  ],
  [
    'gefoerdert-gebremst',
    'Ob NS-Täter angeklagt wurden, hing von Gesetzen, Behörden und einzelnen Personen ab. Manches erleichterte die Verfolgung, anderes erschwerte sie.',
    classify('Verfolgung von NS-Verbrechen in der Bundesrepublik: Hat das die Verfolgung gefördert oder gebremst?', ['gefördert', 'gebremst'], [
      ['Die Zentrale Stelle in Ludwigsburg sammelt Beweise', 0],
      ['Generalstaatsanwalt Fritz Bauer treibt Anklagen voran', 0],
      ['Straffreiheitsgesetze der frühen Jahre erlassen Strafen', 1],
      ['Belastete Juristen kehren in Justiz und Ministerien zurück', 1],
      ['Eine Gesetzesänderung 1968 lässt viele Beihilfetaten verjähren', 1],
    ], 'Die Änderung von 1968 steckte unauffällig in einem Gesetz zum Ordnungswidrigkeitenrecht. Ob ihre Wirkung beabsichtigt war, ist umstritten.'),
    ['bpb: Amnestie von NS-Tätern – das Dreher-Gesetz', 'https://www.bpb.de/themen/nachkriegszeit/deutschlandarchiv/541083/amnestie-von-ns-taetern-das-dreher-gesetz-von-1968/'],
  ],
  [
    'ulm-kette',
    'Ende der 1950er-Jahre wurde eher durch einen Zufall deutlich, wie viele Verbrechen im Osten noch gar nicht untersucht waren. Justiz und Politik mussten darauf reagieren.',
    cause('Vom Ulmer Prozess zur Verjährungsdebatte: Was folgte jeweils?', [
      ['Ein früherer Polizeichef klagt auf Rückkehr in den Staatsdienst', 'Ein Zeitungsleser erkennt ihn, Ermittlungen beginnen'],
      ['Das Ulmer Verfahren zeigt, wie viele Taten noch ungeklärt sind', 'Die Länder richten eine Zentrale Stelle für Vorermittlungen ein'],
      ['Die Verjährungsfrist für Mord droht 1965 abzulaufen', 'Der Bundestag verschiebt den Beginn der Frist'],
    ], 'Der Ulmer Prozess richtete sich gegen zehn Angehörige eines Einsatzkommandos. Er führte 1958 zur Gründung der Zentralen Stelle in Ludwigsburg.'),
    ULM,
  ],
  [
    'gehilfen',
    'Das Strafrecht unterscheidet zwischen Täterschaft und Beihilfe. Beihilfe wird milder bestraft.',
    mc('Warum erhielten viele an NS-Morden Beteiligte in der Bundesrepublik vergleichsweise milde Strafen?', 'Die Gerichte sahen sie oft nur als Gehilfen der eigentlichen Täter an der Spitze', ['Die Verjährung ließ für Mordtaten nur noch kurze Freiheitsstrafen zu', 'Die Gerichte erkannten den Befehlsnotstand bei fast allen Angeklagten als gegeben an', 'Die Alliierten hatten deutschen Gerichten eine Höchststrafe vorgegeben'], 'Als Haupttäter galten oft Hitler, Himmler oder Heydrich. Wer in der Mordmaschinerie mitwirkte, ohne dass ein eigener Tatwille nachgewiesen wurde, galt als Helfer.'),
    ['bpb: Die juristische Aufarbeitung der NS-Verbrechen', 'https://www.bpb.de/themen/erinnerung/521492/die-juristische-aufarbeitung-der-ns-verbrechen/'],
  ],
  [
    'demjanjuk',
    'Der Frankfurter Auschwitz-Prozess verlangte für jeden Angeklagten den Nachweis einer eigenen Tat. Jahrzehnte später stand mit John Demjanjuk ein früherer Wachmann des Lagers Sobibor in München vor Gericht.',
    mc('Was war am Münchner Urteil gegen den Wachmann John Demjanjuk (2011) neu für die deutsche Rechtsprechung?', 'Der Dienst in einem Vernichtungslager genügte für eine Verurteilung wegen Beihilfe', ['Ein ausländischer Wachmann wurde erstmals als Haupttäter des Völkermords verurteilt', 'Ein Angeklagter konnte sich erstmals erfolgreich auf Befehlsnotstand berufen', 'Erstmals durfte ein deutsches Gericht über Taten in Polen urteilen'], 'Das Gericht verlangte keine nachgewiesene Einzeltat mehr. Demjanjuk starb 2012, bevor das Urteil rechtskräftig wurde.'),
  ],
  [
    'artikel-131',
    'Nach Kriegsende hatten viele Beamte ihre Stelle verloren, als Vertriebene oder weil die Alliierten sie entlassen hatten. Das Grundgesetz enthält in Artikel 131 einen Auftrag zu diesen Personen.',
    mc('Welche Folge hatte die Umsetzung von Artikel 131 Grundgesetz für den Umgang mit der NS-Vergangenheit?', 'Viele nach 1945 entlassene Beamte konnten in den öffentlichen Dienst zurückkehren', ['Frühere Mitglieder der NSDAP wurden dauerhaft von Staatsämtern ausgeschlossen', 'Die Entnazifizierung wurde an deutsche Strafgerichte zur Fortsetzung übergeben', 'Die Verfolgten des Regimes erhielten einen Anspruch auf eine Beamtenstelle'], 'Das Ausführungsgesetz von 1951 öffnete den Weg zurück in den Dienst. Darunter waren auch Personen, die das NS-Regime aktiv getragen hatten.'),
    ['gesetze-im-internet: Grundgesetz Art. 131', 'https://www.gesetze-im-internet.de/gg/art_131.html'],
  ],
  [
    'ursachen-zoegern',
    'Die Verfolgung von NS-Verbrechen verlief in der frühen Bundesrepublik schleppend. Die Forschung, etwa zum Bundesjustizministerium, hat dafür mehrere Gründe untersucht.',
    multi('Welche zwei Umstände tragen zur Erklärung bei, warum NS-Verbrechen in der Bundesrepublik lange nur schleppend verfolgt wurden?', ['Viele leitende Juristen des Justizministeriums waren selbst in der NSDAP gewesen', 'Straffreiheitsgesetze und Verjährung schlossen viele Verfahren von vornherein aus'], ['Die Besatzungsmächte führten diese Verfahren bis zur Einheit ausschließlich selbst', 'Die Akten aus der NS-Zeit waren bei Kriegsende so gut wie vollständig verbrannt'], 'Die Studie „Die Akte Rosenburg“ von Manfred Görtemaker und Christoph Safferling (2016) beschrieb die personelle Kontinuität im Ministerium.'),
    ['LTO: Die Akte Rosenburg', 'https://www.lto.de/recht/feuilleton/f/rosenburg-bmj-ns-vergangenheit-buch-goertemaker-safferling'],
  ],
  [
    'begriffe',
    'Zur Aufarbeitung vor Gericht gehören Behörden, Verfahren und Verteidigungsargumente. Angeklagte beriefen sich häufig darauf, nur Befehle ausgeführt zu haben.',
    match('Aufarbeitung der NS-Verbrechen: Ordne die Erklärungen zu.', [
      ['Ulmer Prozess', 'Erstes großes Verfahren eines westdeutschen Gerichts gegen ein Mordkommando'],
      ['Zentrale Stelle Ludwigsburg', 'Behörde für Vorermittlungen zu NS-Verbrechen'],
      ['Frankfurter Auschwitz-Prozess', 'Verfahren gegen Personal eines Vernichtungslagers'],
      ['Befehlsnotstand', 'Behauptung, bei Weigerung wäre das eigene Leben bedroht gewesen'],
    ], 'Alliiertes Verfahren gegen die Spitze des Regimes', 'Am Frankfurter Prozess sagten Hunderte Zeugen aus, darunter viele Überlebende. Er machte Auschwitz einer breiten Öffentlichkeit bekannt.'),
  ],
  [
    'rueckgang',
    'In den ersten Jahren nach 1949 ermittelte die westdeutsche Justiz zunächst noch in vielen Fällen. Der Historiker Hans-Christian Jasch hat die Entwicklung mit Zahlen beschrieben.',
    mc('1949 verurteilten westdeutsche Gerichte 1474 Personen wegen NS-Taten, 1955 nur noch 15. Welche Erklärung passt am besten?', 'Straffreiheitsgesetze, Verjährung und der Wunsch nach Schlussstrich bremsten', ['Bis 1955 waren die Täter fast alle ermittelt, angeklagt und abgeurteilt worden', 'Die Alliierten entzogen den deutschen Gerichten 1950 die Zuständigkeit dafür', 'Die meisten Beschuldigten hatten Deutschland bis 1955 endgültig verlassen'], 'Dass längst nicht alles aufgeklärt war, zeigte wenige Jahre später der Ulmer Prozess. Danach begann eine neue Phase der Ermittlungen.'),
    ULM,
  ],
  [
    'verjaehrung-argumente',
    'In der Verjährungsdebatte stritten Abgeordnete ohne Fraktionszwang. Es standen sich Gerechtigkeit für die Opfer und das Verbot rückwirkender Verschärfungen gegenüber.',
    classify('Verjährungsdebatte 1965: Spricht das Argument für oder gegen eine Verlängerung der Verfolgbarkeit?', ['dafür', 'dagegen'], [
      ['Mörder dürfen nicht allein durch Zeitablauf straffrei werden', 0],
      ['Neu zugängliche Akten lassen noch unbekannte Taten erwarten', 0],
      ['Eine nachträgliche Änderung erschüttert das Vertrauen ins Recht', 1],
      ['Zeugen erinnern sich nach zwanzig Jahren nur noch unsicher', 1],
    ], 'Der Bundestag verschob 1965 nur den Fristbeginn und verlängerte 1969 die Frist für Mord auf 30 Jahre. Erst 1979 hob er die Verjährung von Mord ganz auf.'),
    VERJAEHRUNG,
  ],
  [
    'schuelertext',
    'Ein Urteil über die Aufarbeitung muss zwischen einzelnen Erfolgen und der Gesamtbilanz unterscheiden. Auch ein großer Prozess erfasst nur einen Teil der Beteiligten.',
    source({
      mode: 'evidence',
      question: 'Erfundener Schülertext zum Auschwitz-Prozess: Markiere die zwei Sätze, die einer Prüfung nicht standhalten.',
      source: invented('Erfundener Schülertext: Der Prozess von Frankfurt'),
      statement: 'Zwei Behauptungen des Textes sind sachlich falsch.',
      segments: [
        { text: 'In Frankfurt standen von 1963 bis 1965 Männer aus dem Personal des Lagers Auschwitz vor Gericht.' },
        { text: 'Das Gericht konnte die Angeklagten gemeinsam verurteilen, ohne dem Einzelnen etwas nachweisen zu müssen.', evidence: true },
        { text: 'Mit diesem Urteil waren die Verbrechen des Nationalsozialismus juristisch vollständig aufgearbeitet.', evidence: true },
        { text: 'Zahlreiche Überlebende sagten als Zeugen aus und machten das Lager der Öffentlichkeit bekannt.' },
      ],
      solution: 'Falsch sind die Sammelverurteilung ohne Einzelnachweis und die vollständige Aufarbeitung',
      explanation: 'Das Mordrecht verlangte den Nachweis individueller Schuld. Viele Beteiligte wurden nie angeklagt.',
    }),
  ],
  [
    'wer-handelte',
    'Aufarbeitung geschah nicht an einer einzigen Stelle. Gerichte, Parlament und Behörden hatten verschiedene Aufgaben.',
    classify('NS-Verbrechen und Rechtsstaat: Wer handelte hier?', ['Gericht', 'Parlament', 'Behörde'], [
      ['Zehn Angehörige eines Einsatzkommandos werden in Ulm verurteilt', 0],
      ['Die Frist für die Verfolgung von Mord wird 1965 verschoben', 1],
      ['Die Verjährung für Mord wird 1979 abgeschafft', 1],
      ['In Ludwigsburg werden Vorermittlungen zusammengetragen', 2],
      ['Das Verschieben der Frist wird in Karlsruhe 1969 bestätigt', 0],
    ], 'Das Bundesverfassungsgericht hielt die Regelung von 1965 für vereinbar mit dem Grundgesetz. Die Zentrale Stelle klagt selbst nicht an, sie gibt Fälle an Staatsanwaltschaften ab.'),
    VERJAEHRUNG,
  ],
])

// ---------------------------------------------------------------------------
// A4.9  Wie vom Krieg erzählen? Deutungen in der Bundesrepublik
// ---------------------------------------------------------------------------
const HEUSS_1949 = original('Theodor Heuss', 'Rede im Parlamentarischen Rat (Auszüge)', 1949, 'Rede vom 8. Mai 1949, zitiert nach Wissenschaftliche Dienste des Bundestages: Der 8. Mai 1945 in der deutschen Erinnerungskultur (2020)')
const ERHARD_1965 = original('Ludwig Erhard', 'Ansprache zum 20. Jahrestag des Kriegsendes (Auszug)', 1965, 'zitiert nach Wissenschaftliche Dienste des Bundestages (2020)')
const EISENHOWER_1951 = translated('Dwight D. Eisenhower', 'Erklärung über den deutschen Soldaten', 1951, 'eigene Übersetzung aus dem Englischen; Foreign Relations of the United States 1951, Band III, Teil 1')
const ADENAUER_1952 = original('Konrad Adenauer', 'Erklärung im Bundestag (Auszüge)', 1952, 'Deutscher Bundestag, Plenarprotokoll 1/240 vom 3. Dezember 1952')

const WD_8MAI: Ref = ['Wissenschaftliche Dienste Bundestag: Der 8. Mai 1945', 'https://www.bundestag.de/resource/blob/693818/1e854c65561793041545009d1787231b/Der-8-Mai-1945-75-Jahre-data.pdf']
const WEHRMACHT: Ref = ['bpb: Die Wehrmachtsausstellung', 'https://www.bpb.de/themen/nationalsozialismus-zweiter-weltkrieg/dossier-nationalsozialismus/244026/wehrmachtsausstellung/']
const FRUS: Ref = ['Office of the Historian: FRUS 1951, III/1, Dok. 243', 'https://history.state.gov/historicaldocuments/frus1951v03p1/d243']

const AKTEURE = topic('kriegsdeutung', WD_8MAI, [
  [
    'heuss-paradox',
    'Vier Jahre nach Kriegsende verabschiedete der Parlamentarische Rat das Grundgesetz. Theodor Heuss, bald erster Bundespräsident, sprach dabei auch über den Tag der Kapitulation.',
    mc('Heuss sagte 1949 über den 8. Mai 1945, „wir“ seien „erlöst und vernichtet in einem gewesen“. Was meint er?', 'Das Ende der Diktatur fiel mit Niederlage und Zerstörung zusammen', ['Befreit worden seien die Gegner Hitlers, vernichtet allein seine Anhänger', 'Die Besatzungsmächte hätten erst befreit und danach die Städte zerstört', 'Vernichtet sei der Staat 1945, erlöst habe ihn erst das Grundgesetz'], 'Heuss hält beide Erfahrungen zusammen: Befreiung von der Diktatur und vollständige Niederlage. Er nannte dies eine tragische und fragwürdige Paradoxie.'),
  ],
  [
    'eisenhower',
    'Als Oberbefehlshaber der NATO sprach Dwight D. Eisenhower 1951 mit früheren deutschen Generälen. Im Westen wurde damals über einen deutschen Beitrag zur Verteidigung beraten.',
    source({
      mode: 'text',
      question: 'Eisenhower, 1951: Welcher Satz trennt Soldaten von der Führung, welcher spricht eine Ehrerklärung aus, welcher weist Schuld Einzelnen zu?',
      source: EISENHOWER_1951,
      categories: ['Abgrenzung', 'Ehrerklärung', 'Einzelschuld'],
      segments: [
        { text: 'Ich habe erkannt, dass es einen wirklichen Unterschied zwischen dem regulären deutschen Soldaten und Offizier und Hitler und seiner verbrecherischen Gruppe gibt.', category: 'Abgrenzung' },
        { text: 'Ich für meine Person glaube nicht, dass der deutsche Soldat als solcher seine Ehre verloren hat.', category: 'Ehrerklärung' },
        { text: 'Die Tatsache, dass bestimmte Personen im Krieg unehrenhafte und verabscheuungswürdige Taten begangen haben, fällt auf die betroffenen Einzelnen zurück und nicht auf die große Mehrheit der deutschen Soldaten und Offiziere.', category: 'Einzelschuld' },
      ],
      solution: 'Unterschied zu Hitler: Abgrenzung; Ehre nicht verloren: Ehrerklärung; Taten fallen auf Einzelne zurück: Einzelschuld',
      explanation: 'Die Erklärung entlastete die Masse der Soldaten. Die spätere Forschung hat die Beteiligung der Wehrmacht an Verbrechen deutlich breiter beschrieben.',
    }),
    FRUS,
  ],
  [
    'adenauer-soldaten',
    'Ende 1952 debattierte der Bundestag über die Europäische Verteidigungsgemeinschaft. Dafür sollten auch Deutsche wieder Uniform tragen.',
    source({
      mode: 'evidence',
      question: 'Adenauer, 1952: These: „Die Ehrung der Soldaten dient auch einem Ziel für die Gegenwart.“ Markiere die Stelle, die dieses Ziel nennt.',
      source: ADENAUER_1952,
      statement: 'Adenauer will soldatische Werte mit der neuen Ordnung verbinden.',
      segments: [
        { text: 'Ich möchte heute vor diesem Hohen Hause im Namen der Bundesregierung erklären, daß wir alle Waffenträger unseres Volkes, die im Namen der hohen soldatischen Überlieferung ehrenhaft zu Lande, auf dem Wasser und in der Luft gekämpft haben, anerkennen.' },
        { text: 'Wir sind überzeugt, daß der gute Ruf und die große Leistung des deutschen Soldaten trotz aller Schmähungen während der vergangenen Jahre in unserem Volke noch lebendig sind und auch bleiben werden.' },
        { text: 'Es muß unsere gemeinsame Aufgabe sein — und ich bin sicher, wir werden sie lösen —, die sittlichen Werte des deutschen Soldatentums mit der Demokratie zu verschmelzen.', evidence: true },
      ],
      solution: 'Die sittlichen Werte des Soldatentums mit der Demokratie verschmelzen',
      explanation: 'Anerkennung und Lob des Rufs blicken zurück, erst die Verschmelzung mit der Demokratie ist eine Aufgabe. Anerkannt wird zudem nur, wer „ehrenhaft“ gekämpft habe. Wer das war, lässt die Erklärung offen.',
    }),
    ['Deutscher Bundestag: Plenarprotokoll 1/240', 'https://dserver.bundestag.de/btp/01/01240.pdf'],
  ],
  [
    'warum-ehrung',
    'Anfang der 1950er-Jahre veränderte der Ost-West-Konflikt die Lage. Aus früheren Feinden sollten Verbündete werden.',
    mc('Warum würdigten Eisenhower und Adenauer um 1951/52 öffentlich die deutschen Soldaten?', 'Ein westdeutscher Verteidigungsbeitrag brauchte frühere Berufssoldaten', ['Die Nürnberger Urteile gegen die Wehrmachtsführung wurden aufgehoben', 'Die Kriegsgefangenen in der Sowjetunion waren gerade alle zurückgekehrt', 'Die Historiker hatten die Verbrechen der Wehrmacht inzwischen widerlegt'], 'Ohne frühere Offiziere ließen sich neue Streitkräfte kaum aufbauen. Viele von ihnen forderten dafür eine Ehrenerklärung.'),
    FRUS,
  ],
  [
    'nuernberg-okw',
    'Im Nürnberger Prozess war auch angeklagt, ob Generalstab und Oberkommando der Wehrmacht als verbrecherische Organisation gelten sollten. Das Urteil wurde später häufig missverstanden.',
    classify('1946 erklärte Nürnberg Generalstab und OKW nicht zur verbrecherischen Organisation. Ist der Schluss damit gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Über die persönliche Schuld eines Offiziers war gesondert zu entscheiden', 0],
      ['Die Spitzenmilitärs galten rechtlich nicht als feste „Organisation“', 0],
      ['Die Wehrmacht als Ganze war damit von Verbrechen freigesprochen', 1],
      ['Wer als Offizier nur Befehle befolgt hatte, blieb damit straffrei', 1],
    ], 'Die Entscheidung betraf die Frage, ob schon die Zugehörigkeit zu dieser Gruppe strafbar sein sollte. Einzelne Befehlshaber wie Keitel und Jodl wurden verurteilt. In der Debatte über die „saubere Wehrmacht“ wurde das oft verwischt.'),
    ['Avalon Project: Nürnberger Urteil, angeklagte Organisationen', 'https://avalon.law.yale.edu/imt/judorg.asp'],
  ],
  [
    'opfer-entlastung-verantwortung',
    'Nach 1945 konnten Deutsche vom Krieg auf sehr verschiedene Weise erzählen. Manche Erzählungen richteten den Blick auf eigenes Leid, andere auf die Frage, wer beteiligt war.',
    classify('Deutungen des Krieges: Welche Blickrichtung zeigt die Aussage?', ['eigenes Leid', 'Entlastung', 'Beteiligung'], [
      ['Bombennächte und Flucht stehen im Mittelpunkt der Erinnerung', 0],
      ['Die Wehrmacht habe anständig gekämpft, Verbrechen seien Sache der SS gewesen', 1],
      ['Einfache Soldaten hätten von den Morden nichts mitbekommen', 1],
      ['Einheiten der Wehrmacht waren an Verbrechen im Osten beteiligt', 2],
      ['Die Heeresführung trug den Vernichtungskrieg mit', 2],
    ], 'Die drei Blickrichtungen schließen sich nicht in jeder Familiengeschichte aus. Problematisch wird es, wenn eigenes Leid die Verantwortung für fremdes verdeckt.'),
    WEHRMACHT,
  ],
  [
    'ursache-wirkung',
    'Das Bild der Wehrmacht hing eng mit der politischen Lage zusammen. Spätere Generationen stellten andere Fragen als die Kriegsteilnehmer.',
    cause('Die „saubere Wehrmacht“: Was folgte worauf?', [
      ['Im Kalten Krieg sollen Deutsche zur Verteidigung beitragen', 'Politiker würdigen öffentlich die früheren Soldaten'],
      ['Die Masse der Soldaten gilt öffentlich als unbelastet', 'Das Bild einer „sauberen Wehrmacht“ verfestigt sich'],
      ['Eine Wanderausstellung zeigt Fotos und Dokumente zu Verbrechen', 'Der Bundestag debattiert 1997 über die Rolle der Wehrmacht'],
    ], 'Die Ausstellung des Hamburger Instituts für Sozialforschung war ab 1995 in vielen Städten zu sehen. Sie wollte das Bild der unbeteiligten Armee widerlegen.'),
    WEHRMACHT,
  ],
  [
    'begriffe',
    'Deutungskämpfe werden oft mit Schlagworten geführt. Ein Historikerstreit entzündete sich in den 1980er-Jahren an der Frage, wie NS-Verbrechen einzuordnen seien.',
    match('Krieg und Erinnerung: Ordne die Erklärungen zu.', [
      ['Opferdiskurs', 'Die Deutschen erscheinen vor allem als Leidtragende'],
      ['saubere Wehrmacht', 'Annahme, die Armee habe sich aus Verbrechen herausgehalten'],
      ['Historikerstreit', 'Debatte um die Vergleichbarkeit der NS-Verbrechen'],
      ['20. Juli 1944', 'Umsturzversuch von Offizieren um Stauffenberg'],
    ], 'Gesetz über die Rückkehr entlassener Beamter', 'Begriffe wie „saubere Wehrmacht“ fassen eine Deutung zusammen. Ob sie zutrifft, muss an Quellen geprüft werden.'),
  ],
  [
    'widerstand',
    'Auch der Widerstand wurde in beiden deutschen Staaten unterschiedlich erzählt. Jede Seite hob Gruppen hervor, die zu ihrem Selbstbild passten.',
    classify('Widerstand und Kriegsende in der Erinnerung: Eher Bundesrepublik oder DDR?', ['Bundesrepublik', 'DDR'], [
      ['Der 20. Juli wird zu einem Vorbild für die neue Bundeswehr', 0],
      ['Lange gelten die Verschwörer manchen als Eidbrecher', 0],
      ['Kommunistische Widerstandskämpfer stehen ganz vorn', 1],
      ['Die Rote Armee wird als Befreierin gefeiert', 1],
    ], 'Die Bundesrepublik stützte sich besonders auf den 20. Juli und die Weiße Rose. Die DDR stellte den kommunistischen Widerstand heraus.'),
  ],
  [
    'opfergruppen',
    'Gedenken wählt aus, wessen Leid öffentlich sichtbar wird. In den Anfangsjahren der Bundesrepublik standen bestimmte Gruppen weit vorn.',
    multi('Wessen Leid stand im öffentlichen Gedenken der frühen Bundesrepublik besonders im Vordergrund? Wähle zwei.', ['Gefallene und vermisste Soldaten', 'Flüchtlinge und Vertriebene'], ['Verfolgte Sinti und Roma', 'Sowjetische Kriegsgefangene'], 'Sinti und Roma sowie sowjetische Kriegsgefangene fanden erst viel später breitere Beachtung. Das zeigt, dass Erinnerung auch von politischen Interessen und Sprechern abhängt.'),
  ],
  [
    'ausstellung-streit',
    'Die erste Wehrmachtsausstellung löste in vielen Städten Demonstrationen und heftige Debatten aus. Millionen deutsche Männer hatten in dieser Armee gedient.',
    mc('Warum löste die erste Wehrmachtsausstellung so heftigen Streit aus?', 'Sie rührte an das Bild, das viele Familien von Vätern und Großvätern hatten', ['Sie erklärte die gesamte Wehrmacht nach Nürnberger Recht für verbrecherisch', 'Sie stützte sich auf Akten, die erst kurz zuvor aus Moskau gekommen waren', 'Sie trat als amtliche Darstellung der Bundesregierung zu diesem Krieg auf'], 'Vieles war Fachleuten schon bekannt, erreichte nun aber ein breites Publikum. Damit wurde die Frage persönlich.'),
    WEHRMACHT,
  ],
  [
    'achter-mai',
    'Der Tag des Kriegsendes hatte in beiden deutschen Staaten lange unterschiedliches Gewicht. Die DDR machte ihn 1950 zum Feiertag.',
    classify('Der 8. Mai 1945: Welche Deutung steckt in der Formulierung?', ['Niederlage', 'Befreiung', 'beides'], [
      ['„Tag des Zusammenbruchs“', 0],
      ['„Tag der bedingungslosen Kapitulation“', 0],
      ['„Tag der Befreiung vom Hitlerfaschismus“', 1],
      ['„erlöst und vernichtet in einem“', 2],
    ], 'Wörter wie „Zusammenbruch“ und „Befreiung“ tragen schon eine Deutung in sich. Heuss hielt 1949 beide Seiten zusammen.'),
  ],
  [
    'heuss-erhard',
    'Zwanzig Jahre nach Kriegsende sprach Bundeskanzler Ludwig Erhard über den Zusammenbruch. Seine Worte lassen sich mit Heuss vergleichen.',
    source({
      mode: 'evidence',
      question: 'Heuss 1949 und Erhard 1965: These: „Die Niederlage hatte eine Vorgeschichte im eigenen Land.“ Markiere die Stelle, die das ausspricht.',
      source: HEUSS_1949,
      statement: 'Eine der beiden Stimmen sieht vor dem militärischen Ende bereits einen Verfall.',
      segments: [
        { text: 'Im Grunde genommen bleibt dieser 8. Mai 1945 die tragischste und fragwürdigste Paradoxie der Geschichte für jeden von uns.' },
        { text: 'Weil wir erlöst und vernichtet in einem gewesen sind.' },
      ],
      second: {
        source: ERHARD_1965,
        segments: [
          { text: 'Wir erkennen es heute noch deutlicher als damals, dass dem militärischen Zusammenbruch ein geistiger und moralischer Verfall vorausgegangen war.', evidence: true },
        ],
      },
      solution: 'Erhards Satz vom geistigen und moralischen Verfall',
      explanation: 'Erhard verlegt den Bruch vor das Kriegsende. Heuss beschreibt dagegen die Widersprüchlichkeit des Tages selbst.',
    }),
  ],
  [
    'entlastung-gegenbeleg',
    'Die Behauptung einer unbeteiligten Armee stützte sich auf mehrere Argumente. Die Forschung hat ihnen Befunde aus den Akten entgegengestellt.',
    classify('„Saubere Wehrmacht“: Ist das ein Entlastungsargument oder ein Befund dagegen?', ['Entlastung', 'Gegenbefund'], [
      ['Die Morde seien allein Sache von SS und Polizei gewesen', 0],
      ['Soldaten hätten ohne eigenen Spielraum nur gehorcht', 0],
      ['Der „Kommissarbefehl“ von 1941 ging an die Truppe', 1],
      ['Sowjetische Gefangene starben massenhaft in Lagern der Wehrmacht', 1],
    ], 'Der Kommissarbefehl ordnete an, politische Offiziere der Roten Armee zu erschießen. Solche Befunde zeigen, dass die Wehrmacht selbst Verbrechen befahl und ausführte.'),
    WEHRMACHT,
  ],
  [
    'scheel-1975',
    'Bundespräsident Walter Scheel sprach 1975 zum dreißigsten Jahrestag des Kriegsendes über Verantwortung und Schuld. Seine Rede lässt sich mit den Erklärungen der frühen 1950er-Jahre vergleichen.',
    mc('Scheel sagte 1975: „Adolf Hitler war kein unentrinnbares Schicksal. Er wurde gewählt.“ Mit welcher verbreiteten Deutung brach er damit?', 'Ein verführtes Volk und wenige Täter an der Spitze stünden sich gegenüber', ['Die Niederlage von 1945 sei zugleich eine Befreiung von der Diktatur gewesen', 'Die Teilung Europas sei eine Folge des Krieges und des Jahres 1945', 'Dem militärischen Zusammenbruch sei ein moralischer Verfall vorausgegangen'], 'Mit dem Hinweis auf die Wahl erscheint Hitlers Herrschaft nicht mehr als Verhängnis, das über ein unbeteiligtes Volk kam. Die Verantwortung der Wähler rückt in den Blick.'),
    ['Archiv des Liberalismus: Scheel, Ansprache 1975 (Faksimile)', 'https://www.freiheit.org/sites/default/files/2020-05/scheel_rede_0.pdf'],
  ],
])

// ---------------------------------------------------------------------------
// A4.10  Das Erbe von 1848 und „Erbe und Tradition“ in der DDR
// ---------------------------------------------------------------------------
const HEINEMANN_VERFASSUNG = original('Gustav Heinemann', 'Ansprache zur Eröffnung der Erinnerungsstätte in Rastatt (Auszüge)', 1974, 'Rede vom 26. Juni 1974, zitiert nach Bundesarchiv: Revolutionsmuseum Rastatt (2024)')
const HEINEMANN_DDR = original('Gustav Heinemann', 'Ansprache in Rastatt zum Geschichtsbild der DDR (Auszüge)', 1974, 'Rede vom 26. Juni 1974, zitiert nach Bundesarchiv: Revolutionsmuseum Rastatt (2024)')

const RASTATT: Ref = ['Bundesarchiv: Revolutionsmuseum Rastatt (Broschüre)', 'https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Pressemitteilungen/2024-07-12_broschuere-revolutionsmuseum-barch.pdf']
const JEISMANN: Ref = ['bpb: Jeismann, Die Einheit der Nation im Geschichtsbild der DDR (APuZ 1983)', 'https://www.bpb.de/shop/zeitschriften/apuz/archiv/532753/']
const PAULSKIRCHE: Ref = ['bpb: Die Paulskirche in der deutschen Ideengeschichte (APuZ)', 'https://www.bpb.de/shop/zeitschriften/apuz/archiv/538379/']

const QUELLEN = topic('erbe', JEISMANN, [
  [
    'heinemann-verfassung',
    'Bundespräsident Gustav Heinemann setzte sich dafür ein, in Rastatt an die Freiheitsbewegungen zu erinnern. Die Stadt war 1849 ein letzter Schauplatz der Revolution.',
    source({
      mode: 'text',
      question: 'Heinemann in Rastatt, 1974: Geht es im Satz um die Reichsverfassung selbst oder um den Kampf für sie?',
      source: HEINEMANN_VERFASSUNG,
      categories: ['Verfassung', 'Kampf'],
      segments: [
        { text: 'Es war das Jahr 1849, in dem die Nationalversammlung in der Frankfurter Paulskirche eine Reichsverfassung verabschiedete.', category: 'Verfassung' },
        { text: 'Sie war die erste demokratische Verfassung Deutschlands.', category: 'Verfassung' },
        { text: 'Sie ist die Einzige, die von einer Volksbewegung mit Waffen verteidigt wurde.', category: 'Kampf' },
        { text: 'Für sie haben in Sonderheit hier in Rastatt Männer und sogar Frauen gekämpft, geblutet und ihr Leben gelassen.', category: 'Kampf' },
      ],
      solution: 'Verabschiedung und erste demokratische Verfassung: Verfassung; Verteidigung mit Waffen und Opfer: Kampf',
      explanation: 'Heinemann verbindet Parlament und Volksbewegung. So erscheint die Revolution als Wurzel der Demokratie von unten.',
    }),
    RASTATT,
  ],
  [
    'heinemann-ddr',
    'In den 1970er-Jahren beriefen sich beide deutschen Staaten auf Teile der Geschichte. Heinemann sah in der Art, wie die DDR das tat, eine Herausforderung.',
    source({
      mode: 'evidence',
      question: 'Heinemann in Rastatt, 1974: Die Rede beginnt mit Kritik an der DDR. Markiere die Stelle, an der er den Vorwurf gegen das eigene Publikum wendet.',
      source: HEINEMANN_DDR,
      statement: 'Nicht nur das Handeln der anderen, auch eigenes Versäumnis ist Thema.',
      segments: [
        { text: 'In der DDR pflegt man bewusst revolutionäre Überlieferungen.' },
        { text: '[…] Sie werden aber in Entwicklungsstufen zum kommunistischen Zwangsstaat verfremdet.' },
        { text: 'Unerträglich ist es, dass wir dem durch eigene Untätigkeit Vorschub leisten und uns so einen Teil unserer Geschichte entwenden lassen.', evidence: true },
      ],
      solution: 'Der Satz über die eigene Untätigkeit',
      explanation: 'Mit „wir“ und „eigene Untätigkeit“ wird aus der Kritik an der DDR eine Aufforderung an die Bundesrepublik, sich die Freiheitsbewegungen selbst anzueignen.',
    }),
    RASTATT,
  ],
  [
    'schwarz-rot-gold',
    'Die Farben Schwarz-Rot-Gold waren im 19. Jahrhundert ein Zeichen der Einheits- und Freiheitsbewegung. 1949 entstanden zwei deutsche Staaten mit eigenen Flaggen.',
    mc('Warum führten 1949 sowohl die Bundesrepublik als auch die DDR Schwarz-Rot-Gold als Staatsfarben?', 'Beide wollten an die Einheits- und Freiheitsbewegung von 1848 anknüpfen', ['Beide hatten die Farben von den Besatzungsmächten gemeinsam vorgeschrieben bekommen', 'Beide übernahmen damit die Flagge, die im Kaiserreich von 1871 gegolten hatte', 'Beide wollten sich damit von der Verfassung der Weimarer Republik absetzen'], 'Jede Seite verstand sich als rechtmäßige Erbin. Erst 1959 fügte die DDR Hammer, Zirkel und Ährenkranz in ihre Flagge ein.'),
    PAULSKIRCHE,
  ],
  [
    'brd-ddr-1848',
    'Die Revolution von 1848/49 hatte verschiedene Seiten: ein Parlament, Grundrechte, aber auch Barrikaden und bewaffnete Kämpfe. Je nach Standpunkt wurde anderes hervorgehoben.',
    classify('1848 im geteilten Deutschland: Welcher Schwerpunkt passt eher zur Bundesrepublik, welcher zur DDR?', ['Bundesrepublik', 'DDR'], [
      ['Die Paulskirche als Wiege des deutschen Parlaments', 0],
      ['Die Grundrechte von 1849 als Vorläufer des Grundgesetzes', 0],
      ['Barrikadenkämpfer und Arbeiter als eigentliche Träger', 1],
      ['Eine Stufe auf dem Weg zum Arbeiter-und-Bauern-Staat', 1],
    ], 'Die Akzente sind Schwerpunkte, keine starren Lager. Auch in der Bundesrepublik erinnerte Heinemann ausdrücklich an die Volksbewegung.'),
    PAULSKIRCHE,
  ],
  [
    'jeismann-wandel',
    'Die DDR hatte sich anfangs nur auf ausgewählte Teile der deutschen Geschichte berufen. Der Historiker Karl-Ernst Jeismann beschrieb 1983 eine Veränderung.',
    mc('Welchen Wandel im DDR-Geschichtsbild beschrieb Karl-Ernst Jeismann 1983?', 'Die DDR beanspruchte nun die ganze deutsche Geschichte als ihr Erbe', ['Die DDR beschränkte ihr Erbe nun strenger auf Arbeiter und aufständische Bauern', 'Die DDR erklärte die Zeit vor 1945 zum gemeinsamen Erbe zweier Nationen', 'Die DDR überließ Preußen und die Reformation nun der Bundesrepublik'], 'Jeismann sah in der Rückkehr des Friedrich-Denkmals und der Aufwertung Luthers Zeichen dafür. Die DDR verstand sich als Ergebnis dieser Geschichte.'),
  ],
  [
    'personen',
    'Zum „Erbe“ gehörten Personen und Bewegungen, die die DDR in ihr Geschichtsbild einordnete. Manche wurden von Anfang an gefeiert, andere erst spät aufgewertet.',
    match('Geschichtsbild der DDR: Ordne die Erklärungen zu.', [
      ['Bauernkrieg', 'Erhebung, die als frühe bürgerliche Revolution galt'],
      ['Thomas Müntzer', 'Prediger, der früh als Volksheld gefeiert wurde'],
      ['Martin Luther', 'Reformator, der 1983 mit einem großen Gedenkjahr geehrt wurde'],
      ['Friedrich II.', 'König, dessen Reiterstandbild nach Ost-Berlin zurückkehrte'],
    ], 'Kanzler, den die DDR zum Gründer ihres Staates erklärte', 'Die Aufwertung Luthers und Friedrichs änderte nicht, dass die SED die Deutung vorgab. Sie ordnete die Personen in ihre Sicht der Geschichte ein.'),
  ],
  [
    'doppelter-anspruch',
    'Die Revolution von 1848/49 war in beiden deutschen Staaten ein Bezugspunkt, obwohl diese gegensätzliche Ordnungen hatten. Heinemann und die SED beriefen sich beide auf sie.',
    mc('Warum konnten sich Bundesrepublik und DDR beide als Erben der Revolution von 1848/49 darstellen?', 'Parlament und Barrikaden boten jeder Seite ein Stück, das sie betonen konnte', ['Die Revolution hatte eine Verfassung durchgesetzt, die bis 1933 in Kraft blieb', 'Die Nationalversammlung hatte zugleich eine liberale und eine sozialistische Verfassung beschlossen', 'Beide Staaten hatten sich 1949 auf eine gemeinsame Deutung der Revolution geeinigt'], 'Zur Revolution gehörten die Paulskirche mit den Grundrechten ebenso wie die Volksbewegung mit Waffen. Jede Seite wählte aus, was zu ihrem Selbstbild passte.'),
    PAULSKIRCHE,
  ],
  [
    'ursache-wirkung',
    'Beide Staaten brauchten eine Herkunftserzählung. Die Konkurrenz um die Vergangenheit hatte sichtbare Folgen.',
    cause('Konkurrenz um die Geschichte: Welche Folge gehört zu welchem Anlass?', [
      ['Die DDR beruft sich auf revolutionäre Überlieferungen', 'Heinemann wirbt für eine Gedenkstätte in Rastatt'],
      ['Die DDR will als Erbin der ganzen Geschichte gelten', 'Luther und Friedrich II. werden neu bewertet'],
      ['Die SED sieht in der Geschichte Stufen zum Sozialismus', 'Bauernkrieg und 1848 werden als Vorläufer gefeiert'],
    ], 'Erinnerung war im geteilten Deutschland immer auch Abgrenzung. Jede Seite wollte die bessere Erbin sein.'),
    RASTATT,
  ],
  [
    'erbe-tradition',
    'Seit Anfang der 1980er-Jahre diskutierten Historiker der DDR über „Erbe und Tradition“. Die beiden Wörter meinen nicht dasselbe.',
    mc('Was unterschied in der DDR-Debatte der 1980er-Jahre das „Erbe“ von der „Tradition“?', 'Erbe meint die gesamte Vergangenheit, Tradition den bejahten Teil davon', ['Erbe meint nur Bauwerke, Tradition nur überlieferte Feste und Bräuche', 'Erbe meint die westdeutsche, Tradition die ostdeutsche Vergangenheit', 'Erbe meint die Zeit vor 1945, Tradition die Jahre nach der Gründung'], 'So konnte sich die DDR auch mit sperrigen Teilen der Geschichte befassen. Bejaht und fortgeführt werden sollte nur ein Ausschnitt.'),
    ['Rosa-Luxemburg-Stiftung Sachsen: Die Erbedebatte in der DDR-Historiographie (1995)', 'https://rosalux.de/fileadmin/ls_sachsen/dokumente/Publikationen/Mitteilungen/Mitteilungen_16_1995.pdf'],
  ],
  [
    'neubewertung',
    'Ab den späten 1970er-Jahren öffnete sich die DDR-Geschichtspolitik für Gestalten, die zuvor kritisch gesehen worden waren. Die Änderungen waren auch im Stadtbild zu erkennen.',
    multi('Welche zwei Vorgänge zeigen die Neubewertung im DDR-Geschichtsbild um 1980?', ['Das Reiterstandbild Friedrichs II. kehrt in die Innenstadt zurück', 'Zu Luthers 500. Geburtstag gibt es ein staatliches Gedenkjahr'], ['Die Ruine des Berliner Stadtschlosses wird auf Beschluss gesprengt', 'Der Bauernkrieg wird als Thema aus dem Geschichtsbild gestrichen'], 'Die Sprengung des Schlosses geschah schon 1950 und gehört zur früheren Ablehnung. Der Bauernkrieg blieb ein wichtiger Bezugspunkt.'),
  ],
  [
    'angeeignet',
    'In den 1950er-Jahren legte die SED fest, welche Traditionen der Geschichtsunterricht pflegen sollte. Anderes wurde als Irrweg dargestellt.',
    classify('DDR-Geschichtsbild der 1950er-Jahre: Wurde es als eigene Tradition angeeignet oder abgelehnt?', ['angeeignet', 'abgelehnt'], [
      ['Der Bauernkrieg von 1525', 0],
      ['Die Befreiungskriege gegen Napoleon', 0],
      ['Die Novemberrevolution von 1918', 0],
      ['Der preußische Militarismus', 1],
      ['Friedrich II. als Vertreter der Junker', 1],
    ], 'Jeismann nennt als gepflegte Traditionen auch die Revolution von 1848 und den Kampf der Arbeiterbewegung. Preußen galt lange als Hort des Militarismus.'),
  ],
  [
    'orte',
    'Die Reformation und der Bauernkrieg haben Spuren in vielen Städten hinterlassen. Die DDR konnte nur dort gedenken, wo die Orte auf ihrem Gebiet lagen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Welche dieser Orte zu Reformation und Bauernkrieg lagen auf dem Gebiet der DDR?',
      places: [
        { id: 'wittenberg', name: 'Wittenberg', lon: 12.65, lat: 51.87 },
        { id: 'muehlhausen', name: 'Mühlhausen', lon: 10.45, lat: 51.21 },
        { id: 'eisleben', name: 'Eisleben', lon: 11.55, lat: 51.53 },
        { id: 'worms', name: 'Worms', lon: 8.36, lat: 49.63 },
        { id: 'augsburg', name: 'Augsburg', lon: 10.9, lat: 48.37 },
        { id: 'memmingen', name: 'Memmingen', lon: 10.18, lat: 47.98 },
      ],
      targets: ['wittenberg', 'muehlhausen', 'eisleben'],
      solution: 'Wittenberg, Mühlhausen und Eisleben',
      explanation: 'Wittenberg und Eisleben sind mit Luther verbunden, Mühlhausen mit Müntzer. Worms, Augsburg und Memmingen lagen in der Bundesrepublik.',
    }),
  ],
  [
    'deutungshoheit',
    'Auch nach der Neubewertung bestimmte die SED, wie Geschichte gedeutet wurde. Neue Personen wurden in das bestehende Bild eingefügt.',
    classify('DDR-Geschichtsbild um 1980: Ist das neu oder bleibt es wie zuvor?', ['neu', 'bleibt'], [
      ['Luther wird mit einem staatlichen Jubiläum gewürdigt', 0],
      ['Das Reiterdenkmal Friedrichs II. kehrt ins Stadtbild zurück', 0],
      ['Die Parteiführung behält sich vor, wie solche Gestalten zu deuten sind', 1],
      ['Der Rückgriff auf Geschichte soll die Herrschaft der Gegenwart begründen', 1],
    ], 'Neu war die Breite dessen, worauf sich der Staat berief. Wozu die Geschichte dienen sollte und wer darüber entschied, änderte sich nicht.'),
  ],
  [
    'jubilaeum-1948',
    'Schon 1948, zum hundertsten Jahrestag, stritten Ost und West darum, wer das Erbe der Revolution vertrete. Beide Seiten nutzten das Jubiläum für ihre Vorstellungen von der Zukunft Deutschlands.',
    classify('1848 als Argument: Welche Seite setzte den Bezug ein, und wofür?', ['SED und Umfeld', 'Westdeutschland'], [
      ['Die SED beruft zum Jubiläum den Zweiten Volkskongress ein', 0],
      ['Der Volkskongress fordert einen Volksentscheid zur Einheit', 0],
      ['Grundrechte als Aufgabe einer demokratischen Selbstgestaltung', 1],
      ['Die Paulskirche wird wieder aufgebaut und 1948 eingeweiht', 1],
    ], 'Das Jubiläum fiel in die Zeit, in der zwei Staaten entstanden. Der Bezug auf 1848 sollte jeweils den eigenen Weg rechtfertigen.'),
    PAULSKIRCHE,
  ],
  [
    'freiheitsorte',
    'Die Erinnerung an die Freiheits- und Einheitsbewegung hat feste Orte. Sie verteilen sich auf beide Teile des früheren Deutschlands.',
    match('Orte der Freiheits- und Nationalbewegung: Was verbindet man mit ihnen?', [
      ['Wartburg', 'Treffen der Burschenschaften im Jahr 1817'],
      ['Hambacher Schloss', 'Großes Fest für Einheit und Freiheit 1832'],
      ['Paulskirche', 'Tagungsort der ersten gesamtdeutschen Nationalversammlung'],
      ['Festung Rastatt', 'Ort, an dem die Revolution 1849 militärisch endete'],
    ], 'Schauplatz der Kaiserproklamation von 1871', 'Die Wartburg lag später in der DDR, die anderen drei Orte in der Bundesrepublik. Beide Staaten konnten so eigene Gedenkorte nutzen.'),
    PAULSKIRCHE,
  ],
])

// ---------------------------------------------------------------------------
// A4.11  DDR-Identitäten: verordnet und eigen
// ---------------------------------------------------------------------------
const JUGENDWEIHE_1955 = original('Zentraler Ausschuss für Jugendweihe', 'Gelöbnis zur Jugendweihe (Auszüge)', 1955, 'zitiert nach German History in Documents and Images, Zwei Gelöbnisse zur Jugendweihe')
const JUGENDWEIHE_1958 = original('Zentraler Ausschuss für Jugendweihe', 'Gelöbnis zur Jugendweihe, neue Fassung (Auszüge)', 1958, 'zitiert nach German History in Documents and Images, Zwei Gelöbnisse zur Jugendweihe')

const GELOEBNIS: Ref = ['GHDI: Zwei Gelöbnisse zur Jugendweihe 1955/1958', 'https://germanhistorydocs.org/de/die-besatzungszeit-und-die-entstehung-zweier-staaten-1945-1961/zwei-geloebnisse-zur-jugendweihe-1955-1958.pdf']
const SABROW: Ref = ['bpb: Sabrow, Historisierung der Zweistaatlichkeit (APuZ 2007)', 'https://www.bpb.de/apuz/30713/historisierung-der-zweistaatlichkeit']
const VERFASSUNG_1974 = original('Deutsche Demokratische Republik', 'Verfassung der DDR, Fassung von 1974 (Auszüge)', 1974, 'Gesetz vom 7. Oktober 1974, Art. 1 und 6')

const DDR_1974: Ref = ['documentarchiv: Verfassung der DDR in der Fassung von 1974', 'http://www.documentarchiv.de/ddr/verfddr.html']

const ALLTAG = topic('identitaet', SABROW, [
  [
    'geloebnis-1958',
    'Mit etwa vierzehn Jahren legten die meisten Jugendlichen in der DDR bei der Jugendweihe ein Gelöbnis ab. Es wurde ihnen Satz für Satz als Frage vorgelesen.',
    source({
      mode: 'text',
      question: 'Jugendweihe 1958: Worauf wird im jeweiligen Satz verpflichtet: auf den Staat, auf eine Gesellschaftsordnung oder auf ein Bündnis?',
      source: JUGENDWEIHE_1958,
      categories: ['Staat', 'Ordnung', 'Bündnis'],
      segments: [
        { text: 'Seid Ihr bereit, als treue Söhne und Töchter unseres Arbeiter-und-Bauern-Staates für ein glückliches Leben des ganzen deutschen Volkes zu arbeiten und zu kämpfen, so antwortet mir: […]', category: 'Staat' },
        { text: 'Seid Ihr bereit, mit uns gemeinsam Eure ganze Kraft für die große und edle Sache des Sozialismus einzusetzen […]', category: 'Ordnung' },
        { text: 'Seid Ihr bereit, für die Freundschaft der Völker einzutreten und mit dem Sowjetvolk und allen friedliebenden Menschen der Welt den Frieden zu sichern und zu verteidigen […]', category: 'Bündnis' },
      ],
      solution: 'Arbeiter-und-Bauern-Staat: Staat; Sache des Sozialismus: Ordnung; Sowjetvolk: Bündnis',
      explanation: 'Das Gelöbnis verbindet Staat, Sozialismus und Sowjetunion. So sollte Zugehörigkeit zur DDR eingeübt werden.',
    }),
    GELOEBNIS,
  ],
  [
    'geloebnis-vergleich',
    'Der Wortlaut des Gelöbnisses wurde nach wenigen Jahren geändert. An den Änderungen lässt sich ablesen, welche Ziele in den Vordergrund rückten.',
    source({
      mode: 'evidence',
      question: 'Jugendweihe 1955 und 1958: These: „1958 bindet das Gelöbnis stärker an den sozialistischen Staat.“ Markiere die zwei Stellen, die das zeigen.',
      source: JUGENDWEIHE_1955,
      statement: 'Die neue Fassung nennt Staat und Sozialismus ausdrücklich.',
      segments: [
        { text: '[…] dem Frieden der Welt, der Einheit unseres Vaterlandes und dem Aufbau des Sozialismus dienen.' },
        { text: '[…] um gemeinsam mit allen Patrioten für ein einheitliches, friedliebendes, demokratisches und ein unabhängiges Deutschland zu kämpfen?' },
      ],
      second: {
        source: JUGENDWEIHE_1958,
        segments: [
          { text: '[…] als treue Söhne und Töchter unseres Arbeiter-und-Bauern-Staates […]', evidence: true },
          { text: '[…] Eure ganze Kraft für die große und edle Sache des Sozialismus einzusetzen […]', evidence: true },
        ],
      },
      solution: 'Arbeiter-und-Bauern-Staat und Sache des Sozialismus (Fassung 1958)',
      explanation: 'Auch 1955 kommt der Sozialismus vor, steht aber neben Frieden und deutscher Einheit. 1958 rückt der eigene Staat ganz nach vorn.',
    }),
    GELOEBNIS,
  ],
  [
    'verfassung-1974-vergleich',
    'Die DDR änderte ihre Verfassung von 1968 nur sechs Jahre später in zentralen Punkten. Damals suchten Bonn und Ost-Berlin zugleich vertragliche Beziehungen zueinander.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung 1968 und 1974: Markiere in der Fassung von 1974 die zwei Stellen, mit denen sich die DDR stärker von der Bundesrepublik abgrenzt als zuvor.',
      source: VERFASSUNG_1968,
      statement: 'Zwei Formulierungen von 1974 verschieben die Zugehörigkeit von der Nation zu Klasse und Bündnis.',
      segments: [
        { text: 'Die Deutsche Demokratische Republik ist ein sozialistischer Staat deutscher Nation.' },
        { text: 'Die Deutsche Demokratische Republik hat getreu den Interessen des deutschen Volkes und der internationalen Verpflichtung aller Deutschen auf ihrem Gebiet den deutschen Militarismus und Nazismus ausgerottet […]' },
      ],
      second: {
        source: VERFASSUNG_1974,
        segments: [
          { text: 'Die Deutsche Demokratische Republik ist ein sozialistischer Staat der Arbeiter und Bauern.', evidence: true },
          { text: 'Die Hauptstadt der Deutschen Demokratischen Republik ist Berlin.' },
          { text: 'Die Deutsche Demokratische Republik ist für immer und unwiderruflich mit der Union der Sozialistischen Sowjetrepubliken verbündet.', evidence: true },
        ],
      },
      solution: '„Staat der Arbeiter und Bauern“ und das „unwiderrufliche“ Bündnis mit der Sowjetunion',
      explanation: 'An die Stelle der gemeinsamen Nation tritt die Klasse, das Bündnis wird als unauflöslich festgeschrieben. Die Hauptstadt galt schon vorher.',
    }),
    DDR_1974,
  ],
  [
    'jugendweihe-zweck',
    'Die Jugendweihe wurde in den 1950er-Jahren mit staatlicher Förderung durchgesetzt. Die Kirchen sahen darin eine Konkurrenz zu Konfirmation und Firmung.',
    mc('Welche Funktion sollte die Jugendweihe in der DDR vor allem erfüllen?', 'Ein weltliches Ritual, das Jugendliche an Staat und Weltanschauung bindet', ['Eine Feier, die vor allem den Übergang in die Berufsausbildung markieren sollte', 'Eine weltanschaulich neutrale Feier, die neben der Konfirmation stehen sollte', 'Eine Aufnahmefeier, mit der Jugendliche zugleich Mitglied der SED wurden'], 'Viele Familien erlebten die Feier auch als privates Fest. Vorgegebene Funktion und eigenes Erleben konnten auseinandergehen.'),
    GELOEBNIS,
  ],
  [
    'nation',
    'Seit 1972 erleichterten Verträge die Kontakte zwischen beiden deutschen Staaten. 1974 strich die DDR zugleich den Bezug auf die deutsche Nation aus Artikel 1 ihrer Verfassung.',
    mc('Warum strich die SED den Bezug auf die „deutsche Nation“ gerade in den Jahren der Entspannungspolitik aus der Verfassung?', 'Mehr Kontakte sollten nicht als Weg zu einer neuen Einheit verstanden werden', ['Die Bundesrepublik hatte im Grundlagenvertrag auf die Einheit endgültig verzichtet', 'Die Sowjetunion hatte der Bundesrepublik die Vertretung aller Deutschen zugestanden', 'Die Bevölkerung hatte sich in einer Volksabstimmung für zwei Nationen entschieden'], 'Die SED setzte der Annäherung eine Abgrenzung entgegen. Die Bundesrepublik hielt dagegen an der einen Nation fest.'),
    DDR_1974,
  ],
  [
    'verordnet-eigen',
    'Identität kann von oben angeboten oder im Alltag selbst hergestellt werden. In der DDR gab es beides nebeneinander.',
    classify('DDR-Identität: Eher von oben vorgegeben oder im Alltag selbst entstanden?', ['vorgegeben', 'selbst entstanden'], [
      ['Gelöbnis zur Jugendweihe mit festem Wortlaut', 0],
      ['Kampagnen zur „sozialistischen Nation“', 0],
      ['Tausch von Waren und Gefälligkeiten unter Bekannten', 1],
      ['Rückzug in Garten, Datsche und Freundeskreis', 1],
    ], 'Die Trennung ist nicht scharf, denn auch Betriebsfeiern oder Sportvereine konnten eigene Bindungen schaffen. Die Zuordnung zeigt, wo der Anstoß herkam.'),
  ],
  [
    'ursache-wirkung',
    'Das Selbstbild eines Staates trifft auf die Erfahrungen der Menschen. Manches wirkte erst nach dem Ende der DDR.',
    cause('Identität in und nach der DDR: Was folgte worauf?', [
      ['Das Westfernsehen zeigt täglich ein anderes Leben', 'Das offizielle Selbstbild verliert an Glaubwürdigkeit'],
      ['Waren des täglichen Bedarfs sind oft knapp', 'Tausch und Improvisation prägen den Alltag'],
      ['Nach 1990 erleben viele Betriebsschließungen und Entwertung', 'Rückblicke auf Zusammenhalt im Alltag nehmen zu'],
      ['Die SED will die Abgrenzung zur Bundesrepublik festigen', 'Die Verfassung verzichtet auf den Begriff „deutsche Nation“'],
    ], 'Der Rückblick nach 1990 erklärt sich nicht allein aus der DDR-Zeit. Auch die Erfahrungen des Umbruchs formten die Erinnerung.'),
  ],
  [
    'gedaechtnisse',
    'Der Zeithistoriker Martin Sabrow unterschied 2007 mehrere konkurrierende Gedächtnisse an die DDR. Sie werden von verschiedenen Gruppen getragen.',
    match('Erinnerungen an die DDR nach Sabrow: Ordne die Erklärungen zu.', [
      ['Revolutionsgedächtnis', 'Erinnerung an Bürgerbewegung und Sturz der Diktatur'],
      ['Anschlussgedächtnis', 'Sicht früherer Eliten, die Einheit sei Vereinnahmung gewesen'],
      ['Wendegedächtnis', 'Erzählung vieler, sich in Alltag und Umbruch behauptet zu haben'],
    ], 'Amtliche Chronik der Parteitage', 'Sabrow zeigt, dass es nicht die eine Erinnerung an die DDR gibt. Öffentlich dominiert das Revolutionsgedächtnis.'),
  ],
  [
    'aussagen-zuordnen',
    'Aussagen über die DDR klingen oft ganz verschieden, obwohl sie dieselbe Zeit betreffen. Sabrows Unterscheidung hilft beim Einordnen.',
    classify('Welches Gedächtnis nach Sabrow spricht aus der Äußerung?', ['Revolution', 'Anschluss', 'Alltag'], [
      ['„Wir haben die Diktatur friedlich zu Fall gebracht“', 0],
      ['„Die Bundesrepublik hat uns einfach übernommen“', 1],
      ['„Im Museum will ich unsere alte Küche wiedersehen“', 2],
      ['„Ohne die Montagsdemonstrationen wäre die Mauer geblieben“', 0],
    ], 'Die Äußerungen sind erfunden, die Typen stammen von Sabrow. Eine Person kann auch mehrere Sichtweisen in sich tragen.'),
  ],
  [
    'zeitzeuge-historiker',
    'Zeitzeugen erzählen, was sie erlebt haben und wie sie es heute sehen. Historiker vergleichen viele Quellen und fragen nach Strukturen.',
    mc('Eine Zeitzeugin sagt, sie habe in der DDR eine schöne Jugend gehabt. Ein Historiker beschreibt Überwachung an Schulen. Wie geht man damit um?', 'Beides kann zutreffen: Erinnerung zeigt Erleben, Forschung ordnet es ein', ['Die Erzählung widerlegt die Forschung, weil sie aus erster Hand stammt', 'Die Forschung widerlegt die Erzählung, weil Erinnerungen sich nachträglich ändern', 'Man zählt, welche der beiden Sichtweisen häufiger vertreten wird'], 'Persönliches Erleben und gesellschaftliche Strukturen liegen auf verschiedenen Ebenen. Eine gute Darstellung bezieht beide aufeinander.'),
  ],
  [
    'ostalgie',
    'Ab den 1990er-Jahren wurden Produkte, Fernsehfiguren und Alltagsgegenstände aus der DDR wieder beliebt. Dafür bürgerte sich ein Kunstwort ein.',
    multi('Was trifft auf die sogenannte „Ostalgie“ zu? Wähle zwei.', ['Ein Rückblick, der Alltagsdinge und Zusammenhalt hervorhebt', 'Auch eine Antwort auf die Umbrüche nach 1990'], ['Der Wunsch der Mehrheit nach Rückkehr zur Herrschaft der SED', 'Die amtliche Erinnerungspolitik der Bundesrepublik seit 1990'], 'Ostalgie bedeutet nicht unbedingt, die Diktatur zurückzuwünschen. Sie kann aber Unrecht ausblenden.'),
  ],
  [
    'zeitleiste',
    'Die staatliche Identitätspolitik der DDR setzte in verschiedenen Jahrzehnten unterschiedliche Akzente. Am Ende stand die friedliche Revolution.',
    timeline({
      mode: 'place',
      question: 'Identität in der DDR: Setze die Ereignisse auf die Zeitleiste.',
      axis: { min: 1950, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Erste große Jugendweihe', year: 1955, tolerance: 2 },
        { label: 'Bau der Berliner Mauer', year: 1961, tolerance: 1 },
        { label: '„Deutsche Nation“ wird gestrichen', year: 1974, tolerance: 3 },
        { label: 'Friedliche Revolution', year: 1989, tolerance: 1 },
      ],
      solution: 'Jugendweihe 1955, Mauerbau 1961, Verfassungsänderung 1974, Revolution 1989',
      explanation: 'Nach dem Mauerbau mussten sich die Menschen mit dem Staat arrangieren. Die spätere Streichung der „deutschen Nation“ sollte die Trennung auch ideell festigen.',
    }),
    DDR_1974,
  ],
  [
    'alltagswoerter',
    'Manche Wörter aus der DDR beschreiben, wie Menschen arbeiteten, einkauften und sich zurückzogen. Der Journalist Günter Gaus prägte für das Privatleben ein bekanntes Schlagwort.',
    match('Alltag in der DDR: Ordne die Erklärungen zu.', [
      ['Nischengesellschaft', 'Rückzug in private Kreise neben dem Staat'],
      ['Brigade', 'Arbeitsgruppe im Betrieb, oft mit gemeinsamen Feiern'],
      ['Intershop', 'Laden mit Westwaren gegen westliche Währung'],
      ['Datsche', 'Wochenendhäuschen als privater Freiraum'],
    ], 'Amt für die Zuteilung von Westreisen', 'Solche Alltagswelten konnten Distanz zum Staat schaffen. Zugleich waren Betriebe und Vereine eng mit ihm verbunden.'),
    ['GHDI: Gaus, Die Nischengesellschaft (1983)', 'https://germanhistorydocs.org/de/zwei-deutsche-staaten-1961-1989/ghdi:document-5058'],
  ],
  [
    'blogbeitrag',
    'Persönliche Erinnerungen werden heute auch im Netz erzählt. Dabei rutscht leicht ein Einzelerlebnis in eine Aussage über alle.',
    source({
      mode: 'evidence',
      question: 'Erfundener Blogbeitrag über die DDR: Markiere die zwei Sätze, die von eigener Erfahrung auf alle schließen.',
      source: invented('Erfundener Blogbeitrag: Meine Kindheit'),
      statement: 'Zwei Sätze verallgemeinern ein persönliches Erlebnis.',
      segments: [
        { text: 'Ich bin in einer Kleinstadt in Thüringen aufgewachsen und erinnere mich gern an unsere Hofgemeinschaft.' },
        { text: 'Bei uns hat keiner die Tür abgeschlossen, also gab es in der ganzen DDR kein Misstrauen.', evidence: true },
        { text: 'Meine Mutter stand oft lange für Obst an.' },
        { text: 'Ich habe nie von Überwachung gehört, deshalb wurde auch niemand überwacht.', evidence: true },
      ],
      solution: 'Sätze über fehlendes Misstrauen und fehlende Überwachung in der ganzen DDR',
      explanation: 'Das eigene Erlebnis kann wahr sein, trägt aber keine Aussage über das ganze Land. Zur Überwachung durch die Staatssicherheit gibt es umfangreiche Akten.',
    }),
  ],
  [
    'vielfalt',
    'Von „der“ DDR-Identität zu sprechen, ist schwierig. Die Menschen hatten sehr unterschiedliche Lebenswege.',
    mc('Warum lässt sich „die DDR-Identität“ kaum als eine einzige Größe beschreiben?', 'Erfahrungen unterschieden sich nach Generation, Milieu und Haltung zum Staat', ['Die Erfahrungen glichen sich weitgehend, erst die Erinnerung nach 1990 ging auseinander', 'Die Menschen wurden vom Staat geprägt, private Einflüsse blieben ohne Folgen', 'Unterschiede gab es vor allem zwischen Ost-Berlin und den übrigen Bezirken'], 'Wer 1949 jung war, erlebte den Staat anders als jemand, der 1975 geboren wurde. Auch Kirche, Betrieb und Parteinähe prägten die Sicht.'),
  ],
])

// ---------------------------------------------------------------------------
// A4.12  Entfeindung und Versöhnung: die Oder-Neiße-Grenze
// ---------------------------------------------------------------------------
const GOERLITZ_1950 = original('Deutsche Demokratische Republik und Republik Polen', 'Görlitzer Abkommen (Auszüge)', 1950, 'Abkommen vom 6. Juli 1950, Gesetzblatt der DDR 1950, S. 1205 f.')
const BUNDESTAG_1950 = original('Deutscher Bundestag', 'Interfraktionelle Erklärung, verlesen von Alterspräsident Paul Löbe (Auszüge)', 1950, 'Plenarprotokoll 1/68 vom 13. Juni 1950')
const GRENZVERTRAG_1990 = original('Bundesrepublik Deutschland und Republik Polen', 'Deutsch-polnischer Grenzvertrag (Auszüge)', 1990, 'Vertrag vom 14. November 1990, Bulletin der Bundesregierung')

const GRENZVERTRAG: Ref = ['Bundesregierung: Vertrag zur Bestätigung der Grenze (1990)', 'https://www.bundesregierung.de/breg-de/service/bulletin/vertrag-zwischen-der-bundesrepublik-deutschland-und-der-republik-polen-788572']
const GOERLITZ: Ref = ['Gesetzblatt der DDR 1950, S. 1205 (Scan bei gvoon.de)', 'https://www.gvoon.de/art/dokumente/1950/gesetzblatt-gbl-ddr-1950/pdf/gesetzblatt-gbl-ddr-1950-seite_1205.pdf']
const BT_1950: Ref = ['Deutscher Bundestag: Plenarprotokoll 1/68', 'https://dserver.bundestag.de/btp/01/01068.pdf']
const KALENDERBLATT_1990: Ref = ['Deutscher Bundestag: Kalenderblatt 21. Juni 1990', 'https://www.bundestag.de/parlament/geschichte/19900621-kalenderblatt-garantieerklaerung-700574']

const VERGLEICH = topic('oderneisse', KALENDERBLATT_1990, [
  [
    'bischoefe-1965',
    'Am Ende des Zweiten Vatikanischen Konzils schrieben die polnischen Bischöfe an ihre deutschen Amtsbrüder. Polens Regierung nutzte damals das Feindbild vom Deutschen zur Stärkung der eigenen Herrschaft.',
    mc('Die polnischen Bischöfe schrieben 1965 an die deutschen: „Wir gewähren Vergebung und bitten um Vergebung.“ Warum war gerade die Bitte in Polen politisch so brisant?', 'Sie kam aus dem Land der Opfer und durchkreuzte das Feindbild der Regierung', ['Sie verband sich mit dem Verzicht der Kirche auf die früher deutschen Gebiete', 'Sie richtete sich allein an die Bischöfe der DDR und überging die westdeutschen', 'Sie war im Auftrag der Regierung geschrieben worden und galt als deren Kurswechsel'], 'Der Brief erinnerte an das Leid Polens und ging dennoch auf die Deutschen zu. Er zeigt Entfeindung aus der Gesellschaft heraus, Jahre vor Brandts Kniefall und dem Warschauer Vertrag.'),
    ['Polnische und Deutsche Bischofskonferenz: Gemeinsame Erklärung 2025', 'https://www.dbk.de/fileadmin/redaktion/diverse_downloads/presse_2025/2025-191e-60.-Jahre-Briefwechsel-pol.-dt.-Bischoefe-Gemeinsame-Erklaerung.pdf'],
  ],
  [
    'staedte',
    'Nach 1945 kamen große Gebiete östlich von Oder und Neiße unter polnische Verwaltung. Manche Städte der Region gehörten schon vorher zu Polen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Welche dieser Städte gehörten 1937 zum Deutschen Reich und liegen heute in Polen?',
      places: [
        { id: 'stettin', name: 'Stettin', lon: 14.55, lat: 53.43 },
        { id: 'breslau', name: 'Breslau', lon: 17.04, lat: 51.11 },
        { id: 'oppeln', name: 'Oppeln', lon: 17.93, lat: 50.67 },
        { id: 'posen', name: 'Posen', lon: 16.93, lat: 52.41 },
        { id: 'lodz', name: 'Lodz', lon: 19.46, lat: 51.76 },
        { id: 'goerlitz', name: 'Görlitz', lon: 14.99, lat: 51.15 },
      ],
      targets: ['stettin', 'breslau', 'oppeln'],
      solution: 'Stettin, Breslau und Oppeln',
      explanation: 'Stettin liegt westlich der Oder und fiel dennoch an Polen. Posen und Lodz waren schon 1937 polnisch, Görlitz blieb deutsch und wurde geteilt.',
    }),
    BT_1950,
  ],
  [
    'goerlitz-evidence',
    'Die DDR schloss ein Jahr nach ihrer Gründung mit Polen ein Abkommen über die gemeinsame Grenze. Unterzeichnet wurde es von den Ministerpräsidenten Grotewohl und Cyrankiewicz.',
    source({
      mode: 'evidence',
      question: 'Görlitzer Abkommen 1950: Das Abkommen beruft sich auf eine Voraussetzung, die zugleich den Gründungsmythos der DDR stützte. Markiere sie.',
      source: GOERLITZ_1950,
      statement: 'Die Einigung wird aus einer bestimmten Deutung des Kriegsendes hergeleitet.',
      segments: [
        { text: '[…] dank der Zerschlagung des deutschen Faschismus durch die UdSSR und dank der Entwicklung der demokratischen Kräfte in Deutschland […]', evidence: true },
        { text: '[…] in Anerkennung, daß die festgelegte und bestehende Grenze die unantastbare Friedens- und Freundschaftsgrenze ist, die die beiden Völker nicht trennt, sondern einigt […]' },
        { text: 'Die Hohen Vertragschließenden Parteien stellen übereinstimmend fest, daß die festgelegte und bestehende Grenze […] die Staatsgrenze zwischen Deutschland und Polen bildet.' },
      ],
      solution: 'Die Zerschlagung des Faschismus durch die UdSSR und die „demokratischen Kräfte“',
      explanation: 'Sowjetischer Sieg und eigene „demokratische Kräfte“ erscheinen als Grund der Verständigung. Die Freundschaftsgrenze ist eine Wertung, Artikel 1 beschreibt nur den Verlauf.',
    }),
    GOERLITZ,
  ],
  [
    'bundestag-1950',
    'Wenige Wochen nach der Ankündigung der DDR, die Grenze anzuerkennen, gab der Bundestag eine gemeinsame Erklärung der meisten Fraktionen ab. Die KPD trug sie nicht mit.',
    source({
      mode: 'text',
      question: 'Bundestag 1950: Geht es im jeweiligen Satz um den rechtlichen Status, um ein Verbot des Verzichts oder um den Weg zur Regelung?',
      source: BUNDESTAG_1950,
      categories: ['Status', 'kein Verzicht', 'Weg'],
      segments: [
        { text: 'Gemäß dem Potsdamer Abkommen ist das deutsche Gebiet östlich von Oder und Neiße als Teil der sowjetischen Besatzungszone Deutschlands der Republik Polen nur zur einstweiligen Verwaltung übergeben worden.', category: 'Status' },
        { text: 'Das Gebiet bleibt ein Teil Deutschlands.', category: 'Status' },
        { text: '[…] niemand hat das Recht, aus eigener Machtvollkommenheit Land und Leute preiszugeben oder eine Politik des Verzichts zu treiben.', category: 'kein Verzicht' },
        { text: 'Die Regelung dieser wie aller Grenzfragen Deutschlands, der östlichen wie der westlichen, kann nur durch einen Friedensvertrag erfolgen […]', category: 'Weg' },
      ],
      solution: 'Einstweilige Verwaltung und Teil Deutschlands: Status; Verzicht: kein Verzicht; Friedensvertrag: Weg',
      explanation: 'Die Erklärung beruft sich auf den Vorbehalt von Potsdam. Sie spricht der DDR das Recht ab, die Grenze verbindlich anzuerkennen.',
    }),
    BT_1950,
  ],
  [
    'vertrag-1990',
    'Im Zuge der deutschen Einheit musste die Grenze völkerrechtlich endgültig geregelt werden. Der Vertrag wurde kurz nach der Einheit unterzeichnet.',
    source({
      mode: 'text',
      question: 'Grenzvertrag 1990: Geht es um die Grenze selbst, um Gebietsansprüche oder um die Erinnerung an das Leid?',
      source: GRENZVERTRAG_1990,
      categories: ['Grenze', 'Ansprüche', 'Erinnerung'],
      segments: [
        { text: '[…] im Bewusstsein, dass das schwere Leid, das dieser Krieg mit sich gebracht hat, insbesondere auch der von zahlreichen Deutschen und Polen erlittene Verlust ihrer Heimat durch Vertreibung oder Aussiedlung, eine Mahnung und Herausforderung zur Gestaltung friedlicher Beziehungen zwischen den beiden Völkern und Staaten darstellt, […]', category: 'Erinnerung' },
        { text: 'Sie erklären, dass die zwischen ihnen bestehende Grenze jetzt und in Zukunft unverletzlich ist […]', category: 'Grenze' },
        { text: '[…] keinerlei Gebietsansprüche haben und solche auch in Zukunft nicht erheben werden.', category: 'Ansprüche' },
      ],
      solution: 'Leid und Heimatverlust: Erinnerung; „unverletzlich“: Grenze; „keine Gebietsansprüche“: Ansprüche',
      explanation: 'Der Vertrag nennt ausdrücklich das Leid beider Seiten. Die Grenze wird für die Zukunft festgeschrieben.',
    }),
    GRENZVERTRAG,
  ],
  [
    'vertrag-leid',
    'Verträge können eine Grenze regeln und zugleich eine bestimmte Erinnerung festhalten. Die Präambel von 1990 ist dafür ein Beispiel.',
    source({
      mode: 'evidence',
      question: 'Grenzvertrag 1990: These: „Der Vertrag erkennt Leid auf beiden Seiten an.“ Markiere die Stelle, die das ausspricht.',
      source: GRENZVERTRAG_1990,
      statement: 'Die Präambel nennt Verluste von Deutschen und Polen.',
      segments: [
        { text: '[…] eingedenk dessen, dass seit Ende des Zweiten Weltkriegs 45 Jahre vergangen sind, […]' },
        { text: '[…] der von zahlreichen Deutschen und Polen erlittene Verlust ihrer Heimat durch Vertreibung oder Aussiedlung […]', evidence: true },
        { text: '[…] in der tiefen Überzeugung, dass die Vereinigung Deutschlands als Staat mit endgültigen Grenzen ein bedeutsamer Beitrag zu der Friedensordnung in Europa ist, […]' },
      ],
      solution: 'Der Heimatverlust zahlreicher Deutscher und Polen',
      explanation: 'Der Verweis auf 45 Jahre und auf die Friedensordnung begründet Zeitpunkt und Nutzen der Regelung. Vom erlittenen Verlust beider Seiten spricht nur der Satz über die Heimat.',
    }),
    GRENZVERTRAG,
  ],
  [
    'positionen-1950',
    'Im Jahr 1950 standen sich zwei deutsche Staaten mit gegensätzlichen Auffassungen zur Ostgrenze gegenüber. Jede Seite begründete ihre Haltung.',
    classify('Oder-Neiße 1950: Wessen Position ist das?', ['DDR', 'Bundestag'], [
      ['Die bestehende Grenze ist eine Freundschaftsgrenze', 0],
      ['Die Zerschlagung des Faschismus macht diese Einigung möglich', 0],
      ['Die Gebiete sind Polen nur einstweilig zur Verwaltung übergeben', 1],
      ['Erst ein Friedensvertrag kann Grenzfragen regeln', 1],
    ], 'Die DDR handelte im Einklang mit der sowjetischen Linie. Die Bundesrepublik hielt die Frage offen, auch aus Rücksicht auf die Vertriebenen.'),
    BT_1950,
  ],
  [
    'argumente',
    'Die Anerkennung der Grenze war in der Bundesrepublik lange umstritten. Befürworter und Gegner argumentierten mit Recht, Frieden und Heimat.',
    classify('Streit um die Ostgrenze in der Bundesrepublik: Spricht das Argument für ein Offenhalten oder für die Anerkennung?', ['offenhalten', 'anerkennen'], [
      ['Vertriebene haben ein Recht auf ihre Heimat', 0],
      ['Eine Regierung darf nicht vorab über Land und Leute verfügen', 0],
      ['Polen braucht Gewissheit, um Deutschland vertrauen zu können', 1],
      ['Die Grenze ist die Folge eines von Deutschland begonnenen Krieges', 1],
    ], 'Der Streit verlief lange zwischen Parteien, Verbänden und Kirchen. Erst 1990 wurde er völkerrechtlich beendet.'),
  ],
  [
    'ursache-wirkung',
    'Die Haltung zur Grenze änderte sich mit der internationalen Lage. Jede Wende hatte einen Anlass.',
    cause('Entwicklung der Grenzfrage: Was folgte worauf?', [
      ['Die Siegermächte verschieben Polen 1945 nach Westen', 'Millionen Deutsche müssen die Gebiete verlassen'],
      ['Die Regierung Brandt sucht Entspannung mit dem Osten', 'Der Warschauer Vertrag nimmt die Grenze hin'],
      ['Die deutsche Einheit rückt 1990 in Sicht', 'Die Nachbarn verlangen eine endgültige Klärung'],
    ], 'Die Ostpolitik bereitete den Weg, ließ aber den Vorbehalt eines Friedensvertrags bestehen. Endgültig wurde die Grenze erst mit der Einheit.'),
  ],
  [
    'kohl-1990',
    'Vor der Abstimmung über den Einigungsprozess sprach Bundeskanzler Helmut Kohl im Juni 1990 im Bundestag über die Grenze. Er warb bei Kritikern aus den eigenen Reihen um Zustimmung.',
    mc('Kohl sagte 1990: „Entweder wir bestätigen die bestehende Grenze, oder wir verspielen … unsere Chance zur deutschen Einheit.“ Was meint er?', 'Die Einheit war außenpolitisch an die Anerkennung der Grenze gebunden', ['Die Grenzfrage sollte erst ein Friedensvertrag nach vollzogener Einheit klären', 'Die Grenze war durch den Warschauer Vertrag schon endgültig anerkannt', 'Die Anerkennung sollte erst einer Abstimmung der Vertriebenen folgen'], 'Die Siegermächte und Polen erwarteten Gewissheit. Ohne sie wäre die Zustimmung zur Einheit gefährdet gewesen.'),
  ],
  [
    'vertriebene-1990',
    'Die Vertriebenenverbände hatten jahrzehntelang darauf gesetzt, dass ein Friedensvertrag die Grenze noch ändern könnte. Die Erklärungen von 1990 trafen sie deshalb.',
    mc('Warum kritisierten Vertriebenenverbände die Grenzerklärungen von 1990?', 'Sie sahen ihre Erwartung einer offenen Grenzfrage endgültig beendet', ['Sie lehnten allein ab, dass auch die DDR-Volkskammer die Grenze anerkannte', 'Sie sahen darin den Verlust ihrer Rechte als deutsche Staatsangehörige', 'Sie hatten die Rückgabe im Tausch gegen Wirtschaftshilfen fest erwartet'], 'Das Potsdamer Abkommen hatte die endgültige Regelung einem Friedensvertrag vorbehalten. Darauf hatten sich viele Vertriebene berufen.'),
  ],
  [
    'vertragsinhalt',
    'Der Grenzvertrag von 1990 ist kurz. Fragen des Eigentums oder der Entschädigung regelt er nicht.',
    multi('Was wird im deutsch-polnischen Grenzvertrag von 1990 geregelt? Wähle zwei.', ['Die bestehende Grenze wird bestätigt', 'Beide verzichten künftig auf Gebietsansprüche'], ['Vertriebene erhalten ihr Eigentum zurück', 'Die Vertreibung wird für rechtmäßig erklärt'], 'Der Vertrag bestätigt die 1950 und 1970 beschriebene Grenze. Eigentumsfragen blieben außen vor.'),
    GRENZVERTRAG,
  ],
  [
    'oben-unten',
    'Aussöhnung geschieht durch Regierungen und durch Menschen. Zwischen Deutschen und Polen gab es beides.',
    classify('Verständigung mit Polen: Ging der Schritt eher von Staat und Regierung oder aus der Gesellschaft aus?', ['von oben', 'von unten'], [
      ['Der Warschauer Vertrag von 1970', 0],
      ['Brandts Kniefall vor dem Ghetto-Mahnmal 1970', 0],
      ['Der Versöhnungsbrief der polnischen Bischöfe 1965', 1],
      ['Die Erklärungen von Bundestag und Volkskammer 1990', 0],
      ['Die Denkschrift der Evangelischen Kirche zu den Vertriebenen 1965', 1],
      ['Hilfspakete westdeutscher Bürger nach Polen in den 1980ern', 1],
    ], 'Die Initiativen aus Kirchen und Bevölkerung bereiteten Vertrauen vor. Die Verträge gaben ihm eine rechtliche Form.'),
  ],
  [
    'entfeindung',
    'Die Geschichtswissenschaft unterscheidet zwischen dem Ende einer Feindschaft und dem Aufbau neuen Vertrauens. Beide Schritte brauchen unterschiedlich viel Zeit.',
    mc('Was unterscheidet „Entfeindung“ von „Versöhnung“ am besten?', 'Entfeindung beendet Feindschaft, Versöhnung schafft zusätzlich neues Vertrauen', ['Entfeindung ist Sache von Kirchen, Versöhnung allein Sache von Regierungen', 'Entfeindung setzt einen Friedensvertrag voraus, Versöhnung kommt ganz ohne aus', 'Entfeindung meint die Zeit vor 1945, Versöhnung die Zeit nach der Einheit'], 'Ein Vertrag kann Feindschaft rechtlich beenden. Vertrauen zwischen Menschen wächst durch Begegnung und das Anerkennen von Leid.'),
  ],
  [
    'zwei-vertraege',
    'Die Abkommen von 1950 und 1990 regeln dieselbe Grenze. Ihre Sprache verrät, in welcher politischen Lage sie entstanden.',
    classify('Grenze zu Polen: Stammt die Formulierung aus dem Abkommen von 1950 oder aus dem Vertrag von 1990?', ['1950', '1990'], [
      ['Grenze, die die beiden Völker nicht trennt, sondern einigt', 0],
      ['Zerschlagung des deutschen Faschismus durch die UdSSR', 0],
      ['Keine Gebietsansprüche, auch nicht in Zukunft', 1],
      ['Verlust der Heimat durch Vertreibung oder Aussiedlung', 1],
    ], '1950 wird die Sowjetunion hervorgehoben, 1990 das Leid beider Völker und der Verzicht auf Ansprüche.'),
    GOERLITZ,
  ],
])

// ---------------------------------------------------------------------------
// A4.13  Europa als Erinnerungsgemeinschaft?
// ---------------------------------------------------------------------------
const EUV = original('Europäische Union', 'Vertrag über die Europäische Union, Präambel (Auszüge)', 2007, 'Fassung des Vertrags von Lissabon')
const EP_2019 = translated('Europäisches Parlament', 'Entschließung zur Bedeutung des europäischen Geschichtsbewusstseins für die Zukunft Europas (Auszüge)', 2019, 'amtliche deutsche Fassung, 2019/2819(RSP) vom 19. September 2019')
const RENAN = translated('Ernest Renan', 'Qu’est-ce qu’une nation? (Auszüge)', 1882, 'eigene Übersetzung aus dem Französischen; Vortrag an der Sorbonne vom 11. März 1882')

const HERZOG_PROKLAMATION = original('Roman Herzog', 'Proklamation zum 27. Januar (Auszüge)', 1996, 'Proklamation vom 3. Januar 1996, Bulletin der Bundesregierung 03-96')

const EUV_REF: Ref = ['bpb: EU-Vertrag, Präambel', 'https://www.bpb.de/themen/europaeische-union/eu-vertrag/44178/praeambel/']
const EP_REF: Ref = ['EU-Amtsblatt: Entschließung 52019IP0021', 'https://publications.europa.eu/resource/celex/52019IP0021']
const RENAN_REF: Ref = ['Lexilogos: Renan, Qu’est-ce qu’une nation?', 'https://www.lexilogos.com/document/renan/nation.htm']
const LEGGEWIE: Ref = ['Goethe-Institut: Leggewie, Vortrag zur europäischen Erinnerung', 'https://www.goethe.de/resources/files/pdf137/claus-leggewie_vortrag.pdf']
const HERZOG: Ref = ['Bundesregierung: Proklamation des 27. Januar', 'https://www.bundesregierung.de/breg-de/service/bulletin/27-januar-tag-des-gedenkens-fuer-die-opfer-des-nationalsozialismus-proklamation-des-bundespraesidenten-805822']

const RELIGION = topic('europa', LEGGEWIE, [
  [
    'praeambel',
    'Europäische Verträge beschreiben in ihrem Vorspruch, worauf sich die Union gründen will. Dabei wird auch die Vergangenheit gedeutet.',
    source({
      mode: 'text',
      question: 'EU-Vertrag, Präambel: Geht es um das Vorhaben der Integration, um ein geschichtliches Erbe oder um die Überwindung einer Teilung?',
      source: EUV,
      categories: ['Vorhaben', 'Erbe', 'Teilung'],
      segments: [
        { text: 'ENTSCHLOSSEN, den mit der Gründung der Europäischen Gemeinschaften eingeleiteten Prozess der europäischen Integration auf eine neue Stufe zu heben, […]', category: 'Vorhaben' },
        { text: 'SCHÖPFEND aus dem kulturellen, religiösen und humanistischen Erbe Europas, aus dem sich die unverletzlichen und unveräußerlichen Rechte des Menschen sowie Freiheit, Demokratie, Gleichheit und Rechtsstaatlichkeit als universelle Werte entwickelt haben, […]', category: 'Erbe' },
        { text: 'EINGEDENK der historischen Bedeutung der Überwindung der Teilung des europäischen Kontinents und der Notwendigkeit, feste Grundlagen für die Gestalt des zukünftigen Europas zu schaffen, […]', category: 'Teilung' },
      ],
      solution: 'Integration auf neue Stufe: Vorhaben; Werte aus dem Erbe: Erbe; Ende der Spaltung: Teilung',
      explanation: 'Die Präambel nennt Werte und das Ende der Spaltung, aber keine einzelnen Verbrechen oder Kriege.',
    }),
    EUV_REF,
  ],
  [
    'ep-2019',
    'Das Europäische Parlament beschloss 2019 eine Entschließung zum Geschichtsbewusstsein. Sie nimmt Bezug auf die Jahrestage des Hitler-Stalin-Pakts und auf den Umgang Russlands damit.',
    source({
      mode: 'evidence',
      question: 'Europäisches Parlament, 2019: These: „Die Entschließung stellt NS- und kommunistische Verbrechen nebeneinander.“ Markiere die zwei Stellen, die das belegen.',
      source: EP_2019,
      statement: 'Die Verbrechen beider Regime werden in einem Atemzug verurteilt.',
      segments: [
        { text: '[Das Europäische Parlament] erinnert daran, dass das nationalsozialistische und das kommunistische Regime Massenmorde, Völkermord und Deportationen durchführten […]', evidence: true },
        { text: '[Es] fordert alle Mitgliedstaaten auf, den 23. August sowohl unionsweit als auch auf nationaler Ebene als den Europäischen Tag des Gedenkens an die Opfer totalitärer Regime zu begehen […]' },
        { text: '[Es] fordert eine gemeinsame Erinnerungskultur, die die Verbrechen faschistischer, stalinistischer und anderer totalitärer und autoritärer Regime früherer Zeiten ablehnt […]', evidence: true },
        { text: '[…] um die Widerstandskraft — insbesondere der jüngeren Generation — gegen aktuelle Bedrohungen der Demokratie zu stärken […]' },
      ],
      solution: 'Massenmorde beider Regime; gemeinsame Ablehnung faschistischer und stalinistischer Verbrechen',
      explanation: 'Gerade dieses Nebeneinander löste Kritik aus, unter anderem bei Verbänden von KZ-Überlebenden. Sie befürchteten eine Verwischung der Unterschiede.',
    }),
    EP_REF,
  ],
  [
    'renan-ep',
    'Der Franzose Ernest Renan fragte 1882, was eine Nation zusammenhält. Das Europäische Parlament befasste sich 2019 mit dem, was Europa verbinden soll.',
    source({
      mode: 'evidence',
      question: 'Renan 1882 und Europäisches Parlament 2019: Markiere in beiden Texten die Stellen, die sich in der Frage widersprechen, was dem Zusammenhalt dient.',
      source: RENAN,
      statement: 'Eine Stelle je Text: Die beiden bewerten den Umgang mit der belasteten Vergangenheit gegensätzlich.',
      segments: [
        { text: 'Eine Nation ist eine Seele, ein geistiges Prinzip.' },
        { text: 'Das Vergessen, und ich würde sogar sagen, der historische Irrtum, ist ein wesentlicher Faktor bei der Bildung einer Nation.', evidence: true },
      ],
      second: {
        source: EP_2019,
        segments: [
          { text: '[Das Europäische Parlament] betont, wie wichtig es ist, die Erinnerung an die Vergangenheit lebendig zu halten, da es ohne Erinnerungsarbeit keine Aussöhnung geben kann […]', evidence: true },
          { text: '[Es] fordert alle Mitgliedstaaten auf, den 23. August sowohl unionsweit als auch auf nationaler Ebene als den Europäischen Tag des Gedenkens an die Opfer totalitärer Regime zu begehen […]' },
        ],
      },
      solution: 'Renan: Vergessen als Faktor der Nationsbildung; Parlament: keine Aussöhnung ohne Erinnerungsarbeit',
      explanation: 'Renan sieht im Vergessen früherer Gewalt eine Bedingung der Einheit, das Parlament im Erinnern. Renan spricht von der Nation, das Parlament von der Verständigung zwischen Staaten.',
    }),
    RENAN_REF,
  ],
  [
    'herzog-1996',
    '1996 führte Bundespräsident Roman Herzog einen neuen Gedenktag ein. Die Proklamation erklärt, woran er erinnern und was er bewirken soll.',
    source({
      mode: 'text',
      question: 'Proklamation Herzogs, 1996: Blickt der Satz auf das Geschehene zurück oder formuliert er eine Aufgabe für die Zukunft?',
      source: HERZOG_PROKLAMATION,
      categories: ['Rückblick', 'Aufgabe'],
      segments: [
        { text: '1995 jährte sich zum 50. Mal das Ende des Zweiten Weltkrieges und der nationalsozialistischen Gewaltherrschaft.', category: 'Rückblick' },
        { text: 'Symbolhaft für diesen Terror steht das Konzentrationslager Auschwitz, das am 27. Januar 1945 befreit wurde und in dem vor allem solche Menschen litten, die der Nationalsozialismus planmäßig ermordete oder noch vernichten wollte.', category: 'Rückblick' },
        { text: 'Die Erinnerung darf nicht enden; sie muß auch künftige Generationen zur Wachsamkeit mahnen.', category: 'Aufgabe' },
        { text: 'Sie soll Trauer über Leid und Verlust ausdrücken, dem Gedenken an die Opfer gewidmet sein und jeder Gefahr der Wiederholung entgegenwirken.', category: 'Aufgabe' },
      ],
      solution: 'Jahrestag und Auschwitz: Rückblick; Wachsamkeit und Form des Erinnerns: Aufgabe',
      explanation: 'Der Gedenktag verbindet Trauer um die Opfer mit einem Auftrag an die Nachlebenden. Auschwitz steht stellvertretend für den gesamten Terror.',
    }),
    HERZOG,
  ],
  [
    'leggewie-kern',
    'Der Politikwissenschaftler Claus Leggewie beschrieb 2011 sieben Kreise europäischer Erinnerung. Er ordnete sie in konzentrischen Ringen an.',
    mc('Leggewie ordnet europäische Erinnerungen in Kreisen an. Was steht im innersten Kreis?', 'Die Erinnerung an die Ermordung der europäischen Juden', ['Die Erinnerung an die Verbrechen des Sowjetkommunismus', 'Die Erinnerung an die europäische Integration seit 1950', 'Die Erinnerung an die Kolonialherrschaft in Übersee'], 'Leggewie nennt später selbst, dass die Ringe nicht als Rangfolge verstanden werden sollen. Kolonialismus und Migration seien zu wenig beachtet.'),
  ],
  [
    'kreise',
    'Leggewies Kreise erfassen sehr verschiedene Erfahrungen. Jeder hat eigene Orte, Gedenktage und Konflikte.',
    match('Leggewies Kreise europäischer Erinnerung: Was ist jeweils gemeint?', [
      ['GULag', 'Lagersystem der sowjetischen Gewaltherrschaft'],
      ['Ethnische Säuberungen', 'Gewaltsame Vertreibung ganzer Bevölkerungsgruppen'],
      ['Kolonialverbrechen', 'Gewalt europäischer Mächte in Übersee'],
      ['Migration', 'Zuwanderung, die neue Erinnerungen mitbringt'],
    ], 'Wirtschaftlicher Wiederaufbau nach dem Krieg', 'Auch Krieg und Krisen sowie die europäische Integration gehören zu den sieben Kreisen. Die Auswahl selbst ist eine Deutung.'),
  ],
  [
    'ost-west',
    'Seit der EU-Erweiterung von 2004 treffen in europäischen Gremien unterschiedliche Erfahrungen aufeinander. Staaten im Osten erlebten nach 1945 eine zweite Diktatur.',
    classify('Europäische Erinnerung: Welche Sicht ist eher im Westen, welche eher in Ostmitteleuropa verbreitet?', ['eher im Westen', 'eher im Osten'], [
      ['Der Holocaust ist der zentrale Bezugspunkt des Gedenkens', 0],
      ['1945 steht vor allem für Befreiung und Neuanfang', 0],
      ['Stalinistische Verbrechen verlangen gleiche Aufmerksamkeit', 1],
      ['1945 begann für viele eine neue Unfreiheit', 1],
    ], 'Die Unterschiede sind Tendenzen und keine festen Lager. Auch innerhalb einzelner Länder wird gestritten.'),
    EP_REF,
  ],
  [
    'zeitleiste',
    'Europäische und deutsche Erinnerungspolitik wurde schrittweise institutionalisiert. Manche Daten wurden erst Jahrzehnte nach dem Ereignis zu Gedenktagen.',
    timeline({
      mode: 'place',
      question: 'Stationen europäischer Erinnerung: Setze die Ereignisse auf die Zeitleiste.',
      axis: { min: 1940, max: 2025, step: 1, tickStep: 20 },
      events: [
        { label: 'Schuman-Erklärung', year: 1950, tolerance: 3 },
        { label: 'Deutschland: Gedenktag für NS-Opfer', year: 1996, tolerance: 3 },
        { label: 'UN: Holocaust-Gedenktag', year: 2005, tolerance: 3 },
        { label: 'EP-Entschließung zum Gedenken', year: 2019, tolerance: 3 },
      ],
      solution: 'Schuman 1950, deutscher Gedenktag 1996, UN 2005, EP-Entschließung 2019',
      explanation: 'Die Schuman-Erklärung eröffnete die Integration. Gedenktage und Entschließungen folgten erst Jahrzehnte später.',
    }),
    HERZOG,
  ],
  [
    'ursache-wirkung',
    'Europäische Erinnerung ändert sich mit Mitgliedern, Generationen und Konflikten. Jeder Wandel löste neue Debatten aus.',
    cause('Europäisches Gedenken im Wandel: Was folgt aus dem Anlass?', [
      ['Staaten Ostmitteleuropas treten der EU bei', 'Stalinistische Verbrechen werden stärker zum Thema'],
      ['Die letzten Zeitzeugen sterben', 'Gedenken stützt sich stärker auf Orte und Medien'],
      ['Eine Entschließung nennt beide Regime zusammen', 'Verbände von Überlebenden protestieren'],
    ], 'Erinnerung ist kein fester Bestand. Sie wird durch politische Mitsprache und neue Generationen verändert.'),
    EP_REF,
  ],
  [
    'gegenargumente',
    'Ob Europa eine Erinnerungsgemeinschaft bilden kann, ist umstritten. Befürworter sehen gemeinsame Werte, Skeptiker nationale Unterschiede.',
    multi('Welche zwei Argumente sprechen gegen ein einheitliches europäisches Gedächtnis?', ['Nationen verbinden mit 1945 sehr verschiedene Erfahrungen', 'Von oben gesetztes Gedenken kann als Bevormundung wirken'], ['Der EU-Vertrag legt fest, wie jeder Staat seine Geschichte deuten muss', 'Die Aufarbeitung eigener Schuld ist in allen Staaten gleich weit fortgeschritten'], 'Ein Ausweg kann sein, unterschiedliche Erinnerungen nebeneinander zu stellen und ins Gespräch zu bringen.'),
  ],
  [
    'august-23',
    'Die Gedenktage Europas knüpfen an Daten der Diktaturgeschichte an. 2008 sprach sich das Europäische Parlament für einen Gedenktag am 23. August aus.',
    mc('Der Gedenktag für die Opfer totalitärer Regime liegt auf dem 23. August, dem Tag des Hitler-Stalin-Pakts von 1939. Wofür steht dieses Datum in der europäischen Debatte?', 'Für die Absprache zweier Diktaturen, Ostmitteleuropa unter sich aufzuteilen', ['Für den Beweis, dass beide Regime dieselbe Ideologie und dieselben Ziele hatten', 'Für den Beginn der sowjetischen Herrschaft, die erst nach Kriegsende einsetzte', 'Für die gemeinsame Befreiung Europas, die beide Staaten später beanspruchten'], 'Zum Pakt gehörten geheime Zusätze über Einflussgebiete. 1989 bildeten Menschen im Baltikum an diesem Tag eine Menschenkette. Ein gemeinsames Datum setzt die Regime nicht gleich.'),
    EP_REF,
  ],
  [
    'gedenktage',
    'Jedes Datum im europäischen Kalender verweist auf ein anderes Ereignis. Wer die Anlässe kennt, erkennt auch die Schwerpunkte.',
    match('Gedenktage: Woran erinnern sie?', [
      ['27. Januar', 'Befreiung des Lagers Auschwitz'],
      ['23. August', 'Opfer totalitärer Regime'],
      ['8. Mai', 'Ende des Zweiten Weltkriegs in Europa'],
      ['9. Mai', 'Schuman-Erklärung, Europatag der EU'],
    ], 'Volksaufstand in der DDR', 'Die Daten setzen unterschiedliche Akzente: Befreiung, Gewaltherrschaft, Kriegsende und Neubeginn.'),
    HERZOG,
  ],
  [
    'einig-strittig',
    'Europäisches Gedenken kann verbinden und trennen. Entscheidend ist oft, wie über Vergangenes gesprochen wird.',
    classify('Europäische Erinnerung: Verbindet das eher oder ist es eher umstritten?', ['verbindet eher', 'umstritten'], [
      ['Gemeinsames Gedenken an die Gefallenen der Weltkriege', 0],
      ['Ein Museum stellt nationale Erfahrungen nebeneinander', 0],
      ['Der Vergleich von Holocaust und Stalinismus', 1],
      ['Nationale Heldenbilder aus früheren Kämpfen', 1],
    ], 'Auch Verbindendes kann Streit auslösen, etwa die Gestaltung eines Museums. Die Zuordnung zeigt die häufigste Wirkung.'),
  ],
  [
    'schlachtfeld',
    'Leggewie gab seinem Buch den Untertitel „Ein Schlachtfeld wird besichtigt“. Er bezog sich auf Konflikte um Gedenktage, Denkmäler und Museen.',
    mc('Warum spricht Leggewie bei der europäischen Erinnerung von einem „Schlachtfeld“?', 'Gruppen ringen darum, wessen Leiderfahrung öffentlich anerkannt wird', ['Europäische Gedenktage erinnern überwiegend an militärische Siege', 'Die EU-Organe setzen Gedenkfragen gegen den Willen der Staaten durch', 'Die Schlachtfelder der Weltkriege sind heute die wichtigsten Gedenkorte'], 'Leggewie sah in offen ausgetragenen Konflikten eine Chance für Europa. Ein Europa, das sie verdrängt, gewinnt nach seiner Ansicht wenig.'),
  ],
  [
    'erinnerungsgemeinschaft',
    'Von einer Erinnerungsgemeinschaft spricht man, wenn Menschen sich auf eine gemeinsame Deutung der Vergangenheit beziehen. Claus Leggewie hält offen ausgetragene Konflikte um die Erinnerung nicht nur für schädlich.',
    mc('Welches Urteil passt zu Leggewies Gedanken, dass offen ausgetragene Erinnerungskonflikte Europa voranbringen können?', 'Gemeinsamkeit kann gerade im Streit über verschiedene Erinnerungen wachsen', ['Gemeinsamkeit entsteht vor allem, wenn EU-Organe Gedenktage für alle festlegen', 'Gemeinsamkeit entsteht, wenn andere Erfahrungen hinter dem Holocaust zurücktreten', 'Gemeinsamkeit setzt voraus, dass sich die Staaten vorab auf eine Deutung einigen'], 'Ein gemeinsames Gedächtnis lässt sich kaum verordnen. Austausch und Streit können Unterschiede sichtbar und verständlich machen.'),
  ],
])

// ---------------------------------------------------------------------------
// A4.14  Geschichte in digitalen Medien
// ---------------------------------------------------------------------------
const AI_ACT = original('Europäische Union', 'Verordnung (EU) 2024/1689 über künstliche Intelligenz (Auszüge)', 2024, 'Art. 3 Nr. 60 und Art. 50 Abs. 4')
const WP_PRINZIPIEN = original('Wikipedia-Autorenschaft', 'Wikipedia: Grundprinzipien (Auszüge, CC BY-SA 4.0)', 2026, 'deutschsprachige Wikipedia, abgerufen im Dezember 2026')
const WP_BELEGE = original('Wikipedia-Autorenschaft', 'Wikipedia: Belege (Auszüge, CC BY-SA 4.0)', 2026, 'deutschsprachige Wikipedia, abgerufen im Dezember 2026')

const KI_REF: Ref = ['EU-Amtsblatt: KI-Verordnung 2024/1689', 'https://publications.europa.eu/resource/celex/32024R1689']
const WP_P: Ref = ['Wikipedia: Grundprinzipien', 'https://de.wikipedia.org/wiki/Wikipedia:Grundprinzipien']
const WP_B: Ref = ['Wikipedia: Belege', 'https://de.wikipedia.org/wiki/Wikipedia:Belege']
const SOPHIE: Ref = ['bpb: Was leistet das Projekt @ichbinsophiescholl?', 'https://www.bpb.de/lernen/digitale-bildung/werkstatt/335601/widerstandsgeschichte-auf-instagram-was-leistet-das-projekt-ichbinsophiescholl/']

const WIRTSCHAFT = topic('digital', SOPHIE, [
  [
    'ki-warnung',
    'Anfang 2026 wandten sich Gedenkstätten und Archive in einem offenen Brief an die Betreiber sozialer Netzwerke. Anlass waren KI-erzeugte, frei erfundene Szenen aus Konzentrationslagern.',
    mc('Gedenkstätten warnten 2026 vor erfundenen KI-Bildern aus Konzentrationslagern. Welche Folge fürchten sie über die einzelne Täuschung hinaus?', 'Dass Betrachter schließlich auch echten historischen Dokumenten misstrauen', ['Dass die Originalfotos in den Archiven durch die neuen Bilder gelöscht werden', 'Dass die Forschung die Lager künftig nur noch mit Bildern belegen kann', 'Dass Bilder ohne Gewaltszenen nicht mehr als Quellen gelten dürfen'], 'Erfundene Szenen verharmlosen die Verbrechen und entwerten die Arbeit an echten Zeugnissen. Die Unterzeichner fordern eine Kennzeichnung und ein Ende der Einnahmen aus solchen Beiträgen.'),
    ['KZ-Gedenkstätte Dachau: Offener Brief zu KI-Verfälschungen (2026)', 'https://www.kz-gedenkstaette-dachau.de/en/current-news/offener-brief-konsequentes-vorgehen-gegen-ki-generierte-holocaust-verfaelschungen-auf-social-media-plattformen/'],
  ],
  [
    'ki-gesetz',
    'Künstlich erzeugte Bilder und Videos können historische Ereignisse zeigen, die so nicht stattgefunden haben. Die Europäische Union hat dafür 2024 Regeln beschlossen.',
    source({
      mode: 'text',
      question: 'KI-Verordnung der EU: Definiert der Satz, verpflichtet er oder schränkt er die Pflicht ein?',
      source: AI_ACT,
      categories: ['Definition', 'Pflicht', 'Einschränkung'],
      segments: [
        { text: '[Der Ausdruck bezeichnet als] „Deepfake“ einen durch KI erzeugten oder manipulierten Bild-, Ton- oder Videoinhalt, der wirklichen Personen, Gegenständen, Orten, Einrichtungen oder Ereignissen ähnelt und einer Person fälschlicherweise als echt oder wahrheitsgemäß erscheinen würde; […]', category: 'Definition' },
        { text: 'Betreiber eines KI-Systems, das Bild-, Ton- oder Videoinhalte erzeugt oder manipuliert, die ein Deepfake sind, müssen offenlegen, dass die Inhalte künstlich erzeugt oder manipuliert wurden.', category: 'Pflicht' },
        { text: 'Ist der Inhalt Teil eines offensichtlich künstlerischen, kreativen, satirischen, fiktionalen oder analogen Werks oder Programms, so beschränken sich die […] Transparenzpflichten darauf, das Vorhandensein solcher erzeugten oder manipulierten Inhalte in geeigneter Weise offenzulegen […]', category: 'Einschränkung' },
      ],
      solution: 'Was ein Deepfake ist: Definition; Offenlegung: Pflicht; Sonderregel für Kunst und Fiktion: Einschränkung',
      explanation: 'Die Pflicht zur Kennzeichnung ersetzt nicht die eigene Prüfung. Gekennzeichnet wird nicht alles, was falsch ist.',
    }),
    KI_REF,
  ],
  [
    'wp-neutral',
    'Die Online-Enzyklopädie Wikipedia wird von Freiwilligen geschrieben. Sie gibt sich eigene Regeln für die Darstellung strittiger Themen.',
    source({
      mode: 'evidence',
      question: 'Wikipedia-Grundprinzipien: Jemand verlangt, einen Artikel zu löschen, weil ihn die eigene politische Seite ablehnt. Markiere die Stelle, die diese Begründung entkräftet.',
      source: WP_PRINZIPIEN,
      statement: 'Die Regel setzt den Maßstab anders an als an Zustimmung.',
      segments: [
        { text: 'Wikipedia ist ein gemeinschaftliches Projekt mit dem Ziel, eine Enzyklopädie von bestmöglicher Qualität zu schaffen.' },
        { text: '[…] Mittels eines neutralen Standpunktes versucht man, eine Thematik so zu präsentieren, dass sowohl deren Gegner als auch deren Befürworter die Darstellung tolerieren können.' },
        { text: 'Er erfordert nicht die Akzeptanz aller; dies wird man selten erreichen, […]', evidence: true },
      ],
      solution: 'Der Satz, dass keine Akzeptanz aller erforderlich ist',
      explanation: 'Neutralität ist ein Ziel und eine Arbeitsweise. Sie garantiert weder Vollständigkeit noch Fehlerfreiheit.',
    }),
    WP_P,
  ],
  [
    'wp-belege',
    'Damit Leser prüfen können, verlangt die Wikipedia Belege. Die Regeln wurden an neue Werkzeuge wie Sprach-KI angepasst.',
    source({
      mode: 'text',
      question: 'Wikipedia-Regeln zu Belegen: Geht es um die Nachprüfbarkeit, um die Verantwortung oder um KI-Texte?',
      source: WP_BELEGE,
      categories: ['Prüfbarkeit', 'Verantwortung', 'KI-Texte'],
      segments: [
        { text: 'Artikel sollen nur überprüfbare Informationen aus zuverlässigen Veröffentlichungen enthalten.', category: 'Prüfbarkeit' },
        { text: 'Angaben, die nur mit Rechercheaufwand bestätigt werden können, sowie strittige Angaben und Zitate sind mit Herkunftsangaben zu belegen.', category: 'Prüfbarkeit' },
        { text: 'Die Pflicht, Informationen zu belegen, liegt bei dem, der sie im Artikel haben möchte, nicht bei dem, der sie in Frage stellt.', category: 'Verantwortung' },
        { text: 'Erkennbar mit einer Sprach-KI erzeugte Texte sind als Belege ungeeignet und in der Wikipedia nicht erlaubt; […]', category: 'KI-Texte' },
      ],
      solution: 'Überprüfbarkeit und Herkunftsangaben: Prüfbarkeit; Belegpflicht: Verantwortung; Sprach-KI: KI-Texte',
      explanation: 'Belege verschieben die Prüfung zum Leser nicht völlig: Sie machen sie erst möglich.',
    }),
    WP_B,
  ],
  [
    'narrativ',
    'Geschichtswissenschaft und Geschichtsdidaktik beschreiben Geschichte als Erzählung, die Ereignisse verbindet und ihnen Sinn gibt. Das gilt für Bücher ebenso wie für Videos.',
    mc('Ein Erklärvideo behauptet: „Wir deuten nichts, wir zeigen nur die Fakten der Reihe nach.“ Was lässt sich mit dem Begriff der Narrativität einwenden?', 'Schon Auswahl und Verknüpfung der Fakten ergeben eine deutende Erzählung', ['Eine Erzählung ist stets erfunden, daher kann ein Video keine Geschichte darstellen', 'Fakten in zeitlicher Folge sind deutungsfrei, erst ein Kommentar fügt Deutung hinzu', 'Deutung entsteht erst, wenn ein Video seine Quellen fehlerhaft wiedergibt'], 'Wer Anfang und Ende setzt, Ereignisse auswählt und verbindet, legt Zusammenhänge nahe. Erzählen heißt deshalb nicht erfinden, aber immer auch deuten.'),
    ['Docupedia: Saupe/Wiedemann, Narration und Narratologie', 'https://docupedia.de/zg/Saupe_Wiedemann_narration_v1_de_2015'],
  ],
  [
    'revisionismus',
    'Die Forschung ändert ihre Urteile, wenn neue Belege oder bessere Argumente vorliegen. Geschichtsrevisionistische Beiträge deuten dagegen gesichertes Wissen um, oft um Verbrechen zu verharmlosen.',
    classify('Deutungen ändern sich: Ist das wissenschaftliche Revision oder Geschichtsrevisionismus?', ['wissenschaftliche Revision', 'Revisionismus'], [
      ['Neu zugängliche Akten führen dazu, eine bisherige Erklärung zu ändern', 0],
      ['Eine Historikerin korrigiert eine Opferzahl und legt ihre Quellen offen', 0],
      ['Ein Kanal übergeht alle Belege, die seiner These widersprechen', 1],
      ['Bilder zerstörter Städte werden vom Kriegsbeginn gelöst, um Deutschland als eigentliches Opfer zu zeigen', 1],
    ], 'Nicht die Änderung eines Urteils ist das Problem. Entscheidend sind offene Belege und die Bereitschaft, Widersprechendes zu prüfen. Das Leid in den Städten war real, verfälschend ist die Umkehr von Ursache und Folge.'),
  ],
  [
    'ursache-wirkung',
    'Digitale Medien verändern, wie Geschichte erzählt wird. Dabei wirken Spielregeln, Geschäftsmodelle und Technik.',
    cause('Geschichte in digitalen Medien: Welche Folge gehört zu welchem Umstand?', [
      ['Ein Spiel braucht eine spannende Handlung', 'Vergangenheit wird zugespitzt und vereinfacht'],
      ['Algorithmen verbreiten, was Aufregung erzeugt', 'Zugespitzte Geschichtsbilder erreichen viele'],
      ['KI erzeugt täuschend echte Bilder', 'Die Herkunft muss eigens geprüft werden'],
      ['Eine Enzyklopädie verlangt Belege', 'Leser können Angaben nachverfolgen'],
    ], 'Keine dieser Wirkungen tritt zwangsläufig auf. Gute Angebote nennen Grenzen und Quellen.'),
  ],
  [
    'begriffe',
    'Wer digitale Geschichtsangebote untersucht, braucht Begriffe der Geschichtswissenschaft und Geschichtsdidaktik. Sie richten sich auf Erzählweise, Wirkung und Analyse.',
    match('Analyse digitaler Geschichtsangebote: Ordne den Fachbegriffen die Erklärungen zu.', [
      ['Narrativität', 'Geschichte entsteht als Erzählung, die Ereignisse sinnvoll verknüpft'],
      ['Authentizitätseffekt', 'Gestaltung, die den Eindruck unmittelbarer Echtheit erzeugt'],
      ['Dekonstruktion', 'Zerlegen eines Angebots, um Bauweise und Absicht offenzulegen'],
      ['Multiperspektivität', 'Ein Geschehen wird aus Sicht verschiedener Beteiligter gezeigt'],
    ], 'Überprüfung einer Datei auf technische Schäden', 'Ein Eindruck von Echtheit ist noch kein Beleg. Deshalb wird gefragt, wie ein Angebot gebaut ist und wessen Sicht fehlt.'),
    ['Docupedia: Saupe, Authentizität', 'https://docupedia.de/zg/Saupe_authentizitaet_v3_de_2015'],
  ],
  [
    'authentizitaet',
    'Ein Angebot kann echt wirken, ohne dass sich seine Angaben prüfen lassen. Fachleute sprechen von Effekten der Authentizität, die durch Gestaltung entstehen.',
    classify('Geschichtsvideo im Netz: Erzeugt das nur den Eindruck von Echtheit oder ermöglicht es eine Nachprüfung?', ['Eindruck von Echtheit', 'Nachprüfung'], [
      ['Eine historische Figur spricht in Ich-Form in eine Handykamera', 0],
      ['Nachgestellte Szenen erscheinen körnig und in Schwarz-Weiß', 0],
      ['Zu einem gezeigten Brief werden Archiv und Signatur genannt', 1],
      ['Bei einem Zitat wird die Edition mit Seitenzahl angegeben', 1],
    ], 'Nähe und alte Anmutung sind Gestaltung. Erst Angaben zur Herkunft erlauben es, selbst nachzusehen.'),
    ['Docupedia: Saupe, Authentizität', 'https://docupedia.de/zg/Saupe_authentizitaet_v3_de_2015'],
  ],
  [
    'sophie-chancen',
    'Der SWR und der BR ließen 2021 die Figur Sophie Scholl auf Instagram über ihren Alltag im Jahr 1942 berichten. Soziale Medien erzählen so aus der Sicht einzelner Personen.',
    classify('Das Instagram-Projekt @ichbinsophiescholl: Ist das eine Stärke oder eine Grenze dieser Erzählweise?', ['Stärke', 'Grenze'], [
      ['Menschen werden erreicht, die Gedenkstätten selten besuchen', 0],
      ['Eine Perspektive wird anschaulich und nahbar', 0],
      ['Was die Figur nicht erlebt, etwa Deportationen, gerät leicht aus dem Blick', 1],
      ['Belegtes und Erfundenes fließen in einer Stimme zusammen', 1],
    ], 'Die Macherinnen bezeichneten das Angebot als Fiktion, die mit einer Historikerin geprüft wurde. Kritiker vermissten sichtbare Quellenangaben.'),
    ['netzpolitik.org: @ichbinsophiescholl, Digitale Erinnerungskultur in Kacheln (2022)', 'https://netzpolitik.org/2022/ichbinsophiescholl-digitale-erinnerungskultur-in-kacheln/'],
  ],
  [
    'foto-suche',
    'Ein Foto wird im Netz als Aufnahme der zerstörten Stadt Dresden im Februar 1945 geteilt. Die Quellenkritik unterscheidet Fragen nach Herkunft und Echtheit von Fragen nach Aussage und Absicht.',
    classify('Ein geteiltes Foto „Dresden 1945“: Gehört die Frage zur äußeren oder zur inneren Quellenkritik?', ['äußere Kritik', 'innere Kritik'], [
      ['Wann und wo wurde die Aufnahme tatsächlich gemacht?', 0],
      ['Wurde die Bilddatei nachträglich verändert oder künstlich erzeugt?', 0],
      ['Was wählt der Bildausschnitt aus, und was bleibt außerhalb?', 1],
      ['Welche Wirkung soll die Aufnahme beim Publikum erzielen?', 1],
    ], 'Zuerst ist zu klären, womit man es zu tun hat. Auch ein echtes Foto zeigt nur einen Ausschnitt und kann gezielt eingesetzt werden.'),
  ],
  [
    'sophie-echtzeit',
    'Beim Instagram-Projekt @ichbinsophiescholl erschienen die Beiträge so, als berichte Sophie Scholl selbst aus ihrem Alltag. Auf Kommentare wurde in ihrer Rolle geantwortet.',
    mc('Zur Kritik an fehlenden Belegen bei @ichbinsophiescholl hieß es, im Spielfilm erwarte auch niemand Quellen. Warum trägt dieser Vergleich nur begrenzt?', 'Das Profil wirkte wie ein echter Kanal, die Grenze zur Fiktion war weniger deutlich', ['Spielfilme über historische Personen blenden ihre Quellen üblicherweise laufend ein', 'Ein Profil darf anders als ein Film keine erfundenen Einzelheiten enthalten', 'Beim Film entscheidet das Publikum selbst über den Ablauf der Handlung'], 'Ein Kinobesuch ist klar als Inszenierung erkennbar. Ein Profil mit Alltagsbeiträgen und Antworten erzeugt Nähe, die leicht für Zeugnis gehalten wird.'),
    ['netzpolitik.org: @ichbinsophiescholl, Digitale Erinnerungskultur in Kacheln (2022)', 'https://netzpolitik.org/2022/ichbinsophiescholl-digitale-erinnerungskultur-in-kacheln/'],
  ],
  [
    'discovery-tour',
    'Zum Spiel „Assassin’s Creed Origins“ erschien 2018 ein Erkundungsmodus ohne Kämpfe durch das alte Ägypten, mit Erläuterungen. Der Hersteller warb damit, ihn für das Lernen nutzen zu können.',
    mc('Die „Discovery Tour“ zu „Assassin’s Creed Origins“ zeigt Mädchen und Jungen beim Unterricht und erklärt, dass dies historisch nicht zutrifft. Was zeigt das Beispiel?', 'Auch Lernangebote eines Spiels weichen bewusst vom Forschungsstand ab', ['Ein Erkundungsmodus zeigt im Unterschied zum Spiel nur quellenbelegte Szenen', 'Ein offen benannter Eingriff macht die gesamte Darstellung historisch wertlos', 'Historische Spiele können über den Alltag früherer Zeiten nichts vermitteln'], 'Die Entwickler begründeten die Szene mit Rücksicht auf ein heutiges Publikum. Weil sie den Eingriff offenlegen, lässt er sich prüfen. Unbenannte Eingriffe sind schwerer zu erkennen.'),
    ['Push Square: Discovery Tour verändert Unterrichtsszene (2018)', 'https://www.pushsquare.com/news/2018/02/assassins_creed_origins_edits_classroom_scenario_for_inclusivity'],
  ],
  [
    'teleologie',
    'Videos erzählen Vergangenes oft zugespitzt, weil eine gerade Handlung leicht zu verfolgen ist. Die Menschen damals kannten den Ausgang jedoch nicht.',
    mc('Ein Video erklärt: „Seit 1871 lief alles unaufhaltsam auf den Krieg von 1914 zu.“ Welcher Einwand trifft diese Erzählung am stärksten?', 'Sie erzählt vom Ende her und blendet offene Entscheidungen der Zeit aus', ['Sie ist unzulässig, weil man Ereignisse vor 1900 nicht mit 1914 verbinden darf', 'Sie ist falsch, weil der Krieg allein durch das Attentat von Sarajevo entstand', 'Sie ist nur dann anfechtbar, wenn das Video keine Jahreszahlen nennt'], 'Langfristige Spannungen erklären, warum ein Krieg möglich wurde, nicht dass er zwangsläufig war. Frühere Krisen waren ohne großen Krieg beigelegt worden.'),
    ['Docupedia: Saupe/Wiedemann, Narration und Narratologie', 'https://docupedia.de/zg/Saupe_Wiedemann_narration_v1_de_2015'],
  ],
  [
    'interessen',
    'Hinter Geschichtsangeboten stehen verschiedene Akteure. Ihre Ziele beeinflussen, was gezeigt und was weggelassen wird.',
    match('Wer erzählt Geschichte im Netz, und mit welchem Ziel?', [
      ['Gedenkstätte', 'Forschung vermitteln und an Opfer erinnern'],
      ['Spielehersteller', 'Unterhaltung, die sich verkaufen muss'],
      ['Anonymer Kampagnenkanal', 'Stimmung für eine politische Botschaft'],
      ['Schulprojekt', 'Lernen durch eigene Recherche'],
    ], 'Verbindliche Fälschungsprüfung im Auftrag des Staates', 'Ein Ziel macht ein Angebot nicht falsch. Es erklärt aber, warum manches betont wird.'),
  ],
])

export const GESCHICHTE_OS_LK12_LB2B_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk12-lb2-theorie': THEORIE,
  'ge-lk12-lb2-gewalt': GEWALT,
  'ge-lk12-lb2-akteure': AKTEURE,
  'ge-lk12-lb2-quellen': QUELLEN,
  'ge-lk12-lb2-alltag': ALLTAG,
  'ge-lk12-lb2-vergleich': VERGLEICH,
  'ge-lk12-lb2-religion': RELIGION,
  'ge-lk12-lb2-wirtschaft': WIRTSCHAFT,
}
