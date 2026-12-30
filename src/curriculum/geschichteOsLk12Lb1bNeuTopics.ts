/**
 * Geschichte Oberstufe, Leistungskurs 12, LB1 „Herausforderung Frieden“, Teil 2 (Paket OS P12):
 * Füllung der Themen A3.9 bis A3.16.
 * Übersetzungen (kind 'translation') sind eigene Übertragungen aus den in `reference` genannten Vorlagen.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os12.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID] */
type Item = [key: string, wissen: string, build: Build, fact?: string]
type Ref = [label: string, url: string]

function topic(name: string, [label, url]: Ref, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:lk:os12:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: [dedupeKey, `ge:lk:os12:fakt:${name}-${fact ?? key}`],
      fachwissen: bioFw(wissen, label, url),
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

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

/** Deutsche Fassung eines fremdsprachigen Textes; `reference` nennt die Fassung. */
const germanVersion = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})

/** Eigene Übersetzung; `reference` nennt die Originalstelle. */
const translated = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference: `eigene Übersetzung; ${reference}`,
  kind: 'translation' as const,
})

const LEMO = 'https://www.dhm.de/lemo/kapitel'

// ---------------------------------------------------------------------------
// A3.9  Propaganda in beiden Weltkriegen
// ---------------------------------------------------------------------------
const MEDIEN = topic('medien', ['DHM/LeMO: Kriegspropaganda', `${LEMO}/erster-weltkrieg/propaganda.html`], [
  [
    'aufruf-93',
    'Im Oktober 1914 wandten sich 93 deutsche Gelehrte, Schriftsteller und Künstler an das Ausland. Anlass waren Berichte über das Vorgehen deutscher Truppen in Belgien.',
    source({
      mode: 'text',
      question: 'Analysiere den Aufruf deutscher Gelehrter „An die Kulturwelt!“ (1914) zum deutschen Einmarsch in Belgien und zur Zerstörung in der Stadt Löwen: Welche Sätze bestreiten einen Vorwurf, welche rechtfertigen deutsche Gewalt, welche verharmlosen die Zerstörung?',
      source: original('93 deutsche Gelehrte und Künstler', 'Aufruf „An die Kulturwelt!“ (Auszüge)', 1914, '4. Oktober 1914, nach: German History in Documents and Images'),
      context: 'Rechtfertigungsschrift; die Vorwürfe gegen die Einwohner Belgiens waren ungeprüft',
      categories: ['bestreitet', 'rechtfertigt', 'verharmlost'],
      segments: [
        { text: 'Es ist nicht wahr, daß Deutschland diesen Krieg verschuldet hat.', category: 'bestreitet' },
        { text: '[…] Selbstvernichtung wäre es gewesen, ihnen [Frankreich und England in Belgien] nicht zuvorzukommen.', category: 'rechtfertigt' },
        { text: 'Es ist nicht wahr, daß unsere Truppen brutal gegen Löwen gewütet haben.', category: 'bestreitet' },
        { text: 'An einer rasenden Einwohnerschaft, die sie im Quartier heimtückisch überfiel, haben sie [die deutschen Truppen] durch Beschießung eines Teils der Stadt schweren Herzens Vergeltung üben müssen.', category: 'rechtfertigt' },
        { text: 'Der größte Teil von Löwen ist erhalten geblieben.', category: 'verharmlost' },
        { text: 'Das berühmte Rathaus steht gänzlich unversehrt.', category: 'verharmlost' },
      ],
      solution: 'bestreitet: Kriegsschuld, Wüten in Löwen; rechtfertigt: Zuvorkommen in Belgien und „Vergeltung“; verharmlost: erhaltene Stadtteile und Rathaus',
      explanation: 'Einen organisierten Überfall der Einwohner gab es nach der Forschung nicht. Deutsche Truppen töteten in Löwen mehr als 200 Zivilisten und setzten Gebäude in Brand, darunter die Universitätsbibliothek. Im Ausland schadete der Aufruf dem Ansehen der deutschen Wissenschaft.',
    }),
    'belgien',
  ],
  [
    'greuel-urteil',
    'Beim Einmarsch 1914 töteten deutsche Truppen in Belgien und Nordfrankreich mehrere Tausend Zivilisten. Daneben kursierten Geschichten, etwa über abgehackte Kinderhände, für die sich keine Belege fanden.',
    mc(
      'Entente-Plakate zeigten 1914–1918 deutsche Soldaten als Mörder von Zivilisten. Befunde der Forschung: Massentötungen in Belgien sind belegt, abgehackte Kinderhände nicht. Welches Urteil ist gedeckt?',
      'Die Propaganda knüpfte an wirkliche Gewalt an und übersteigerte sie mit Erfundenem.',
      [
        'Weil manche Geschichten erfunden waren, ist auch die Gewalt gegen Zivilisten zweifelhaft.',
        'Weil die Massentötungen belegt sind, dürften auch die Einzelmotive der Plakate zutreffen.',
        'Die Propaganda reagierte auf Gerüchte, hinter denen keine deutschen Gewalttaten standen.',
      ],
      'John Horne und Alan Kramer („German Atrocities, 1914“, 2001) haben Verbrechen und Legenden getrennt. Erfundenes entwertet das Belegte nicht.',
    ),
    'belgien',
  ],
  [
    'mad-brute',
    'Das Plakat warb in den USA für den freiwilligen Eintritt in die Armee. Es entstand kurz nach dem Kriegseintritt der Vereinigten Staaten 1917.',
    source({
      mode: 'image',
      question: 'Deute das US-Werbeplakat von H. R. Hopps (1917): Ordne jeder markierten Stelle ihre Botschaft zu.',
      source: original('Harry R. Hopps', 'Destroy this mad brute – Enlist', 1917, 'US-Armee-Werbeplakat'),
      context: 'Feindbild-Propaganda der Kriegszeit',
      image: {
        src: '/history/ge-os12-hopps-1917.jpg',
        alt: 'Plakat: Ein riesiger Menschenaffe mit Helm und Keule trägt eine Frau und steigt an ein Ufer; im Hintergrund Ruinen.',
        attribution: 'Harry R. Hopps, 1917, gemeinfrei, via Wikimedia Commons',
        width: 500,
        height: 732,
      },
      points: [
        { x: 49, y: 28, meaning: 'Der Gegner ist der Militarismus in Gestalt eines Tieres' },
        { x: 29, y: 73, meaning: 'Die deutsche „Kultur“ erscheint als blutige Waffe' },
        { x: 70, y: 45, meaning: 'Wehrlose brauchen den Schutz der Männer' },
        { x: 81, y: 62, meaning: 'Jenseits des Meeres liegt schon alles in Trümmern' },
      ],
      distractors: ['Die Alliierten haben den Krieg schon so gut wie gewonnen'],
      solution: 'Helm: Militarismus; Keule: „Kultur“; Frau: Schutzappell; Ruinen: verwüstetes Europa',
      explanation: 'Der Schriftzug „America“ am Ufer macht aus dem fernen Krieg eine Bedrohung der eigenen Küste. So wird das Feindbild zur Aufforderung zum Handeln.',
    }),
  ],
  [
    'stationen',
    'Regierungen und private Gruppen bauten in beiden Weltkriegen Einrichtungen zur Meinungslenkung auf. Die Erfahrungen von 1914 bis 1918 prägten spätere Debatten.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Kriegspropaganda auf den Zeitstrahl von 1910 bis 1950.',
      axis: { min: 1910, max: 1950, step: 1, tickStep: 10 },
      events: [
        { label: 'Aufruf „An die Kulturwelt!“', year: 1914, tolerance: 1 },
        { label: 'US-Komitee für Information (CPI)', year: 1917, tolerance: 1 },
        { label: 'Goebbels wird Propagandaminister', year: 1933, tolerance: 2 },
        { label: 'Sportpalastrede zum „totalen Krieg“', year: 1943, tolerance: 2 },
      ],
      solution: '1914, 1917, 1933, 1943',
      explanation: 'Zwischen den Weltkriegen wurde Propaganda in Deutschland zum Ressort der Regierung: Das NS-Regime schuf schon in Friedenszeiten ein eigenes Ministerium.',
    }),
  ],
  [
    'creel-ponsonby',
    'George Creel leitete 1917 bis 1919 das US-Komitee für öffentliche Information. Arthur Ponsonby, britischer Abgeordneter und Pazifist, veröffentlichte 1928 eine Sammlung von Kriegslügen.',
    source({
      mode: 'text',
      question: 'Vergleiche Creel (1920) und Ponsonby (1928) über Kriegspropaganda: Welche Sätze stellen sie als ehrliche Aufklärung dar, welche als bewusste Täuschung?',
      source: translated('George Creel', 'How We Advertised America (Auszug)', 1920, 'S. 3–9'),
      categories: ['Aufklärung', 'Täuschung'],
      segments: [
        { text: 'Hinter der Feuerlinie tobte ein weiterer Kampf: […] der Kampf um die Köpfe der Menschen.' },
        { text: 'Wir nannten es nicht Propaganda, denn dieses Wort hatte sich in deutschen Händen mit Betrug und Verderbnis verbunden.', category: 'Aufklärung' },
        { text: 'Unser Bemühen war durchweg belehrend und informierend […].', category: 'Aufklärung' },
      ],
      second: {
        source: translated('Arthur Ponsonby', 'Falsehood in War-Time, Einleitung (Auszug)', 1928, 'London 1928'),
        segments: [
          { text: 'Ziel dieses Bandes ist es nicht, Behörden und Einzelnen neue Schuld aufzuladen […].' },
          { text: 'Die Lüge ist eine anerkannte und äußerst nützliche Waffe der Kriegführung, und jedes Land setzt sie ganz bewusst ein […].', category: 'Täuschung' },
          { text: 'Siege müssen […] übertrieben und Niederlagen, wenn nicht verschwiegen, so doch verkleinert werden […].', category: 'Täuschung' },
        ],
      },
      solution: 'Creel: Information statt Propaganda; Ponsonby: Lüge als Waffe, geschönte Lage',
      explanation: 'Creel schreibt als Verantwortlicher im Rückblick und verteidigt seine Arbeit. Ponsonby will vor künftiger Kriegsbegeisterung warnen. Beides gehört in die Bewertung.',
    }),
    'creel',
  ],
  [
    'creel-absicht',
    'Das Komitee unter George Creel setzte Presse, Film, Plakate und Redner ein. Creel selbst bestritt, eine Zensurbehörde geleitet zu haben.',
    source({
      mode: 'evidence',
      question: 'George Creel leitete im Ersten Weltkrieg das US-Komitee für öffentliche Information. Belege an seinem Rückblick, dass das Komitee Gefühle und Gesinnung formen wollte und nicht nur Nachrichten lieferte.',
      source: translated('George Creel', 'How We Advertised America (Auszug)', 1920, 'S. 3–9'),
      statement: 'Das Komitee zielte auf eine gemeinsame Kampfbereitschaft der Bevölkerung.',
      segments: [
        { text: 'Was wir brauchten, war keine bloß oberflächliche Einigkeit, sondern ein leidenschaftlicher Glaube an die Gerechtigkeit der Sache Amerikas […].', evidence: true },
        { text: '[…] der das Volk der Vereinigten Staaten zu einer einzigen weißglühenden Masse […] verschmelzen sollte […].', evidence: true },
        { text: 'Eine freiwillige Zensurvereinbarung schützte militärische Informationen, die für den Feind offensichtlich von Wert waren […].' },
        { text: 'Geschulte Leute […] berichteten in jedem kriegführenden Zweig der Regierung über Fortschritte und Leistungen […].' },
        { text: '[Das Komitee] gab eine amtliche Tageszeitung mit einer Auflage von hunderttausend Exemplaren heraus […].' },
      ],
      solution: 'Leidenschaftlicher Glaube und Verschmelzung zu einer Masse',
      explanation: 'Die Wortwahl verrät mehr als die Selbstbeschreibung als Information: Es ging um die Mobilisierung von Gefühlen.',
    }),
    'creel',
  ],
  [
    'sportpalast-struktur',
    'Am 18. Februar 1943, kurz nach der Niederlage von Stalingrad, sprach Goebbels im Berliner Sportpalast. Die Zuhörer waren ausgesucht, die Rede wurde im Rundfunk verbreitet.',
    source({
      mode: 'evidence',
      question: 'Goebbels sprach im Februar 1943 nach der Niederlage von Stalingrad. Markiere, wo seine Rede Zweifel am Krieg in die Nähe des Kriegsgegners rückt.',
      source: original('Joseph Goebbels, NS-Propagandaminister', 'Rede im Berliner Sportpalast (Auszüge)', 1943, '18. Februar 1943, nach: 1000 Schlüsseldokumente'),
      context: 'NS-Propagandarede vor ausgesuchtem Publikum',
      statement: 'Wer zweifelt, erscheint als Bestätigung des Feindes.',
      segments: [
        { text: 'Ich frage euch: Seid ihr entschlossen, dem Führer in der Erkämpfung des Sieges durch dick und dünn […] zu folgen?' },
        { text: 'Zweitens: Die Engländer behaupten, das deutsche Volk ist des Kampfes müde.', evidence: true },
        { text: 'Ich frage euch: Wollt ihr den totalen Krieg?' },
        { text: 'Wollt ihr ihn, wenn nötig, totaler und radikaler, als wir ihn uns heute überhaupt noch vorstellen können?' },
        { text: 'Fünftens: Die Engländer behaupten, das deutsche Volk hat sein Vertrauen zum Führer verloren.', evidence: true },
      ],
      solution: 'Die beiden Sätze mit „Die Engländer behaupten“',
      explanation: 'Jede Frage wird als Antwort auf den Feind gerahmt. Ein Nein hätte dessen Behauptung bestätigt; offener Widerspruch war zudem lebensgefährlich.',
    }),
    'sportpalast',
  ],
  [
    'sportpalast-wert',
    'Aufnahmen der Sportpalastrede zeigen begeisterten Beifall. Die rund 3.000 Anwesenden waren eigens ausgewählt worden.',
    mc(
      'Die Aufnahmen der Sportpalastrede vom Februar 1943 zeigen tosende Zustimmung. Wofür sind sie als Quelle am ehesten aussagekräftig?',
      'Für das Bild der Geschlossenheit, das das Regime nach Stalingrad verbreiten wollte.',
      [
        'Für die Haltung der Bevölkerung im Ganzen, weil die Rede im Rundfunk übertragen wurde.',
        'Für eine spontane Zustimmung, weil sich Beifall dieser Lautstärke kaum bestellen lässt.',
        'Für eine neue Kriegsbegeisterung, die die Niederlage bei Stalingrad ausgelöst hatte.',
      ],
      'Eine Inszenierung belegt zuerst die Absicht der Veranstalter. Über Stimmungen im Land braucht man andere Quellen, etwa interne Lageberichte.',
    ),
    'sportpalast',
  ],
  [
    'techniken',
    'Kriegspropaganda arbeitet mit wiederkehrenden Mustern. Man findet sie in Plakaten, Meldungen und Reden beider Weltkriege.',
    classify(
      'Kriegspropaganda 1914–1945: Welches Muster liegt im Beispiel vor?',
      ['Feindbild', 'Beschönigung', 'Rechtfertigung'],
      [
        ['Ein Plakat zeigt den Gegner als Raubtier', 0],
        ['Ein Flugblatt nennt das gegnerische Volk „Hunnen“', 0],
        ['Ein Rückzug heißt im Bericht „Frontverkürzung“', 1],
        ['Schwere eigene Verluste fehlen in der Erfolgsmeldung', 1],
        ['Der eigene Angriff wird als Notwehr ausgegeben', 2],
        ['Ein Einmarsch gilt als Schutz vor dem Zugriff anderer', 2],
      ],
      'Die Muster lassen sich an Wortwahl und Auslassungen erkennen. Quellenkritik fragt deshalb auch, was eine Meldung verschweigt.',
    ),
  ],
  [
    'folgen',
    'Propaganda wirkte über den Tag hinaus, weil sie Erwartungen erzeugte. Diese trafen später auf Erfahrungen, die nicht zu ihnen passten.',
    cause(
      'Kriegspropaganda des 20. Jahrhunderts: Verbinde jeden Befund mit seiner Folge.',
      [
        ['Deutsche Meldungen stellen noch 1918 den Sieg in Aussicht', 'Die Niederlage trifft viele unvorbereitet und nährt die „Dolchstoß“-Legende'],
        ['Deutsche Truppen töten 1914 in Belgien Zivilisten', 'Entente-Plakate zeigen die Deutschen als „Barbaren“'],
        ['Nach 1918 werden erfundene Gräuelgeschichten bekannt', 'Manche zweifeln später auch an zutreffenden Berichten über NS-Verbrechen'],
        ['Nach Stalingrad passen Siegesparolen nicht mehr zur Lage', 'Die Propaganda stellt stärker auf Durchhalteappelle um'],
      ],
      'Propaganda kann Vertrauen verbrauchen. Das trifft auch wahre Meldungen, die an frühere Lügen erinnern.',
    ),
  ],
  [
    'begriffe',
    'Zur Lenkung der Öffentlichkeit im Krieg gehörten Verbote ebenso wie Appelle. Manche Begriffe stammen aus dem Ersten, manche aus dem Zweiten Weltkrieg.',
    match(
      'Öffentlichkeit im Krieg: Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Burgfrieden', 'Parteien stellen 1914 ihren innenpolitischen Streit zurück'],
        ['Zensur', 'Stellen prüfen Nachrichten und unterdrücken Unerwünschtes'],
        ['Feindsender', 'Rundfunk des Gegners, dessen Abhören 1939 unter Strafe kam'],
        ['Durchhalteparole', 'Kurzer Appell, trotz Rückschlägen weiterzukämpfen'],
      ],
      'Vertrag, der einen Krieg förmlich beendet',
      'Zensur hält Informationen zurück, Parolen setzen Deutungen. Beides ergänzt sich.',
    ),
  ],
  [
    'quellenwahl',
    'Wer Propaganda untersucht, braucht je nach Frage andere Quellen. Keine Quellenart beantwortet Absicht, Lenkung und Wirkung zugleich.',
    match(
      'Forschung zur Kriegspropaganda: Ordne jeder Quelle die Frage zu, die sie am besten beantwortet.',
      [
        ['Werbeplakat', 'Mit welchen Bildern sollte geworben werden?'],
        ['Anweisung an die Presse', 'Was sollten Zeitungen betonen oder verschweigen?'],
        ['Geheimer Stimmungsbericht', 'Was nahmen Beobachter an Zweifeln im Land wahr?'],
        ['Privates Tagebuch', 'Wie deutete ein einzelner Mensch die Meldungen?'],
      ],
      'Was geschah an der Front tatsächlich?',
      'Auch Stimmungsberichte sind gefärbt, weil ihre Verfasser Erwartungen der Empfänger kannten. Erst mehrere Quellenarten zusammen tragen ein Urteil.',
    ),
  ],
  [
    'vergleich-wirkung',
    'Plakate und Flugschriften des Ersten Weltkriegs richteten sich an die eigene Bevölkerung. Beide Seiten warben außerdem um die Meinung in neutralen Staaten.',
    mc(
      'Im Ersten Weltkrieg wirkte die Entente-Propaganda, etwa in neutralen Staaten, stärker als die deutsche. Welche Erklärung stützt der Vergleich der Motive?',
      'Sie verband ihr Kriegsziel mit anschaulichen Feindbildern, die auf Belgien verweisen konnten.',
      [
        'Sie setzte vor allem auf nüchterne Zahlen, während die deutsche Seite auf Bilder vertraute.',
        'Sie verzichtete auf Gräuelmotive und erschien dadurch glaubwürdiger als die deutsche.',
        'Sie warb vor allem bei Soldaten an der Front, die deutsche dagegen bei Zivilisten.',
      ],
      'Der Bruch der belgischen Neutralität lieferte den Gegnern einen leicht verständlichen Anlass. Die deutsche Seite stellte vor allem sich selbst als Kulturvolk dar.',
    ),
  ],
  [
    'stimmung',
    'Nach der Niederlage bei Stalingrad Anfang 1943 sank die Stimmung in Deutschland deutlich. Das Regime verschärfte zugleich Parolen und Strafen.',
    mc(
      '1943 verbreitet das NS-Regime Siegesgewissheit, doch nach Stalingrad wachsen Zweifel, und wer sie äußert, riskiert schwere Strafen. Welches Urteil über die Propaganda passt dazu?',
      'Sie konnte Erfahrungen deuten, aber nicht beliebig überschreiben; Zwang stützte sie.',
      [
        'Sie prägte das Denken so stark, dass die Niederlage kaum Zweifel auslösen konnte.',
        'Sie blieb wirkungslos, weil die Bevölkerung die Kriegslage genau kannte.',
        'Sie überzeugte so weit, dass Strafen nur noch symbolische Bedeutung hatten.',
      ],
      'Die Forschung beschreibt Grenzen der Propaganda, ohne ihre Wirkung zu leugnen. Terror und Kriegsstrafrecht gehören zur Erklärung.',
    ),
  ],
  [
    'organisation',
    'Im Ersten Weltkrieg entstand Kriegspropaganda in Deutschland anfangs oft aus privater Initiative. Das NS-Regime schuf schon vor dem Krieg zentrale Lenkungsstellen.',
    classify(
      'Deutsche Kriegspropaganda: Gehört das Merkmal zum Ersten oder zum Zweiten Weltkrieg?',
      ['1914–1918', '1939–1945'],
      [
        ['Geschäftsleute bedrucken von sich aus Alltagsgegenstände', 0],
        ['Gelehrte werben mit einem Aufruf an das Ausland', 0],
        ['Ein Ministerium für Propaganda besteht schon bei Kriegsbeginn', 1],
        ['Das Abhören ausländischer Sender wird zur Straftat', 1],
        ['Ein Bildplakat für die 6. Kriegsanleihe zeigt einen Frontsoldaten', 0],
      ],
      'Die Unterschiede betreffen Lenkung und Zwang. Staatliche Zensur gab es auch 1914, aber keine vergleichbare Zentrale.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.10  Heimatfront
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag', ['DHM/LeMO: Alltagsleben', `${LEMO}/der-zweite-weltkrieg/alltagsleben.html`], [
  [
    'august-1914',
    'Fotografien vom August 1914 zeigen jubelnde junge Männer auf den Straßen. Schon bald galten solche Bilder als Beweis für die Stimmung im Land.',
    mc(
      'Befunde zum August 1914: Fotos zeigen Jubelnde in Städten; Arbeiter und Landbevölkerung waren skeptischer, viele besuchten Bittgottesdienste. Welches Urteil ist gedeckt?',
      'Kriegsbegeisterung gab es in Teilen, verbreiteter waren Sorge und Pflichtgefühl.',
      [
        'Die Fotos zeigen die Stimmung im Land, denn sie entstanden ohne Regie auf offener Straße.',
        'Die Mehrheit lehnte den Krieg ab und verweigerte dem Staat deshalb die Unterstützung.',
        'Die Begeisterung ging vor allem von der Landbevölkerung aus, die Städte blieben ruhig.',
      ],
      'Fotografiert wurde, was auffiel. Von den Sorgenden zu Hause gibt es kaum Bilder, dennoch trugen die meisten den Krieg als Verteidigung mit.',
    ),
  ],
  [
    'hunger-kette',
    'Im Ersten Weltkrieg verschlechterte sich die Ernährung in Deutschland von Jahr zu Jahr. Mehrere Ursachen griffen ineinander.',
    cause(
      'Deutsche Heimatfront 1914–1918: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Männer und Pferde werden vom Land eingezogen', 'Die Erzeugung der Landwirtschaft sinkt'],
        ['Der Staat setzt niedrige Höchstpreise fest', 'Waren wandern in den Schleichhandel'],
        ['Viele empfinden die Verteilung als ungerecht', 'Es kommt zu Hungerkrawallen und Streiks'],
        ['Die Ernte 1916 fällt schlecht aus', 'Steckrüben ersetzen im Winter viele Lebensmittel'],
      ],
      'Britische Seeblockade und eigene Versäumnisse wirkten zusammen. Die Not untergrub das Vertrauen in den Staat.',
    ),
    'hunger',
  ],
  [
    'hlko',
    'Die Haager Landkriegsordnung von 1907 wurde vor dem Zeitalter der großen Bomberflotten vereinbart. Ein verbindliches Luftkriegsrecht fehlte auch im Zweiten Weltkrieg.',
    source({
      mode: 'evidence',
      question: 'Im Bombenkrieg wurden Wohnviertel Ziel. Welche Vorschriften der Haager Landkriegsordnung von 1907 nennen ausdrücklich den Schutz von Wohnstätten vor Angriffen oder den Schutz des Lebens der Bürger?',
      source: germanVersion('Zweite Haager Friedenskonferenz', 'Haager Landkriegsordnung, Art. 22, 25, 26, 28 und 46', 1907, 'amtliche deutsche Übersetzung aus dem Französischen, RGBl. 1910'),
      statement: 'Schon vor 1914 war vereinbart, dass Zivilisten und ihre Wohnorte nicht beliebig Ziel sein dürfen.',
      segments: [
        { text: 'Die Kriegführenden haben kein unbeschränktes Recht in der Wahl der Mittel zur Schädigung des Feindes.' },
        { text: 'Es ist untersagt, unverteidigte Städte, Dörfer, Wohnstätten oder Gebäude, mit welchen Mitteln es auch sei, anzugreifen oder zu beschießen.', evidence: true },
        { text: 'Der Befehlshaber einer angreifenden Truppe soll vor Beginn der Beschießung, den Fall eines Sturmangriffs ausgenommen, alles was an ihm liegt tun, um die Behörden davon zu benachrichtigen.' },
        { text: 'Es ist untersagt, Städte oder Ansiedelungen, selbst wenn sie im Sturme genommen sind, der Plünderung preiszugeben.' },
        { text: 'Die Ehre und die Rechte der Familie, das Leben der Bürger und das Privateigentum […] sollen geachtet werden.', evidence: true },
      ],
      solution: 'Verbot des Angriffs auf unverteidigte Wohnstätten; Achtung des Lebens der Bürger',
      explanation: 'Die Formel „mit welchen Mitteln es auch sei“ sollte auch Angriffe aus der Luft erfassen. Ob eine Stadt mit Flugabwehr als „verteidigt“ galt, blieb aber strittig. Die Flächenbombardements des Zweiten Weltkriegs trafen Zivilisten planmäßig.',
    }),
  ],
  [
    'stationen',
    'Versorgungsnot, Luftkrieg und Vertreibung trafen die deutsche Zivilbevölkerung zu verschiedenen Zeiten. Die Erinnerung daran wirkte lange nach.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus der Geschichte der deutschen Zivilbevölkerung auf den Zeitstrahl.',
      axis: { min: 1910, max: 1960, step: 1, tickStep: 10 },
      events: [
        { label: '„Kohlrübenwinter“', year: 1917, tolerance: 1 },
        { label: 'Lebensmittelkarten ab Kriegsbeginn', year: 1939, tolerance: 1 },
        { label: 'Luftangriffe zerstören Dresden', year: 1945, tolerance: 1 },
        { label: 'Charta der Heimatvertriebenen', year: 1950, tolerance: 2 },
      ],
      solution: '1916/17, 1939, 1945, 1950',
      explanation: 'Anders als 1914 war die Rationierung 1939 lange vorbereitet. Die Führung wollte Hungerunruhen wie im Ersten Weltkrieg vermeiden.',
    }),
  ],
  [
    'charta',
    'Am 5. August 1950 unterzeichneten Vertreter der Heimatvertriebenen in Stuttgart eine gemeinsame Erklärung. Sie steht zwischen Versöhnungswillen und Ansprüchen.',
    source({
      mode: 'evidence',
      question: 'Die Charta der Heimatvertriebenen (1950) verzichtet auf Rache. Zeige am Text, dass damit kein Verzicht auf die verlorene Heimat verbunden ist.',
      source: original('Vertreter der Heimatvertriebenen', 'Charta der deutschen Heimatvertriebenen (Auszüge)', 1950, 'Stuttgart, 5. August 1950'),
      statement: 'Der Anspruch auf die Heimat bleibt bestehen.',
      segments: [
        { text: 'Wir Heimatvertriebenen verzichten auf Rache und Vergeltung.' },
        { text: 'Wir werden jedes Beginnen mit allen Kräften unterstützen, das auf die Schaffung eines geeinten Europas gerichtet ist […].' },
        { text: 'Daher fühlen wir uns berufen zu verlangen, daß das Recht auf die Heimat als eines der von Gott geschenkten Grundrechte der Menschheit anerkannt und verwirklicht wird.', evidence: true },
        { text: 'So lange dieses Recht für uns nicht verwirklicht ist, wollen wir aber nicht zur Untätigkeit verurteilt beiseite stehen […].', evidence: true },
        { text: 'Gerechte und sinnvolle Verteilung der Lasten des letzten Krieges auf das ganze deutsche Volk […].' },
      ],
      solution: 'Forderung nach dem Recht auf die Heimat; Vorbehalt „solange dieses Recht nicht verwirklicht ist“',
      explanation: 'Der Verzicht richtet sich gegen Gewalt, nicht gegen eine Rückkehr: Das „Recht auf die Heimat“ hielt die Grenzfrage offen.',
    }),
    'charta',
  ],
  [
    'charta-leerstelle',
    'Die Charta von 1950 spricht vom Leid des vergangenen Jahrzehnts und vom eigenen Verlust. Kritiker prüfen, welche Vorgeschichte darin vorkommt.',
    mc(
      'An der Charta der Heimatvertriebenen (1950) wird eine Leerstelle kritisiert. Welche ist am Text begründet?',
      'Die deutsche Besatzungs- und Vernichtungspolitik, die vorausging, bleibt unbenannt.',
      [
        'Ein eigener Beitrag zum Wiederaufbau wird den Einheimischen überlassen.',
        'Die europäische Einigung erscheint als Hindernis und nicht als Ziel.',
        'Die soziale Lage der Vertriebenen im Nachkriegsdeutschland bleibt ausgeklammert.',
      ],
      'Ohne die NS-Verbrechen erscheint die Vertreibung wie Leid ohne Vorgeschichte. Verzicht auf Rache und Bekenntnis zu Europa gehören trotzdem ins Gesamturteil.',
    ),
    'charta',
  ],
  [
    'phasen',
    'Unter „Flucht und Vertreibung“ fasst man einen mehrjährigen Vorgang mit verschiedenen Phasen. Millionen Deutsche verloren dabei ihre Heimat.',
    classify(
      'Deutsche aus dem östlichen Europa 1944–1946: Gehört der Vorgang zur Flucht vor der Front oder zur Vertreibung vor oder nach der Potsdamer Konferenz (Sommer 1945)?',
      ['Frontflucht', 'vor Potsdam', 'nach Potsdam'],
      [
        ['Trecks verlassen im Januar 1945 Ostpreußen vor der Roten Armee', 0],
        ['Schiffe bringen im Frühjahr 1945 Menschen über die Ostsee', 0],
        ['Im Frühsommer 1945 treiben Milizen Deutsche über die Grenze', 1],
        ['Ortsbehörden räumen im Juni 1945 die deutschen Bewohner aus ihrem Dorf', 1],
        ['1946 fahren Transporte nach Plänen des Kontrollrats in die Zonen', 2],
      ],
      'Die Vertreibungen vor der Konferenz werden oft „wilde Vertreibungen“ genannt. Im August 1945 billigte Potsdam die Überführung und verlangte, sie solle „in ordnungsgemäßer und humaner Weise“ erfolgen. Gewalt und Tod begleiteten alle Phasen.',
    ),
  ],
  [
    'staedte-karte',
    'Nach 1945 wurden die deutschen Ostgebiete polnischer oder sowjetischer Verwaltung unterstellt. Auch aus der Tschechoslowakei mussten Deutsche gehen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Aus welchen dieser Städte wurde nach 1945 die deutsche Bevölkerung weitgehend vertrieben oder ausgesiedelt?',
      places: [
        { id: 'breslau', name: 'Breslau', lon: 17.04, lat: 51.11 },
        { id: 'koenigsberg', name: 'Königsberg', lon: 20.51, lat: 54.71 },
        { id: 'karlsbad', name: 'Karlsbad', lon: 12.87, lat: 50.23 },
        'leipzig',
        'hamburg',
        'muenchen',
        'koeln',
        'berlin',
      ],
      targets: ['breslau', 'koenigsberg', 'karlsbad'],
      solution: 'Breslau, Königsberg, Karlsbad',
      explanation: 'Breslau kam unter polnische, Königsberg unter sowjetische Verwaltung; Karlsbad gehörte wieder zur Tschechoslowakei. Die übrigen Städte nahmen Vertriebene auf.',
    }),
  ],
  [
    'ost-west',
    'In den beiden deutschen Staaten wurde sehr verschieden mit den Vertriebenen umgegangen. In der DDR nannte man sie zunächst „Umsiedler“.',
    classify(
      'Umgang mit den Vertriebenen nach 1949: DDR oder Bundesrepublik?',
      ['DDR', 'Bundesrepublik'],
      [
        ['Erkennt 1950 die Oder-Neiße-Grenze an', 0],
        ['Das Thema wird bald offiziell nicht mehr angesprochen', 0],
        ['Ein Lastenausgleichsgesetz regelt ab 1952 Entschädigungen', 1],
        ['Eine eigene Partei der Vertriebenen zieht 1953 ins Parlament ein', 1],
        ['Landsmannschaften pflegen das Kulturerbe der Herkunftsgebiete', 1],
      ],
      'Die DDR folgte der sowjetischen Linie und erklärte die Frage für erledigt. In der Bundesrepublik wurden die Vertriebenen zu einer umworbenen Wählergruppe.',
    ),
  ],
  [
    'versorgungsbegriffe',
    'Zur Bewirtschaftung des Mangels entstanden in beiden Weltkriegen besondere Regeln und Ämter. Viele Menschen kannten sie aus eigener Erfahrung.',
    match(
      'Alltag an der deutschen Heimatfront: Ordne jedem Begriff die Erklärung zu.',
      [
        ['Kriegsernährungsamt', 'Reichsbehörde von 1916, die die Versorgung steuern sollte'],
        ['Schleichhandel', 'Verkauf von Waren außerhalb der Bewirtschaftung'],
        ['Lebensmittelkarte', 'Berechtigung, eine festgelegte Menge zu kaufen'],
        ['Kinderlandverschickung', 'Unterbringung von Kindern fern der bedrohten Städte'],
      ],
      'Abgabe auf Vermögen nach dem Krieg',
      'Rationierung sollte den Mangel gerecht verteilen. Wo sie versagte, wuchs der Schwarzmarkt.',
    ),
  ],
  [
    'vergleich-versorgung',
    'Beide Weltkriege brachten Rationierung. Die Versorgung verlief jedoch sehr unterschiedlich, auch weil das Regime 1939 Lehren aus 1918 ziehen wollte.',
    classify(
      'Deutsche Ernährungslage im Krieg: Erster oder Zweiter Weltkrieg?',
      ['1914–1918', '1939–1945'],
      [
        ['Vorräte werden in Erwartung eines raschen Sieges früh verbraucht', 0],
        ['Ein Mangelwinter bleibt nach einer Rübe benannt', 0],
        ['Rationierung ist schon vor Kriegsbeginn geplant', 1],
        ['Besetzte Gebiete werden zugunsten der eigenen Versorgung ausgeraubt', 1],
        ['Jüdische Menschen erhalten deutlich kleinere Zuteilungen', 1],
      ],
      'Die relative Stabilität bis 1944 beruhte auch auf Raub und Ausgrenzung. Sie war nicht allein eine Leistung guter Vorbereitung.',
    ),
    'raub',
  ],
  [
    'stabilitaet',
    'Im Zweiten Weltkrieg kam es im Deutschen Reich lange nicht zu Hungerkrisen wie 1917. In den besetzten Gebieten Osteuropas dagegen verhungerten sehr viele Menschen.',
    mc(
      'Die Versorgung der deutschen Bevölkerung blieb im Zweiten Weltkrieg lange ausreichend. Welche Erklärung berücksichtigt auch die Kosten für andere?',
      'Besetzte Gebiete wurden ausgeplündert, dort wurde Hunger bewusst in Kauf genommen.',
      [
        'Die Landwirtschaft des Reiches erzeugte aus eigener Kraft deutlich mehr als 1914.',
        'Die früh geplante Rationierung machte Einfuhren und fremde Vorräte entbehrlich.',
        'Verbündete Staaten lieferten freiwillig, was im Reich an Nahrung fehlte.',
      ],
      'Hinzu kamen Millionen Zwangsarbeiter in Landwirtschaft und Industrie. Die Ruhe an der Heimatfront hatte Opfer außerhalb.',
    ),
    'raub',
  ],
  [
    'totaler-krieg',
    'Ab 1943 griff der NS-Staat immer stärker in den Alltag ein. Grund waren die hohen Verluste an der Front und der Bedarf der Rüstung.',
    multi(
      'Welche Einschränkungen brachte die Mobilisierung für den „totalen Krieg“ der deutschen Zivilbevölkerung 1943/44? Wähle alle zutreffenden.',
      ['Schließung kriegsunwichtiger Betriebe', 'Urlaubssperren und längere Arbeitszeiten', 'Verbote vieler Kulturveranstaltungen'],
      ['Kürzere Arbeitszeiten durch den Einsatz von Zwangsarbeitern', 'Freistellung der Frauen von der Arbeit zum Schutz der Familie'],
      'Der Kriegseinsatz von Jugendlichen und älteren Männern kam hinzu. Zugleich stieg die Zahl der Todesurteile wegen „Wehrkraftzersetzung“, so nannte das Regime Kritik und Verweigerung.',
    ),
  ],
  [
    'bomben-folgen',
    'Ab 1942 weiteten die Alliierten die Luftangriffe auf deutsche Städte aus. Die Folgen betrafen den Alltag weit über die Angriffsnächte hinaus.',
    cause(
      'Deutsche Zivilbevölkerung 1942–1947: Verbinde jeden Vorgang mit seiner Folge.',
      [
        ['Fliegeralarm wird in Großstädten häufig', 'Nächte in Luftschutzkellern zermürben die Menschen'],
        ['Wohnviertel werden zerstört', 'Ausgebombte ziehen in Notquartiere'],
        ['Kinder sind in den Städten gefährdet', 'Schulklassen werden aufs Land verschickt'],
        ['Millionen Vertriebene kommen ins zerstörte Land', 'Um Wohnraum und Nahrung entstehen Konflikte mit Einheimischen'],
      ],
      'Krieg und Nachkriegszeit gehen hier ineinander über. Die Not traf die Menschen verschieden hart.',
    ),
  ],
  [
    'gedenken',
    'Dresden wurde im Februar 1945 schwer zerstört; eine Historikerkommission nennt bis zu 25.000 Tote. Um die Deutung wird bis heute gestritten.',
    classify(
      'Gedenken an die Zerstörung Dresdens: Trauer mit historischer Einordnung oder politische Vereinnahmung?',
      ['Einordnung', 'Vereinnahmung'],
      [
        ['Die Toten werden betrauert und der deutsche Angriffskrieg genannt', 0],
        ['Eine Ausstellung zeigt auch, was die Bombennacht für Verfolgte bedeutete', 0],
        ['Die Toten werden gegen die Opfer deutscher Verbrechen aufgerechnet', 1],
        ['Ein Redner nutzt stark überhöhte Zahlen, um Schuld umzukehren', 1],
        ['Forschungsergebnisse werden verschwiegen, weil sie zur Botschaft nicht passen', 1],
      ],
      'Trauer ist berechtigt. Problematisch wird das Gedenken, wenn es Ursache und Verantwortung ausblendet oder Zahlen erfindet.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.11  Die Pariser Friedensordnung 1919/20
// ---------------------------------------------------------------------------
const RECHT = topic('recht', ['DHM/LeMO: Versailler Vertrag', `${LEMO}/weimarer-republik/aussenpolitik/versailler-vertrag.html`], [
  [
    'haftung',
    'Der Versailler Vertrag regelt die Wiedergutmachungen in einem eigenen Teil. Die Höhe der Zahlungen legte er selbst noch nicht fest.',
    source({
      mode: 'text',
      question: 'Analysiere Auszüge aus den Artikeln 231 bis 233 des Versailler Vertrags (1919): Welcher Satz begründet die Verantwortung, welche Sätze bestimmen, wie weit Deutschland Ersatz leisten soll?',
      source: germanVersion('Alliierte und assoziierte Mächte und Deutschland', 'Versailler Vertrag, Art. 231 bis 233 (Auszüge)', 1919, 'amtliche deutsche Fassung, RGBl. 1919'),
      categories: ['Verantwortung', 'Umfang'],
      segments: [
        { text: 'Die alliierten und assoziierten Regierungen erklären, und Deutschland erkennt an, daß Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind […].', category: 'Verantwortung' },
        { text: 'Die alliierten und assoziierten Regierungen erkennen an, daß die Hilfsmittel Deutschlands […] nicht ausreichen, um die volle Wiedergutmachung aller dieser Verluste und Schäden sicherzustellen.', category: 'Umfang' },
        { text: 'Immerhin verlangen die alliierten und assoziierten Regierungen und Deutschland verpflichtet sich dazu, daß alle Schäden wieder gutgemacht werden, die der Zivilbevölkerung […] zugefügt worden sind, sowie überhaupt alle Schäden, die in der Anlage I näher bezeichnet sind.', category: 'Umfang' },
        { text: 'Dieser Ausschuß prüft die Ansprüche und gewährt der deutschen Regierung nach Billigkeit Gehör.' },
      ],
      solution: 'Verantwortung: Deutschland und Verbündete als Urheber; Umfang: nicht für alle Verluste, aber zivile Schäden und die in Anlage I genannten',
      explanation: 'Artikel 231 bildet die rechtliche Grundlage, Artikel 232 begrenzt die Pflicht auf bestimmte Schäden. Anlage I zählte auch Renten dazu, was die Summe stark vergrößerte. In Deutschland wurde Artikel 231 als moralisches Schuldurteil gelesen.',
    }),
  ],
  [
    'wilson-zielkonflikt',
    'Wilsons dreizehnter Punkt verlangte für Polen Gebiete mit unbestreitbar polnischer Bevölkerung und zugleich einen freien und sicheren Zugang zum Meer. An der unteren Weichsel und an der Ostsee lebten Menschen verschiedener Sprache zusammen.',
    mc(
      'Wilson forderte 1918 für Polen „unbestreitbar polnisch“ besiedelte Gebiete und zugleich einen sicheren Zugang zum Meer. Welches Problem für 1919 steckt darin?',
      'Ein Zugang zum Meer führte durch Gebiete, in denen auch viele Deutsche lebten.',
      [
        'Ein Zugang zum Meer war nur durch Gebiete möglich, die Russland behalten sollte.',
        'Ein polnischer Staat setzte voraus, dass Österreich-Ungarn als Ganzes erhalten blieb.',
        'Ein Völkerbund konnte Polen erst garantieren, wenn es keinen Zugang zum Meer besaß.',
      ],
      'Der „Korridor“ und die Freie Stadt Danzig waren der Kompromiss. Er blieb in Deutschland ein Hauptziel der Revisionsforderungen.',
    ),
  ],
  [
    'noten-vergleich',
    'Die deutsche Delegation durfte 1919 nur schriftlich Einwände erheben. Am 16. Juni antworteten die Siegermächte, unterzeichnet vom französischen Ministerpräsidenten Clemenceau.',
    source({
      mode: 'text',
      question: 'Vergleiche den Notenwechsel von 1919: Welche Sätze halten den Vertragsentwurf für untragbar, welche begründen seine Härte als gerecht?',
      source: translated('Deutsche Friedensdelegation', 'Note zu den Friedensbedingungen (Auszug)', 1919, 'Mai 1919, nach der englischen Fassung in FRUS, Paris Peace Conference VI'),
      categories: ['untragbar', 'gerecht'],
      segments: [
        { text: 'Wir erhofften den Frieden des Rechts, den man uns versprochen hatte.' },
        { text: 'Die Forderungen dieses Vertrages sind mehr, als das deutsche Volk tragen kann.', category: 'untragbar' },
        { text: 'Das deutsche Volk wäre so zu dauernder Sklavenarbeit verurteilt.', category: 'untragbar' },
      ],
      second: {
        source: translated('Alliierte und assoziierte Mächte (Clemenceau)', 'Mantelnote an die deutsche Delegation (Auszug)', 1919, '16. Juni 1919, FRUS, Paris Peace Conference VI'),
        segments: [
          { text: 'Gerechtigkeit ist, was Deutschland zuteilwerden soll. Aber es muss Gerechtigkeit für alle sein.', category: 'gerecht' },
          { text: 'Es muss Gerechtigkeit geben für die Millionen, deren Häuser und Land, Schiffe und Eigentum deutsche Grausamkeit geraubt und zerstört hat.', category: 'gerecht' },
          { text: 'Jemand muss für die Folgen des Krieges leiden. Soll es Deutschland sein oder nur die Völker, denen es Unrecht getan hat?', category: 'gerecht' },
        ],
      },
      solution: 'untragbar: Überforderung, „Sklavenarbeit“; gerecht: Wiedergutmachung, Verteilung der Lasten',
      explanation: 'Beide Seiten berufen sich auf Gerechtigkeit, meinen aber Verschiedenes: Zumutbarkeit für den Besiegten oder Ausgleich für die Geschädigten.',
    }),
    'noten',
  ],
  [
    'mantelnote-beleg',
    'In der Antwort vom Juni 1919 verteidigten die Siegermächte ihre Forderungen. Sie verwiesen auf die Zerstörungen in den besetzten Gebieten.',
    source({
      mode: 'evidence',
      question: 'Deutschland hielt die Forderungen 1919 für unerfüllbar. Womit begründen die Sieger in ihrer Antwort (Mantelnote), dass Deutschland Reparationen leisten muss?',
      source: translated('Alliierte und assoziierte Mächte (Clemenceau)', 'Mantelnote (Auszüge)', 1919, '16. Juni 1919, FRUS, Paris Peace Conference VI'),
      statement: 'Die Reparationen werden als Ausgleich für zugefügtes Unrecht begründet.',
      segments: [
        { text: 'Gerechtigkeit ist, was die deutsche Delegation verlangt und was Deutschland, wie sie sagt, versprochen worden sei.' },
        { text: 'Wiedergutmachung für zugefügtes Unrecht gehört zum Wesen der Gerechtigkeit.', evidence: true },
        { text: 'Aus demselben Grund bestehen sie darauf, dass die Personen, die für die deutschen Angriffe am deutlichsten verantwortlich sind, […] der Justiz übergeben werden […].' },
        { text: 'Deutschland muss sich für einige Jahre bestimmten besonderen Beschränkungen und Regelungen unterwerfen.' },
        { text: 'Deutschland hat die Industrien, Bergwerke und Maschinen der Nachbarländer zugrunde gerichtet, nicht im Kampf, sondern mit Überlegung und Berechnung […].', evidence: true },
      ],
      solution: 'Wiedergutmachung als Gerechtigkeit und mutwillige Zerstörung in Nachbarländern',
      explanation: 'Die Note antwortet auf den Vorwurf der Überforderung mit der Lage der Geschädigten, vor allem in Frankreich und Belgien.',
    }),
    'noten',
  ],
  [
    'anschlussverbot',
    'Artikel 80 des Versailler Vertrags verpflichtete Deutschland, Österreichs Unabhängigkeit als „unabänderlich“ anzuerkennen, sofern der Völkerbundsrat nichts anderes beschließt. Zugleich begründeten die Sieger viele neue Grenzen mit der Selbstbestimmung der Völker.',
    mc(
      'Art. 80 des Versailler Vertrags band einen Anschluss Österreichs an die Zustimmung des Völkerbundsrats. In Österreich hatten viele 1918/19 den Anschluss gewünscht. Welches Urteil trifft zu?',
      'Die Selbstbestimmung trat zurück, weil Deutschland nicht größer werden sollte.',
      [
        'Die Selbstbestimmung wurde gewahrt, weil Österreich den Artikel selbst vorschlug.',
        'Die Regelung schützte vor allem die deutschen Minderheiten in den neuen Staaten.',
        'Die Regelung sicherte Österreich das Recht, später allein über den Anschluss zu entscheiden.',
      ],
      'Hier stand ein Sicherheitsinteresse gegen den Grundsatz, mit dem die Sieger sonst neue Grenzen begründeten. Die Kritik daran nutzte später auch die NS-Propaganda.',
    ),
  ],
  [
    'minderheiten',
    'Polen und andere neue oder vergrößerte Staaten mussten 1919 und 1920 Verträge zum Schutz ihrer Minderheiten unterzeichnen. Die Bevölkerung dieser Staaten war sprachlich und religiös gemischt.',
    source({
      mode: 'evidence',
      question: 'Polen musste 1919 einen Minderheitenvertrag unterzeichnen. Markiere, was den Schutz zu einer Sache macht, die über Polen hinausreicht.',
      source: translated('Alliierte Hauptmächte und Polen', 'Minderheitenvertrag (Auszüge aus Art. 2 und 12)', 1919, 'Versailles, 28. Juni 1919, FRUS, Paris Peace Conference XIII'),
      statement: 'Der Umgang Polens mit Minderheiten wurde international überwacht.',
      segments: [
        { text: 'Polen verpflichtet sich, allen Einwohnern Polens ohne Unterschied der Geburt, Staatsangehörigkeit, Sprache, Rasse oder Religion vollen Schutz von Leben und Freiheit zu gewähren.' },
        { text: 'Polen ist einverstanden, dass die Bestimmungen […], soweit sie Personen betreffen, die […] Minderheiten angehören, Verpflichtungen von internationalem Belang bilden und unter die Garantie des Völkerbunds gestellt werden.', evidence: true },
        { text: 'Sie dürfen nicht ohne die Zustimmung der Mehrheit des Völkerbundsrats geändert werden.', evidence: true },
      ],
      solution: 'Garantie des Völkerbunds und Änderung nur mit Zustimmung des Rates',
      explanation: 'Der erste Satz verspricht Schutz, erst die anderen schaffen eine Kontrolle von außen. In der Praxis blieb deren Durchsetzung schwach.',
    }),
    'minderheit',
  ],
  [
    'minderheiten-problem',
    'Minderheitenschutzverträge galten für bestimmte Staaten in Ostmittel- und Südosteuropa. Die Großmächte selbst übernahmen keine gleichartigen Pflichten.',
    mc(
      'Nach 1919 mussten Polen, die Tschechoslowakei oder Rumänien Minderheiten völkerrechtlich schützen, die Großmächte nicht. Was folgte daraus für die Ordnung?',
      'Die betroffenen Staaten empfanden die Pflichten als einseitigen Eingriff in ihre Hoheit.',
      [
        'Die Minderheiten konnten sich fortan an keine Stelle außerhalb ihres Staates wenden.',
        'Die neuen Grenzen erzeugten keine Minderheiten mehr, sodass die Verträge ruhten.',
        'Die Großmächte verloren damit jeden Einfluss auf die neuen Staaten.',
      ],
      'Polen kündigte 1934 die Mitwirkung an der internationalen Kontrolle auf. Ungleiche Pflichten schwächten die Regel, die sie durchsetzen sollten.',
    ),
    'minderheit',
  ],
  [
    'karte-neu',
    'Der Zusammenbruch der Vielvölkerreiche veränderte die Karte Europas. Manche Völker erhielten erstmals seit Langem oder überhaupt einen eigenen Staat.',
    map({
      mode: 'select',
      map: 'europa-1929',
      names: true,
      question: 'Welche dieser Staaten von 1929 bestanden 1914 noch nicht als selbstständige Staaten?',
      regions: ['polen', 'tschechoslowakei', 'estland', 'finnland', 'daenemark', 'spanien', 'schweiz', 'rumaenien', 'bulgarien'],
      targets: ['polen', 'tschechoslowakei', 'estland', 'finnland'],
      solution: 'Polen, Tschechoslowakei, Estland, Finnland',
      explanation: 'Polen, Estland und Finnland hatten zum Zarenreich (Polen auch zu Deutschland und Österreich-Ungarn) gehört. Die Tschechoslowakei entstand aus Gebieten Österreich-Ungarns.',
    }),
  ],
  [
    'vertraege',
    'Die Friedensschlüsse mit den Verlierern wurden nach Orten im Umland von Paris benannt. Jeder regelte Grenzen, Rüstung und Lasten.',
    match(
      'Pariser Friedensordnung 1919/20: Ordne jedem Vertragsort den Vertragspartner der Siegermächte zu.',
      [
        ['Versailles', 'Deutsches Reich'],
        ['Saint-Germain', 'Österreich'],
        ['Trianon', 'Ungarn'],
        ['Sèvres', 'Osmanisches Reich'],
      ],
      'Sowjetrussland',
      'Russland nahm an der Konferenz nicht teil. Der Vertrag von Sèvres wurde 1923 durch den von Lausanne ersetzt, nachdem die türkische Nationalbewegung ihn bekämpft hatte.',
    ),
  ],
  [
    'stationen',
    'Zwischen Kriegsende und Mitte der 1920er Jahre wurde an der Nachkriegsordnung mehrfach nachverhandelt. Manche Regelung wurde erst nach Jahren ausgehandelt.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Nachkriegsordnung auf den Zeitstrahl.',
      axis: { min: 1914, max: 1930, step: 1, tickStep: 4 },
      events: [
        { label: 'Vertrag von Versailles', year: 1919, tolerance: 0 },
        { label: 'Vertrag von Lausanne mit der Türkei', year: 1923, tolerance: 1 },
        { label: 'Verträge von Locarno', year: 1925, tolerance: 1 },
        { label: 'Wilsons Vierzehn Punkte', year: 1918, tolerance: 0 },
      ],
      solution: '1918, 1919, 1923, 1925',
      explanation: 'Lausanne ersetzte den Diktatfrieden von Sèvres durch einen ausgehandelten Vertrag. In Locarno erkannte Deutschland 1925 die Westgrenze freiwillig an.',
    }),
  ],
  [
    'folgen',
    'Die Friedensverträge lösten nicht alle Fragen. Einige Regelungen und Lücken wirkten noch Jahre später.',
    cause(
      'Friedensordnung 1919/20: Verbinde jede Weichenstellung mit ihrer Folge.',
      [
        ['Neue Staaten entstehen in gemischt besiedelten Regionen', 'Große nationale Minderheiten leben innerhalb der Grenzen'],
        ['Die Höhe der Reparationen bleibt zunächst offen', 'Ein jahrelanger Streit führt 1923 bis zur Ruhrbesetzung'],
        ['Der US-Senat lehnt den Vertrag ab', 'Dem Völkerbund fehlt die neue Führungsmacht'],
        ['Sowjetrussland ist nicht beteiligt', 'Die Ordnung im Osten entsteht ohne die größte Macht dort'],
      ],
      'Die Schwächen lagen teils in den Verträgen, teils in ihrer Umsetzung. Beides muss ein Urteil unterscheiden.',
    ),
  ],
  [
    'bewertung',
    'Ob der Friede von 1919 ein Machtfrieden war oder Chancen bot, ist in der Forschung und Öffentlichkeit umstritten. Das Urteil hängt auch davon ab, welchen Zeitraum man betrachtet.',
    classify(
      'Urteil über die Ordnung von 1919/20: Stützt das Argument eher die Deutung „Machtfrieden“ oder „offene Chancen“?',
      ['Machtfrieden', 'offene Chancen'],
      [
        ['Die Besiegten durften nicht mitverhandeln', 0],
        ['Selbstbestimmung galt, wo sie den Siegern nützte, anderswo oft nicht', 0],
        ['Deutschland blieb als Staat erhalten und wirtschaftlich stark', 1],
        ['Mit dem Völkerbund entstand ein Forum für Verhandlungen', 1],
        ['1925/26 gelangen Ausgleich und Aufnahme in den Völkerbund', 1],
      ],
      'Beide Reihen sind belegbar. Ein gutes Urteil nennt Maßstab und Zeitpunkt: 1919 oder die Möglichkeiten der folgenden Jahre.',
    ),
  ],
  [
    'leonhard',
    'Der Historiker Jörn Leonhard nennt sein Buch von 2018 „Der überforderte Frieden“. Im totalen Krieg waren die Erwartungen an den Frieden gewachsen.',
    mc(
      'Welche Deutung vertritt Jörn Leonhard in „Der überforderte Frieden“ (2018)?',
      'Übergroße Erwartungen belasteten den Frieden, doch die Zukunft blieb gestaltbar.',
      [
        'Der Vertrag war so hart, dass ein neuer Weltkrieg schon 1919 feststand.',
        'Die Verhandler scheiterten, weil ihre Bevölkerungen kaum Erwartungen hatten.',
        'Der Friede gelang, weil alle Seiten von Beginn an zu Kompromissen bereit waren.',
      ],
      'Leonhard warnt davor, 1919 nur vom Ausgang 1939 her zu lesen. Zeitgenossen kannten die spätere Entwicklung nicht.',
    ),
  ],
  [
    'interessen',
    'In Paris bestimmten vor allem Frankreich, Großbritannien und die USA den Kurs. Ihre Kriegserfahrungen und Ziele unterschieden sich.',
    classify(
      'Pariser Friedenskonferenz 1919: Zu welcher Macht passt das Anliegen am besten?',
      ['Frankreich', 'Großbritannien', 'USA'],
      [
        ['Besatzung am Rhein als Schutz vor einem neuen Angriff', 0],
        ['Ersatz für die Zerstörungen im eigenen Norden', 0],
        ['Die deutsche Flotte als Konkurrenz ausschalten', 1],
        ['Kein Übergewicht einer Macht auf dem Kontinent', 1],
        ['Ein Völkerverband als Kern der neuen Ordnung', 2],
      ],
      'Der Vertrag ist ein Kompromiss zwischen den Siegern. Das erklärt, warum er vielen zu hart und manchen in Frankreich zu milde erschien.',
    ),
  ],
  [
    'vergleich-wien',
    'Nach den Napoleonischen Kriegen verhandelte 1814/15 auf dem Wiener Kongress auch das besiegte Frankreich mit. 1919 war das bei Deutschland anders.',
    mc(
      'Vergleiche Wien 1814/15 und Paris 1919 beim Umgang mit dem Besiegten. Welcher Schluss ist vertretbar?',
      'Wien band Frankreich rasch ein, Paris schloss Deutschland zunächst aus.',
      [
        'Wien zerschlug Frankreich, Paris ließ Deutschlands Grenzen unverändert.',
        'Beide Ordnungen wurden mit dem Besiegten auf Augenhöhe ausgehandelt.',
        'Beide Ordnungen hielten den Besiegten auf Dauer von der Mitwirkung fern.',
      ],
      'Der Vergleich erklärt, warum in Deutschland vom „Diktat“ die Rede war. Er ersetzt aber nicht den Blick auf die anderen Bedingungen 1919, etwa die Erwartungen der Wähler.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.12  Wege in den Zweiten Weltkrieg
// ---------------------------------------------------------------------------
const FALL2 = topic('fallstudie-2', ['DHM/LeMO: NS-Außenpolitik', `${LEMO}/ns-regime/aussenpolitik.html`], [
  [
    'rede-und-geheim',
    'Kurz nach der Machtübernahme sprach Hitler am 3. Februar 1933 vertraulich vor Befehlshabern. Am 17. Mai 1933 hielt er im Reichstag eine öffentliche Rede zur Außenpolitik.',
    source({
      mode: 'text',
      question: 'Vergleiche Hitlers öffentliche Rede und die vertrauliche Aufzeichnung von 1933: Welche Aussagen beteuern Friedfertigkeit, welche benennen Gewaltziele?',
      source: original('Adolf Hitler (NS-Regierungschef)', 'Reichstagsrede (Auszüge, öffentlich)', 1933, '17. Mai 1933'),
      context: 'Zwei Täterquellen: eine öffentliche Rede und die Mitschrift einer vertraulichen Ansprache',
      categories: ['Friedenswort', 'Gewaltziel'],
      segments: [
        { text: 'Kein neuer europäischer Krieg wäre in der Lage, an Stelle der unbefriedigenden Zustände von heute etwas Besseres zu setzen.', category: 'Friedenswort' },
        { text: 'Wir kennen daher auch nicht den Begriff des Germanisierens.', category: 'Friedenswort' },
        { text: 'Franzosen, Polen usw. sind unsere Nachbarvölker […].' },
      ],
      second: {
        source: original('Curt Liebmann (General, Mitschrift)', 'Hitlers Ausführungen vor Befehlshabern (vertraulich)', 1933, '3. Februar 1933, nach: German History in Documents and Images'),
        segments: [
          { text: 'Ausrottung des Marxismus mit Stumpf und Stiel.', category: 'Gewaltziel' },
          { text: 'Sorge für Bundesgenossen.' },
          { text: '[…] vielleicht – und wohl besser – Eroberung neuen Lebensraums im Osten u. dessen rücksichtslose Germanisierung.', category: 'Gewaltziel' },
        ],
      },
      solution: 'Friedenswort: kein Krieg, keine „Germanisierung“; Gewaltziel: Lebensraum im Osten, Vernichtung der Linken',
      explanation: 'Die öffentliche Rede sollte das Ausland beruhigen. „Germanisierung“ und „Lebensraum“ sind hier Tarn- und Programmworte für Eroberung, Vertreibung und Unterdrückung.',
    }),
    'liebmann',
  ],
  [
    'innen-aussen',
    'Die Mitschrift des Generals Liebmann gliedert Hitlers Ausführungen in Inneres, Äußeres, Wirtschaft und Wehrmacht. Die Ausführungen waren nicht für die Öffentlichkeit bestimmt.',
    source({
      mode: 'evidence',
      question: 'Hitler erläuterte im Februar 1933 den Befehlshabern seine Pläne. Belege an der Mitschrift, dass die Diktatur im Inneren der Kriegsvorbereitung dienen sollte.',
      source: original('Curt Liebmann (General, Mitschrift)', 'Hitlers Ausführungen vor Befehlshabern (vertraulich)', 1933, '3. Februar 1933, nach: German History in Documents and Images'),
      context: 'Täterquelle: Programm eines Diktators, stichwortartig mitgeschrieben',
      statement: 'Der innere Umbau wird als Voraussetzung der Aufrüstung dargestellt.',
      segments: [
        { text: 'Keine Duldung der Betätigung irgendeiner Gesinnung, die dem Ziel entgegen steht (Pazifismus!)', evidence: true },
        { text: 'Gleichberechtigung in Genf; aber zwecklos, wenn Volk nicht auf Wehrwillen eingestellt.', evidence: true },
        { text: 'Der Bauer muß gerettet werden! Siedlungspolitik!' },
        { text: '[…] Staatsführung dafür sorgen, daß die Wehrpflichtigen vor Eintritt nicht schon durch Pazif., Marxismus, Bolschewismus vergiftet werden […].', evidence: true },
        { text: 'Wehrmacht wichtigste u. sozialistischste Einrichtung d. Staates.' },
      ],
      solution: 'Unterdrückung des Pazifismus, Beeinflussung der Wehrpflichtigen, Wehrwille als Bedingung',
      explanation: 'Verfolgung Andersdenkender und Aufrüstung hängen in diesem Programm zusammen. Die Generäle erfuhren das schon wenige Tage nach der Machtübergabe.',
    }),
    'liebmann',
  ],
  [
    'vierjahresplan',
    'Im Sommer 1936 verfasste Hitler eine geheime Denkschrift zur Wirtschaft. Sie bildete die Grundlage des Vierjahresplans.',
    source({
      mode: 'evidence',
      question: 'Hitlers geheime Denkschrift zum Vierjahresplan (1936) handelt von der Wirtschaft. Welche Sätze nennen ausdrücklich Krieg oder Eroberung als Ziel?',
      source: original('Adolf Hitler', 'Denkschrift zum Vierjahresplan (Auszüge, geheim)', 1936, 'August 1936, nach: German History in Documents and Images'),
      context: 'Täterquelle: geheime Vorgabe des Diktators',
      statement: 'Die Wirtschaftspolitik war auf Krieg ausgerichtet.',
      segments: [
        { text: 'Die endgültige Lösung liegt in einer Erweiterung des Lebensraumes bzw. der Rohstoff- und Ernährungsbasis unseres Volkes.', evidence: true },
        { text: 'Genauso wie wir zur Zeit 7 oder 800 000 to Benzin produzieren, könnten wir 3 Millionen to produzieren.' },
        { text: 'Man hat nun Zeit genug gehabt, in 4 Jahren festzustellen, was wir nicht können.' },
        { text: 'Die deutsche Armee muß in 4 Jahren einsatzfähig sein.', evidence: true },
        { text: 'Die deutsche Wirtschaft muß in 4 Jahren kriegsfähig sein.', evidence: true },
      ],
      solution: 'Armee einsatzfähig, Wirtschaft kriegsfähig, Erweiterung des „Lebensraums“',
      explanation: 'Selbstversorgung war kein Selbstzweck: Sie sollte die Zeit bis zur Eroberung überbrücken. „Lebensraum“ meint Raub fremder Gebiete.',
    }),
  ],
  [
    'hossbach',
    'Am 5. November 1937 erläuterte Hitler der Militärspitze und dem Außenminister seine Ziele. Oberst Hoßbach schrieb fünf Tage später eine Niederschrift.',
    source({
      mode: 'evidence',
      question: 'Worauf stützt Hitler laut der Hoßbach-Niederschrift von 1937 seine Erwartung, die Westmächte würden bei einem Vorgehen gegen die Tschechoslowakei nicht eingreifen?',
      source: original('Friedrich Hoßbach (Oberst)', 'Niederschrift der Besprechung vom 5. November 1937 (Auszüge)', 1937, 'Nürnberger Dokument 386-PS'),
      context: 'Täterquelle: nachträgliche Niederschrift einer geheimen Besprechung',
      statement: 'Die Westmächte werden sich voraussichtlich heraushalten.',
      segments: [
        { text: 'Die Stellung Frankreichs sei günstiger als die Englands.' },
        { text: 'Zur Lösung der deutschen Frage könne es nur den Weg der Gewalt geben, dieser niemals risikolos sein.' },
        { text: '[…] England, voraussichtlich aber auch Frankreich die Tschechen bereits im Stillen abgeschrieben und sich damit abgefunden hätten, daß diese Frage eines Tages durch Deutschland bereinigt würde.', evidence: true },
        { text: 'Die Schwierigkeiten des Empire und die Aussicht in einen lang währenden europäischen Krieg erneut verwickelt zu werden, seien bestimmend für eine Nichtbeteiligung Englands an einem Kriege gegen Deutschland.', evidence: true },
        { text: 'Naturgemäß sei eine Abriegelung im Westen in jedem Fall während der Durchführung unseres Angriffs gegen die Tschechei und Österreich notwendig.' },
      ],
      solution: 'Tschechen „im Stillen abgeschrieben“; Schwierigkeiten des Empire und Scheu vor einem langen Krieg',
      explanation: 'Die Rechnung ging nur zum Teil auf: 1938 gaben die Westmächte nach, 1939 erklärten sie nach dem Überfall auf Polen den Krieg. Die Niederschrift entstand nachträglich und ist nur als Abschrift erhalten.',
    }),
  ],
  [
    'schritte',
    'Zwischen 1935 und 1939 brach das NS-Regime Schritt für Schritt Verträge und dehnte seine Macht aus. Die Westmächte reagierten lange zurückhaltend.',
    sort(
      'Ordne die Schritte der NS-Außenpolitik in ihrer zeitlichen Folge.',
      ['Wiedereinführung der Wehrpflicht', 'Einmarsch ins entmilitarisierte Rheinland', '„Anschluss“ Österreichs', 'Münchner Abkommen', 'Einmarsch in Prag', 'Pakt mit der Sowjetunion'],
      'Die Schritte bauten aufeinander auf: 1935, 1936, März 1938, September 1938, März 1939, August 1939.',
    ),
  ],
  [
    'protokoll-karte',
    'Zum deutsch-sowjetischen Nichtangriffsvertrag vom 23. August 1939 gehörte ein geheimes Zusatzprotokoll über „Interessensphären“. Es wurde in der Sowjetunion jahrzehntelang geleugnet.',
    map({
      mode: 'select',
      map: 'europa-1929',
      names: true,
      question: 'Welche dieser Staaten schlug das geheime Zusatzprotokoll vom 23. August 1939 als Ganzes der sowjetischen „Interessensphäre“ zu?',
      regions: ['finnland', 'estland', 'lettland', 'litauen', 'daenemark', 'schweden', 'ungarn', 'jugoslawien'],
      targets: ['finnland', 'estland', 'lettland'],
      solution: 'Finnland, Estland, Lettland',
      explanation: 'Litauen wurde am 23. August der deutschen Seite zugeschlagen und im Vertrag vom 28. September 1939 größtenteils der sowjetischen. In Polen sollte ungefähr die Linie Narew–Weichsel–San die Sphären trennen, an Bessarabien meldete die Sowjetunion Interesse an. „Interessensphäre“ verschleiert die Verfügung über fremde Staaten.',
    }),
  ],
  [
    'revision-expansion',
    'Manche Ziele der NS-Außenpolitik hatten auch frühere Regierungen verfolgt. Andere gingen weit darüber hinaus.',
    classify(
      'NS-Außenpolitik 1933–1941: Lässt sich der Schritt noch als Revision des Versailler Vertrags ausgeben oder geht er klar darüber hinaus?',
      ['Revision', 'darüber hinaus'],
      [
        ['Wiedereinführung der Wehrpflicht', 0],
        ['Truppen im Rheinland', 0],
        ['„Protektorat“ über Böhmen und Mähren', 1],
        ['Überfall auf die Sowjetunion', 1],
        ['Besetzung Norwegens', 1],
      ],
      'Die Berufung auf Versailles verschaffte Verständnis im Ausland. Der „Lebensraum“-Krieg hatte damit nichts mehr zu tun.',
    ),
  ],
  [
    'weichen',
    'Verträge und Vertragsbrüche der 1930er Jahre veränderten die Spielräume der europäischen Mächte. Einige Abkommen galten nur zwischen zwei Staaten.',
    cause(
      'Europa 1933–1939: Verbinde jeden Schritt mit seiner Wirkung.',
      [
        ['Deutschland verlässt 1933 den Völkerbund', 'Die Rüstungskontrolle in Genf verliert ihre Grundlage'],
        ['Deutschland schließt 1934 einen Nichtangriffspakt mit Polen', 'Frankreichs Bündnissystem im Osten wird geschwächt'],
        ['London schließt 1935 ein Flottenabkommen mit Berlin', 'Die gemeinsame Front gegen Vertragsbrüche zerbricht'],
        ['Berlin einigt sich 1939 mit Moskau', 'Ein Angriff auf Polen ist ohne sowjetischen Widerstand möglich'],
      ],
      'Zweiseitige Abkommen lösten die Zusammenarbeit der übrigen Mächte auf. Der Friedenswille anderer wurde ausgenutzt.',
    ),
  ],
  [
    'andere-kriege',
    'Nicht nur Deutschland veränderte in den 1930er Jahren Grenzen mit Gewalt. Auch in Asien und Afrika begannen Kriege.',
    timeline({
      mode: 'place',
      question: 'Lege die Angriffe verschiedener Mächte auf den Zeitstrahl.',
      axis: { min: 1928, max: 1942, step: 1, tickStep: 2 },
      events: [
        { label: 'Japan besetzt die Mandschurei', year: 1931, tolerance: 1 },
        { label: 'Italien überfällt Abessinien', year: 1935, tolerance: 1 },
        { label: 'Krieg Japans gegen ganz China', year: 1937, tolerance: 1 },
        { label: 'Deutschland überfällt Polen', year: 1939, tolerance: 1 },
      ],
      solution: '1931, 1935, 1937, 1939',
      explanation: 'Der Völkerbund verurteilte oder sanktionierte nur schwach. Das zeigte künftigen Angreifern, wie gering das Risiko war.',
    }),
  ],
  [
    'taylor',
    'Der britische Historiker A. J. P. Taylor löste 1961 mit „The Origins of the Second World War“ eine heftige Debatte aus.',
    mc(
      'Was behauptete A. J. P. Taylor 1961 über Hitlers Weg in den Krieg, womit er heftigen Widerspruch auslöste?',
      'Hitler habe eher Gelegenheiten genutzt als einen festen Fahrplan abgearbeitet.',
      [
        'Hitler habe jeden Schritt bis 1939 in einem Stufenplan vorab festgelegt.',
        'Die Sowjetunion habe den Krieg geplant und Hitler zum Angriff gedrängt.',
        'Deutschland sei 1939 von den Westmächten überfallen worden.',
      ],
      'Kritiker wie Hugh Trevor-Roper hielten Taylor vor, Hitlers Ziele zu übergehen. Andreas Hillgruber sprach 1965 dagegen von einem Stufenplan.',
    ),
    'deutung',
  ],
  [
    'deutungen',
    'Über Planung und Gelegenheit in Hitlers Außenpolitik wird gestritten. Heute verbinden viele Darstellungen beide Sichtweisen.',
    classify(
      'Kontroverse um Hitlers Außenpolitik: Stützt der Befund eher die These vom Programm oder die vom Nutzen der Gelegenheit?',
      ['Programm', 'Gelegenheit'],
      [
        ['„Lebensraum im Osten“ taucht seit den 1920er Jahren wiederholt auf', 0],
        ['1933 spricht Hitler vor Generälen von Eroberung im Osten', 0],
        ['1939 folgt ein Pakt mit dem erklärten ideologischen Feind', 1],
        ['Der „Anschluss“ 1938 wird in wenigen Tagen improvisiert', 1],
        ['Ein Bündnis mit Großbritannien bleibt aus, die Pläne werden geändert', 1],
      ],
      'Ein fester Zielhorizont und bewegliches Vorgehen schließen sich nicht aus. Entscheidend ist, was man mit „Plan“ meint.',
    ),
    'deutung',
  ],
  [
    'prag',
    'Im März 1939 besetzte die Wehrmacht Prag. Großbritannien änderte daraufhin seine Politik und gab Polen eine Garantie.',
    mc(
      'Warum gilt der Einmarsch in Prag im März 1939 als Wendepunkt für die Haltung Großbritanniens?',
      'Nun wurde ein überwiegend nichtdeutsch besiedeltes Gebiet unterworfen.',
      [
        'Nun wurde erstmals eine Bestimmung des Versailler Vertrags gebrochen.',
        'Nun hatte Deutschland erstmals Truppen in ein Nachbarland geschickt.',
        'Nun hatte Deutschland erstmals Gebiete im Westen beansprucht.',
      ],
      'Mit Selbstbestimmung ließ sich das nicht mehr erklären. Auch das Münchner Abkommen und Hitlers Zusicherungen waren damit gebrochen.',
    ),
  ],
  [
    'tarnung',
    'Die NS-Führung verschleierte ihre Ziele lange. Das gelang auch deshalb, weil Teile der Forderungen im Ausland verstanden wurden.',
    multi(
      'Mit welchen Mitteln verschleierte die NS-Führung 1933–1938 ihre Kriegsziele? Wähle alle zutreffenden.',
      ['Öffentliche Friedensbeteuerungen', 'Berufung auf das Selbstbestimmungsrecht', 'Zweiseitige Nichtangriffsverträge'],
      ['Beitritt zum Völkerbund', 'Verzicht auf eine allgemeine Wehrpflicht'],
      'Aus dem Völkerbund trat Deutschland 1933 aus, die Wehrpflicht führte es 1935 wieder ein. Worte und Verträge sollten Zeit für die Aufrüstung schaffen.',
    ),
  ],
  [
    'nur-versailles',
    'Manchmal heißt es, der Zweite Weltkrieg sei die Folge des Versailler Vertrags gewesen. Die Forschung prüft diese Erklärung kritisch.',
    mc(
      'Jemand erklärt: „Der Krieg von 1939 folgte zwangsläufig aus Versailles.“ Welcher Einwand trifft die These am stärksten?',
      'Krieg um „Lebensraum“ war ein Ziel der Führung, das weit über Revision hinausging.',
      [
        'Viele Lasten waren vor 1933 gemildert worden, also spielte Versailles keine Rolle mehr.',
        'Die Kritik an Versailles kam vor allem von der NSDAP, kaum von anderen.',
        'Der Vertrag regelte nur die Westgrenze, um die Ostgrenze ging es 1939 gar nicht.',
      ],
      'Versailles erklärt Ressentiments, die das Regime nutzen konnte. Den Entschluss zum Angriffskrieg erklärt es nicht.',
    ),
  ],
  [
    'pakt-folgen',
    'Am 1. September 1939 überfiel Deutschland Polen, am 17. September rückte die Rote Armee ein. Großbritannien und Frankreich erklärten Deutschland den Krieg.',
    match(
      'Kriegsbeginn 1939: Ordne jedem Staat sein Handeln zu.',
      [
        ['Deutschland', 'Überfällt Polen am 1. September ohne Kriegserklärung'],
        ['Sowjetunion', 'Besetzt ab 17. September den Osten Polens'],
        ['Großbritannien', 'Erklärt nach seiner Garantie für Polen den Krieg'],
        ['Italien', 'Bleibt trotz Bündnis mit Berlin zunächst außen vor'],
      ],
      'Schickt Polen 1939 sofort eigene Landtruppen',
      'Italien trat erst 1940 in den Krieg ein. Für Polen bedeutete der Kriegsbeginn Besatzung und Verbrechen durch beide Angreifer.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.13  Appeasement
// ---------------------------------------------------------------------------
const URTEIL = topic('urteil', ['DHM/LeMO: NS-Außenpolitik', `${LEMO}/ns-regime/aussenpolitik.html`], [
  [
    'zwei-reden',
    'Im Münchner Abkommen stimmten Großbritannien, Frankreich und Italien im September 1938 der Abtretung der Sudetengebiete an Deutschland zu. Darüber wurde in London heftig gestritten.',
    source({
      mode: 'text',
      question: 'Vergleiche zwei britische Deutungen von München: Welche Sätze verteidigen das Abkommen, welche werten es als Niederlage?',
      source: translated('Neville Chamberlain (Premierminister)', 'Rede in Birmingham (Auszüge)', 1939, '17. März 1939'),
      categories: ['Verteidigung', 'Niederlage'],
      segments: [
        { text: 'Der Friede Europas wurde gerettet […].', category: 'Verteidigung' },
        { text: '[…] ohne diese Besuche hätten heute Hunderttausende Familien um die Blüte der besten Männer Europas getrauert.', category: 'Verteidigung' },
        { text: 'Diese Politik wird manchmal europäisches Appeasement genannt […].' },
      ],
      second: {
        source: translated('Winston Churchill (konservativer Abgeordneter)', 'Rede im Unterhaus (Auszüge)', 1938, '5. Oktober 1938, Hansard'),
        segments: [
          { text: 'Ich will also damit beginnen, das Unpopulärste und Unwillkommenste zu sagen.' },
          { text: 'Wir haben eine vollständige und uneingeschränkte Niederlage erlitten […].', category: 'Niederlage' },
          { text: 'Und glauben Sie nicht, dass dies das Ende ist. Das ist erst der Anfang der Abrechnung.', category: 'Niederlage' },
        ],
      },
      solution: 'Verteidigung: Frieden gerettet, Tote verhindert; Niederlage: vollständige Niederlage, Anfang der Abrechnung',
      explanation: 'Chamberlain sprach, als Deutschland gerade Prag besetzt hatte, und verteidigte seine Entscheidung vom Herbst. Churchill stand damals in der eigenen Partei weitgehend allein.',
    }),
    'reden',
  ],
  [
    'wende-rede',
    'Am 15. März 1939 besetzte die Wehrmacht Prag. Zwei Tage später sprach Chamberlain in Birmingham.',
    source({
      mode: 'evidence',
      question: 'Zwei Tage nach dem deutschen Einmarsch in Prag (1939) sprach Chamberlain in Birmingham. Wo stellt er Hitlers Zusagen und Begründungen selbst in Frage?',
      source: translated('Neville Chamberlain', 'Rede in Birmingham (Auszüge)', 1939, '17. März 1939'),
      statement: 'Das Vertrauen in Hitlers Versprechen ist zerstört.',
      segments: [
        { text: 'Es handelte sich um etwas, das seit dem Versailler Vertrag bestand.' },
        { text: 'Der Friede Europas wurde gerettet […].' },
        { text: 'Was ist aus der Erklärung „keine weiteren territorialen Ambitionen“ geworden?', evidence: true },
        { text: 'Was ist aus der Zusicherung „Wir wollen keine Tschechen im Reich“ geworden?', evidence: true },
        { text: 'Welche Achtung wurde hier dem Grundsatz der Selbstbestimmung erwiesen, mit dem Herr Hitler in Berchtesgaden so heftig argumentiert hat […]?', evidence: true },
      ],
      solution: 'Die drei Fragen zu Gebietsverzicht, Tschechen im Reich und Selbstbestimmung',
      explanation: 'Die Fragen rücken Hitlers Begründungen in ein neues Licht. Chamberlain verteidigt München rückblickend, verlangt aber für die Zukunft Widerstand.',
    }),
    'reden',
  ],
  [
    'teilnehmer',
    'Nach dem Münchner Abkommen verlor die Tschechoslowakei innerhalb weniger Wochen Gebiete an mehrere Nachbarn. Die Änderungen erfolgten teils durch Ultimatum, teils durch Schiedsspruch.',
    map({
      mode: 'select',
      map: 'europa-1929',
      names: true,
      question: 'Welche Staaten nahmen 1938 nach dem Münchner Abkommen Gebiete der Tschechoslowakei an sich?',
      regions: ['deutschland', 'polen', 'ungarn', 'rumaenien', 'jugoslawien', 'frankreich', 'italien', 'sowjetunion'],
      targets: ['deutschland', 'polen', 'ungarn'],
      solution: 'Deutschland, Polen, Ungarn',
      explanation: 'Deutschland besetzte die Sudetengebiete, Polen das Teschener Gebiet. Ungarn erhielt im November durch den Wiener Schiedsspruch Gebiete im Süden der Slowakei und der Karpatenukraine.',
    }),
  ],
  [
    'motive',
    'Britische Regierungen der 1930er Jahre handelten unter mehreren Zwängen. Diese erklären ihre Politik, rechtfertigen sie aber nicht von selbst.',
    classify(
      'Britisches Appeasement: Welcher Art ist das Motiv?',
      ['Militär/Geld', 'Gesellschaft', 'Außenpolitik'],
      [
        ['Die Aufrüstung, besonders der Luftabwehr, ist noch nicht weit genug', 0],
        ['Hohe Rüstung bedroht die Erholung der Staatsfinanzen', 0],
        ['Die Erinnerung an die Toten von 1914–18 ist sehr lebendig', 1],
        ['Viele Wähler lehnen einen Krieg für Mitteleuropa ab', 1],
        ['Die Dominions wollen sich nicht in einen Krieg ziehen lassen', 2],
        ['Japan und Italien bedrohen das Empire an anderen Fronten', 2],
      ],
      'Die Motive wirkten zusammen. Ein Urteil fragt, welche davon 1938 noch gut begründet waren.',
    ),
  ],
  [
    'argumente',
    'Bis heute wird gefragt, ob Nachgeben 1938 klug war. Argumente lassen sich danach ordnen, was sie stützen.',
    classify(
      'Streit um München: Spricht das Argument für das Nachgeben oder dagegen?',
      ['dafür', 'dagegen'],
      [
        ['Ein Jahr Zeit ließ sich für die Aufrüstung nutzen', 0],
        ['Die Abtretung ließ sich mit der Selbstbestimmung der Sudetendeutschen begründen', 0],
        ['Die Tschechoslowakei verlor ihre befestigten Grenzen', 1],
        ['Auch Hitlers Gegner in Deutschland wurden entmutigt', 1],
        ['Die Sowjetunion blieb ausgeschlossen und wurde misstrauischer', 1],
      ],
      'Beide Seiten haben Gründe. Entscheidend ist, was die Verantwortlichen 1938 wissen konnten und was sie hätten prüfen müssen.',
    ),
  ],
  [
    'garantie',
    'Am 31. März 1939 gab Chamberlain im Unterhaus eine Erklärung zu Polen ab. Deutschland hatte zuvor Prag besetzt.',
    source({
      mode: 'evidence',
      question: 'Am 31. März 1939 äußerte sich Chamberlain im Unterhaus zu Polen. Markiere, womit er sein Land und Frankreich für den Ernstfall festlegt.',
      source: translated('Neville Chamberlain', 'Erklärung im Unterhaus (Auszüge)', 1939, '31. März 1939'),
      statement: 'Großbritannien legt sich auf Beistand fest.',
      segments: [
        { text: 'Die Regierung hat sich stets dafür eingesetzt, Meinungsverschiedenheiten durch freie Verhandlungen zwischen den Beteiligten beizulegen.' },
        { text: 'Nach ihrer Auffassung sollte es keine Frage geben, die nicht mit friedlichen Mitteln gelöst werden könnte.' },
        { text: '[…] im Falle jeder Handlung, die die polnische Unabhängigkeit eindeutig bedroht und der Widerstand zu leisten die polnische Regierung für lebenswichtig hält, würde sich die Regierung […] verpflichtet fühlen, der polnischen Regierung sofort jede in ihrer Macht stehende Unterstützung zu gewähren.', evidence: true },
        { text: 'Ich darf hinzufügen, dass die französische Regierung mich ermächtigt hat, klarzustellen, dass sie in dieser Sache denselben Standpunkt einnimmt […].', evidence: true },
      ],
      solution: 'Zusage sofortiger Unterstützung und französischer Gleichklang',
      explanation: 'Die Zusage war zunächst als Übergangslösung bis zum Abschluss weiterer Beratungen gedacht. Sie galt der Unabhängigkeit, nicht ausdrücklich den bestehenden Grenzen.',
    }),
  ],
  [
    'folgenkette',
    'Jede Entscheidung von 1938/39 veränderte die Ausgangslage der nächsten. Die Regierungen handelten dabei unter Zeitdruck.',
    cause(
      'Europa 1938/39: Verbinde jeden Vorgang mit seiner Folge.',
      [
        ['Chamberlain bringt aus München eine Friedenserklärung mit Hitler mit', 'Viele Briten feiern ihn zunächst als Retter des Friedens'],
        ['Großbritannien treibt nach München die Aufrüstung voran', 'Bei Kriegsbeginn ist vor allem die Luftabwehr besser gerüstet'],
        ['Die Westmächte verhandeln ohne die Sowjetunion in München', 'Moskaus Misstrauen gegen den Westen wächst'],
        ['Hitler bricht im März 1939 seine Zusagen', 'Weiteres Nachgeben verliert in Großbritannien den Rückhalt'],
      ],
      'Die Kette zeigt Zusammenhänge, keine Zwangsläufigkeit. An mehreren Stellen waren andere Entscheidungen möglich.',
    ),
  ],
  [
    'akteure',
    'An der Krise von 1938 waren Regierungen beteiligt, die sehr verschieden handeln konnten. Eine betroffene Regierung saß nicht am Verhandlungstisch.',
    match(
      'Münchner Abkommen 1938: Ordne jedem Politiker seine Rolle zu.',
      [
        ['Chamberlain', 'Britischer Premier, der dreimal nach Deutschland flog'],
        ['Daladier', 'Unterschrieb für Frankreich, obwohl ein Bündnis mit Prag bestand'],
        ['Mussolini', 'Legte in München den Entwurf vor, der auf deutschen Wünschen beruhte'],
        ['Beneš', 'Präsident der Tschechoslowakei, trat danach zurück'],
      ],
      'Vertrat in München die Sowjetunion',
      'Die Tschechoslowakei und die Sowjetunion waren an den Verhandlungen nicht beteiligt. Mussolinis Auftritt als Vermittler verdeckte, woher der Entwurf stammte.',
    ),
  ],
  [
    'guilty-men',
    'Im Juli 1940, nach der Niederlage Frankreichs, erschien in London die Streitschrift „Guilty Men“ unter dem Decknamen „Cato“. Großbritannien rechnete damals mit einer deutschen Invasion.',
    mc(
      'Wie ist die Streitschrift „Guilty Men“ (1940) als Zeugnis für die Bewertung des Appeasement einzuordnen?',
      'Als Anklage aus der Krise, die Verantwortliche benennt und das Bild lange prägte.',
      [
        'Als nüchterne Forschung, die nach Öffnung der Akten alle Zwänge abwog.',
        'Als amtlicher Bericht, mit dem die Regierung ihre Politik erklärte.',
        'Als Verteidigung Chamberlains, die seine Aufrüstungspolitik lobte.',
      ],
      'Spätere Historiker, die Akten auswerten konnten, betonten stärker die Zwänge der Regierungen. Die Schrift bleibt ein Dokument der Stimmung von 1940.',
    ),
  ],
  [
    'deutungen',
    'Die Forschung bewertet das Appeasement verschieden. Manche betonen Versagen, andere die begrenzten Möglichkeiten.',
    classify(
      'Deutungen des Appeasement: Gehört die Aussage zur Anklage oder zur Sicht, die auf Zwänge verweist?',
      ['Anklage', 'Zwänge'],
      [
        ['Schwäche und Illusionen haben Hitler ermutigt', 0],
        ['Die Verantwortlichen versäumten es, rechtzeitig zu rüsten', 0],
        ['Die Regierung konnte sich auf kein festes Bündnis stützen', 1],
        ['Die öffentliche Meinung hätte 1938 kaum einen Krieg getragen', 1],
        ['Die Militärs rieten wegen Lücken in der Verteidigung zur Vorsicht', 1],
      ],
      'Die erste Sicht prägte die Nachkriegsjahre, die zweite gewann mit der Aktenöffnung an Gewicht. Beide sind prüfbar.',
    ),
  ],
  [
    'alternative',
    'Im Sommer 1939 verhandelten London und Paris auch mit Moskau über ein Bündnis. Die Gespräche scheiterten.',
    mc(
      'Eine Allianz mit der Sowjetunion gilt manchen als Alternative zum Appeasement. Welches Hindernis stand ihr 1939 besonders entgegen?',
      'Polen wollte sowjetischen Truppen keinen Durchmarsch erlauben.',
      [
        'Die britische Garantie für Polen verbot Verhandlungen mit Moskau.',
        'Frankreich war vertraglich verpflichtet, neutral zu bleiben.',
        'Die Sowjetunion lehnte Gespräche mit den Westmächten von vornherein ab.',
      ],
      'Misstrauen auf beiden Seiten und die Sorgen der Nachbarn belasteten die Gespräche. Moskau einigte sich schließlich mit Berlin.',
    ),
  ],
  [
    'massstab',
    'Wer historische Entscheidungen beurteilt, kennt deren Ausgang. Für ein faires Urteil muss man das berücksichtigen.',
    mc(
      'Du beurteilst Chamberlains Entscheidung von 1938. Welcher Maßstab ist am ehesten fair?',
      'Was er damals wissen konnte und welche Warnungen er übergangen hat.',
      [
        'Was 1945 bekannt war, weil erst dann das ganze Bild vorlag.',
        'Seine Absicht, weil der Wunsch nach Frieden die Folgen aufwiegt.',
        'Das Ergebnis, weil der Krieg 1939 trotz München ausbrach.',
      ],
      'Ein Urteil verbindet Kenntnisstand, Handlungsspielraum und Folgen. Der Rückblick darf Warnungen nicht vergessen machen, die es damals gab.',
    ),
  ],
  [
    'begriffe',
    'In der Debatte um 1938 begegnen Begriffe, die oft vermischt werden. Sie stammen teils aus der Zeit selbst, teils aus der späteren Forschung.',
    match(
      'Debatte um München: Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Appeasement', 'Konflikte durch Zugeständnisse entschärfen'],
        ['Abschreckung', 'Angriff durch glaubhafte Gegenmacht verhindern'],
        ['Garantie', 'Zusage, die Unabhängigkeit eines Staates zu verteidigen'],
        ['Revision', 'Änderung eines bestehenden Vertrags oder Zustands'],
      ],
      'Verzicht auf jedes Bündnis',
      'Appeasement und Abschreckung sind keine starren Gegensätze: 1939 wurde beides versucht.',
    ),
  ],
  [
    'churchill',
    'Churchill warnte 1938 vor den Folgen von München. Er war damals nicht Mitglied der Regierung.',
    source({
      mode: 'evidence',
      question: 'Churchill sprach im Oktober 1938 im Unterhaus über München. Welche Sätze blicken voraus und kündigen weitere Verluste an?',
      source: translated('Winston Churchill', 'Rede im Unterhaus (Auszüge)', 1938, '5. Oktober 1938, Hansard'),
      statement: 'München beendet die Krise nicht, sondern eröffnet weitere Verluste.',
      segments: [
        { text: 'Ich will also damit beginnen, das Unpopulärste und Unwillkommenste zu sagen.' },
        { text: '[…] wir haben eine vollständige und uneingeschränkte Niederlage erlitten, und […] Frankreich hat noch mehr erlitten als wir.' },
        { text: 'Der deutsche Diktator hat sich, statt die Speisen vom Tisch zu reißen, damit begnügt, sie sich Gang für Gang servieren zu lassen.' },
        { text: 'Und glauben Sie nicht, dass dies das Ende ist.', evidence: true },
        { text: 'Das ist erst der erste Schluck, der erste Vorgeschmack eines bitteren Kelchs, der uns Jahr für Jahr gereicht werden wird […].', evidence: true },
      ],
      solution: 'Kein Ende und bitterer Kelch Jahr für Jahr',
      explanation: 'Das Bild vom Servieren kritisiert vor allem den Verlauf der Verhandlungen. Die Voraussagen über künftige Verluste stehen in den anderen beiden Sätzen.',
    }),
  ],
  [
    'folgen-tschechen',
    'Die Tschechoslowakei war in München nicht als Verhandlungspartnerin vertreten. Ihre Regierung musste die Entscheidung annehmen.',
    multi(
      'Was bedeutete München für die Tschechoslowakei? Wähle alle zutreffenden.',
      ['Verlust stark befestigter Grenzgebiete', 'Keine Mitsprache am Verhandlungstisch', 'Eine Zusage zum Schutz des Rests, die 1939 nicht eingelöst wurde'],
      ['Sofortige Besetzung des ganzen Landes 1938', 'Eine Volksabstimmung im Sudetenland noch vor der Übergabe'],
      'Erst im März 1939 besetzte Deutschland den Rest Böhmens und Mährens. Viele Menschen flohen aus den abgetretenen Gebieten, darunter Juden und politische Gegner.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.14  Vernichtungskrieg und Besatzung
// ---------------------------------------------------------------------------
const REGIONAL = topic('regional', ['USHMM: Polnische Opfer', 'https://encyclopedia.ushmm.org/content/de/article/polish-victims'], [
  [
    'gerichtserlass',
    'Wenige Wochen vor dem Überfall auf die Sowjetunion erließ die Wehrmachtführung am 13. Mai 1941 Vorschriften zur Gerichtsbarkeit im Kriegsgebiet. Die Forschung zählt sie zu den verbrecherischen Befehlen.',
    source({
      mode: 'evidence',
      question: 'Vor dem Überfall auf die Sowjetunion erging im Mai 1941 ein Erlass zur Militärgerichtsbarkeit. Markiere, wo er der Zivilbevölkerung den Schutz eines Verfahrens oder die Ahndung von Verbrechen an ihr nimmt.',
      source: original('Oberkommando der Wehrmacht (Wilhelm Keitel)', 'Erlass über die Kriegsgerichtsbarkeit im Gebiet „Barbarossa“ (Auszüge)', 1941, '13. Mai 1941, nach: 1000 Schlüsseldokumente'),
      context: 'Verbrecherischer Befehl der Wehrmacht; Formulierungen wie „Freischärler“ sind Tätersprache',
      statement: 'Zivilisten werden rechtlos gestellt, Täter in Uniform geschützt.',
      segments: [
        { text: 'Die Wehrmachtgerichtsbarkeit dient in erster Linie der Erhaltung der Mannszucht.' },
        { text: '1. Straftaten feindlicher Zivilpersonen sind der Zuständigkeit der Kriegsgerichte und der Standgerichte bis auf weiteres entzogen.', evidence: true },
        { text: 'Gegen Ortschaften, aus denen die Wehrmacht hinterlistig oder heimtückisch angegriffen wurde, werden unverzüglich […] kollektive Gewaltmassnahmen durchgeführt, wenn die Umstände eine rasche Feststellung einzelner Täter nicht gestatten.', evidence: true },
        { text: 'Die Oberbefehlshaber der Heeresgruppen können […] die Wehrmachtgerichtsbarkeit über Zivilpersonen dort wieder einführen, wo das Gebiet ausreichend befriedet ist.' },
        { text: 'Für Handlungen, die Angehörige der Wehrmacht und des Gefolges gegen feindliche Zivilpersonen begehen, besteht kein Verfolgungszwang, auch dann nicht, wenn die Tat zugleich ein militärisches Verbrechen oder Vergehen ist.', evidence: true },
      ],
      solution: 'Entzug der Gerichte, Kollektivgewalt, kein Verfolgungszwang',
      explanation: 'Der Befehl erlaubte Erschießungen ohne Urteil und Strafen gegen ganze Orte. Verbrechen an Zivilisten wurden in der Regel nicht verfolgt.',
    }),
    'befehle',
  ],
  [
    'recht-vergleich',
    'Die Haager Landkriegsordnung von 1907 gehörte zum geltenden Kriegsvölkerrecht. 1941 setzte die deutsche Führung Regeln daneben, die ihr widersprachen.',
    source({
      mode: 'text',
      question: 'Vergleiche das Haager Kriegsrecht mit dem Befehl von 1941: Welche Sätze schützen Menschen vor Willkür, welche heben den Schutz auf?',
      context: 'Geltendes Kriegsrecht und ein verbrecherischer Befehl in der Sprache der Täter',
      source: germanVersion('Zweite Haager Friedenskonferenz', 'Haager Landkriegsordnung, Art. 22 und 46', 1907, 'amtliche deutsche Übersetzung aus dem Französischen, RGBl. 1910'),
      categories: ['schützt', 'hebt auf'],
      segments: [
        { text: 'Die Kriegführenden haben kein unbeschränktes Recht in der Wahl der Mittel zur Schädigung des Feindes.', category: 'schützt' },
        { text: 'Die Ehre und die Rechte der Familie, das Leben der Bürger und das Privateigentum […] sollen geachtet werden.', category: 'schützt' },
      ],
      second: {
        source: original('Oberkommando der Wehrmacht', 'Richtlinien zur Behandlung politischer Kommissare (Auszüge, Tätersprache)', 1941, '6. Juni 1941, nach: 1000 Schlüsseldokumente'),
        segments: [
          { text: 'Im Kampf gegen den Bolschewismus ist mit einem Verhalten des Feindes nach den Grundsätzen der Menschlichkeit oder des Völkerrechts nicht zu rechnen.' },
          { text: 'In diesem Kampfe ist Schonung und völkerrechtliche Rücksichtnahme diesen Elementen gegenüber falsch.', category: 'hebt auf' },
          { text: 'Sie sind daher, wenn im Kampf oder Widerstand ergriffen, grundsätzlich sofort mit der Waffe zu erledigen.', category: 'hebt auf' },
        ],
      },
      solution: 'schützt: begrenzte Mittel, Achtung von Leben und Eigentum; hebt auf: keine Rücksichtnahme, sofortige Tötung',
      explanation: 'Der erste Satz des Befehls unterstellt dem Gegner Völkerrechtsbrüche, um eigene Morde zu rechtfertigen. „Erledigen“ ist Tarnsprache für Ermorden.',
    }),
    'befehle',
  ],
  [
    'hungerplanung',
    'Am 2. Mai 1941 besprachen Staatssekretäre und Vertreter der Wehrmacht, wie die Armee im Krieg gegen die Sowjetunion versorgt werden sollte. Der Überfall begann sieben Wochen später.',
    mc(
      'Deutsche Staatssekretäre und Militärs berieten am 2. Mai 1941, vor dem Überfall auf die Sowjetunion. Die Notiz hält fest: Werde die Wehrmacht aus Russland ernährt, würden „zweifellos zig Millionen Menschen verhungern“. Was belegt dieses Täterdokument am besten?',
      'Das Massensterben wurde schon vor dem Angriff bewusst einkalkuliert.',
      [
        'Der Hunger entstand erst, als die Versorgung im Winter unerwartet zusammenbrach.',
        'Der Mangel sollte gleichmäßig auf Truppe und Bevölkerung verteilt werden.',
        'Die Notiz beschreibt Ernteausfälle, die ohne den Krieg eingetreten wären.',
      ],
      'Die Planer hielten den Tod von Millionen für vertretbar. Am härtesten traf der Hunger die sowjetischen Kriegsgefangenen und die Einwohner belagerter und besetzter Städte.',
    ),
    'hunger',
  ],
  [
    'gefangene-ursachen',
    'Millionen sowjetischer Soldaten gerieten in deutsche Gefangenschaft. Sehr viele von ihnen starben, vor allem im Winter 1941/42.',
    cause(
      'Sowjetische Kriegsgefangene: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Führung sieht sie als „Untermenschen“ und Gefahr', 'Sie erhalten weit schlechtere Behandlung als westliche Gefangene'],
        ['Kaum Vorkehrungen für Unterkunft werden getroffen', 'Viele hausen in Erdlöchern im Freien'],
        ['Die Ernährung der Wehrmacht hat Vorrang', 'Hunger und Seuchen führen zum Massensterben'],
        ['Politoffiziere gelten dem OKW nicht als Soldaten', 'Sie werden nach der Gefangennahme ermordet'],
      ],
      'Der Tod der Gefangenen war kein Zufall, sondern Folge deutscher Politik. Nach dem US Holocaust Memorial Museum starben etwa 3,3 Millionen, rund 57 Prozent.',
    ),
    'gefangene',
  ],
  [
    'gefangene-vergleich',
    'Britische und amerikanische Gefangene starben in deutscher Gefangenschaft weit seltener als sowjetische. Die Gewahrsamsmacht war für die Versorgung aller Gefangenen verantwortlich.',
    mc(
      'Britische und US-Gefangene starben in deutschem Gewahrsam zu wenigen Prozent, sowjetische zu mehr als der Hälfte. Welche Erklärung trifft den Kern?',
      'Die NS-Führung stufte die einen rassisch als ebenbürtig, die anderen als minderwertig ein.',
      [
        'Die Sowjetunion hatte das Genfer Abkommen nicht unterzeichnet, deshalb gab es keine Regeln.',
        'Die sowjetischen Gefangenen waren bei der Gefangennahme schon völlig erschöpft.',
        'Die sowjetischen Gefangenen starben vor allem an den Folgen der Kämpfe.',
      ],
      'Das fehlende Abkommen diente den Tätern als Vorwand, völkerrechtliche Grundregeln galten trotzdem. Zum Massensterben führten außerdem der als Vernichtungskrieg geplante Feldzug und die bewusste Unterversorgung der Gefangenen.',
    ),
    'gefangene',
  ],
  [
    'polen-stationen',
    'Die Gewalt gegen die polnische Bevölkerung begann mit dem Überfall 1939 und dauerte bis zum Kriegsende. Ab 1941 erfasste sie auch die Menschen in der Sowjetunion.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse im besetzten Polen und in der Sowjetunion auf den Zeitstrahl.',
      axis: { min: 1938, max: 1945, step: 1, tickStep: 1 },
      events: [
        { label: 'Überfall auf Polen', year: 1939, tolerance: 0 },
        { label: '„AB-Aktion“ gegen Führungsschichten', year: 1940, tolerance: 0 },
        { label: 'Überfall auf die Sowjetunion', year: 1941, tolerance: 0 },
        { label: 'Warschauer Aufstand', year: 1944, tolerance: 0 },
      ],
      solution: '1939, 1940, 1941, 1944',
      explanation: '„Außerordentliche Befriedungsaktion“ (AB-Aktion) ist ein Tarnwort für die Ermordung polnischer Führungsschichten.',
    }),
  ],
  [
    'polen-massnahmen',
    'Das Ziel der Besatzer in Polen war die Unterwerfung. Gebiete wurden dem Reich angegliedert, die übrige Fläche wurde einem Generalgouvernement unterstellt.',
    classify(
      'Besetztes Polen: Zu welchem Bereich der Besatzungspolitik gehört die Maßnahme?',
      ['Eliten töten', 'Vertreibung', 'Zwangsarbeit'],
      [
        ['Geistliche und Intellektuelle werden erschossen', 0],
        ['Die „AB-Aktion“ von 1940', 0],
        ['Hunderttausende werden aus den angegliederten Gebieten deportiert', 1],
        ['Dörfer der Region Zamość werden für deutsche Siedler geräumt', 1],
        ['Menschen werden auf der Straße aufgegriffen und ins Reich verschleppt', 2],
      ],
      'Entrechtung, Vertreibung und Zwang gingen ineinander über. Hinzu kam der Völkermord an den Juden Polens, dem rund drei Millionen Menschen zum Opfer fielen.',
    ),
  ],
  [
    'widerstand',
    'Die polnische Bevölkerung leistete trotz härtester Strafen auf vielfältige Weise Widerstand. Die Regierung Polens arbeitete damals im Ausland.',
    match(
      'Selbstbehauptung im besetzten Polen: Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Delegatura', 'Untergrundvertretung der Exilregierung im Land'],
        ['Heimatarmee', 'Bewaffnete Untergrundarmee'],
        ['Warschauer Aufstand', 'Offener Kampf ab Sommer 1944, nach zwei Monaten niedergeschlagen'],
        ['Untergrundschule', 'Geheimer Unterricht trotz Verbots'],
      ],
      'Von den Besatzern ernannte Stadtverwaltung',
      'Widerstand war bewaffnet und unbewaffnet. Die Menschen waren nicht nur Opfer, sondern handelten selbst.',
    ),
  ],
  [
    'formen',
    'Widerstand konnte Kampf, Hilfe oder Bewahrung der eigenen Kultur bedeuten. Die Besatzer bestraften all das hart.',
    classify(
      'Handeln unter Besatzung: Bewaffnet oder ohne Waffen?',
      ['bewaffnet', 'ohne Waffen'],
      [
        ['Partisanengruppen sprengen Nachschubgleise', 0],
        ['Die Heimatarmee beginnt den Aufstand in Warschau', 0],
        ['Jüdische Kämpferinnen und Kämpfer erheben sich 1943 im Warschauer Ghetto', 0],
        ['Lehrkräfte unterrichten heimlich in Wohnungen', 1],
        ['Menschen verstecken Verfolgte vor den Besatzern', 1],
        ['Kuriere bringen Berichte über Verbrechen ins Ausland', 1],
      ],
      'Wer Verfolgte versteckte, riskierte im besetzten Polen sein Leben und das der Familie. Auch waffenloses Handeln war Widerstand.',
    ),
  ],
  [
    'tarnsprache',
    'Behörden und Militär beschrieben Verbrechen mit harmlos oder sachlich klingenden Ausdrücken. Solche Ausdrücke stehen in Befehlen, Berichten und Akten.',
    match(
      'Sprache der Täter: Ordne jedem Ausdruck zu, was er verschleiert.',
      [
        ['„Befriedung“', 'Terror gegen die Bevölkerung'],
        ['„Germanisierung“', 'Vertreibung und Ersetzung der Einheimischen'],
        ['„Bandenbekämpfung“', 'Gewalt auch gegen unbeteiligte Dorfbewohner'],
        ['„Sofort erledigen“', 'Ermordung ohne Verfahren'],
      ],
      'Versorgung mit Lebensmitteln',
      'Die Anführungszeichen markieren Tätersprache. Quellenkritik übersetzt solche Ausdrücke in das, was geschah.',
    ),
  ],
  [
    'verbrannte-erde',
    'Beim Rückzug vor der Roten Armee ab 1943 hatte die Wehrmacht den Befehl, „verbrannte Erde“ zurückzulassen. Die Rote Armee rückte damals nach Westen vor.',
    mc(
      'Beim Rückzug in der Sowjetunion ab 1943 befahl die Wehrmacht „verbrannte Erde“. Welche Folge traf vor allem die Zivilbevölkerung?',
      'Dörfer, Vorräte und Betriebe wurden zerstört, die Lebensgrundlage ging verloren.',
      [
        'Die Vorräte blieben zurück, weil die Zeit zum Abtransport fehlte.',
        'Die Zerstörung traf militärische Anlagen, die Dörfer blieben meist verschont.',
        'Die Bewohner blieben verschont und konnten ihre Höfe weiter bewirtschaften.',
      ],
      'Ziel war, dem Vormarsch nichts Nutzbares zu überlassen. Vielerorts wurden außerdem Menschen zur Zwangsarbeit verschleppt. Die Not reichte weit über den Abzug hinaus.',
    ),
  ],
  [
    'ost-west',
    'Die deutsche Kriegführung im Osten unterschied sich deutlich von der in Westeuropa 1940. Schon die Planung vor dem Angriff zeigt das.',
    multi(
      'Welche Merkmale kennzeichneten den Krieg gegen die Sowjetunion als Vernichtungskrieg? Wähle alle zutreffenden.',
      ['Befehle hoben den Rechtsschutz für Zivilisten auf', 'Millionen Hungertote wurden einkalkuliert', 'Gefangene wurden massenhaft dem Sterben überlassen'],
      ['Kriegsgerichte verfolgten Übergriffe auf Zivilisten vorrangig', 'Die Besatzer warben von Beginn an um die Zustimmung der Bevölkerung'],
      'Ideologie, „Lebensraum“-Politik und Antisemitismus prägten den Krieg von Anfang an. Auch der Völkermord an den Juden war Teil davon.',
    ),
  ],
  [
    'wehrmacht',
    'Lange hielt sich die Legende von der „sauberen Wehrmacht“. Die Forschung hat die Beteiligung der Truppe seit den 1990er Jahren breit belegt.',
    classify(
      'Wehrmacht im Osten: Legende oder durch Akten belegter Befund?',
      ['Legende', 'Befund'],
      [
        ['Verbrechen beging ausschließlich die SS, nie die Truppe', 0],
        ['Die Wehrmacht führte nur einen gewöhnlichen Krieg', 0],
        ['Die verbrecherischen Befehle wurden in den meisten Verbänden umgesetzt', 1],
        ['Die Wehrmacht arbeitete mit den Einsatzgruppen zusammen', 1],
        ['Manche Kommandeure schwächten Befehle ab', 1],
      ],
      'Dass Spielräume bestanden, zeigt: Befehle erklären die Beteiligung nicht allein. Felix Römer hat 2008 belegt, dass die meisten Divisionen den Kommissarbefehl ausführten.',
    ),
  ],
  [
    'kommissare',
    'Die Richtlinien vom 6. Juni 1941 betrafen die politischen Offiziere der Roten Armee. Sie sind als verbrecherischer Befehl der Wehrmacht überliefert.',
    source({
      mode: 'evidence',
      question: 'Die Wehrmachtführung erließ 1941 Richtlinien zu den politischen Offizieren der Roten Armee. Belege, dass Verdacht oder persönlicher Eindruck an die Stelle eines Beweises treten sollten.',
      source: original('Oberkommando der Wehrmacht', 'Richtlinien zur Behandlung politischer Kommissare (Auszüge)', 1941, '6. Juni 1941, nach: 1000 Schlüsseldokumente'),
      context: 'Verbrecherischer Befehl, Sprache der Täter',
      statement: 'Über Leben und Tod entschied kein Nachweis einer Tat.',
      segments: [
        { text: 'Dies gilt für Kommissare jeder Art und Stellung, auch wenn sie nur des Widerstandes, der Sabotage oder der Anstiftung hierzu verdächtig sind.', evidence: true },
        { text: 'Auf die „Richtlinien über das Verhalten der Truppe in Russland“ wird verwiesen.' },
        { text: 'Politische Kommissare als Organe der feindlichen Truppe sind kenntlich an besonderem Abzeichen […].' },
        { text: 'Sie sind aus den Kriegsgefangenen sofort, d.h. noch auf dem Gefechtsfelde, abzusondern.' },
        { text: 'Bei der Beurteilung der Frage, ob „schuldig oder nicht schuldig“, hat grundsätzlich der persönliche Eindruck von der Gesinnung und Haltung des Kommissars höher zu gelten, als der vielleicht nicht zu beweisende Tatbestand.', evidence: true },
      ],
      solution: 'Bloßer Verdacht und persönlicher Eindruck genügen',
      explanation: 'Damit war der Willkür der Weg geöffnet. Das Völkerrecht verlangte, Gefangene zu schützen.',
    }),
    'befehle',
  ],
  [
    'karte-angliederung',
    'Nach dem Sieg über Polen 1939 teilten die Besatzer das deutsch besetzte Gebiet. Ein Teil wurde dem Reich eingegliedert, der Rest als „Generalgouvernement“ verwaltet.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Welche dieser polnischen Städte gliederte das Deutsche Reich 1939 unmittelbar in sein Staatsgebiet ein?',
      places: [
        { id: 'posen', name: 'Posen', lon: 16.93, lat: 52.41 },
        { id: 'lodz', name: 'Łódź', lon: 19.46, lat: 51.76 },
        { id: 'kattowitz', name: 'Kattowitz', lon: 19.02, lat: 50.26 },
        'warschau',
        { id: 'krakau', name: 'Krakau', lon: 19.94, lat: 50.06 },
        { id: 'lublin', name: 'Lublin', lon: 22.57, lat: 51.25 },
        { id: 'radom', name: 'Radom', lon: 21.15, lat: 51.4 },
      ],
      targets: ['posen', 'lodz', 'kattowitz'],
      solution: 'Posen, Łódź, Kattowitz',
      explanation: 'Aus den eingegliederten Gebieten wurden Hunderttausende Polen und Juden vertrieben. Warschau, Krakau, Lublin und Radom gehörten zum Generalgouvernement.',
    }),
  ],
  [
    'historiker-mc',
    'Die Forschung streitet weniger über die Verbrechen als über die Verantwortung Einzelner und der Institutionen. Dafür werten Historiker Befehle und Truppenakten aus.',
    mc(
      'Manche Kommandeure schwächten die verbrecherischen Befehle von 1941 ab, die meisten setzten sie um. Was folgt daraus für die Frage nach Verantwortung?',
      'Es bestanden Handlungsspielräume, deshalb trugen Befehlsempfänger eigene Verantwortung.',
      [
        'Die Befehlsempfänger waren durch den militärischen Gehorsam entlastet.',
        'Die Verantwortung lag bei Hitler, weil er die Befehle angeregt hatte.',
        'Da einige abschwächten, waren die Befehle praktisch wirkungslos.',
      ],
      'Der Erlass selbst schuf die Grundlage. Wie er angewandt wurde, hing auch von Entscheidungen vor Ort ab.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A3.15  Potsdam 1945
// ---------------------------------------------------------------------------
const VERGLEICH = topic('vergleich', ['documentArchiv.de: Potsdamer Abkommen', 'http://www.documentarchiv.de/in/1945/potsdamer-abkommen.html'], [
  [
    'beschlossen-offen',
    'Im Sommer 1945 trafen sich Truman, Stalin sowie Churchill und später Attlee in Potsdam. Ihre Ergebnisse regelten manches, anderes verschoben sie.',
    classify(
      'Potsdam 1945: Wurde die Frage geregelt oder auf später verschoben?',
      ['geregelt', 'verschoben'],
      [
        ['Entwaffnung Deutschlands', 0],
        ['Auflösung der NS-Partei', 0],
        ['Überführung der Deutschen aus Polen und der Tschechoslowakei', 0],
        ['Endgültige Westgrenze Polens', 1],
        ['Friedensvertrag mit Deutschland', 1],
        ['Eine zentrale deutsche Regierung', 1],
      ],
      'Offene Punkte sollten später, vor allem auf einer Friedenskonferenz, geregelt werden. Diese kam nicht zustande.',
    ),
  ],
  [
    'einheit',
    'Das Potsdamer Abkommen regelte die Besatzungsherrschaft. Die Zonen waren schon vorher zwischen den Alliierten vereinbart worden.',
    source({
      mode: 'evidence',
      question: 'War die Teilung 1945 schon beschlossen? Markiere, wo das Potsdamer Abkommen mit Deutschland weiter als einer Einheit rechnet.',
      source: germanVersion('Die drei Regierungen (USA, Großbritannien, UdSSR)', 'Potsdamer Abkommen (Auszüge aus den Abschnitten III und XIII)', 1945, '2. August 1945, deutsche Fassung, Amtsblatt des Kontrollrats'),
      statement: 'Deutschland sollte nicht in selbstständige Staaten zerlegt werden.',
      segments: [
        { text: 'Das deutsche Volk muß überzeugt werden, daß es eine totale militärische Niederlage erlitten hat […].' },
        { text: 'Bis auf weiteres wird keine zentrale deutsche Regierung errichtet werden.' },
        { text: 'Jedoch werden einige wichtige zentrale deutsche Verwaltungsabteilungen errichtet werden, an deren Spitze Staatssekretäre stehen […].', evidence: true },
        { text: 'Während der Besatzungszeit ist Deutschland als eine wirtschaftliche Einheit zu betrachten.', evidence: true },
        { text: '[…] daß die Überführung, die stattfinden wird, in ordnungsgemäßer und humaner Weise erfolgen soll.' },
      ],
      solution: 'Wirtschaftliche Einheit und zentrale Verwaltungsstellen',
      explanation: 'Die fehlende Regierung zeigt Vorläufigkeit, nicht Teilung. Die geplanten Zentralstellen kamen nicht zustande, vor allem wegen des französischen Widerstands.',
    }),
    'abkommen',
  ],
  [
    'westgrenze',
    'Über die Westgrenze Polens gab es in Potsdam Streit. Der Text enthält eine vorläufige Regelung.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen zur Westgrenze Polens zeigen, dass die Regelung vorläufig sein sollte?',
      source: germanVersion('Die drei Regierungen', 'Potsdamer Abkommen, Abschnitt IX b (Auszüge)', 1945, '2. August 1945, deutsche Fassung, Amtsblatt des Kontrollrats'),
      statement: 'Die endgültige Grenze sollte erst später festgelegt werden.',
      segments: [
        { text: 'Der Präsident des Nationalrates Polens und die Mitglieder der Polnischen Provisorischen Regierung […] sind auf der Konferenz empfangen worden […].' },
        { text: '[…] daß die endgültige Festlegung der Westgrenze Polens bis zu der Friedenskonferenz zurückgestellt werden soll.', evidence: true },
        { text: '[…] daß bis zur endgültigen Festlegung der Westgrenze Polens, die früher deutschen Gebiete östlich der Linie […] unter die Verwaltung des polnischen Staates kommen […].', evidence: true },
        { text: '[…] und in dieser Hinsicht nicht als Teil der sowjetischen Besatzungszone in Deutschland betrachtet werden sollen.' },
      ],
      solution: 'Zurückstellung bis zur Friedenskonferenz',
      explanation: '„Verwaltung“ war nicht dasselbe wie Abtretung. Faktisch wurde aus der vorläufigen Lage aber eine dauerhafte, erst 1990 völkerrechtlich bestätigt.',
    }),
    'abkommen',
  ],
  [
    'byrnes',
    'Im September 1946 hielt US-Außenminister James F. Byrnes in Stuttgart eine viel beachtete Rede. Sie richtete sich auch an die Deutschen.',
    source({
      mode: 'text',
      question: 'Analysiere Byrnes’ Stuttgarter Rede (1946): Welche Sätze kritisieren die Umsetzung von Potsdam, welche machen den Deutschen ein Angebot?',
      source: { author: 'James F. Byrnes (US-Außenminister)', title: 'Stuttgarter Rede (Auszüge)', year: 1946, reference: 'zeitgenössische deutsche Fassung, Europa-Archiv 1946', kind: 'translation' },
      categories: ['Kritik', 'Angebot'],
      segments: [
        { text: 'Die Durchführung der Potsdamer Beschlüsse ist jedoch dadurch behindert worden, daß der Alliierte Kontrollrat nicht die notwendigen Maßnahmen getroffen hat […].', category: 'Kritik' },
        { text: 'Die notwendigen deutschen Zentralverwaltungskörper sind nicht geschaffen worden […].', category: 'Kritik' },
        { text: 'Die Vereinigten Staaten können Deutschland die Leiden nicht abnehmen, die ihm der von seinen Führern angefangene Krieg zugefügt hat.' },
        { text: 'Das amerikanische Volk wünscht, dem deutschen Volk die Regierung Deutschlands zurückzugeben.', category: 'Angebot' },
        { text: 'Das amerikanische Volk will dem deutschen Volk helfen, seinen Weg zurückzufinden zu einem ehrenvollen Platz unter den freien und friedliebenden Nationen der Welt.', category: 'Angebot' },
      ],
      solution: 'Kritik: Kontrollrat, Zentralverwaltungen; Angebot: Regierung zurück, Rückkehr in die Völkergemeinschaft',
      explanation: 'Die Rede wandte sich an die Deutschen und zugleich an Moskau und Paris. Sie zeigt den Kurswechsel von Strafe zu Aufbau.',
    }),
    'byrnes',
  ],
  [
    'truman',
    'Im März 1947 bat Präsident Truman den US-Kongress um Hilfe für Griechenland und die Türkei. Er begründete dies weltpolitisch.',
    source({
      mode: 'evidence',
      question: 'Truman bat 1947 den Kongress um Hilfe für Griechenland und die Türkei. Wo deutet er die Weltlage als Konflikt zweier Lebensweisen und leitet daraus eine Aufgabe der USA ab?',
      source: translated('Harry S. Truman', 'Rede vor dem Kongress (Truman-Doktrin, Auszüge)', 1947, '12. März 1947'),
      statement: 'Die Welt wird in zwei Lebensweisen geteilt; die USA sollen eine davon stützen.',
      segments: [
        { text: 'Die Vereinten Nationen sollen allen ihren Mitgliedern dauerhafte Freiheit und Unabhängigkeit ermöglichen.' },
        { text: 'Im gegenwärtigen Augenblick der Weltgeschichte muss fast jede Nation zwischen alternativen Lebensweisen wählen.', evidence: true },
        { text: 'Die Wahl ist allzu oft keine freie.' },
        { text: 'Ich glaube, dass es die Politik der Vereinigten Staaten sein muss, freie Völker zu unterstützen, die sich der versuchten Unterwerfung durch bewaffnete Minderheiten oder durch Druck von außen widersetzen.', evidence: true },
        { text: 'Die Saat totalitärer Regime wird durch Elend und Not genährt.' },
      ],
      solution: 'Wahl zwischen Lebensweisen und Unterstützung freier Völker',
      explanation: 'Truman nennt die Sowjetunion nicht, meint sie aber. Die Rede gilt als Beginn der „Eindämmung“ als Leitlinie.',
    }),
  ],
  [
    'marshall-karte',
    'Ab 1948 erhielten europäische Staaten Hilfe aus dem US-Wiederaufbauprogramm. Die Sowjetunion lehnte ab und drängte ihre Verbündeten, ebenfalls abzulehnen.',
    map({
      mode: 'select',
      map: 'europa-1956',
      names: true,
      question: 'Welche dieser Staaten erhielten ab 1948 Hilfe aus dem Marshallplan?',
      regions: ['frankreich', 'italien', 'niederlande', 'oesterreich', 'polen', 'tschechoslowakei', 'ungarn', 'rumaenien', 'bulgarien'],
      targets: ['frankreich', 'italien', 'niederlande', 'oesterreich'],
      solution: 'Frankreich, Italien, Niederlande, Österreich',
      explanation: 'Österreich nahm trotz sowjetischer Besatzung in einem Teil des Landes teil. Die Tschechoslowakei hatte erst zugesagt und zog auf Druck Moskaus zurück.',
    }),
  ],
  [
    'kette',
    'Zwischen 1945 und 1949 entwickelten sich die westlichen Zonen und die sowjetische Zone immer weiter auseinander. Entscheidungen fielen dabei oft als Antwort auf die andere Seite.',
    cause(
      'Deutschland 1945–1949: Verbinde jeden Schritt mit seiner Folge.',
      [
        ['Die Mächte entnehmen Reparationen vor allem aus der eigenen Zone', 'Die Wirtschaften der Zonen entwickeln sich getrennt'],
        ['Die USA und Großbritannien legen 1947 ihre Zonen wirtschaftlich zusammen', 'Ein westlicher Wirtschaftsraum entsteht'],
        ['Die Westmächte führen 1948 eine neue Währung ein', 'Die Sowjetunion sperrt die Zufahrten nach West-Berlin'],
        ['Die Blockade wird durch eine Luftbrücke überwunden', 'Die Westbindung der West-Berliner und Westdeutschen wächst'],
      ],
      'Jede Seite reagierte auf die andere. Am Ende standen 1949 zwei Staaten.',
    ),
  ],
  [
    'stationen',
    'Die Nachkriegsentwicklung lässt sich an wenigen Daten festmachen. Zwischen Kriegsende und Staatsgründungen lagen vier Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen von 1945 bis 1949 auf den Zeitstrahl.',
      axis: { min: 1944, max: 1950, step: 1, tickStep: 1 },
      events: [
        { label: 'Potsdamer Konferenz', year: 1945, tolerance: 0 },
        { label: 'Byrnes’ Rede in Stuttgart', year: 1946, tolerance: 0 },
        { label: 'Truman-Doktrin', year: 1947, tolerance: 0 },
        { label: 'Berlin-Blockade beginnt', year: 1948, tolerance: 0 },
        { label: 'Zwei deutsche Staaten entstehen', year: 1949, tolerance: 0 },
      ],
      solution: '1945, 1946, 1947, 1948, 1949',
      explanation: 'Zwischen Potsdam und der Doppelstaatlichkeit liegen Schritte beider Seiten, keine einzelne Entscheidung.',
    }),
  ],
  [
    'teilung',
    'Ob die deutsche Teilung 1945 beschlossen wurde oder später entstand, wird in Debatten verschieden beantwortet. Dabei ist zwischen Beschlüssen und späteren Folgen zu trennen.',
    mc(
      '„Die Teilung Deutschlands wurde in Potsdam beschlossen.“ Welche Antwort trifft am besten zu?',
      'Potsdam sah die Einheit vor; die Teilung entstand aus der Entwicklung danach.',
      [
        'Potsdam beschloss zwei deutsche Staaten, die 1949 nur noch bestätigt wurden.',
        'Potsdam regelte nichts, denn die Zonen wurden erst 1949 eingerichtet.',
        'Potsdam ließ die Teilung offen, sie stand aber durch die Zonen schon fest.',
      ],
      'Die Zonen schufen allerdings Voraussetzungen, unter denen jede Besatzungsmacht eigene Wege gehen konnte. Ursachen und Beschlüsse sind zu unterscheiden.',
    ),
  ],
  [
    'frankreich',
    'Frankreich war in Potsdam nicht vertreten. Es erhielt aber eine eigene Zone und einen Sitz im Kontrollrat.',
    mc(
      'Warum scheiterten die in Potsdam vorgesehenen deutschen Zentralverwaltungen zunächst vor allem an Frankreich?',
      'Paris fürchtete ein starkes Deutschland und war an die Beschlüsse nicht gebunden.',
      [
        'Paris wollte die Zonen auflösen und sofort eine deutsche Regierung wählen.',
        'Paris stand mit Moskau in einem Bündnis zum Aufbau eines zentralen Staates.',
        'Paris hatte im Kontrollrat kein Stimmrecht und wurde übergangen.',
      ],
      'Im Kontrollrat brauchte es Einstimmigkeit. Byrnes’ Rede richtete sich auch gegen diese Blockade.',
    ),
  ],
  [
    'deutungen',
    'Über den Ursprung des Ost-West-Konflikts haben Historiker unterschiedliche Erklärungsmodelle entwickelt. Die Debatte hing auch mit dem Zugang zu Archiven zusammen.',
    match(
      'Deutungen zum Beginn des Kalten Krieges: Ordne jeder Richtung ihre Kernaussage zu.',
      [
        ['Orthodoxe Deutung', 'Sowjetische Ausdehnung zwang den Westen zur Reaktion'],
        ['Revisionistische Deutung', 'Wirtschaftliche Interessen der USA trieben den Konflikt an'],
        ['Postrevisionistische Deutung', 'Wechselseitiges Misstrauen und Fehleinschätzungen wirkten zusammen'],
      ],
      'Der Konflikt begann erst mit der doppelten Staatsgründung 1949',
      'Die Richtungen entstanden nacheinander und setzen unterschiedliche Quellen und Fragen in den Vordergrund.',
    ),
  ],
  [
    'organe',
    'Nach 1945 entstanden neue Gremien und Begriffe für die Nachkriegsordnung. Manche waren gemeinsam, andere nur westlich.',
    match(
      'Deutschland und die Mächte 1945–1947: Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Kontrollrat', 'Oberbefehlshaber entscheiden einstimmig über Deutschland als Ganzes'],
        ['Außenministerrat', 'Gremium zur Vorbereitung der Friedensverträge'],
        ['Bizone', 'Wirtschaftlich vereinigtes Gebiet zweier Zonen'],
        ['Eindämmung', 'Politik gegen die weitere Ausdehnung sowjetischen Einflusses'],
      ],
      'Gemeinsame Regierung aller Deutschen',
      'Kontrollrat und Außenministerrat beruhten auf Zusammenarbeit. Als diese zerbrach, verloren sie an Wirkung.',
    ),
  ],
  [
    'vier-d',
    'Die Alliierten hatten sich für Deutschland auf Ziele geeinigt. Sie legten sie aber in ihren Zonen verschieden aus.',
    multi(
      'Auf welche Ziele für Deutschland hatten sich die Mächte in Potsdam geeinigt? Wähle alle zutreffenden.',
      ['Entmilitarisierung', 'Entnazifizierung', 'Demokratisierung'],
      ['Aufteilung Deutschlands in mehrere selbstständige Staaten', 'Übernahme der sowjetischen Wirtschaftsordnung in allen Zonen'],
      'Unter „Demokratisierung“ verstanden die westlichen Mächte und die Sowjetunion sehr Verschiedenes.',
    ),
  ],
  [
    'ost-schritte',
    'Auch in der sowjetischen Zone wurden früh Weichen gestellt, die vom Westen abwichen. Die Besatzungsmächte bestimmten dabei den Rahmen.',
    classify(
      'Deutschland 1945–1949: In welcher Zone oder welchen Zonen geschah der Schritt?',
      ['Westzonen', 'Ostzone'],
      [
        ['Bodenreform enteignet Großgrundbesitz ab 1945', 1],
        ['SPD und KPD werden 1946 unter Druck zur SED vereinigt', 1],
        ['Die Bizone entsteht 1947', 0],
        ['Ein Parlamentarischer Rat erarbeitet 1948/49 ein Grundgesetz', 0],
        ['Eine Volkskongressbewegung bereitet 1949 eine Verfassung vor', 1],
      ],
      'Die Schritte zeigen zwei verschiedene Gesellschaftsmodelle. Sie vertieften die Trennung, bevor die Staaten gegründet waren.',
    ),
  ],
  [
    'byrnes-anliegen',
    'Die Deutschen hörten Byrnes’ Rede 1946 mit großer Aufmerksamkeit. Die Lage in den Zonen war damals von Mangel geprägt.',
    mc(
      'Welche Funktion hatte Byrnes’ Zusage an die Deutschen im Konflikt mit der Sowjetunion?',
      'Sie warb um die Deutschen für den Westen und setzte Moskau unter Druck.',
      [
        'Sie erkannte die Oder-Neiße-Linie endgültig an und beendete den Streit.',
        'Sie kündigte den Abzug der US-Truppen aus Europa noch 1946 an.',
        'Sie verpflichtete die Deutschen zu höheren Reparationen an die Sowjetunion.',
      ],
      'Byrnes erklärte, US-Truppen blieben, solange eine Besatzung nötig sei. Die endgültige Westgrenze Polens nannte er noch offen.',
    ),
    'byrnes',
  ],
])

// ---------------------------------------------------------------------------
// A3.16  Kubakrise und Gleichgewicht des Schreckens
// ---------------------------------------------------------------------------
const THEORIE = topic('theorie', ['US Department of State: Cuban Missile Crisis', 'https://history.state.gov/milestones/1961-1968/cuban-missile-crisis'], [
  [
    'kennedy-rede',
    'Am 22. Oktober 1962 informierte Präsident Kennedy die Öffentlichkeit in einer Fernsehansprache über sowjetische Raketenstellungen auf Kuba. Die Rede wurde über Fernsehen und Rundfunk verbreitet.',
    source({
      mode: 'text',
      question: 'Analysiere Kennedys Fernsehansprache zu den Raketen auf Kuba (22. Oktober 1962): Welche Sätze drohen, fordern oder ergreifen Maßnahmen, welche öffnen einen Ausweg?',
      source: translated('John F. Kennedy', 'Fernsehansprache (Auszüge)', 1962, '22. Oktober 1962'),
      categories: ['Druck', 'Ausweg'],
      segments: [
        { text: 'Um diesen offensiven Aufbau zu stoppen, wird eine strikte Quarantäne für jede offensive militärische Ausrüstung eingeleitet, die nach Kuba verschifft wird.', category: 'Druck' },
        { text: 'Jede von Kuba aus gegen ein Land der westlichen Hemisphäre abgefeuerte Atomrakete werden wir als Angriff der Sowjetunion auf die Vereinigten Staaten ansehen […].', category: 'Druck' },
        { text: 'Ich rufe den Vorsitzenden Chruschtschow auf, diese […] Bedrohung des Weltfriedens zu beenden und zu beseitigen […].', category: 'Druck' },
        { text: '[…] und sich an einer historischen Anstrengung zur Beendigung des gefährlichen Wettrüstens zu beteiligen […].', category: 'Ausweg' },
        { text: 'Er hat jetzt die Gelegenheit, die Welt vom Abgrund der Zerstörung zurückzuführen […].', category: 'Ausweg' },
        { text: 'Niemand soll daran zweifeln, dass dies ein schwieriges und gefährliches Unterfangen ist, auf das wir uns eingelassen haben.' },
      ],
      solution: 'Druck: Quarantäne, Vergeltungsdrohung, Forderung an Chruschtschow; Ausweg: Abrüstung, Umkehr vom Abgrund',
      explanation: 'Kennedy verband Drohung und Gesichtswahrung. „Quarantäne“ statt „Blockade“ vermied den Ausdruck, der als Kriegshandlung gelten konnte.',
    }),
    'rede',
  ],
  [
    'briefwechsel',
    'Während der Krise schrieben Chruschtschow und Kennedy einander. Chruschtschow sandte am 26. Oktober einen langen, persönlich gehaltenen Brief.',
    source({
      mode: 'text',
      question: 'Vergleiche Briefe aus der Kubakrise, von Chruschtschow (26. Oktober 1962) und von Kennedy (27. Oktober): Welche Sätze betonen Friedenswillen, welche stellen Bedingungen?',
      source: translated('Nikita Chruschtschow', 'Brief an Kennedy (Auszüge)', 1962, '26. Oktober 1962'),
      categories: ['Friedenswille', 'Bedingung'],
      segments: [
        { text: 'Jeder braucht den Frieden: die Kapitalisten, wenn sie nicht den Verstand verloren haben, und erst recht die Kommunisten […].', category: 'Friedenswille' },
        { text: 'Wir haben den Krieg immer als ein Unglück angesehen […].', category: 'Friedenswille' },
        { text: 'Sie bedrohen uns mit Krieg.' },
      ],
      second: {
        source: translated('John F. Kennedy', 'Antwort an Chruschtschow (Auszüge)', 1962, '27. Oktober 1962'),
        segments: [
          { text: 'Ich habe Ihren Brief vom 26. Oktober mit großer Sorgfalt gelesen.' },
          { text: 'Als Erstes müssen jedoch die Arbeiten an offensiven Raketenbasen auf Kuba aufhören […].', category: 'Bedingung' },
          { text: 'Sie würden zustimmen, diese Waffensysteme unter angemessener Beobachtung und Aufsicht der Vereinten Nationen aus Kuba zu entfernen […].', category: 'Bedingung' },
        ],
      },
      solution: 'Friedenswille: Frieden für alle, Krieg als Unglück; Bedingung: Baustopp, Abzug unter UN-Aufsicht',
      explanation: 'Beide signalisierten Gesprächsbereitschaft. Kennedy antwortete bewusst auf den Brief, der ein Angebot enthielt.',
    }),
    'briefe',
  ],
  [
    'tuerkei-brief',
    'Am 27. Oktober traf ein zweiter, schärferer Brief Chruschtschows ein. Er brachte Raketen in der Türkei ins Spiel.',
    source({
      mode: 'evidence',
      question: 'Chruschtschow verlangte am 27. Oktober 1962, auch die US-Raketen aus der Türkei abzuziehen. Womit begründet sein Brief diese Forderung?',
      source: translated('Nikita Chruschtschow', 'Brief an Kennedy (Auszüge)', 1962, '27. Oktober 1962'),
      statement: 'Die Sowjetunion beruft sich auf gleiches Sicherheitsrecht.',
      segments: [
        { text: 'Ihre Raketen befinden sich in der Türkei.' },
        { text: 'Sie sind wegen Kuba beunruhigt.' },
        { text: 'Die Türkei aber grenzt an uns; unsere Wachposten gehen auf und ab und sehen einander.', evidence: true },
        { text: 'Meinen Sie also, Sie dürften für Ihr Land Sicherheit […] verlangen, ohne uns dasselbe Recht zu gewähren?', evidence: true },
        { text: 'Wir sind bereit, die Mittel, die Sie als offensiv ansehen, aus Kuba zu entfernen.' },
      ],
      solution: 'Nähe der Türkei und gleiches Sicherheitsrecht',
      explanation: 'Das Argument der Gleichbehandlung machte den Vorschlag öffentlich schwer abweisbar. Die US-Regierung sagte den Abzug vertraulich zu.',
    }),
    'briefe',
  ],
  [
    'u2-foto',
    'US-Aufklärungsflugzeuge vom Typ U-2 fotografierten Mitte Oktober 1962 Baustellen auf Kuba. Die Bilder gingen an den Präsidenten.',
    source({
      mode: 'image',
      question: 'Untersuche das Aufklärungsfoto aus Kuba vom 14. Oktober 1962: Welche Schlussfolgerung stützt jede markierte Stelle?',
      source: original('US-Luftaufklärung', 'Raketenstellung bei San Cristóbal, Kuba', 1962, 'U-2-Aufnahme, Werk der US-Regierung'),
      context: 'Aufklärungsfoto mit englischen Beschriftungen der Auswerter',
      image: {
        src: '/history/ge-os12-u2-san-cristobal.jpg',
        alt: 'Schwarzweiß-Luftbild eines Geländes mit beschrifteten Anhängern, Geräten und Zelten.',
        attribution: 'US-Regierung (U-2-Aufklärung), gemeinfrei, via Wikimedia Commons',
        width: 960,
        height: 816,
      },
      points: [
        { x: 20, y: 11, meaning: 'Der Befund gilt für diesen Tag und kann rasch veralten' },
        { x: 27, y: 74, meaning: 'Die Flugkörper selbst sind offenbar schon auf der Insel' },
        { x: 80, y: 64, meaning: 'Hier soll Personal länger leben und arbeiten' },
        { x: 35, y: 52, meaning: 'Vorbereitet wird, die Raketen auch starten zu können' },
      ],
      distractors: ['Atomsprengköpfe sind zweifelsfrei nachgewiesen'],
      solution: 'Datum: Momentaufnahme; Anhänger: Raketen vor Ort; Zelte: Personal; Startgerät: Einsatzvorbereitung',
      explanation: 'Die Beschriftungen stammen von den Auswertern. Ein Foto zeigt Anlagen, nicht Absichten oder Sprengköpfe. Die Deutung stützte sich auf Fachleute und weitere Informationen.',
    }),
  ],
  [
    'reichweite',
    'In seiner Ansprache nannte Kennedy Ziele, die von den Raketen auf Kuba aus erreichbar waren. Er wandte sich damit an die eigene Bevölkerung.',
    map({
      mode: 'select',
      map: 'welt',
      question: 'Welche dieser Städte oder Orte nannte Kennedy 1962 als erreichbar für die Mittelstreckenraketen auf Kuba?',
      places: [
        { id: 'washington', name: 'Washington', lon: -77, lat: 39 },
        { id: 'panamakanal', name: 'Panamakanal', lon: -79.7, lat: 9.1 },
        { id: 'mexikostadt', name: 'Mexiko-Stadt', lon: -99.1, lat: 19.4 },
        { id: 'london', name: 'London', lon: 0, lat: 51.5 },
        { id: 'moskau', name: 'Moskau', lon: 37.6, lat: 55.7 },
        { id: 'buenosaires', name: 'Buenos Aires', lon: -58.4, lat: -34.6 },
      ],
      targets: ['washington', 'panamakanal', 'mexikostadt'],
      solution: 'Washington, Panamakanal, Mexiko-Stadt',
      explanation: 'Kennedy nannte auch Cape Canaveral. Für Mittelstrecken gab er mehr als 1.000 Seemeilen an.',
    }),
  ],
  [
    'reihenfolge',
    'Die Krise dauerte knapp zwei Wochen. Vieles geschah in wenigen Stunden. Heute wird sie anhand freigegebener Akten beider Seiten erforscht.',
    sort(
      'Ordne die Ereignisse der Kubakrise 1962.',
      ['U-2 fotografiert Raketenstellungen', 'Kennedys Fernsehansprache', 'Quarantäne tritt in Kraft', 'Chruschtschows langer Brief', 'Ein US-Aufklärer wird über Kuba abgeschossen', 'Moskau kündigt den Abzug an'],
      '14., 22., 24., 26., 27. und 28. Oktober 1962.',
    ),
  ],
  [
    'abschreckung',
    'Atomwaffen beider Seiten konnten einen Gegenschlag führen. Das prägte das Verhalten in Krisen.',
    cause(
      'Abschreckung im Kalten Krieg: Verbinde jede Bedingung mit ihrer Folge.',
      [
        ['Beide Seiten können nach einem Angriff noch zurückschlagen', 'Ein Erstschlag bringt keinen Sieg'],
        ['Eine Seite fühlt sich unterlegen', 'Sie versucht, mit neuen Waffen aufzuholen'],
        ['Zeit für Entscheidungen ist sehr kurz', 'Fehlwahrnehmungen werden gefährlich'],
        ['Beide erkennen das gemeinsame Risiko', 'Verabredungen zur Begrenzung werden denkbar'],
      ],
      'Abschreckung kann Krieg verhindern und zugleich Wettrüsten antreiben. Beides steckt im Ausdruck „Gleichgewicht des Schreckens“.',
    ),
  ],
  [
    'gleichgewicht',
    'Ob das „Gleichgewicht des Schreckens“ den Frieden sicherte oder nur Glück half, ist umstritten. Die Krise von 1962 dient dabei oft als Prüfstein.',
    classify(
      '„Gleichgewicht des Schreckens“: Spricht das Argument für Stabilität oder für Gefahr?',
      ['Stabilität', 'Gefahr'],
      [
        ['Keine Seite konnte hoffen, einen Atomkrieg zu gewinnen', 0],
        ['Die Führungen handelten vorsichtig, um die Eskalation zu vermeiden', 0],
        ['Ein sowjetischer U-Boot-Kommandant erwog den Einsatz eines Atomtorpedos', 1],
        ['Der Abschuss eines US-Aufklärers über Kuba verschärfte die Lage', 1],
        ['Ein Fehlalarm ließ auf einem US-Stützpunkt beinahe Abfangjäger starten', 1],
      ],
      'Dass nichts Schlimmeres geschah, beweist nicht, dass das System sicher war. Zufälle gehören zur Bilanz.',
    ),
  ],
  [
    'quarantaene',
    'Die US-Regierung erwog im Oktober 1962 mehrere Vorgehensweisen. Jede hatte Vor- und Nachteile.',
    classify(
      'Die US-Regierung erwog im Oktober 1962 gegen die Raketen auf Kuba drei Wege. Welches Risiko gehört vor allem zu welchem?',
      ['Luftangriff', 'Quarantäne', 'Verhandlung'],
      [
        ['Nicht alle Raketen werden getroffen, und Sowjets sterben', 0],
        ['Die Raketen, die schon auf Kuba sind, bleiben zunächst dort', 1],
        ['Die Gegenseite kann ohne militärischen Druck Gespräche zum Weiterbauen nutzen', 2],
        ['Zugeständnisse könnten als Schwäche erscheinen', 2],
        ['Das Anhalten sowjetischer Schiffe kann eine Konfrontation auf See auslösen', 1],
      ],
      'Die Quarantäne gewann Zeit und ließ der Gegenseite einen Ausweg. Sie beseitigte die vorhandenen Raketen nicht.',
    ),
  ],
  [
    'allison',
    'Der Politikwissenschaftler Graham Allison erklärte die Krise 1971 in „Essence of Decision“ mit drei Modellen. Er fragte, wie Entscheidungen zustande kommen.',
    match(
      'Allisons Modelle der Entscheidung (1971): Ordne jedem Modell seine Leitfrage zu.',
      [
        ['Rationaler Akteur', 'Welches Ziel verfolgt der Staat und welche Wahl passt dazu?'],
        ['Organisationsprozess', 'Welche Routinen von Behörden und Militär bestimmen das Handeln?'],
        ['Regierungspolitik', 'Wie handeln Personen mit eigenen Interessen die Entscheidung aus?'],
      ],
      'Welche Ideologie bestimmt das Handeln allein?',
      'Die Modelle schließen sich nicht aus. Sie lenken den Blick auf verschiedene Ursachen derselben Entscheidung.',
    ),
  ],
  [
    'allison-beispiele',
    'Allison zeigt an der Krise, dass nicht nur Absichten der Führung das Geschehen erklären. Dafür betrachtet er Behörden, Militär und Berater.',
    classify(
      'Graham Allison erklärt Entscheidungen in der Kubakrise als Wahl eines rationalen Akteurs, als Routine von Organisationen oder als Aushandeln in der Regierung. Welches Modell passt zum Beispiel?',
      ['Akteur', 'Organisation', 'Regierungsspiel'],
      [
        ['Kennedy wählt die Quarantäne, weil sie Ziel und Risiko am besten verbindet', 0],
        ['Sowjetische Baustellen werden nach Routine angelegt und bleiben sichtbar', 1],
        ['Militär folgt festen Plänen für einen Luftschlag', 1],
        ['Berater streiten im Kreis um den Präsidenten um den Kurs', 2],
        ['Verteidigungs- und Justizminister werben gemeinsam für die Blockade', 2],
      ],
      'Die Zuordnung ist nicht immer eindeutig: Jede Entscheidung hat mehrere Ebenen.',
    ),
  ],
  [
    'abschreckung-mc',
    'Raketen auf Kuba verkürzten die Vorwarnzeit für die USA. Die USA hatten ihrerseits mehr Atomwaffen als die Sowjetunion.',
    mc(
      'Warum konnte die Stationierung auf Kuba 1962 als Versuch der Sowjetunion verstanden werden, das Gleichgewicht zu verbessern?',
      'Kurze Distanz ersetzte zum Teil die fehlenden weitreichenden Raketen.',
      [
        'Die Sowjetunion besaß weit mehr Langstreckenraketen und wollte sie schonen.',
        'Die Raketen auf Kuba konnten weiter fliegen als sowjetische Langstreckenraketen.',
        'Die Stationierung sollte die US-Raketen in der Türkei technisch ausschalten.',
      ],
      'Hinzu kamen der Schutz Kubas nach der gescheiterten Invasion 1961 und die US-Raketen in der Türkei. Mehrere Motive sind belegt.',
    ),
  ],
  [
    'hotline',
    'Nach der Krise richteten Washington und Moskau 1963 eine direkte Fernschreibverbindung ein. Zuvor liefen Botschaften über mehrere Stationen.',
    mc(
      'Warum wurde 1963 eine direkte Verbindung zwischen Washington und Moskau vereinbart?',
      'Die langsame Übermittlung in der Krise hatte die Gefahr von Fehlern gezeigt.',
      [
        'Die Regierungen wollten Berlin-Fragen künftig ohne Verbündete entscheiden.',
        'Die Briefe der Krise waren von Unbefugten verfälscht worden.',
        'Der Teststopp-Vertrag verlangte eine laufende Kontrolle der Atomwaffen.',
      ],
      'Der lange Brief Chruschtschows brauchte Stunden bis zur Entschlüsselung. Direkte Verbindung ersetzt aber keine Verständigung in der Sache.',
    ),
  ],
  [
    'begriffe',
    'In der Kubakrise und der Rüstungspolitik begegnen Begriffe, die unterschiedliche Stufen von Druck bezeichnen. Manche stammen aus der Militärsprache, andere aus der Diplomatie.',
    match(
      'Kalter Krieg: Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Quarantäne', 'Kontrolle von Schiffen mit Angriffswaffen auf dem Weg nach Kuba'],
        ['Ultimatum', 'Forderung mit Frist und angedrohter Folge'],
        ['Zweitschlagfähigkeit', 'Nach einem Angriff noch zurückschlagen können'],
        ['Entspannung', 'Abbau von Spannungen durch Gespräche und Verträge'],
      ],
      'Friedensvertrag, der alle Waffen verbietet',
      'Nach 1962 folgten erste Schritte der Entspannung, etwa der Teststopp-Vertrag von 1963.',
    ),
  ],
  [
    'kompromiss',
    'Am 28. Oktober 1962 erklärte Moskau den Abzug der Raketen. Zum Ergebnis gehörten öffentliche und vertrauliche Zusagen.',
    classify(
      'Ergebnis der Kubakrise: Wurde die Zusage öffentlich oder vertraulich gegeben?',
      ['öffentlich', 'vertraulich'],
      [
        ['Die Sowjetunion zieht die Raketen aus Kuba ab', 0],
        ['Die USA heben die Quarantäne auf', 0],
        ['Die USA sagen zu, Kuba nicht anzugreifen', 0],
        ['Die US-Raketen werden aus der Türkei abgezogen', 1],
      ],
      'Kennedy konnte so öffentlich Standfestigkeit zeigen. Die vertrauliche Zusage wurde erst viel später bekannt.',
    ),
  ],
])

export const GESCHICHTE_OS_LK12_LB1B_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk12-lb1-medien': MEDIEN,
  'ge-lk12-lb1-alltag': ALLTAG,
  'ge-lk12-lb1-recht': RECHT,
  'ge-lk12-lb1-fallstudie-2': FALL2,
  'ge-lk12-lb1-urteil': URTEIL,
  'ge-lk12-lb1-regional': REGIONAL,
  'ge-lk12-lb1-vergleich': VERGLEICH,
  'ge-lk12-lb1-theorie': THEORIE,
}
