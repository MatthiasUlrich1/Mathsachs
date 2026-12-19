/**
 * Biologie-Ergänzungspool, Gruppe Qp (Katalog: docs/lehrplan-mapping/biologie-ergaenzung-katalog.md):
 * Qualifikationsphase Gymnasium Sachsen-Anhalt (gA und eA), 16 Themen.
 * Einträge: { id: 'bio-erg-<slug>', title, level, generate }; dedupeKey je Aufgabe 'bio:erg:<slug>:<fakt>'
 * (Teil nach `~` im Schlüssel entfällt für die Fakt-Gruppe `contentIds`, siehe `bank`).
 * Freigegeben am 19.12.2026 (BIOLOGIE_ERG_RELEASED_IDS).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bilder: nur vorhandene Dateien aus public/anatomy (Quellen in ATTRIBUTION.md).
 */
import type { Rng } from '../lib/rng'
import { bioFw } from './biologieHelpers'
import { bank, gen, type Gen } from './biologieGk12NeuErgA'
import { NEURON_ASSET_LK } from './biologieLk12NeuErgB'
import { HORSE_SKULL_TEETH_ASSET, LION_TEETH_ASSET, PIG_SKULL_TEETH_ASSET, type AnatomyAsset } from './anatomyAssets'
import { cdSamplesFromFunction } from './curveDrawTaskHelpers'
import { foodWebTask, type FoodWebTaskInput } from './foodWebTaskHelpers'
import { microscopeTask, type MicroscopeTaskInput } from './microscopeTaskHelpers'
import { stopwatchTask, type StopwatchTaskInput } from './measureTaskHelpers'
import type { Task } from './types'
import type { BiologieErgTopic } from './biologieErgaenzung'

const OLD = 'bio:gk12:qp:'
const NEW = 'bio:erg:'

const rekey =
  (g: Gen): Gen =>
  (rng: Rng) => {
    const t = g(rng)
    return {
      ...t,
      dedupeKey: t.dedupeKey?.replace(OLD, NEW),
      contentIds: t.contentIds?.map((c) => c.replace(OLD, NEW)),
    }
  }

/** Werkzeugkasten je Thema (Schlüssel `bio:erg:<slug>:<fakt>`), ergänzt um Stoppuhr, Mikroskop, Nahrungsnetz, Bild. */
function ebank(slug: string, quelle: string, url: string) {
  const b = bank(slug, quelle, url, 'qp')
  const wrapped = Object.fromEntries(
    Object.entries(b).map(([k, f]) => [k, (...a: unknown[]) => rekey((f as (...x: unknown[]) => Gen)(...a))]),
  ) as unknown as typeof b
  const id = (k: string) => `${NEW}${slug}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  return {
    ...wrapped,
    stopRead:
      (k: string, w: string, input: Omit<StopwatchTaskInput, 'mode' | 'dedupeKey'>): Gen =>
      () => ({ ...stopwatchTask({ ...input, mode: 'read', dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }) as Task,
    micro:
      (k: string, w: string, input: Omit<MicroscopeTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...microscopeTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }) as Task,
    web:
      (k: string, w: string, input: Omit<FoodWebTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...foodWebTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }) as Task,
  }
}

const W = 'https://de.wikipedia.org/wiki/'


// ═══ 1. Experimentelle Methode (QP gA) ═══════════════════════════════════════

const em = ebank('qp-experimentelle-methode', 'Wikipedia: Hypothese', `${W}Hypothese`)

const EXPERIMENTELLE_METHODE = gen(
  em.classify(
    'variablen-katalase',
    'Ein Schüler untersucht, wie die Temperatur die Spaltung von Wasserstoffperoxid durch Katalase aus Kartoffelsaft beeinflusst. Er misst nach 2 Minuten das Volumen des gebildeten Sauerstoffs. Ordne jede Größe der richtigen Rolle im Versuch zu.',
    ['Unabhängige Variable', 'Abhängige Variable', 'Konstanter Parameter'],
    [
      ['Temperatur des Ansatzes', 0],
      ['Volumen des gebildeten Sauerstoffs nach 2 Minuten', 1],
      ['Menge des Kartoffelsafts je Ansatz', 2],
      ['Konzentration der Wasserstoffperoxid-Lösung', 2],
      ['pH-Wert der verwendeten Pufferlösung', 2],
    ],
    'Die unabhängige Variable stellt man gezielt ein, die abhängige misst man als Folge. Alles andere muss in jedem Ansatz gleich sein, damit Unterschiede nur auf die veränderte Größe zurückgehen.',
    'Ein Experiment prüft immer nur den Einfluss eines einzelnen Faktors. Damit das gelingt, hält man alle übrigen Bedingungen von Ansatz zu Ansatz gleich.',
  ),
  em.classify(
    'variablen-amylase',
    'In einem Versuch mit Speichelamylase wird der pH-Wert variiert. Gemessen wird die Zeit, bis eine Stärkelösung mit Iod-Kaliumiodid-Lösung keine Blaufärbung mehr zeigt. Ordne zu.',
    ['Unabhängige Variable', 'Abhängige Variable', 'Konstanter Parameter'],
    [
      ['pH-Wert der Lösung', 0],
      ['Zeit bis zum Verschwinden der Blaufärbung', 1],
      ['Temperatur im Wasserbad', 2],
      ['Volumen der Stärkelösung', 2],
      ['Menge des zugegebenen Speichels', 2],
    ],
    'Die Entfärbungszeit ändert sich als Folge des pH-Werts und ist daher die abhängige Variable. Temperatur, Volumina und Enzymmenge bleiben in allen Ansätzen gleich.',
    'Die Aktivität eines Enzyms lässt sich indirekt über das Verschwinden des Substrats oder die Bildung des Produkts messen. Eine Zeitmessung ist dafür ein häufig genutztes Verfahren.',
  ),
  em.classify(
    'ansatz-zuordnung',
    'Ein Versuch soll zeigen, dass die Stärkespaltung im Speichel von einem intakten Enzym abhängt. Entscheide für jeden Ansatz, ob er Testansatz oder Kontrollansatz ist.',
    ['Testansatz', 'Kontrollansatz'],
    [
      ['Stärkelösung mit frischem Speichel bei 37 °C', 0],
      ['Stärkelösung mit zuvor aufgekochtem Speichel bei 37 °C', 1],
      ['Stärkelösung mit Wasser statt Speichel bei 37 °C', 1],
      ['Stärkelösung mit verdünntem Speichel bei 37 °C', 0],
    ],
    'Ein Kontrollansatz unterscheidet sich vom Testansatz allein in dem Faktor, dessen Wirkung geprüft wird. Hier ist es das aktive Enzym, im Kontrollansatz fehlt es oder ist zerstört.',
    'Ohne Kontrollansatz ließe sich nicht ausschließen, dass die Stärke von selbst oder durch andere Stoffe verschwindet. Kontrollen machen Schlussfolgerungen erst belastbar.',
  ),
  em.mc(
    'hypothese',
    'Welche Aussage ist eine überprüfbare Hypothese im Wenn-dann-Format?',
    'Wenn die Temperatur im Ansatz von 20 °C auf 37 °C steigt, dann wird die Stärke schneller abgebaut.',
    [
      'Amylase ist ein Enzym im Speichel, das Stärke in kleinere Zuckerbausteine zerlegt.',
      'Ich möchte herausfinden, wie die Temperatur den Abbau von Stärke im Reagenzglas beeinflusst.',
      'Hoffentlich läuft der Versuch bei höherer Temperatur besser als beim letzten Mal.',
    ],
    'Eine Hypothese ist eine begründete Vermutung, die sich durch Messung bestätigen oder widerlegen lässt. Sie verknüpft eine veränderte Bedingung mit einer erwarteten Wirkung.',
    'Aus der Fragestellung wird eine Hypothese abgeleitet, aus der Hypothese ein Versuchsplan. Die Messergebnisse zeigen dann, ob die Hypothese gestützt wird.',
  ),
  em.sort(
    'protokoll',
    'Bringe die Teile eines Versuchsprotokolls in die sinnvolle Reihenfolge.',
    [
      'Fragestellung formulieren',
      'Hypothese aufstellen',
      'Material und Versuchsaufbau beschreiben',
      'Durchführung und Messwerte festhalten',
      'Messwerte auswerten und darstellen',
      'Hypothese bestätigen oder verwerfen',
    ],
    'Ein Protokoll folgt dem Weg der Erkenntnis: Zuerst steht die Frage, am Ende die Antwort. Die Auswertung kommt erst nach den Messungen.',
    'Ein vollständiges Protokoll erlaubt es anderen, den Versuch genauso zu wiederholen. Darauf beruht die Überprüfbarkeit naturwissenschaftlicher Aussagen.',
  ),
  em.cause(
    'kontrolle-wirkung',
    'Wozu dienen die Maßnahmen bei der Versuchsplanung? Ordne jeder Maßnahme ihre Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Der Kontrollansatz enthält aufgekochte Enzymlösung', 'Es zeigt sich, dass die Spaltung vom intakten Enzym abhängt'],
      ['Alle Ansätze erhalten dieselbe Stärkemenge', 'Unterschiede gehen auf die variierte Temperatur zurück'],
      ['Jede Temperatur wird dreimal gemessen', 'Zufällige Messfehler lassen sich erkennen und mitteln'],
    ],
    ['Die Hypothese gilt damit als bewiesen'],
    'Jede Maßnahme verringert eine bestimmte Fehlerquelle. Eine einzelne Messreihe kann eine Hypothese stützen, aber nicht endgültig beweisen.',
    'Die Planung eines Versuchs entscheidet über die Aussagekraft der Ergebnisse. Fehler lassen sich im Nachhinein kaum noch ausgleichen.',
    { left: 'Maßnahme', right: 'Wirkung' },
  ),
  em.multi(
    'kontrollansatz',
    'Welche Aussagen zum Kontrollansatz sind richtig? Wähle alle richtigen aus.',
    [
      'Er unterscheidet sich vom Testansatz allein in dem Faktor, dessen Wirkung geprüft wird.',
      'Mit ihm lässt sich zeigen, was ohne die untersuchte Behandlung geschieht.',
      'Er hilft auszuschließen, dass ein Reagenz selbst das Ergebnis verursacht.',
    ],
    [
      'Er wird bei anderen Temperaturen und Mengen angesetzt als der Testansatz.',
      'Er ist überflüssig, sobald jeder Ansatz dreimal wiederholt wird.',
      'Er wird erst nach der Auswertung der Testansätze durchgeführt.',
    ],
    'Wiederholungen verringern den Einfluss des Zufalls, ersetzen aber keine Kontrolle. Beide Maßnahmen beantworten unterschiedliche Fragen.',
    'Neben der Negativkontrolle gibt es auch die Positivkontrolle, bei der ein bekanntes Ergebnis erwartet wird. Sie zeigt, dass der Versuchsaufbau grundsätzlich funktioniert.',
  ),
  em.curve(
    'temperaturkurve',
    'Enzyme sind Proteine, deren Raumstruktur von der Temperatur abhängt. Die Reaktionsgeschwindigkeit hängt deshalb von zwei gegenläufigen Einflüssen ab.',
    {
      question:
        'Die Aktivität eines Verdauungsenzyms wurde bei Temperaturen von 0 bis 70 °C gemessen (relative Aktivität, Maximum = 100 %). In dieser Aufgabe liegt das Optimum bei 40 °C. Zeichne die Aktivität in Abhängigkeit von der Temperatur.',
      xAxis: { min: 0, max: 70, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Relative Aktivität in %' },
      sample: cdSamplesFromFunction((t) => (t <= 40 ? 100 * Math.exp(-(((40 - t) / 22) ** 2)) : 100 * Math.exp(-(((t - 40) / 8) ** 2))), 0, 70, 71),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 40, tol: 6 },
        { type: 'monotonic', dir: 'increasing', from: 5, to: 36 },
        { type: 'monotonic', dir: 'decreasing', from: 44, to: 66 },
      ],
      solution: 'Anstieg bis zum Optimum bei etwa 40 °C, danach steiler Abfall bis nahe null.',
      explanation: 'Mit der Temperatur nimmt zunächst die Teilchenbewegung zu und damit die Reaktionsgeschwindigkeit. Oberhalb des Optimums wird das Enzymprotein denaturiert und verliert seine Aktivität.',
    },
  ),
  em.curve(
    'ph-kurve',
    'Auch der pH-Wert beeinflusst die Ladung der Aminosäurereste im Enzym und damit dessen Raumstruktur. Jedes Enzym hat deshalb einen Bereich, in dem es am besten arbeitet.',
    {
      question:
        'Eine Amylase hat in dieser Aufgabe ihr Optimum bei pH 7. Zeichne die relative Aktivität der Amylase für pH-Werte von 2 bis 12 (Maximum = 100 %).',
      xAxis: { min: 2, max: 12, step: 2, label: 'pH-Wert' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Relative Aktivität in %' },
      sample: cdSamplesFromFunction((x) => 100 * Math.exp(-(((x - 7) / 2.2) ** 2)), 2, 12, 51),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 7, tol: 1 },
        { type: 'monotonic', dir: 'increasing', from: 3, to: 6.5 },
        { type: 'monotonic', dir: 'decreasing', from: 7.5, to: 11 },
      ],
      solution: 'Glockenförmige Kurve mit dem Maximum bei pH 7; zu saurem und zu basischem Milieu hin sinkt die Aktivität.',
      explanation: 'Weicht der pH-Wert vom Optimum ab, verändern sich die Ladungen im aktiven Zentrum, und das Substrat wird schlechter gebunden.',
    },
  ),
  em.calc(
    'mittelwert',
    'In vier Parallelansätzen wurde bei 30 °C das Volumen des gebildeten Gases nach 5 Minuten gemessen: 12 mL, 14 mL, 13 mL und 17 mL. Berechne den Mittelwert.',
    14,
    'mL',
    '(12 + 14 + 13 + 17) mL : 4 = 14 mL',
    'Man addiert alle Messwerte und teilt durch die Zahl der Messungen.',
    'Parallelansätze liefern wegen kleiner Ungenauigkeiten nie exakt dieselben Werte. Der Mittelwert dämpft solche zufälligen Abweichungen.',
  ),
  em.calc(
    'reaktionsrate',
    'In einem Enzymversuch entstehen in 4 Minuten 18 mL Sauerstoff. Wie groß ist die Reaktionsrate in mL pro Minute?',
    4.5,
    'mL/min',
    '18 mL : 4 min = 4,5 mL/min',
    'Die Reaktionsrate ist die Menge des Produkts, geteilt durch die Zeit.',
    'Die Rate ist ein Maß für die Enzymaktivität und lässt sich zwischen verschiedenen Ansätzen vergleichen. Voraussetzung ist, dass die Zeitspanne in allen Ansätzen gleich gewählt wird.',
  ),
  em.calc(
    'relative-aktivitaet',
    'Bei 40 °C beträgt die Reaktionsrate eines Enzyms 12 mL/min (Maximalwert in dieser Aufgabe), bei 25 °C sind es 3 mL/min. Wie hoch ist die relative Aktivität bei 25 °C in Prozent des Maximums?',
    25,
    '%',
    '3 : 12 · 100 % = 25 %',
    'Man setzt den gemessenen Wert ins Verhältnis zum Maximalwert und gibt das Ergebnis in Prozent an.',
    'Relative Angaben erleichtern den Vergleich verschiedener Versuchsreihen. Dabei wird der höchste Wert gleich 100 % gesetzt.',
  ),
  em.multi(
    'reproduzierbarkeit',
    'Welche Maßnahmen verbessern die Reproduzierbarkeit eines Enzymversuchs? Wähle alle zutreffenden aus.',
    [
      'Jeden Ansatz mehrfach durchführen und den Mittelwert bilden',
      'Volumina mit Pipetten statt nach Augenmaß abmessen',
      'Die Temperatur mit einem Wasserbad konstant halten',
    ],
    [
      'Aus den Messreihen nur den günstigsten Wert protokollieren',
      'Für jeden Ansatz eine andere Enzymcharge verwenden',
      'Die Versuchsdauer von Ansatz zu Ansatz frei wählen',
    ],
    'Wer nur passende Werte auswählt oder die Bedingungen ändert, verfälscht die Aussage. Messdaten müssen vollständig und unter gleichen Bedingungen erhoben werden.',
    'Messfehler lassen sich nicht vermeiden, aber abschätzen und verringern. Dazu gehört, die Streuung der Messwerte offen anzugeben.',
  ),
  em.match(
    'begriffe',
    'Ordne den Begriffen aus der Versuchsplanung ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Hypothese', 'Unabhängige Variable', 'Abhängige Variable', 'Reproduzierbarkeit'],
    [
      'Begründete Vermutung, die sich durch einen Versuch prüfen lässt',
      'Größe, die der Experimentator gezielt verändert',
      'Größe, die gemessen wird und sich als Folge ändert',
      'Wiederholung des Versuchs mit gleichem Ergebnis',
    ],
    'Größe, die in allen Ansätzen gleich gehalten wird',
    'Die Variablen eines Experiments stehen in einer Ursache-Wirkungs-Beziehung zueinander. Die Hypothese sagt voraus, wie sie zusammenhängen.',
    'Die Größe, die konstant bleibt, nennt man konstanten Parameter. Sie darf das Ergebnis nicht beeinflussen.',
  ),
  em.text(
    'reproduzierbarkeit-begriff',
    'Wie nennt man die Eigenschaft eines Versuchs, bei Wiederholung unter gleichen Bedingungen dasselbe Ergebnis zu liefern?',
    ['Reproduzierbarkeit', 'Wiederholbarkeit', 'reproduzierbar'],
    'Reproduzierbarkeit',
    'Nur wenn ein Ergebnis wiederholt gefunden wird, gilt es als verlässlich.',
    'Reproduzierbare Ergebnisse sind die Grundlage von naturwissenschaftlichem Wissen. Einzelne Zufallsbefunde gelten dagegen nicht als gesichert.',
  ),
  em.classify(
    'fehlerart',
    'Ordne die Fehlerquellen der passenden Fehlerart zu.',
    ['Systematischer Fehler', 'Zufälliger Fehler'],
    [
      ['Das Thermometer zeigt in allen Messungen 2 °C zu wenig an', 0],
      ['Beim Ablesen der Stoppuhr schwankt die Reaktionszeit von Messung zu Messung', 1],
      ['Eine Pipette gibt in jedem Ansatz zu viel Flüssigkeit ab', 0],
      ['Der Flüssigkeitsstand im Messzylinder wird mal zu hoch, mal zu tief abgelesen', 1],
    ],
    'Systematische Fehler verschieben alle Messwerte in dieselbe Richtung. Zufällige Fehler streuen um den wahren Wert und lassen sich durch Wiederholungen mitteln.',
    'Systematische Fehler fallen oft erst beim Vergleich mit einem zweiten Messverfahren auf. Deshalb prüft man Geräte vor dem Versuch.',
  ),
)

// ═══ 2. Mutation, Mutagene, Genmutation (QP gA) ══════════════════════════════

const mg = ebank('qp-mutation-genmutation', 'Wikipedia: Mutation', `${W}Mutation`)

const MUTATION_GENMUTATION = gen(
  mg.seq(
    'missense',
    'Ändert sich eine Base in einem Gen, kann das Codon für eine andere Aminosäure codieren. Ob das geschieht, zeigt der Vergleich mit der Codetabelle.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die veränderte Base an und bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGAAACCCGGGUUUUAG',
      mutation: { kind: 'substitution', position: 7, to: 'U' },
      solution: 'Substitution an Base 8, Missense (Pro wird zu Leu)',
      explanation: 'Aus CCC wird CUC. CCC codiert für Prolin, CUC für Leucin, die Aminosäure im Protein ist also ausgetauscht.',
    },
  ),
  mg.seq(
    'stumm',
    'Der genetische Code ist redundant: Mehrere Codons können dieselbe Aminosäure festlegen. Daher bleibt manche Veränderung im Protein unbemerkt.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGGAUCUUGCCAAAUGA',
      mutation: { kind: 'substitution', position: 8, to: 'C' },
      ask: ['type', 'effect'],
      solution: 'Substitution, stumm (Leu bleibt Leu)',
      explanation: 'Aus CUU wird CUC. Beide Codons stehen für Leucin, das Protein bleibt unverändert.',
    },
  ),
  mg.seq(
    'nonsense',
    'Ein Stoppcodon beendet die Translation. Entsteht es mitten im Gen, bricht die Proteinsynthese vorzeitig ab.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die veränderte Base an und bestimme die Folge für das Protein.',
      mode: 'mutate',
      sequence: 'AUGCUGAAGCAGGGAUUU',
      mutation: { kind: 'substitution', position: 9, to: 'U' },
      ask: ['position', 'effect'],
      solution: 'Substitution an Base 10, Nonsense (CAG wird zum Stoppcodon UAG)',
      explanation: 'Aus CAG für Glutamin wird UAG. Das Ribosom bricht an dieser Stelle ab, das Protein bleibt verkürzt.',
    },
  ),
  mg.seq(
    'rasterschub',
    'Die Ribosomen lesen die mRNA in Dreierschritten. Wird die Zahl der Basen nicht durch drei teilbar verändert, ändern sich alle nachfolgenden Codons.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGUUCAAGGGAUGGCAU',
      mutation: { kind: 'insertion', position: 6, bases: 'C' },
      ask: ['type', 'effect'],
      solution: 'Insertion von 1 Base, Leserasterverschiebung',
      explanation: 'Das zusätzliche C verschiebt das Leseraster um eine Base. Ab dieser Stelle codieren alle Tripletts für andere Aminosäuren.',
    },
  ),
  mg.classify(
    'mutagen-art',
    'Ordne die Mutagene dem passenden Typ zu.',
    ['Physikalisches Mutagen', 'Chemisches Mutagen'],
    [
      ['UV-Strahlung der Sonne', 0],
      ['Röntgenstrahlung', 0],
      ['Benzo[a]pyren aus Tabakrauch', 1],
      ['Aflatoxin aus verschimmelten Nüssen', 1],
      ['Radioaktive Strahlung', 0],
      ['Salpetrige Säure', 1],
    ],
    'Physikalische Mutagene verändern die DNA durch Energie, chemische Mutagene durch Reaktion mit den Basen. Beide erhöhen die Zahl der Fehler im Erbgut.',
    'Auch ohne Mutagene entstehen spontan Fehler, etwa beim Kopieren der DNA. Mutagene steigern diese Rate deutlich.',
  ),
  mg.classify(
    'mutationsart',
    'Ein DNA-Abschnitt lautet GAATTCGGA. Ordne die veränderten Abschnitte der passenden Genmutation zu.',
    ['Substitution', 'Insertion', 'Deletion'],
    [
      ['GAGTTCGGA', 0],
      ['GAATTCCGGA', 1],
      ['GAATCGGA', 2],
      ['GAATTCGGCA', 1],
      ['GAAATCGGA', 0],
      ['GATTCGGA', 2],
    ],
    'Bei der Substitution wird eine Base durch eine andere ersetzt, die Länge bleibt gleich. Bei Insertion kommt eine Base dazu, bei Deletion fällt eine weg.',
    'Alle drei Formen sind Punktmutationen. Ihre Folgen für das Protein hängen davon ab, ob das Leseraster erhalten bleibt.',
  ),
  mg.match(
    'folgen',
    'Welche Folge hat die jeweilige Genmutation für das Protein? Ordne zu. Eine Folge passt zu keiner Mutationsart.',
    ['Stumme Mutation', 'Missense-Mutation', 'Nonsense-Mutation', 'Rasterschubmutation'],
    [
      'Die Aminosäuresequenz bleibt unverändert',
      'Eine Aminosäure wird gegen eine andere ausgetauscht',
      'Die Translation endet vorzeitig',
      'Alle Aminosäuren hinter der Stelle ändern sich',
    ],
    'Ein ganzes Chromosom geht verloren',
    'Entscheidend ist, was das veränderte Codon codiert und ob das Leseraster erhalten bleibt. Eine Rasterschubmutation wirkt meist schwerer als ein einfacher Austausch.',
    'Mutationen können im selben Gen sehr verschiedene Folgen haben. Sie reichen von völlig unbemerkt bis zum Funktionsverlust des Proteins.',
  ),
  mg.cause(
    'mutagen-folge',
    'Wie schädigen Mutagene und gestörte Reparatur das Erbgut? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['UV-Strahlung trifft die Haut', 'Benachbarte Thyminbasen verknüpfen sich zu Dimeren'],
      ['Röntgenstrahlung durchdringt Zellen', 'Es entstehen Brüche in der DNA'],
      ['Das Reparaturenzym für UV-Schäden fehlt', 'Schäden bleiben bestehen, das Hautkrebsrisiko steigt'],
    ],
    ['Die Aminosäuren der Proteine werden unmittelbar umgebaut'],
    'Die DNA wird direkt am Molekül geschädigt. Zellen besitzen Reparatursysteme, die solche Schäden meist beheben, bevor sie zur Mutation werden.',
    'Die Erbkrankheit Xeroderma pigmentosum beruht auf einem Defekt der Reparatur. Betroffene müssen Sonnenlicht konsequent meiden.',
    { left: 'Ursache', right: 'Folge' },
  ),
  mg.mc(
    'keimbahn',
    'Unter welcher Bedingung wird eine neu entstandene Mutation an Nachkommen vererbt?',
    'Sie tritt in einer Keimzelle auf und wird mit dieser an ein Kind weitergegeben.',
    [
      'Sie tritt in einer Hautzelle auf, die sich später durch Mitose weiter teilt.',
      'Sie wird durch UV-Strahlung ausgelöst, weil Strahlung das Erbgut immer vererbbar verändert.',
      'Sie betrifft ein Protein, das in vielen Körperzellen gleichzeitig verändert vorliegt.',
    ],
    'Nur Veränderungen in Keimzellen oder deren Vorläufern gelangen in die nächste Generation. Mutationen in Körperzellen betreffen nur das Individuum.',
    'Somatische Mutationen können trotzdem folgenreich sein, etwa wenn sie Krebs auslösen. Sie sterben aber mit dem Träger.',
  ),
  mg.multi(
    'bedeutung',
    'Welche Aussagen zur Bedeutung von Mutationen sind richtig? Wähle alle richtigen aus.',
    [
      'Mutationen sind die Quelle neuer Allele und liefern Rohmaterial für die Selektion.',
      'Viele Mutationen haben keinen Einfluss auf den Phänotyp.',
      'Dieselbe Mutation kann in einer anderen Umwelt vorteilhaft statt nachteilig sein.',
    ],
    [
      'Alle Mutationen verringern die Überlebenschance ihres Trägers.',
      'Mutationen entstehen gezielt dann, wenn eine Anpassung nötig wird.',
      'Spontane Fehler beim Kopieren der DNA gibt es nicht, nur Strahlung löst Mutationen aus.',
    ],
    'Mutationen entstehen ungerichtet und unabhängig vom Nutzen für den Organismus. Ob sie sich ausbreiten, entscheidet erst die Selektion.',
    'Ohne Mutationen gäbe es keine erbliche Variation und damit keine Evolution. Zugleich sind sie die Ursache vieler Erbkrankheiten.',
  ),
  mg.calc(
    'mutationsrate',
    'In dieser Aufgabe tritt bei der Replikation im Mittel eine Fehlerrate von 1 Mutation je 100 Millionen Basenpaare auf. Ein Genom hat 3 Milliarden Basenpaare. Wie viele neue Mutationen entstehen im Mittel pro Replikation?',
    30,
    'Mutationen',
    '3 · 10⁹ : 10⁸ = 30',
    'Man teilt die Zahl der Basenpaare durch die Zahl der Basenpaare, die im Mittel auf eine Mutation kommen.',
    'Selbst bei sehr niedriger Fehlerrate entstehen in einem großen Genom einzelne Veränderungen. Die meisten liegen in nicht codierenden Bereichen oder wirken sich nicht aus.',
  ),
  mg.calc(
    'moeglichkeiten',
    'In einem Codon kann jede der drei Basen durch jede der drei anderen Basen ersetzt werden. Wie viele verschiedene Einzelbasen-Substitutionen sind pro Codon möglich?',
    9,
    'Substitutionen',
    '3 Positionen · 3 mögliche andere Basen = 9',
    'Man multipliziert die Zahl der Positionen mit der Zahl der Ersatzmöglichkeiten je Position.',
    'Weil viele dieser Austausche dieselbe Aminosäure ergeben, sind nicht alle Substitutionen für das Protein folgenreich. Besonders oft ist die dritte Base eines Codons austauschbar.',
  ),
  mg.calc(
    'nonsense-laenge',
    'Ein Gen codiert für ein Protein aus 250 Aminosäuren. Durch eine Nonsense-Mutation entsteht im Codon 100 ein Stoppcodon. Aus wie vielen Aminosäuren besteht das entstehende Peptid?',
    99,
    'Aminosäuren',
    'Codon 100 ist Stopp, also werden die Codons 1 bis 99 übersetzt',
    'Das Stoppcodon codiert keine Aminosäure, die Translation endet davor.',
    'Verkürzte Proteine sind meist funktionslos. Ihre mRNA wird von der Zelle häufig sogar früh abgebaut.',
  ),
  mg.pedigree(
    'pku',
    'Ein Stammbaum zeigt, bei wem ein Merkmal auftritt und welche Eltern es weitergeben. Gesunde Eltern mit einem betroffenen Kind sind ein wichtiger Hinweis auf den Erbgang.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Phenylketonurie (Stoffwechselkrankheit durch ein verändertes Enzymgen). II-3 hat keine Anlage für die Krankheit. Bestimme den Erbgang und markiere die entscheidenden Personen.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false, homozygous: true },
        { id: 'III-1', sex: 'm', affected: false, father: 'II-2', mother: 'II-3' },
      ],
      inheritance: 'ar',
      ask: ['mode'],
      reason: true,
      trait: 'Phenylketonurie',
      solution: 'autosomal-rezessiv',
      explanation: 'Die betroffene Tochter II-1 hat gesunde Eltern. Daher ist das Merkmal rezessiv, und weil ihr Vater gesund ist, liegt es nicht auf dem X-Chromosom.',
    },
  ),
  mg.sort(
    'uv-krebs',
    'Bringe die Schritte von der UV-Bestrahlung einer Hautzelle bis zur Tumorbildung in die richtige Reihenfolge.',
    [
      'UV-Strahlung trifft eine Hautzelle',
      'Benachbarte Thyminbasen der DNA verknüpfen sich zu einem Dimer',
      'Der Schaden wird nicht oder fehlerhaft repariert',
      'Bei der Replikation wird eine falsche Base eingebaut',
      'Ein Gen der Zellteilungskontrolle ist verändert',
      'Die Zelle teilt sich unkontrolliert und bildet einen Tumor',
    ],
    'Aus dem Schaden an der DNA wird erst durch die fehlerhafte Replikation eine bleibende Mutation. Erst eine Mutation in Kontrollgenen kann zur Tumorbildung beitragen.',
    'Meist sind mehrere Mutationen in verschiedenen Genen nötig, bis eine Zelle zur Krebszelle wird. Darum steigt das Risiko mit dem Alter.',
  ),
  mg.text(
    'mutagene-begriff',
    'Wie nennt man Strahlen oder Stoffe, die die Mutationsrate erhöhen? Gib den Fachbegriff im Plural ein.',
    ['Mutagene', 'Mutagen'],
    'Mutagene',
    'Solche Faktoren heißen Mutagene; sie verändern das Erbgut oder stören seine Reparatur.',
    'Viele dieser Stoffe und Strahlen sind zugleich krebserregend, weil Krebs häufig durch Mutationen in Körperzellen entsteht. Schutzmaßnahmen wie Sonnencreme verringern die Belastung.',
  ),
)

// ═══ 3. Nachweis von Proteinen (QP gA) ═══════════════════════════════════════

const pn = ebank('qp-proteinnachweis', 'Wikipedia: Biuretreaktion', `${W}Biuretreaktion`)

const PROTEINNACHWEIS = gen(
  pn.sort(
    'ablauf',
    'Bringe die Arbeitsschritte der Biuret-Reaktion in eine sinnvolle Reihenfolge.',
    [
      'Etwa 2 mL der Probelösung in ein Reagenzglas geben',
      'Die gleiche Menge verdünnte Natronlauge zugeben',
      'Wenige Tropfen verdünnte Kupfer(II)-sulfat-Lösung zugeben',
      'Vorsichtig schütteln und die Farbe beobachten',
      'Die Farbe mit den Kontrollansätzen vergleichen',
    ],
    'Das Reagenz wird erst in der Probe selbst aus Natronlauge und Kupfersulfat zusammengesetzt. Erst der Vergleich mit den Kontrollen erlaubt die Aussage über die Probe.',
    'Natronlauge ist ätzend, daher trägt man beim Experimentieren eine Schutzbrille. Verdünnte Lösungen mindern die Gefahr, ersetzen aber nicht die Vorsicht.',
  ),
  pn.classify(
    'proben',
    'Welche Proben zeigen bei der Biuret-Reaktion eine Violettfärbung, bei welchen bleibt die Lösung blau? Ordne zu.',
    ['Violettfärbung', 'Bleibt blau'],
    [
      ['Verdünnte Eiklarlösung', 0],
      ['Magermilch', 0],
      ['Gelatinelösung', 0],
      ['Traubenzuckerlösung', 1],
      ['Stärkelösung', 1],
      ['Lösung der Aminosäure Glycin', 1],
    ],
    'Die Violettfärbung zeigt Stoffe mit mehreren Peptidbindungen an. Zucker, Stärke und einzelne Aminosäuren besitzen solche Bindungen nicht.',
    'Wer nur freie Aminosäuren nachweisen will, braucht ein anderes Reagenz, zum Beispiel Ninhydrin. Das Ergebnis der Biuret-Reaktion sagt also nichts über einzelne Aminosäuren.',
  ),
  pn.cause(
    'reaktion-ursache',
    'Was zeigt das Ergebnis der Biuret-Reaktion an? Ordne jeder Probe die Beobachtung zu. Eine Beobachtung passt nicht.',
    [
      ['Die Probe enthält Proteine mit vielen Peptidbindungen', 'Die Lösung färbt sich violett'],
      ['Die Probe enthält nur freie Aminosäuren', 'Die Lösung bleibt hellblau'],
      ['Die Probe ist destilliertes Wasser', 'Die Lösung bleibt unverändert blau'],
    ],
    ['Die Lösung färbt sich leuchtend gelb'],
    'Der Kupferkomplex bildet sich nur, wenn mehrere Peptidbindungen im Molekül vorhanden sind. Destilliertes Wasser dient als Negativkontrolle und enthält gar nichts, was reagieren könnte.',
    'Die Intensität der Violettfärbung nimmt mit der Proteinmenge zu. Deshalb lässt sich die Reaktion auch mit einem Fotometer auswerten.',
    { left: 'Probe', right: 'Beobachtung' },
  ),
  pn.mc(
    'positivkontrolle',
    'Wozu dient bei der Biuret-Reaktion eine Positivkontrolle mit Eiklarlösung?',
    'Sie zeigt, dass das Reagenz Proteine tatsächlich anzeigt und der Versuch richtig funktioniert.',
    [
      'Sie zeigt, dass die untersuchte Probe selbst kein Protein enthalten kann.',
      'Sie ersetzt die Negativkontrolle mit destilliertem Wasser vollständig.',
      'Sie beschleunigt die Farbreaktion in den anderen Reagenzgläsern deutlich.',
    ],
    'Bleibt die Positivkontrolle blau, ist das Reagenz unbrauchbar oder falsch angesetzt. Dann sagt ein negatives Ergebnis der Probe nichts aus.',
    'Positiv- und Negativkontrolle beantworten verschiedene Fragen. Die eine prüft die Empfindlichkeit, die andere die Reinheit der Ansätze.',
  ),
  pn.multi(
    'fehlerquellen',
    'Welche Fehler können das Ergebnis der Biuret-Reaktion verfälschen? Wähle alle zutreffenden aus.',
    [
      'Ein Reagenzglas ist mit Eiweißresten verunreinigt.',
      'Es wird zu viel Kupfersulfat-Lösung zugegeben, sodass das Blau das Violett überdeckt.',
      'Es wird zu wenig Natronlauge zugegeben.',
    ],
    [
      'Die Proteinprobe wurde zuvor erhitzt und ist denaturiert.',
      'Das Reagenzglas stand vor dem Versuch im Dunkeln.',
      'Die Probe wird bei Zimmertemperatur untersucht.',
    ],
    'Auch denaturierte Proteine behalten ihre Peptidbindungen und reagieren daher weiter positiv. Die Reaktion hängt von der Primärstruktur ab, nicht von der Raumstruktur.',
    'Saubere Gläser und genaue Dosierung sind Grundvoraussetzungen jedes Nachweises. Schon geringe Verunreinigungen können empfindliche Reaktionen auslösen.',
  ),
  pn.calc(
    'peptidbindungen',
    'Eine Polypeptidkette besteht aus 120 Aminosäuren. Wie viele Peptidbindungen enthält sie?',
    119,
    'Peptidbindungen',
    '120 Aminosäuren − 1 = 119',
    'Jede Peptidbindung verbindet zwei benachbarte Aminosäuren, daher ist ihre Zahl um eins kleiner als die Zahl der Bausteine.',
    'Mit jeder neuen Aminosäure wächst die Kette um eine Bindung. Das Ende der Kette hat keinen weiteren Partner.',
  ),
  pn.calc(
    'verduennung',
    'Eine Eiklarlösung mit 8 g/L Protein wird in drei Schritten jeweils 1 : 1 mit Wasser verdünnt (Verdünnungsreihe). Wie hoch ist die Konzentration nach dem dritten Schritt?',
    1,
    'g/L',
    '8 → 4 → 2 → 1 g/L',
    'Bei einer 1 : 1-Verdünnung halbiert sich die Konzentration in jedem Schritt.',
    'Verdünnungsreihen helfen, die Nachweisgrenze eines Reagenzes zu bestimmen. Man sucht die niedrigste Konzentration, bei der noch eine Färbung sichtbar bleibt.',
  ),
  pn.calc(
    'massenanteil',
    'Eine Probe von 250 g Speisequark enthält in dieser Aufgabe 40 g Protein. Wie hoch ist der Massenanteil des Proteins in Prozent?',
    16,
    '%',
    '40 g : 250 g · 100 % = 16 %',
    'Man teilt die Proteinmasse durch die Gesamtmasse und multipliziert mit 100.',
    'Der Proteingehalt von Lebensmitteln wird meist in Gramm pro 100 Gramm angegeben. Er unterscheidet sich je nach Fettstufe und Herstellung.',
  ),
  pn.calc(
    'kondensation',
    'Bei der Verknüpfung zweier Aminosäuren zu einer Peptidbindung wird ein Wassermolekül abgespalten. Wie viele Wassermoleküle werden insgesamt frei, wenn sich vier Aminosäuren zu einem Tetrapeptid verbinden?',
    3,
    'Wassermoleküle',
    'Ein Tetrapeptid hat 3 Peptidbindungen, also werden 3 Wassermoleküle frei',
    'Pro gebildeter Peptidbindung entsteht ein Wassermolekül.',
    'Man nennt eine solche Reaktion Kondensation. Die Umkehrung, die Spaltung durch Wasser, heißt Hydrolyse und läuft bei der Verdauung ab.',
  ),
  pn.match(
    'nachweise',
    'Ordne jedem Nachweis den Stoff zu, den er anzeigt. Ein Stoff passt zu keinem Nachweis.',
    ['Biuret-Reaktion', 'Iod-Kaliumiodid-Lösung', 'Fehling-Probe', 'Sudan-III-Lösung'],
    ['Proteine', 'Stärke', 'Reduzierende Zucker wie Glucose', 'Fette'],
    'Mineralstoffe',
    'Jedes Reagenz reagiert mit einer bestimmten Stoffgruppe und zeigt dies durch eine Farbe an. Man wählt den Nachweis passend zur Frage.',
    'Mit mehreren Nachweisen lässt sich die Zusammensetzung eines Lebensmittels grob bestimmen. Milch enthält zum Beispiel Eiweiß, Fett und Milchzucker.',
  ),
  pn.text(
    'name',
    'Wie heißt der Nachweis, bei dem Kupfer(II)-Ionen in alkalischer Lösung eine violette Färbung mit Proteinen ergeben? Gib den Namen ein.',
    ['Biuret-Reaktion', 'Biuretreaktion', 'Biuret-Probe', 'Biuretprobe', 'Biuret-Test', 'Biuret'],
    'Biuret-Reaktion',
    'Das Reagenz wird nach der Verbindung benannt, die dieselbe Farbreaktion zeigt.',
    'Die Reaktion ist einfach und gut für den Unterricht geeignet. Sie zeigt aber nur Stoffe mit mehreren Peptidbindungen an.',
  ),
  pn.curve(
    'farbintensitaet',
    'In einem gewissen Bereich nimmt die Farbintensität des Biuret-Komplexes mit der Proteinmenge zu. Im Fotometer misst man dazu die Extinktion.',
    {
      question:
        'Für Eiweißlösungen mit 0 bis 10 g/L gilt in dieser Aufgabe: Extinktion E = 0,04 · c (c in g/L). Zeichne die Extinktion in Abhängigkeit von der Proteinkonzentration.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Protein c in g/L' },
      yAxis: { min: 0, max: 0.5, step: 0.1, label: 'Extinktion E' },
      target: { type: 'samples', points: cdSamplesFromFunction((c) => 0.04 * c, 0, 10, 21) },
      tolerance: { abs: 0.04 },
      features: [{ type: 'passesThrough', x: 0, y: 0, tolY: 0.03 }],
      solution: 'Gerade durch den Ursprung; bei 5 g/L beträgt die Extinktion 0,2, bei 10 g/L 0,4.',
      explanation: 'Die Extinktion ist proportional zur Konzentration, solange der Messbereich nicht überschritten wird. Daher kann man aus einer Eichgeraden unbekannte Konzentrationen ablesen.',
    },
  ),
  pn.sort(
    'strukturebenen',
    'Ordne die Bausteine und Strukturebenen eines Proteins nach zunehmender Komplexität, mit dem einfachsten zuerst.',
    [
      'Einzelne Aminosäure',
      'Kette aus Aminosäuren (Primärstruktur)',
      'Helix oder Faltblatt (Sekundärstruktur)',
      'Räumliche Faltung der ganzen Kette (Tertiärstruktur)',
      'Zusammenlagerung mehrerer Ketten (Quartärstruktur)',
    ],
    'Jede höhere Ebene baut auf der vorherigen auf. Die Primärstruktur legt fest, wie sich die Kette später falten kann.',
    'Wird die Raumstruktur zerstört, spricht man von Denaturierung. Die Primärstruktur und damit die Peptidbindungen bleiben dabei meist erhalten.',
  ),
  pn.cloze(
    'peptid-luecken',
    'Ergänze die Sätze zur Biuret-Reaktion.',
    'Aminosäuren sind in Proteinen durch ___ miteinander verknüpft. Das Biuret-Reagenz enthält ___-Ionen, die in alkalischer Lösung mit diesen Bindungen einen violetten Komplex bilden.',
    [['Peptidbindungen', 'Peptidbindung', 'peptidbindungen'], ['Kupfer', 'Cu2+', 'Kupfer(II)', 'Kupfer-II']],
    'Das Violett entsteht durch einen Komplex aus Kupfer und den Stickstoffatomen der Peptidbindungen. Er bildet sich nur bei mehreren Bindungen im selben Molekül.',
    'Das Reagenz wird oft in zwei Schritten zugegeben. Zuerst sorgt Natronlauge für das alkalische Milieu, dann folgt die Kupfersulfat-Lösung.',
  ),
  pn.mc(
    'biuret-name',
    'Proteine enthalten kein Biuret, trotzdem heißt der Nachweis Biuret-Reaktion. Was ist der Grund?',
    'Biuret hat wie Proteine mehrere Amid-Gruppen und färbt sich mit dem Reagenz violett.',
    [
      'Biuret ist der Name des Entdeckers, der Proteine als Erster isolierte.',
      'Biuret entsteht bei der Reaktion als Abbauprodukt der Aminosäuren.',
      'Biuret ist das Lösungsmittel, in dem das Kupfersulfat gelöst wird.',
    ],
    'Die Reaktion beruht auf dem Bau der Peptidbindung, nicht auf dem Vorkommen von Biuret im Protein. Der Name erinnert an die einfache Modellsubstanz.',
    'Viele Nachweise sind nach Modellsubstanzen oder Entdeckern benannt. Der Name sagt daher wenig über die Chemie aus.',
  ),
)

// ═══ 4. Nachweise, Chromatografie, Absorptions- und Wirkungsspektrum (QP gA) ═

const cn = ebank('qp-chromatografie-nachweise-oeko', 'Wikipedia: Chromatographie', `${W}Chromatographie`)

const absorption = (x: number): number => Math.min(100, 5 + 95 * Math.exp(-(((x - 440) / 25) ** 2)) + 60 * Math.exp(-(((x - 665) / 20) ** 2)))

const CHROMATOGRAFIE_NACHWEISE = gen(
  cn.sort(
    'bandenfolge',
    'Ein Blattextrakt wurde in dieser Aufgabe mit Papierchromatografie (Laufmittel Petrolether und Aceton) getrennt. Die gemessenen Rf-Werte stehen bei den Banden. Ordne die Banden von oben (größte Laufstrecke) nach unten.',
    [
      'Gelborange Bande, Rf = 0,95',
      'Gelbe Bande, Rf = 0,80',
      'Blaugrüne Bande, Rf = 0,65',
      'Gelbgrüne Bande, Rf = 0,45',
    ],
    'Je größer der Rf-Wert, desto weiter ist der Stoff gewandert. Ein Stoff, der sich gut im Laufmittel löst und schwach am Papier haftet, erreicht einen hohen Rf-Wert.',
    'Die Reihenfolge der Banden hängt von Trägermaterial und Laufmittel ab. Bei einer Dünnschichtchromatografie auf Kieselgel können sich Bandenlagen daher von der Papierchromatografie unterscheiden.',
  ),
  cn.match(
    'farben',
    'Ein Blattextrakt wird chromatografisch getrennt. Welche Farbe hat die Bande des jeweiligen Blattfarbstoffs? Ordne zu. Eine Farbe passt zu keinem Farbstoff.',
    ['Chlorophyll a', 'Chlorophyll b', 'β-Carotin', 'Xanthophylle'],
    ['Blaugrün', 'Gelbgrün', 'Gelborange', 'Gelb'],
    'Violett',
    'Die Farben der Banden entstehen durch die Absorption bestimmter Wellenlängen im Farbstoff. Die Mischung dieser Farbstoffe bestimmt die Farbe des Laubblatts.',
    'Die Carotinoide treten im Herbst hervor, wenn das Chlorophyll abgebaut wird. Dadurch erscheinen Blätter dann gelb oder orange.',
  ),
  cn.calc(
    'rf-wert',
    'Bei einer Chromatografie hat die Laufmittelfront 7,0 cm zurückgelegt. Ein Farbstofffleck liegt 4,2 cm von der Startlinie entfernt. Berechne den Rf-Wert.',
    0.6,
    '',
    '4,2 cm : 7,0 cm = 0,6',
    'Der Rf-Wert ist die Laufstrecke der Substanz geteilt durch die Laufstrecke der Laufmittelfront.',
    'Der Rf-Wert ist eine Zahl ohne Einheit zwischen 0 und 1. Er erlaubt es, Banden unabhängig von der Papierlänge zu vergleichen.',
  ),
  cn.calc(
    'rf-strecke',
    'Ein Farbstoff hat unter den Versuchsbedingungen einen Rf-Wert von 0,45. Die Laufmittelfront hat 9,0 cm zurückgelegt. Wie weit ist der Farbstoff von der Startlinie gewandert?',
    4.05,
    'cm',
    '0,45 · 9,0 cm = 4,05 cm',
    'Man multipliziert den Rf-Wert mit der Laufstrecke der Front.',
    'Sind die Rf-Werte bekannter Stoffe unter gleichen Bedingungen gemessen worden, kann man damit unbekannte Banden zuordnen. Voraussetzung ist, dass Papier, Laufmittel und Temperatur übereinstimmen.',
  ),
  cn.cause(
    'trennprinzip',
    'Wie kommt die Trennung der Blattfarbstoffe zustande? Ordne jeder Ursache die Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Ein Stoff löst sich gut im Laufmittel und haftet kaum am Papier', 'Er wandert weit mit der Laufmittelfront'],
      ['Ein Stoff haftet stark am Papier und löst sich schlecht', 'Er bleibt nahe der Startlinie zurück'],
      ['Die Startlinie taucht in das Laufmittel ein', 'Der Extrakt löst sich im Gefäß, eine Trennung misslingt'],
    ],
    ['Alle Farbstoffe wandern unabhängig vom Stoff gleich weit'],
    'Bei der Chromatografie konkurrieren zwei Kräfte: Das Laufmittel zieht die Stoffe mit, das Papier hält sie zurück. Das Verhältnis beider Kräfte ist für jeden Stoff verschieden.',
    'Dieses Prinzip nutzt man auch in der Analytik von Medikamenten, Lebensmitteln und Umweltproben. Moderne Geräte arbeiten nach demselben Grundgedanken.',
    { left: 'Ursache', right: 'Wirkung' },
  ),
  cn.curve(
    'absorptionsspektrum',
    'Ein Blattextrakt absorbiert Licht der einzelnen Wellenlängen unterschiedlich stark. Trägt man die Absorption gegen die Wellenlänge auf, erhält man das Absorptionsspektrum.',
    {
      question:
        'Zeichne das Absorptionsspektrum eines Chlorophyllextrakts im sichtbaren Bereich (400 bis 700 nm). Das Maximum entspricht 100 %.',
      xAxis: { min: 400, max: 700, step: 50, label: 'Wellenlänge in nm' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Absorption in %' },
      sample: cdSamplesFromFunction(absorption, 400, 700, 61),
      features: [
        { type: 'extremaCount', kind: 'max', count: 2 },
        { type: 'maximum', x: 440, tol: 30 },
        { type: 'monotonic', dir: 'decreasing', from: 450, to: 510 },
        { type: 'monotonic', dir: 'increasing', from: 600, to: 655 },
      ],
      solution: 'Zwei Maxima, eines im blauen Bereich bei etwa 440 nm und ein kleineres im roten Bereich bei etwa 665 nm; dazwischen im grünen Bereich ein Minimum.',
      explanation: 'Chlorophylle absorbieren vor allem blaues und rotes Licht. Grünes Licht wird kaum absorbiert, deshalb erscheinen Blätter grün.',
    },
  ),
  cn.cause(
    'wellenlaenge-rate',
    'Wie hängt die Fotosyntheserate von der Lichtfarbe ab? Ordne jeder Lichtfarbe die Fotosyntheserate zu. Eine Folge passt nicht.',
    [
      ['Blaues Licht um 450 nm', 'Hohe Rate: Chlorophyll absorbiert diesen Bereich stark'],
      ['Rotes Licht um 670 nm', 'Hohe Rate: Auch im langwelligen Bereich liegt ein Maximum der Absorption'],
      ['Grünes Licht um 550 nm', 'Geringe Rate: Das Licht wird überwiegend reflektiert oder durchgelassen'],
    ],
    ['Keine Fotosynthese: Der Infrarotanteil fehlt'],
    'Das Wirkungsspektrum der Fotosynthese ähnelt dem Absorptionsspektrum der Blattfarbstoffe. Nur absorbiertes Licht kann chemisch wirksam werden.',
    'Es stimmt nicht ganz überein, weil auch Carotinoide Licht aufnehmen und Energie an Chlorophyll weitergeben. Dadurch wird auch ein Teil des blaugrünen Lichts genutzt.',
    { left: 'Lichtfarbe', right: 'Fotosyntheserate' },
  ),
  cn.mc(
    'gruenes-blatt',
    'Warum erscheinen die meisten Laubblätter grün?',
    'Die Blattfarbstoffe absorbieren grünes Licht kaum, es wird reflektiert oder durchgelassen.',
    [
      'Chlorophyll sendet nach der Anregung selbst grünes Licht wieder aus.',
      'Die Blattfarbstoffe nehmen grünes Licht besonders stark auf und setzen es in Wärme um.',
      'Die Zellwände der Blattzellen enthalten einen grünen Farbstoff.',
    ],
    'Die Farbe eines Körpers entsteht aus dem Licht, das er nicht aufnimmt. Absorbiertes Licht fehlt im Rückstrahl und kann nicht mehr als Farbe gesehen werden.',
    'Chlorophyll gibt nach der Anregung nur sehr schwach rotes Licht ab, das Fluoreszenz genannt wird. Die Grünfärbung hat damit nichts zu tun.',
  ),
  cn.sort(
    'chromatografie-ablauf',
    'Ordne die Arbeitsschritte einer Papierchromatografie von Blattfarbstoffen.',
    [
      'Startlinie mit Bleistift auf den Papierstreifen zeichnen',
      'Blattextrakt mehrfach als Punkt auftragen und jeweils trocknen lassen',
      'Papier so einhängen, dass die Startlinie über dem Laufmittel bleibt',
      'Laufmittel steigen lassen, bis die Front fast das obere Ende erreicht',
      'Front markieren und das Papier trocknen lassen',
      'Laufstrecken messen und Rf-Werte berechnen',
    ],
    'Die Startlinie darf nicht ins Laufmittel tauchen, sonst wird der Extrakt abgespült. Die Front wird sofort markiert, da sie nach dem Trocknen nicht mehr sichtbar ist.',
    'Mehrfaches Auftragen ergibt einen kleinen, aber farbintensiven Startfleck. So werden die Banden schmal und klar getrennt.',
  ),
  cn.sort(
    'staerke-blatt',
    'Ein Laubblatt, das einige Stunden belichtet wurde, wird auf Stärke untersucht. Ordne die Schritte.',
    [
      'Blatt kurz in kochendes Wasser tauchen, um die Zellen abzutöten',
      'Blatt im heißen Wasserbad in Ethanol entfärben',
      'Entfärbtes Blatt in warmem Wasser abspülen',
      'Blatt mit Iod-Kaliumiodid-Lösung betropfen',
      'Färbung beobachten und auswerten',
    ],
    'Erst muss der grüne Farbstoff entfernt werden, sonst überdeckt er die Färbung. Das Abtöten macht die Zellmembranen durchlässig für die Iod-Lösung.',
    'Ethanol ist leicht entzündlich und wird deshalb nur im heißen Wasserbad erwärmt, nie über offener Flamme. Dieser Sicherheitshinweis gehört zu jedem Protokoll.',
  ),
  cn.classify(
    'nachweis-reagenz',
    'Welches Fotosynthese-Produkt wird durch die Beobachtung nachgewiesen? Ordne zu.',
    ['Glucose', 'Stärke'],
    [
      ['Ein Glucose-Teststreifen verfärbt sich', 0],
      ['Beim Erwärmen mit Fehling-Lösung entsteht ein ziegelroter Niederschlag', 0],
      ['Iod-Kaliumiodid-Lösung färbt blauschwarz', 1],
      ['Ein entfärbtes Blatt wird nach Iod-Zugabe dunkelviolett', 1],
    ],
    'Stärke ist ein Speicherstoff aus vielen Glucosebausteinen und wird mit Iod nachgewiesen. Glucose selbst ist ein reduzierender Zucker und zeigt sich über Teststreifen oder die Fehling-Probe.',
    'Die Blaufärbung entsteht, weil sich Iodmoleküle in die schraubenförmige Stärke einlagern. Glucose bildet keine solche Schraube und bleibt daher unauffällig.',
  ),
  cn.multi(
    'rf-aussagen',
    'Welche Aussagen zum Rf-Wert sind richtig? Wähle alle richtigen aus.',
    [
      'Der Rf-Wert liegt zwischen 0 und 1.',
      'Der Rf-Wert hängt vom gewählten Laufmittel ab.',
      'Der Rf-Wert eines Stoffs ist unter gleichen Bedingungen reproduzierbar.',
    ],
    [
      'Der Rf-Wert gibt die Konzentration des Farbstoffs an.',
      'Der Rf-Wert wird größer als 1, wenn der Stoff schneller als das Laufmittel wandert.',
      'Je größer die Molekülmasse eines Stoffs, desto größer ist sein Rf-Wert.',
    ],
    'Der Stoff kann nie weiter laufen als das Laufmittel selbst. Über die Menge des Stoffs sagt die Lage der Bande nichts aus, nur die Intensität der Färbung.',
    'Die Chromatografie kann Stoffe qualitativ unterscheiden. Für Mengenangaben braucht man zusätzliche Auswertung.',
  ),
  cn.mc(
    'engelmann',
    'Engelmann beleuchtete eine Fadenalge mit einem Spektrum. Sauerstoffbedürftige Bakterien sammelten sich vor allem im blauen und im roten Bereich an. Welche Schlussfolgerung ist zulässig?',
    'Dort wird besonders viel Sauerstoff gebildet, also läuft dort die Fotosynthese am stärksten.',
    [
      'Dort ist die Alge am wärmsten, daher vermehren sich die Bakterien schneller.',
      'Im grünen Licht sterben die Bakterien durch die Strahlung ab.',
      'Die Bakterien selbst betreiben dort besonders viel Fotosynthese.',
    ],
    'Die Bakterien dienten als Sauerstoffanzeiger. Mit dem Versuch gelang es, das Wirkungsspektrum der Fotosynthese ohne Messgerät zu bestimmen.',
    'Der Versuch stammt aus dem 19. Jahrhundert und gilt als Beispiel für eine einfache, aber aussagekräftige Messmethode. Die Bakterien ersetzten dabei ein Messgerät für Sauerstoff.',
  ),
  cn.text(
    'iod',
    'Mit welcher Lösung weist man Stärke nach? Nenne den Stoff, mit dem sich Stärke blauschwarz färbt.',
    ['Iod-Kaliumiodid-Lösung', 'Iod-Kaliumiodid', 'Iodlösung', 'Iod', 'Jod', 'Jodlösung', 'Lugolsche Lösung', 'Lugol'],
    'Iod-Kaliumiodid-Lösung (Lugolsche Lösung)',
    'Das Reagenz ist schon in sehr kleinen Mengen nachweisbar und eignet sich daher für Lebensmittel und Pflanzenteile.',
    'Der Nachweis zeigt, ob eine Pflanze Fotosyntheseprodukte als Stärke speichert. Ohne Licht bleibt die Reaktion in einem Laubblatt aus.',
  ),
  cn.calc(
    'rate-relativ',
    'Eine Wasserpflanze bildet bei Belichtung mit rotem Licht (680 nm) 24 mL Sauerstoff in 10 Minuten, mit grünem Licht (540 nm) nur 6 mL. Wie viel Prozent der Rate im roten Licht erreicht die Rate im grünen Licht?',
    25,
    '%',
    '6 mL : 24 mL · 100 % = 25 %',
    'Man setzt die Menge im grünen Licht ins Verhältnis zur Menge im roten Licht.',
    'Die gebildete Sauerstoffmenge ist ein einfaches Maß für die Fotosyntheserate. Sie wird bei Wasserpflanzen oft als Gasblasen gezählt.',
  ),
  cn.match(
    'phasen',
    'Ordne die Begriffe der Chromatografie ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Stationäre Phase', 'Mobile Phase', 'Laufmittelfront', 'Rf-Wert'],
    [
      'Das Material, das sich nicht bewegt, hier das Papier',
      'Das Fließmittel, das die Stoffe mitnimmt',
      'Die Grenze, bis zu der das Laufmittel gestiegen ist',
      'Verhältnis von Laufstrecke des Stoffs zu Laufstrecke der Front',
    ],
    'Die Menge des aufgetragenen Extrakts',
    'Mobile und stationäre Phase stehen im Wettstreit um die Stoffe. Unterschiedliche Stoffe verteilen sich unterschiedlich zwischen ihnen und werden so getrennt.',
    'Außer Papier verwendet man auch Kieselgelplatten als stationäre Phase. Man spricht dann von Dünnschichtchromatografie.',
  ),
)

// ═══ 5. Natürliche und sexuelle Selektion (QP gA) ════════════════════════════

const sg = ebank('qp-selektion-ga', 'Wikipedia: Selektion (Evolution)', `${W}Selektion_(Evolution)`)

const dunkelAnteil = (t: number): number => 100 / (1 + 49 * Math.exp(-0.2 * t))

const SELEKTION_GA = gen(
  sg.sort(
    'ablauf',
    'Bringe die Schritte der natürlichen Selektion in eine logische Reihenfolge.',
    [
      'Die Individuen einer Population unterscheiden sich erblich in einem Merkmal',
      'Es werden mehr Nachkommen gebildet, als überleben können',
      'Ein Selektionsfaktor wirkt auf die Individuen ein',
      'Besser angepasste Individuen haben mehr Nachkommen',
      'Der Anteil der günstigen Allele nimmt in der nächsten Generation zu',
    ],
    'Selektion setzt erbliche Variation voraus und wirkt über unterschiedlichen Fortpflanzungserfolg. Erst über Generationen verändert sich dadurch die Zusammensetzung der Population.',
    'Die Selektion verändert Populationen, nicht einzelne Individuen. Ein einzelnes Tier behält sein Erbgut sein Leben lang.',
  ),
  sg.classify(
    'natuerlich-sexuell',
    'Entscheide, ob das Beispiel zur natürlichen oder zur sexuellen Selektion gehört.',
    ['Natürliche Selektion', 'Sexuelle Selektion'],
    [
      ['Hellere Falter werden auf dunkler Baumrinde häufiger von Vögeln gefressen', 0],
      ['Hirsche kämpfen im Herbst um den Zugang zu Weibchen', 1],
      ['Pfauenhennen bevorzugen Hähne mit vielen Augenflecken im Rad', 1],
      ['Pflanzen mit Dornen werden seltener von Weidetieren gefressen', 0],
      ['Frösche mit lautem Ruf locken mehr Weibchen an', 1],
    ],
    'Natürliche Selektion wirkt über Überleben und Fortpflanzung im Allgemeinen, sexuelle Selektion über den Zugang zu Paarungspartnern. Beide verändern die Häufigkeit von Allelen.',
    'Sexuelle Selektion kann Merkmale fördern, die das Überleben erschweren. Das zeigt, dass Fortpflanzungserfolg und Überleben nicht dasselbe sind.',
  ),
  sg.classify(
    'selektionsfaktor',
    'Ordne die Selektionsfaktoren nach ihrer Art.',
    ['Abiotischer Faktor', 'Biotischer Faktor'],
    [
      ['Strenger Winter mit langen Frostperioden', 0],
      ['Fressfeinde', 1],
      ['Konkurrenz um Nistplätze', 1],
      ['Trockenheit im Sommer', 0],
      ['Parasitenbefall', 1],
      ['Salzgehalt des Bodens', 0],
    ],
    'Abiotische Faktoren sind Merkmale der unbelebten Umwelt, biotische gehen von anderen Lebewesen aus. Beide können gleichzeitig auf eine Population wirken.',
    'Ein Selektionsfaktor wirkt nur auf Merkmale, in denen sich Individuen erblich unterscheiden. Ohne Variation bleibt er ohne evolutive Folge.',
  ),
  sg.cause(
    'birkenspanner',
    'Beim Birkenspanner änderte sich der Anteil dunkler Falter mit der Umwelt. Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Ruß schwärzt die Baumrinden im Industriegebiet', 'Helle Falter sind für Vögel besser sichtbar'],
      ['Fressfeinde fangen vor allem sichtbare Falter', 'Weniger helle Falter pflanzen sich fort, das Allel für Hell wird seltener'],
      ['Nach der Luftreinhaltung wachsen wieder Flechten auf der Rinde', 'Helle Falter sind besser getarnt, ihr Anteil nimmt wieder zu'],
    ],
    ['Die Falter färben sich als Reaktion auf den Ruß dunkel und vererben dies'],
    'Das Beispiel zeigt, wie sich der Selektionsvorteil einer Variante mit der Umwelt ändert. Die Färbungsallele waren schon vorher in der Population vorhanden.',
    'Der Birkenspanner ist ein klassisches Beispiel für Anpassung durch Selektion. Die Ergebnisse wurden durch Freilandversuche geprüft und zum Teil überarbeitet.',
    { left: 'Ursache', right: 'Folge' },
  ),
  sg.curve(
    'allelhaeufigkeit',
    'Ein Allel, das einen Selektionsvorteil bringt, breitet sich nicht gleichmäßig aus. Zu Beginn ist es selten, am Ende fast fixiert.',
    {
      question:
        'In einer Population hat die dunkle Form zu Beginn einen Anteil von 2 %. In dieser Aufgabe gilt für ihren Anteil p(t) = 100 / (1 + 49 · e^(−0,2·t)) in Prozent (t in Jahren). Zeichne den Anteil der dunklen Form für 0 bis 50 Jahre.',
      xAxis: { min: 0, max: 50, step: 10, label: 'Zeit t in Jahren' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Anteil der dunklen Form in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(dunkelAnteil, 0, 50, 51) },
      tolerance: { abs: 9 },
      features: [
        { type: 'passesThrough', x: 0, y: 2, tolY: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 50 },
      ],
      solution: 'S-förmige Kurve: langsamer Beginn bei 2 %, steiler Anstieg um 20 Jahre (etwa 50 %), danach Annäherung an 100 %.',
      explanation: 'Solange das Allel selten ist, gibt es wenige Träger, die sich vermehren. Mit wachsendem Anteil beschleunigt sich die Ausbreitung, zuletzt gibt es kaum noch Individuen ohne das Allel.',
    },
  ),
  sg.calc(
    'anteil-hell',
    'In einer Stichprobe von 250 Faltern sind 190 hell gefärbt. Wie hoch ist der Anteil heller Falter in Prozent?',
    76,
    '%',
    '190 : 250 · 100 % = 76 %',
    'Man teilt die Zahl der hellen Falter durch die Gesamtzahl und multipliziert mit 100.',
    'Relative Häufigkeiten erlauben den Vergleich von Stichproben verschiedener Größe. Sie sind die Grundlage für Aussagen über Selektion.',
  ),
  sg.calc(
    'relative-fitness',
    'In einer Population haben dunkle Falter im Mittel 6,0 Nachkommen, helle im Mittel 4,5 Nachkommen (in dieser Aufgabe gegeben). Berechne die relative Fitness der hellen Falter, bezogen auf die dunklen.',
    0.75,
    '',
    '4,5 : 6,0 = 0,75',
    'Man teilt die mittlere Nachkommenzahl der Form durch die der erfolgreicheren Form.',
    'Fitness meint den Beitrag zur nächsten Generation. Sie wird immer im Vergleich zu anderen Varianten derselben Population angegeben.',
  ),
  sg.calc(
    'ueberproduktion',
    'Ein Kohlmeisenpaar zieht in dieser Aufgabe in einer Saison 20 Jungvögel auf. Im Mittel überleben nur 2 von ihnen bis zur Fortpflanzung (die Population bleibt gleich groß). Wie viele Jungvögel sterben im Mittel?',
    18,
    'Jungvögel',
    '20 − 2 = 18',
    'Von der Zahl der Nachkommen zieht man die Zahl der Überlebenden ab.',
    'Die meisten Nachkommen erreichen die Geschlechtsreife nicht. Aus dieser Überproduktion folgt der Wettbewerb, an dem die Selektion ansetzt.',
  ),
  sg.calc(
    'rueckfang',
    'Bei einem Rückfangversuch werden 300 markierte helle Falter ausgesetzt, nach einer Nacht werden davon 45 wieder gefangen. Wie hoch ist die Rückfangrate in Prozent?',
    15,
    '%',
    '45 : 300 · 100 % = 15 %',
    'Man teilt die Zahl der wiedergefangenen Falter durch die Zahl der ausgesetzten Falter.',
    'Solche Rückfangversuche vergleichen die Überlebensraten verschiedener Varianten. Unterschiede in der Rückfangrate zeigen, welche Form seltener gefressen wurde.',
  ),
  sg.mc(
    'fitness-begriff',
    'Was versteht man in der Evolutionsbiologie unter Fitness?',
    'Den Beitrag eines Individuums zum Genpool der nächsten Generation durch eigene Nachkommen.',
    [
      'Die körperliche Kraft und Ausdauer eines Individuums im Vergleich zu anderen.',
      'Die Lebensdauer eines Individuums unter günstigen Umweltbedingungen.',
      'Die Fähigkeit eines Individuums, Krankheiten zu überstehen und gesund zu bleiben.',
    ],
    'Ein langlebiges Tier ohne Nachkommen hat die Fitness null. Erfolg bemisst sich daran, wie viele eigene Nachkommen selbst wieder zur Fortpflanzung gelangen.',
    'Der Begriff beschreibt eine Wirkung, keine Eigenschaft wie Stärke. Welche Merkmale Fitness bringen, hängt von der Umwelt ab.',
  ),
  sg.multi(
    'sexuelle-selektion',
    'Welche Aussagen zur sexuellen Selektion sind richtig? Wähle alle richtigen aus.',
    [
      'Sie wirkt über den Paarungserfolg und nicht nur über das Überleben.',
      'Konkurrenz zwischen Männchen um Weibchen ist intrasexuelle Selektion.',
      'Die Partnerwahl durch das andere Geschlecht ist intersexuelle Selektion.',
    ],
    [
      'Sie erhöht stets die Überlebenschance der Männchen.',
      'Sie tritt ausschließlich bei Pflanzen auf.',
      'Merkmale entstehen dadurch, dass sie durch Gebrauch stärker werden.',
    ],
    'Prachtmerkmale sind oft ein Kompromiss: Sie erhöhen den Paarungserfolg, können aber das Überleben erschweren. Welcher Effekt überwiegt, entscheidet über die Verbreitung.',
    'Auf Darwin geht die Unterscheidung zwischen natürlicher und sexueller Selektion zurück. Er fand, dass Überleben allein bestimmte Merkmale nicht erklären kann.',
  ),
  sg.mc(
    'pfau',
    'Pfauenhähne besitzen ein auffälliges Rad, das ihre Flucht erschwert. Wie lässt sich die Entstehung im Sinn der Selektionstheorie erklären?',
    'Hähne mit prächtigem Rad paaren sich öfter, dieser Vorteil überwiegt die Nachteile.',
    [
      'Das Rad schützt vor Fressfeinden und verlängert dadurch das Leben der Hähne.',
      'Hähne vergrößern ihr Rad durch Gebrauch, und die Vergrößerung wird vererbt.',
      'Die Population braucht ein größeres Rad und bildet es deshalb gezielt aus.',
    ],
    'Der Gesamterfolg ergibt sich aus Überleben und Paarung. Merkmale, die die Paarung begünstigen, setzen sich auch dann durch, wenn sie Kosten verursachen.',
    'Die Entstehung wird durch Selektion erklärt, nicht durch ein Ziel. Variation tritt zufällig auf, Selektion sortiert sie nach Erfolg.',
  ),
  sg.match(
    'begriffe',
    'Ordne die Begriffe der Selektionstheorie ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Variation', 'Überproduktion', 'Selektionsfaktor', 'Fitness'],
    [
      'Erbliche Unterschiede zwischen den Individuen einer Population',
      'Mehr Nachkommen, als bis zur Fortpflanzung überleben',
      'Umweltfaktor, der den Fortpflanzungserfolg beeinflusst',
      'Beitrag eines Individuums zur nächsten Generation',
    ],
    'Veränderung des Phänotyps durch die Umwelt, die nicht vererbt wird',
    'Die vier Begriffe bilden zusammen das Grundgerüst der Theorie. Fehlt einer von ihnen, kommt es nicht zu gerichteter Veränderung.',
    'Nicht erbliche Veränderungen, die man Modifikationen nennt, spielen für die Selektion keine Rolle. Selektion wirkt nur auf Unterschiede im Erbgut.',
  ),
  sg.text(
    'intrasexuell',
    'Kämpfe zwischen Männchen um den Zugang zu Weibchen sind ein Beispiel für eine bestimmte Form der sexuellen Selektion. Wie heißt sie? Gib den Fachbegriff ein.',
    ['intrasexuelle Selektion', 'intrasexuelle', 'intrasexuell'],
    'intrasexuelle Selektion',
    'Die Konkurrenz findet innerhalb eines Geschlechts statt. Die Vorsilbe stammt von lateinisch „intra“ für innerhalb.',
    'Zu den Folgen zählen oft auffällige Waffen wie Geweihe. Sie nützen im Kampf, kosten aber viel Energie.',
  ),
  sg.classify(
    'lamarck-darwin',
    'Ordne die Aussagen der Erklärung zu, zu der sie passen.',
    ['Darwin (Selektion)', 'Lamarck (erworbene Eigenschaften)'],
    [
      ['Individuen einer Population unterscheiden sich erblich in der Halslänge, langhalsige überleben besser', 0],
      ['Ein Tier streckt seinen Hals, der Zuwachs wird an die Nachkommen weitergegeben', 1],
      ['Gebrauch und Nichtgebrauch eines Organs verändern die Nachkommen', 1],
      ['Unter Konkurrenz haben günstige Varianten mehr Nachkommen', 0],
    ],
    'Die Selektionstheorie erklärt Veränderung über Auslese vorhandener Variation. Die Lehre von der Vererbung erworbener Eigenschaften gilt heute als widerlegt.',
    'Erworbene Merkmale wie Muskeln oder Narben verändern das Erbgut der Keimzellen nicht. Deshalb werden sie nicht an Kinder weitergegeben.',
  ),
)

// ═══ 6. Homologie, Analogie, Konvergenz, Evolutionstendenzen (QP gA) ═════════

const hk = ebank('qp-homologie-analogie-konvergenz', 'Wikipedia: Homologie (Biologie)', `${W}Homologie_(Biologie)`)

const HOMOLOGIE = gen(
  hk.classify(
    'homolog-analog',
    'Prüfe jedes Strukturpaar: Gehen die Strukturen auf gemeinsame Abstammung zurück (homolog) oder sind sie unabhängig entstanden (analog)?',
    ['Homolog', 'Analog'],
    [
      ['Menschenarm und Fledermausflügel', 0],
      ['Vogelflügel und Schmetterlingsflügel', 1],
      ['Walflosse und Pferdevorderbein', 0],
      ['Auge des Tintenfischs und Auge des Menschen', 1],
      ['Grabhand des Maulwurfs und Grabbein der Maulwurfsgrille', 1],
      ['Ranke der Erbse (Blatt) und Ranke der Weinrebe (Spross)', 1],
    ],
    'Homologe Strukturen haben denselben Ursprung, auch wenn sie verschiedene Aufgaben erfüllen. Analoge Strukturen erfüllen dieselbe Aufgabe, ihr Bauplan ist aber unabhängig entstanden.',
    'Homologie belegt Verwandtschaft, Analogie belegt sie nicht. Deshalb dürfen Stammbäume nicht allein auf äußerlich ähnlichen Merkmalen beruhen.',
  ),
  hk.classify(
    'kriterien',
    'Die Homologiekriterien helfen, Verwandtschaft nachzuweisen. Ordne jedes Beispiel dem Kriterium zu, das es belegt.',
    ['Kriterium der Lage', 'Kriterium der spezifischen Qualität', 'Kriterium der Kontinuität'],
    [
      ['Oberarm, Unterarm und Hand liegen bei allen Landwirbeltieren in gleicher Anordnung', 0],
      ['Zwei Strukturen stimmen in vielen Feinheiten ihres Gewebes überein', 1],
      ['Fossilien und Embryonen zeigen Zwischenstufen zwischen zwei unterschiedlichen Strukturen', 2],
      ['Die Wirbelsäule liegt bei allen Wirbeltieren auf der Rückenseite', 0],
    ],
    'Je mehr Kriterien erfüllt sind, desto sicherer ist die Homologie. Das Lagekriterium kommt ohne den inneren Bau aus, das Kontinuitätskriterium braucht Zwischenformen.',
    'Das Kontinuitätskriterium hilft bei Strukturen, die sich so stark verändert haben, dass Lage und Bau allein nicht mehr überzeugen. Beispiele sind die Gehörknöchelchen der Säugetiere.',
  ),
  hk.img(
    'gebiss-hund',
    'Die Zahntypen der Säugetiere sind homolog, auch wenn sie je nach Nahrung verschieden aussehen. Beschrifte sie am Schädel eines Hundes.',
    LION_TEETH_ASSET,
    ['schneidezaehne', 'eckzaehne', 'reisszaehne'],
    ['Zahnlücke'],
    'Schneidezähne greifen vorn zu, Eckzähne halten Beute, die Reißzähne scheren Fleisch. Die Zahnformen sind bei Fleischfressern deutlich spezialisiert.',
    'Das Gebiss der Säugetiere besteht aus Zahntypen mit festem Platz im Kiefer. Dieser Bauplan ist bei allen Arten gleich, nur Form und Größe unterscheiden sich.',
  ),
  hk.img(
    'gebiss-pferd',
    'Auch das Pferd besitzt die Zahntypen der Säugetiere, sie sind aber an Pflanzenkost angepasst. Beschrifte den Schädel.',
    HORSE_SKULL_TEETH_ASSET,
    ['schneidezaehne', 'zahnluecke', 'backenzaehne'],
    ['Reißzähne'],
    'Die Schneidezähne beißen Gras ab, die Backenzähne mahlen es, und zwischen beiden liegt eine Lücke. Eckzähne sind bei den meisten Pflanzenfressern zurückgebildet.',
    'Ein Vergleich mit dem Fleischfressergebiss zeigt, wie dieselben Zahntypen durch Selektion verschieden ausgeprägt wurden. Ihre Lage im Kiefer bleibt gleich.',
  ),
  hk.img(
    'gebiss-schwein',
    'Das Schwein ernährt sich als Allesfresser von Pflanzen und Tieren. Beschrifte die Zahntypen am Schädel.',
    PIG_SKULL_TEETH_ASSET,
    ['schneidezaehne', 'hauer', 'backenzaehne'],
    ['Reißzähne'],
    'Die Schneidezähne sitzen vorn am Kiefer, die verlängerten Eckzähne bilden die Hauer, hinten stehen die höckerigen Backenzähne. Sie zerdrücken pflanzliche und tierische Nahrung.',
    'Der Allesfresser-Typ liegt zwischen den Gebissen von Fleisch- und Pflanzenfressern. Auch der Mensch hat ein solches Gebiss.',
  ),
  hk.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Homologie', 'Analogie', 'Konvergenz', 'Coevolution'],
    [
      'Ähnlichkeit durch gemeinsame Abstammung',
      'Gleiche Funktion bei verschiedenem Bau und Ursprung',
      'Unabhängige Angleichung durch ähnliche Selektionsdrücke',
      'Wechselseitige Anpassung zweier Arten aufeinander',
    ],
    'Aufspaltung einer Art in viele Arten, die verschiedene Nischen besetzen',
    'Konvergenz ist der Vorgang, Analogie das Ergebnis. Coevolution beschreibt dagegen eine Beziehung zwischen zwei Arten und nicht den Vergleich von Merkmalen.',
    'Die Aufspaltung in viele Arten heißt adaptive Radiation. Sie ist das Gegenstück zur Konvergenz, denn aus einer Art entsteht eine große Formenvielfalt.',
  ),
  hk.cause(
    'konvergenz-ursache',
    'Wie kommt es zu Konvergenz? Ordne jeder Umweltbedingung das Merkmal zu, das unabhängig entstanden ist. Ein Merkmal passt nicht.',
    [
      ['Ständiges Schwimmen im offenen Wasser', 'Stromlinienform bei Haien und Delfinen'],
      ['Trockene Standorte in Afrika und Amerika', 'Wasserspeichernde Sprosse bei Wolfsmilchgewächsen und Kakteen'],
      ['Graben im Erdboden', 'Grabschaufeln bei Maulwurf und Maulwurfsgrille'],
    ],
    ['Gemeinsame Gene für den Flügelbau bei Vogel und Schmetterling'],
    'Ähnliche Umweltbedingungen führen bei nicht verwandten Arten zu ähnlichen Selektionsdrücken. Die Merkmale gleichen sich äußerlich an, ihr innerer Bau bleibt verschieden.',
    'Haie sind Fische, Delfine Säugetiere. Dass sie ähnlich aussehen, geht auf die gleiche Lebensweise zurück und nicht auf nahe Verwandtschaft.',
    { left: 'Umweltbedingung', right: 'Merkmal' },
  ),
  hk.mc(
    'fluegel',
    'Welche Aussage über die Flügel von Vögeln und Insekten ist richtig?',
    'Sie sind analog: Sie erfüllen dieselbe Funktion, sind aber unabhängig entstanden und verschieden gebaut.',
    [
      'Sie sind homolog, weil beide zum Fliegen dienen und gleich aussehen.',
      'Sie sind homolog, weil beide aus Vordergliedmaßen mit gleichen Knochen hervorgegangen sind.',
      'Sie lassen sich keiner der beiden Kategorien zuordnen, weil Flügel überall gleich sind.',
    ],
    'Vogelflügel sind umgebaute Vordergliedmaßen mit Knochen, Insektenflügel dagegen Ausstülpungen der Körperwand. Gleiche Funktion allein beweist keine Verwandtschaft.',
    'Fliegen hat sich in der Evolution mehrfach unabhängig entwickelt, bei Insekten, Vögeln, Fledertieren und ausgestorbenen Flugsauriern. Jedes Mal entstand ein anderer Bauplan.',
  ),
  hk.multi(
    'darwinfinken',
    'Welche Aussagen zu den Darwinfinken der Galápagos-Inseln sind richtig? Wähle alle richtigen aus.',
    [
      'Die Schnabelformen der Arten sind Anpassungen an unterschiedliche Nahrungsquellen.',
      'Die Arten gehen auf eine gemeinsame Ausgangsart zurück, die vom Festland kam.',
      'Auf den Inseln standen viele ökologische Nischen zunächst frei.',
    ],
    [
      'Die Schnabelformen sind durch gezieltes Training der Vögel entstanden.',
      'Jede Art stammt unabhängig von einer anderen Vogelgruppe des Festlands ab.',
      'Alle Arten besetzen dieselbe ökologische Nische und konkurrieren nicht.',
    ],
    'Aus der Einwanderung weniger Vögel entstanden mehrere Arten, die sich auf verschiedene Nahrung spezialisierten. Das ist ein Beispiel für adaptive Radiation.',
    'Dieses Beispiel zeigt, wie aus einer Ausgangsart in kurzer Zeit viele Arten entstehen können. Voraussetzung sind freie Nischen und zeitweise Isolation der Teilpopulationen.',
  ),
  hk.sort(
    'radiation-ablauf',
    'Bringe den Ablauf einer adaptiven Radiation in die richtige Reihenfolge.',
    [
      'Eine Gründerpopulation besiedelt eine Inselgruppe mit freien Nischen',
      'Teilpopulationen passen sich an unterschiedliche Nahrungsquellen an',
      'Der Genfluss zwischen den Teilpopulationen wird eingeschränkt',
      'Die Teilpopulationen entwickeln sich zu getrennten Arten',
      'Mehrere Arten besetzen verschiedene Nischen nebeneinander',
    ],
    'Die Vielfalt der Formen entsteht durch Anpassung an verschiedene Nischen bei gleichzeitiger Isolation. Erst wenn kein Genfluss mehr stattfindet, werden daraus eigene Arten.',
    'Auch Buntbarsche in den ostafrikanischen Seen sind ein Beispiel, mit mehreren hundert Arten aus wenigen Vorfahren. Die Besiedlung leerer Lebensräume setzt solche Entwicklungen in Gang.',
  ),
  hk.mc(
    'darwin-vorhersage',
    'Darwin schloss aus dem etwa 30 Zentimeter langen Sporn einer Madagaskar-Orchidee auf einen Nachtfalter mit extrem langem Rüssel. Der Falter wurde später tatsächlich gefunden. Was zeigt das Beispiel?',
    'Blüte und Bestäuber haben sich wechselseitig angepasst, die Blütenform erlaubt Rückschlüsse auf den Bestäuber.',
    [
      'Die Orchidee hat ihren Sporn durch häufiges Strecken verlängert, der Falter folgte nach.',
      'Falter und Orchidee sind eng verwandt, weil sie ähnliche Strukturen haben.',
      'Der Falter hat sich allein angepasst, die Blüte blieb in ihrer Form unverändert.',
    ],
    'Je länger der Sporn, desto passender muss der Rüssel des Bestäubers sein. Die Selektion wirkte auf beide Partner und trieb die Verlängerung wechselseitig voran.',
    'Coevolution ist die wechselseitige Anpassung von Arten, die in enger Beziehung stehen. Sie tritt bei Bestäubung, Parasitismus und Räuber-Beute-Beziehungen auf.',
  ),
  hk.cause(
    'coevolution-ablauf',
    'Wie führt die wechselseitige Selektion zu enger Anpassung? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Blüten mit langem Sporn sind schwerer zu bestäuben', 'Falter mit längerem Rüssel erreichen den Nektar und haben mehr Nachkommen'],
      ['Falter mit längerem Rüssel erreichen mehr Nektar', 'Blüten mit noch längerem Sporn werden bevorzugt bestäubt'],
      ['Beide Partner üben über viele Generationen Selektion aufeinander aus', 'Es entsteht eine enge gegenseitige Abhängigkeit'],
    ],
    ['Der Falter wird unabhängig von der Blüte immer größer'],
    'Die Entwicklung verläuft in kleinen Schritten, die sich gegenseitig anstoßen. Jede Veränderung bei einem Partner verändert den Selektionsdruck auf den anderen.',
    'Die enge Abhängigkeit hat auch ein Risiko: Stirbt eine der beiden Arten aus, ist die andere gefährdet. Spezialisten sind empfindlicher gegenüber Veränderungen als Generalisten.',
    { left: 'Ursache', right: 'Folge' },
  ),
  hk.classify(
    'tendenz',
    'Ordne die Beispiele der passenden Evolutionstendenz zu.',
    ['Coevolution', 'Spezialisierung', 'Adaptive Radiation'],
    [
      ['Feigenbaum und Feigenwespe sind für Bestäubung und Brut aufeinander angewiesen', 0],
      ['Der Koala ernährt sich fast ausschließlich von Eukalyptusblättern', 1],
      ['Aus wenigen Vorfahren entstanden im Malawisee viele Buntbarscharten mit verschiedener Lebensweise', 2],
      ['Der Ameisenbär hat eine lange klebrige Zunge zum Fang von Termiten', 1],
      ['Aus einer Ausgangsart entstanden auf Hawaii viele Vogelarten mit verschiedenen Schnäbeln', 2],
      ['Eine Orchidee und ihr einziger Bestäuber haben sich wechselseitig angepasst', 0],
    ],
    'Spezialisierung bedeutet starke Anpassung an eine enge Nische, Coevolution betrifft die wechselseitige Anpassung zweier Arten. Adaptive Radiation ist die rasche Aufspaltung in viele Arten.',
    'Spezialisten sind in ihrer Nische sehr erfolgreich, aber empfindlich gegen Veränderungen. Generalisten kommen mit schwankenden Bedingungen besser zurecht.',
  ),
  hk.calc(
    'merkmalsvergleich',
    'Zwei Arten werden in 8 Merkmalen verglichen, die als homolog gelten (in dieser Aufgabe gegeben). In 6 Merkmalen stimmen sie überein. Wie hoch ist die Übereinstimmung in Prozent?',
    75,
    '%',
    '6 : 8 · 100 % = 75 %',
    'Man teilt die Zahl der übereinstimmenden Merkmale durch die Zahl der verglichenen Merkmale.',
    'Je mehr homologe Merkmale zwei Arten gemeinsam haben, desto näher sind sie vermutlich verwandt. Stammbäume werden meist aus sehr vielen Merkmalen berechnet.',
  ),
  hk.text(
    'konvergenz-begriff',
    'Wie nennt man die unabhängige Entwicklung ähnlicher Merkmale bei nicht näher verwandten Arten durch ähnliche Umweltbedingungen? Gib den Fachbegriff ein.',
    ['Konvergenz', 'konvergente Evolution', 'konvergente Entwicklung', 'Konvergente Evolution'],
    'Konvergenz',
    'Das Ergebnis solcher Entwicklungen sind analoge Merkmale. Der Begriff stammt von lateinisch „convergere“ für sich annähern.',
    'Solche Merkmale täuschen leicht eine nahe Verwandtschaft vor. Deshalb prüft man zusätzlich Homologiekriterien oder vergleicht das Erbgut.',
  ),
  hk.mc(
    'kontinuitaet',
    'Archaeopteryx zeigt Merkmale von Reptilien und von Vögeln. Welches Homologiekriterium wird durch solche Fossilien besonders gestützt?',
    'Das Kriterium der Kontinuität, weil Zwischenformen verschiedene Strukturen verbinden.',
    [
      'Das Kriterium der Lage, weil alle Teile im Körper an gleicher Stelle liegen.',
      'Das Kriterium der spezifischen Qualität, weil alle Strukturen gleich gebaut sind.',
      'Keines der Kriterien, weil Fossilien keine Aussage über Verwandtschaft erlauben.',
    ],
    'Übergangsformen verknüpfen auch sehr verschiedene Strukturen über Zwischenstufen. Sie machen deutlich, dass die Merkmale aus gemeinsamen Vorfahren hervorgegangen sind.',
    'Das Kontinuitätskriterium stützt sich auf Fossilien und auf die Embryonalentwicklung. Auch lebende Zwischenformen können Hinweise geben.',
  ),
)

// ═══ 7. Tracer-Methode (QP eA) ═══════════════════════════════════════════════

const tr = ebank('qp-tracer-methode', 'Wikipedia: Tracer (Isotopenmarkierung)', `${W}Isotopenmarkierung`)

const TRACER = gen(
  tr.sort(
    'ablauf',
    'Bringe die Schritte eines Tracer-Experiments in eine sinnvolle Reihenfolge.',
    [
      'Fragestellung und Hypothese formulieren',
      'Ausgangsstoff mit einem Isotop markieren',
      'Den markierten Stoff dem Organismus anbieten',
      'Proben nach festgelegten Zeiten entnehmen',
      'Die Strahlung der Proben messen',
      'Verteilung der Markierung auswerten und die Hypothese prüfen',
    ],
    'Die Markierung wird erst angeboten, wenn Frage und Hypothese feststehen. Aus der zeitlichen Abfolge der markierten Stoffe liest man die Reihenfolge der Stoffwechselschritte ab.',
    'Der markierte Stoff verhält sich im Stoffwechsel wie der unmarkierte. Deshalb zeigt sein Weg, was in der Zelle tatsächlich geschieht.',
  ),
  tr.cause(
    'markierung-nachweis',
    'Welche Markierung führt zu welchem Nachweis? Ordne jedem Ansatz das erwartete Ergebnis zu. Ein Ergebnis passt nicht.',
    [
      ['Grünalgen erhalten Kohlenstoffdioxid mit 14C', 'Das Isotop erscheint nach kurzer Zeit in organischen Verbindungen wie Zucker'],
      ['Eine Wasserpflanze erhält Wasser mit 18O', 'Der freigesetzte Sauerstoff enthält das schwere Isotop'],
      ['Bakterien wachsen auf Nährlösung mit 15N', 'Neu gebildete DNA ist schwerer und sammelt sich tiefer im Dichtegradienten'],
    ],
    ['Alle markierten Zellen sterben nach kurzer Zeit ab'],
    'Das Isotop dient als Anhänger an Atomen, die im Stoffwechsel weitergegeben werden. Wo es später auftaucht, ist der Weg des Stoffes.',
    'Mit der 18O-Markierung wurde gezeigt, dass der Sauerstoff der Fotosynthese aus Wasser stammt und nicht aus Kohlenstoffdioxid. Solche Befunde lassen sich ohne Tracer kaum klären.',
    { left: 'Ansatz', right: 'Ergebnis' },
  ),
  tr.classify(
    'reagenz-stoff',
    'Welcher Stoff wird durch die Beobachtung in einem Lebensmittel nachgewiesen? Ordne zu.',
    ['Stärke', 'Glucose', 'Protein'],
    [
      ['Iod-Kaliumiodid-Lösung färbt die Probe blauschwarz', 0],
      ['Der Glucose-Teststreifen wechselt die Farbe', 1],
      ['Natronlauge mit Kupfersulfat färbt die Probe violett', 2],
      ['Fehling-Lösung bildet beim Erwärmen einen ziegelroten Niederschlag', 1],
    ],
    'Jedes Reagenz erkennt eine bestimmte Stoffgruppe über eine charakteristische Farbe. Die Fehling-Probe zeigt reduzierende Zucker an, zu denen Glucose gehört.',
    'Die Nachweise eignen sich für Lebensmittel, weil Stärke, Zucker und Eiweiße dort in unterschiedlichen Mengen vorkommen. Eine Probe kann mehrere Nachweise gleichzeitig zeigen.',
  ),
  tr.curve(
    'einbau-zeit',
    'Wird einer Algenkultur dauerhaft markiertes Kohlenstoffdioxid angeboten, wird das Isotop nach und nach in alle Zuckermoleküle eingebaut. Am Ende sind fast alle Moleküle markiert.',
    {
      question:
        'In einer Algenkultur wird ab t = 0 durchgehend 14CO2 angeboten. In dieser Aufgabe gilt für den Anteil markierter Zuckermoleküle A(t) = 100 · (1 − e^(−t/5)) (t in Minuten). Zeichne den Anteil für 0 bis 20 Minuten.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Zeit t in min' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Markierter Anteil in %' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 * (1 - Math.exp(-t / 5)), 0, 20, 41) },
      tolerance: { abs: 8 },
      features: [
        { type: 'passesThrough', x: 0, y: 0, tolY: 6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20 },
      ],
      solution: 'Steiler Anstieg, der immer flacher wird: nach 5 Minuten etwa 63 %, nach 20 Minuten etwa 98 %.',
      explanation: 'Zu Beginn gibt es viele unmarkierte Moleküle, die markiert werden können. Mit der Zeit sinkt ihre Zahl, und die Zunahme wird langsamer.',
    },
  ),
  tr.curve(
    'zerfall',
    'Radioaktive Tracer verlieren ihre Strahlung durch Zerfall. Nach jeder Halbwertszeit ist nur noch die Hälfte der Atome vorhanden.',
    {
      question:
        'Ein Tracer hat in dieser Aufgabe eine Halbwertszeit von 10 Tagen. Die Aktivität zu Beginn beträgt 100 %. Zeichne die Aktivität für 0 bis 40 Tage.',
      xAxis: { min: 0, max: 40, step: 10, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Aktivität in %' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 100 * 0.5 ** (t / 10), 0, 40, 41) },
      tolerance: { abs: 8 },
      features: [
        { type: 'passesThrough', x: 0, y: 100, tolY: 6 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 40 },
      ],
      solution: 'Abfallende Kurve: 100 % bei 0 Tagen, 50 % nach 10 Tagen, 25 % nach 20 Tagen, etwa 6 % nach 40 Tagen.',
      explanation: 'Bei jedem Zeitabschnitt von 10 Tagen halbiert sich die Aktivität. Die Kurve nähert sich null, erreicht es aber rechnerisch nie.',
    },
  ),
  tr.calc(
    'halbwertszeit',
    'Eine Probe enthält anfangs 32P mit einer Aktivität von 800 Bq. Die Halbwertszeit beträgt in dieser Aufgabe 14 Tage. Wie hoch ist die Aktivität nach 42 Tagen?',
    100,
    'Bq',
    '42 d : 14 d = 3 Halbwertszeiten; 800 → 400 → 200 → 100',
    'Man bestimmt, wie viele Halbwertszeiten vergangen sind, und halbiert die Aktivität entsprechend oft.',
    'Tracer mit kurzer Halbwertszeit strahlen stark, sind aber schnell wieder abgeklungen. Für lange Versuche wählt man daher Isotope mit passender Halbwertszeit.',
  ),
  tr.calc(
    'meselson-stahl',
    'Bakterien mit 15N-markierter DNA werden in 14N-Medium überführt. Bei jeder Verdopplung entstehen zwei Tochtermoleküle je Ausgangsmolekül (semikonservativ). Nach drei Verdopplungen gibt es 8 Moleküle, davon 2 mit einem 15N-Strang. Wie viel Prozent der Moleküle sind Hybride (ein schwerer, ein leichter Strang)?',
    25,
    '%',
    '2 : 8 · 100 % = 25 %',
    'Die beiden ursprünglichen 15N-Stränge bleiben erhalten und stecken in zwei Hybridmolekülen. Man teilt deren Zahl durch die Gesamtzahl der Moleküle.',
    'Meselson und Stahl bewiesen mit dieser Methode die semikonservative Replikation. Mit jeder Generation sinkt der Anteil der Hybridmoleküle.',
  ),
  tr.calc(
    'nulleffekt',
    'Ein Zählgerät zeigt für eine markierte Probe 1520 Impulse pro Minute. Ohne Probe zählt es als Nulleffekt 20 Impulse pro Minute. Wie hoch ist die Nettozählrate der Probe?',
    1500,
    'Impulse/min',
    '1520 − 20 = 1500 Impulse/min',
    'Der Nulleffekt wird vom gemessenen Wert abgezogen.',
    'Auch ohne Probe misst jedes Zählgerät eine Strahlung, zum Beispiel durch kosmische Strahlung. Erst die Nettozählrate beschreibt die Probe selbst.',
  ),
  tr.mc(
    'hershey-chase',
    'Bakteriophagen mit 32P-markierter DNA und 35S-markierter Proteinhülle infizieren Bakterien. Nach kurzem Schütteln und Zentrifugieren findet man 32P in den Bakterien, 35S im Überstand. Welche Schlussfolgerung ist zulässig?',
    'Die DNA gelangt in die Bakterien und trägt die Information für die Bildung neuer Phagen.',
    [
      'Die Proteinhülle dringt in die Bakterien ein und steuert die Vermehrung der Phagen.',
      'Phosphor ist ein Bestandteil von Proteinen, deshalb liegt das Protein in den Zellen.',
      'Schwefel wird von den Bakterien aktiv ausgeschieden und bleibt deshalb im Überstand.',
    ],
    'Phosphor kommt in der DNA vor, Schwefel in einigen Aminosäuren, aber nicht in der DNA. So ließen sich beide Stoffklassen getrennt verfolgen.',
    'Der Versuch von Hershey und Chase gehört zu den Belegen, dass die DNA Träger der Erbinformation ist. Er setzte Isotope gezielt zur Unterscheidung von DNA und Protein ein.',
  ),
  tr.multi(
    'calvin',
    'Algen erhalten 14CO2. Nach 5 Sekunden Belichtung ist fast nur eine Verbindung markiert, nach 30 Sekunden auch Zucker. Welche Schlüsse sind zulässig? Wähle alle zutreffenden aus.',
    [
      'Die zuerst markierte Verbindung ist ein früheres Zwischenprodukt als der Zucker.',
      'Der Zucker entsteht über Zwischenstufen aus dem Kohlenstoffdioxid.',
      'Die Reihenfolge der Markierung zeigt die Reihenfolge der Reaktionsschritte.',
    ],
    [
      'Zucker entsteht direkt aus Kohlenstoffdioxid in einem einzigen Schritt.',
      'Das Isotop 14C wird nur von toten Zellen aufgenommen.',
      'Ohne Licht bildet sich nach 5 Sekunden bereits die gleiche Menge Zucker.',
    ],
    'Je früher ein Stoff markiert wird, desto näher liegt er am Anfang des Reaktionswegs. Aus der Markierungsfolge lassen sich Stoffwechselwege Schritt für Schritt aufklären.',
    'Calvin und Mitarbeiter nutzten dieses Prinzip, um den Weg des Kohlenstoffs in der Fotosynthese zu klären. Die Verbindungen wurden mit Chromatografie getrennt und über ihre Strahlung nachgewiesen.',
  ),
  tr.mc(
    'eignung',
    'Warum eignet sich das Isotop 14C als Tracer für den Kohlenstoffstoffwechsel?',
    'Es verhält sich chemisch wie 12C, wird eingebaut und lässt sich über seine Strahlung nachweisen.',
    [
      'Es ist deutlich schwerer als 12C und verlangsamt dadurch alle Reaktionen im Stoffwechsel.',
      'Es bildet eigene Stoffe, die in den Zellen sonst nicht vorkommen und daher auffallen.',
      'Es wird nur in Kohlenhydrate eingebaut und umgeht alle anderen Stoffwechselwege.',
    ],
    'Isotope eines Elements haben fast gleiche chemische Eigenschaften, unterscheiden sich aber in der Masse und teils in der Strahlung. Das macht sie als Marker brauchbar.',
    'Wichtig ist, dass die Markierung den Stoffwechsel nicht stört. Bei zu großen Mengen strahlender Stoffe könnte die Strahlung selbst die Zellen schädigen.',
  ),
  tr.match(
    'isotope',
    'Ordne jedes Isotop dem Versuch zu, in dem es eine wichtige Rolle spielte. Eine Verwendung passt zu keinem Isotop.',
    ['32P', '35S', '15N', '18O'],
    [
      'Markierung der DNA im Phagenversuch',
      'Markierung der Proteinhülle im Phagenversuch',
      'Nachweis der semikonservativen DNA-Replikation',
      'Herkunft des Sauerstoffs aus der Fotosynthese',
    ],
    'Altersbestimmung von Holzfunden',
    'Isotope eignen sich als Marker für Elemente, die nur in bestimmten Stoffklassen vorkommen. Phosphor findet sich in der DNA, Schwefel in einigen Aminosäuren.',
    'Für die Altersbestimmung nutzt man dagegen das Isotop 14C und seinen Zerfall. Sie beruht auf demselben Prinzip des radioaktiven Zerfalls.',
  ),
  tr.classify(
    'variablen',
    'Eine Algenkultur erhält 14CO2. Nach verschiedenen Zeiten wird die Radioaktivität in Zuckermolekülen gemessen. Ordne jede Größe der richtigen Rolle zu.',
    ['Unabhängige Variable', 'Abhängige Variable', 'Konstanter Parameter'],
    [
      ['Zeit nach der Zugabe von 14CO2', 0],
      ['Radioaktivität der Zuckermoleküle', 1],
      ['Lichtstärke in allen Ansätzen', 2],
      ['Temperatur der Algenkultur', 2],
      ['Algenmenge je Ansatz', 2],
    ],
    'Gezielt verändert wird nur die Zeit, die Messgröße ist die Radioaktivität. Alles andere wird gleich gehalten, damit die Zeit als einzige Ursache bleibt.',
    'Bei Tracer-Versuchen bestimmt die Wahl der Zeitpunkte die Auflösung. Früh genommene Proben zeigen die ersten Zwischenprodukte.',
  ),
  tr.text(
    'name',
    'Wie nennt man das Verfahren, bei dem Stoffe durch Isotope gekennzeichnet werden, um ihren Weg im Stoffwechsel zu verfolgen? Gib das Verfahren in einem Wort ein.',
    ['Tracer-Methode', 'Tracermethode', 'Isotopenmarkierung', 'Markierung', 'Tracer'],
    'Tracer-Methode (Isotopenmarkierung)',
    'Das englische Wort bedeutet „Spürer“ oder „Fährtenleser“, passend zur Aufgabe des markierten Stoffs.',
    'Die Methode wird auch in der Medizin eingesetzt, zum Beispiel in der Positronen-Emissions-Tomografie. Dort macht ein markierter Zucker aktive Gewebe sichtbar.',
  ),
  tr.multi(
    'kontrollen',
    'Welche Kontrollen sind bei einem Tracer-Versuch mit Algen sinnvoll? Wähle alle zutreffenden aus.',
    [
      'Ein Ansatz im Dunkeln zeigt, ob der Einbau von Licht abhängt.',
      'Ein Ansatz ohne Algen zeigt, ob das Isotop auch unspezifisch haften bleibt.',
      'Der Nulleffekt wird ohne Probe gemessen und von den Messwerten abgezogen.',
    ],
    [
      'Ein Ansatz mit anderem Isotop, anderer Temperatur und anderer Lichtstärke prüft alle Faktoren zugleich.',
      'Ein Ansatz mit doppelter Isotopenmenge ersetzt jede Kontrolle.',
      'Ein Ansatz, der erst nach der Auswertung angesetzt wird, bestätigt das Ergebnis.',
    ],
    'Kontrollen ändern gezielt nur einen Faktor. Werden mehrere Faktoren gleichzeitig verändert, lässt sich keine Ursache mehr zuordnen.',
    'Leerwerte und Kontrollen gehören zum Versuchsdesign wie die eigentliche Messung. Sie machen kleine Effekte erst sicher interpretierbar.',
  ),
)

// ═══ 8. Stress: Adrenalin, Eustress und Disstress (QP eA) ════════════════════

const st = ebank('qp-stress-adrenalin', 'Wikipedia: Stress (Biologie)', `${W}Stress_(Biologie)`)

const pulsVerlauf = (t: number): number => {
  if (t < 2) return 70
  if (t <= 8) return 70 + 40 * (1 - Math.exp(-(t - 2) / 1.5))
  return 70 + (70 + 40 * (1 - Math.exp(-4)) - 70) * Math.exp(-(t - 8) / 3)
}

const STRESS = gen(
  st.sort(
    'signalweg',
    'Bringe die Schritte der schnellen Stressreaktion in die richtige Reihenfolge.',
    [
      'Eine Gefahr wird über Sinnesorgane wahrgenommen',
      'Das Gehirn bewertet die Situation als Bedrohung',
      'Sympathische Nervenfasern aktivieren das Nebennierenmark',
      'Das Nebennierenmark gibt Adrenalin ins Blut ab',
      'Adrenalin bindet an Rezeptoren der Zielorgane',
      'Herzfrequenz und Blutzucker steigen an',
    ],
    'Die Stressreaktion beginnt im Gehirn und läuft über das Nervensystem zum Hormonsystem. Das Blut verteilt das Hormon dann im ganzen Körper.',
    'Diese schnelle Achse wirkt in Sekunden. Eine zweite, langsamere Achse über die Hypophyse und die Nebennierenrinde folgt nach Minuten.',
  ),
  st.cause(
    'adrenalin-wirkung',
    'Wie wirkt Adrenalin auf die Organe? Ordne jeder Zielstruktur die Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Herz', 'Herzfrequenz und Schlagkraft steigen'],
      ['Leber', 'Glykogen wird zu Glucose abgebaut, der Blutzucker steigt'],
      ['Gefäße der Skelettmuskulatur', 'Die Gefäße weiten sich, die Muskeln werden besser durchblutet'],
      ['Verdauungsorgane', 'Durchblutung und Verdauungstätigkeit werden gedrosselt'],
    ],
    ['Die Bronchien verengen sich'],
    'Adrenalin bereitet den Körper auf Kampf oder Flucht vor. Alles, was dafür Energie liefert, wird gefördert, alles Aufschiebbare wird gedrosselt.',
    'Die Bronchien werden durch Adrenalin erweitert, damit mehr Luft in die Lunge strömt. Auch die Pupillen weiten sich.',
    { left: 'Zielstruktur', right: 'Wirkung' },
  ),
  st.classify(
    'eu-dis',
    'Entscheide, ob die Situation eher Eustress oder Disstress auslöst.',
    ['Eustress', 'Disstress'],
    [
      ['Aufregung vor einem Wettkampf, die zur Höchstleistung motiviert', 0],
      ['Dauerhafter Zeitdruck ohne Erholungsphasen über Monate', 1],
      ['Eine herausfordernde Präsentation, die man gut bewältigt', 0],
      ['Anhaltender Streit in der Familie, der schlaflose Nächte verursacht', 1],
      ['Konzentriertes Lernen vor einem Test, das motiviert', 0],
      ['Dauerhaftes Mobbing in der Schule', 1],
    ],
    'Eustress wird als positiv und leistungssteigernd erlebt, Disstress als überfordernd und belastend. Entscheidend sind Dauer, Intensität und die Möglichkeit zur Bewältigung.',
    'Dieselbe Situation kann je nach Person und Lage verschieden wirken. Das Gefühl der Kontrolle spielt dafür eine große Rolle.',
  ),
  st.classify(
    'achsen',
    'Es gibt eine schnelle und eine langsame Stressachse. Ordne jeden Vorgang der richtigen Achse zu.',
    ['Schnelle Achse (Sekunden)', 'Langsame Achse (Minuten)'],
    [
      ['Das Nebennierenmark setzt Adrenalin frei', 0],
      ['Sympathische Nervenfasern aktivieren die Organe', 0],
      ['Die Hypophyse gibt ACTH ins Blut ab', 1],
      ['Die Nebennierenrinde bildet Cortisol', 1],
    ],
    'Die schnelle Achse läuft über Nerven und das Nebennierenmark. Die langsame läuft über Hormone vom Hypothalamus über die Hypophyse zur Nebennierenrinde.',
    'Cortisol wirkt länger als Adrenalin und beeinflusst den Stoffwechsel und die Immunabwehr. Bei Dauerstress bleibt der Cortisolspiegel erhöht.',
  ),
  st.curve(
    'puls',
    'Auf einen Stressor reagiert der Körper mit einem Anstieg der Herzfrequenz, nach Ende des Reizes sinkt sie wieder ab. Man misst die Reaktion im Puls.',
    {
      question:
        'Ein Ruhepuls von 70 Schlägen pro Minute wird gemessen. Zwischen Minute 2 und Minute 8 wird die Person mit einer schwierigen Kopfrechenaufgabe unter Zeitdruck belastet. Zeichne den Verlauf des Pulses von Minute 0 bis 16.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Zeit t in min' },
      yAxis: { min: 60, max: 120, step: 20, label: 'Puls in 1/min' },
      sample: cdSamplesFromFunction(pulsVerlauf, 0, 16, 65),
      features: [
        { type: 'passesThrough', x: 0, y: 70, tolY: 6 },
        { type: 'maximum', x: 8, tol: 2.5 },
        { type: 'monotonic', dir: 'increasing', from: 2.5, to: 7.5, minChange: 15 },
        { type: 'monotonic', dir: 'decreasing', from: 9, to: 15, minChange: 15 },
      ],
      solution: 'Konstant bei etwa 70 bis Minute 2, Anstieg auf etwa 110 bis Minute 8, danach Abfall in Richtung des Ruhepulses.',
      explanation: 'Adrenalin steigert die Herzfrequenz in kurzer Zeit. Nach dem Ende des Stressors wird das Hormon abgebaut, und der Puls kehrt langsam zum Ruhewert zurück.',
    },
  ),
  st.stopRead(
    'stoppuhr-puls',
    'Der Puls lässt sich am Handgelenk zählen. Man misst dabei die Zeit für eine feste Zahl von Schlägen und rechnet auf eine Minute hoch.',
    {
      question: 'Nach 20 Kniebeugen zählt Max 30 Pulsschläge. Die Stoppuhr zeigt die dafür benötigte Zeit. Lies sie ab.',
      value: 22.4,
      solution: 'Die Zeit beträgt 22,4 s.',
      explanation: 'Die Stoppuhr zeigt 22,4 Sekunden. Diese Zeit gehört mit Einheit ins Protokoll.',
    },
  ),
  st.calc(
    'puls-hochrechnung',
    'Max zählt nach einer Belastung 30 Pulsschläge in 22,5 Sekunden. Wie hoch ist sein Puls in Schlägen pro Minute?',
    80,
    '1/min',
    '30 : 22,5 s · 60 s = 80 pro Minute',
    'Man teilt die Zahl der Schläge durch die Zeit und rechnet auf 60 Sekunden um.',
    'Der Ruhepuls eines Erwachsenen liegt meist bei etwa 60 bis 80 Schlägen pro Minute. Nach körperlicher Anstrengung oder Aufregung ist er höher.',
  ),
  st.calc(
    'halbwertszeit',
    'Adrenalin wird im Blut schnell abgebaut. In dieser Aufgabe beträgt die Halbwertszeit 2 Minuten, und direkt nach der Ausschüttung liegt der Spiegel bei 80 pg/mL. Wie hoch ist er nach 6 Minuten?',
    10,
    'pg/mL',
    '6 min : 2 min = 3 Halbierungen; 80 → 40 → 20 → 10',
    'Man bestimmt die Zahl der Halbwertszeiten und halbiert den Wert entsprechend oft.',
    'Die kurze Wirkdauer verhindert, dass der Körper dauerhaft im Alarmzustand bleibt. Nur wenn der Reiz anhält, wird weiter Adrenalin freigesetzt.',
  ),
  st.calc(
    'puls-anstieg',
    'Der Ruhepuls einer Person beträgt 70 Schläge pro Minute, unter Stress steigt er auf 112. Um wie viel Prozent hat er zugenommen?',
    60,
    '%',
    '(112 − 70) : 70 · 100 % = 60 %',
    'Man bildet die Differenz, teilt sie durch den Ausgangswert und rechnet in Prozent um.',
    'Die prozentuale Änderung ermöglicht den Vergleich von Personen mit verschiedenem Ruhepuls. Sie wird in Studien zur Stressreaktion häufig angegeben.',
  ),
  st.mc(
    'leistung',
    'Warum kann kurzzeitiger Stress die Leistung steigern?',
    'Adrenalin mobilisiert Energie und verbessert die Muskeldurchblutung, sodass kurzfristig mehr möglich ist.',
    [
      'Die Stresshormone verlangsamen den Stoffwechsel und sparen Energie für den Test.',
      'Cortisol hemmt vorübergehend alle Sinnesorgane und erleichtert so die Konzentration.',
      'Die Nebennieren ersetzen die Nahrung, die Energie für die Muskeln wird dort selbst gebildet.',
    ],
    'Ein mäßiges Erregungsniveau fördert Aufmerksamkeit und Leistungsbereitschaft. Wird der Stress zu stark oder zu lang, kehrt sich der Effekt um.',
    'Der Zusammenhang zwischen Erregung und Leistung wird oft als umgekehrte U-Kurve beschrieben. Zu wenig und zu viel Stress mindern die Leistung.',
  ),
  st.multi(
    'chronischer-stress',
    'Welche Folgen kann dauerhafter Disstress haben? Wähle alle zutreffenden aus.',
    [
      'Ein erhöhter Blutdruck und ein größeres Herz-Kreislauf-Risiko',
      'Eine geschwächte Immunabwehr durch dauerhaft erhöhten Cortisolspiegel',
      'Schlafstörungen und anhaltende Erschöpfung',
    ],
    [
      'Eine dauerhaft niedrigere Herzfrequenz im Ruhezustand',
      'Eine beschleunigte Wundheilung durch erhöhte Cortisolwerte',
      'Eine verbesserte Verdauung durch gesteigerte Darmdurchblutung',
    ],
    'Der Körper ist für kurze Alarmphasen gebaut, nicht für Dauerbetrieb. Bleibt die Erholung aus, erhöht das die Belastung von Herz, Gefäßen und Immunsystem.',
    'Hans Selye beschrieb die Reaktion auf Dauerbelastung als Allgemeines Anpassungssyndrom. Am Ende steht bei anhaltendem Stress die Erschöpfung.',
  ),
  st.multi(
    'bewaeltigung',
    'Welche Maßnahmen helfen bei der Stressbewältigung? Wähle alle zutreffenden aus.',
    [
      'Regelmäßige Bewegung, die Stresshormone abbaut und die Erholung fördert',
      'Entspannungsverfahren wie die progressive Muskelentspannung',
      'Aufgaben planen und bewusst Pausen einplanen',
    ],
    [
      'Müdigkeit dauerhaft mit Aufputschmitteln überdecken',
      'Soziale Kontakte meiden, um Reize zu verringern',
      'Schlaf zugunsten zusätzlicher Lernzeit kürzen',
    ],
    'Wirksame Strategien senken die körperliche Erregung oder verändern die Bewertung der Situation. Substanzen und Rückzug lösen das Problem nicht, sondern verschieben es.',
    'Auch soziale Unterstützung gilt als wichtiger Schutzfaktor. Wer Belastungen teilen kann, erlebt sie als besser bewältigbar.',
  ),
  st.match(
    'begriffe',
    'Ordne den Begriffen der Stressforschung ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Stressor', 'Adrenalin', 'Cortisol', 'Anpassungssyndrom'],
    [
      'Reiz, der eine Stressreaktion auslöst',
      'Hormon des Nebennierenmarks mit schneller Wirkung',
      'Hormon der Nebennierenrinde mit länger anhaltender Wirkung',
      'Abfolge aus Alarm, Widerstand und Erschöpfung',
    ],
    'Hormon der Bauchspeicheldrüse, das den Blutzucker senkt',
    'Reize können körperlich sein, etwa Kälte oder Lärm, oder psychisch, etwa Prüfungsdruck. Die Reaktion des Körpers verläuft in ähnlichen Bahnen.',
    'Das Hormon Insulin wirkt dem Adrenalin entgegen, da es den Blutzucker senkt. Beide Hormone regeln gemeinsam den Energiehaushalt.',
  ),
  st.sort(
    'selye',
    'Hans Selye beschrieb die Reaktion des Körpers auf Dauerstress in drei Phasen. Bringe sie in die richtige Reihenfolge.',
    ['Alarmreaktion', 'Widerstandsphase', 'Erschöpfungsphase'],
    'Auf die erste Aktivierung folgt eine Phase erhöhter Widerstandsfähigkeit. Hält der Stress an, sind die Reserven irgendwann aufgebraucht.',
    'Das Modell wurde an Tieren entwickelt und später auf den Menschen übertragen. Es erklärt, warum Dauerbelastung krank machen kann.',
  ),
  st.text(
    'hormon',
    'Wie heißt das Hormon des Nebennierenmarks, das den Körper in Sekunden auf Kampf oder Flucht vorbereitet?',
    ['Adrenalin', 'Epinephrin'],
    'Adrenalin',
    'Das Hormon wird auch als Epinephrin bezeichnet. Es wirkt zusammen mit Noradrenalin.',
    'Als Medikament wird es unter anderem bei allergischen Notfällen und bei Herzstillstand eingesetzt. Dort nutzt man seine kreislaufanregende Wirkung.',
  ),
  st.classify(
    'organe',
    'Adrenalin bereitet den Körper auf Leistung vor. Entscheide, ob die Funktion gefördert oder gedrosselt wird.',
    ['Wird gefördert', 'Wird gedrosselt'],
    [
      ['Durchblutung der Skelettmuskulatur', 0],
      ['Schlagkraft des Herzens', 0],
      ['Weite der Bronchien', 0],
      ['Tätigkeit der Verdauungsdrüsen', 1],
      ['Durchblutung der Darmwand', 1],
      ['Freisetzung von Glucose aus der Leber', 0],
    ],
    'Alles, was kurzfristig Energie und Sauerstoff liefert, wird verstärkt. Aufgaben, die man aufschieben kann, werden zurückgestellt.',
    'Dadurch lassen sich viele Stresssymptome erklären, zum Beispiel Herzklopfen, kalte Hände oder ein flaues Gefühl im Magen. Der Körper ist auf Leistung statt auf Verdauung eingestellt.',
  ),
)

// ═══ 9. Sucht, Prävention, lebensrettende Sofortmaßnahmen (QP eA) ════════════

const su = ebank('qp-sucht-praevention-sofortmassnahmen', 'Wikipedia: Sucht', `${W}Sucht`)

const SUCHT = gen(
  su.sort(
    'reanimation',
    'Eine erwachsene Person liegt bewusstlos am Boden. Bringe die Maßnahmen der Ersten Hilfe in die richtige Reihenfolge, wenn sie nicht normal atmet.',
    [
      'Gefahrenlage prüfen, die Person ansprechen und vorsichtig schütteln',
      'Atemwege freimachen und bis zu 10 Sekunden die Atmung prüfen',
      'Notruf 112 absetzen',
      '30 Herzdruckmassagen in der Mitte des Brustkorbs',
      '2 Beatmungen geben',
      'Im Wechsel 30 : 2 weitermachen, bis der Rettungsdienst übernimmt',
    ],
    'Erst muss klar sein, dass die Person nicht reagiert und nicht normal atmet. Dann wird Hilfe gerufen, bevor die Wiederbelebung beginnt.',
    'Ohne Kreislauf wird das Gehirn nicht mit Sauerstoff versorgt, nach wenigen Minuten drohen bleibende Schäden. Frühe Herzdruckmassage verbessert die Überlebenschance erheblich.',
  ),
  su.sort(
    'seitenlage',
    'Eine bewusstlose Person atmet normal. Bringe die Schritte zur stabilen Seitenlage in die richtige Reihenfolge.',
    [
      'Neben die Person knien und ihre Beine strecken',
      'Den nahen Arm angewinkelt nach oben legen',
      'Den fernen Arm über die Brust legen, den Handrücken an die nahe Wange',
      'Das ferne Bein beugen und die Person am Knie zu sich herüberziehen',
      'Das obere Bein rechtwinklig ausrichten, den Kopf überstrecken und den Mund öffnen',
      'Notruf absetzen und die Atmung weiter kontrollieren',
    ],
    'Die Lage verhindert, dass Zunge oder Erbrochenes die Atemwege verlegen. Die Atmung wird bis zum Eintreffen der Rettungskräfte beobachtet.',
    'Die stabile Seitenlage ist nur für Personen geeignet, die atmen. Bei fehlender normaler Atmung beginnt stattdessen die Wiederbelebung.',
  ),
  su.cause(
    'droge-synapse',
    'Wie greifen Drogen in die Übertragung an Synapsen des Belohnungssystems ein? Ordne jedem Stoff den Wirkmechanismus zu. Ein Mechanismus passt nicht.',
    [
      ['Kokain', 'Hemmt die Wiederaufnahme von Dopamin, es bleibt länger im synaptischen Spalt'],
      ['Nikotin', 'Bindet an nikotinische Acetylcholin-Rezeptoren und fördert die Dopaminfreisetzung'],
      ['Heroin und andere Opioide', 'Aktivieren Opioid-Rezeptoren und enthemmen dadurch dopaminbildende Neurone'],
    ],
    ['Beschleunigt den enzymatischen Abbau von Dopamin im synaptischen Spalt'],
    'Alle diese Stoffe erhöhen die Dopaminwirkung im Belohnungssystem, aber an verschiedenen Stellen. Die Verstärkung wird als Belohnung erlebt und festigt das Verhalten.',
    'Das Belohnungssystem hat sich entwickelt, um lebenswichtiges Verhalten wie Essen oder Fortpflanzung zu verstärken. Drogen nutzen denselben Weg, aber unnatürlich stark.',
    { left: 'Stoff', right: 'Wirkmechanismus' },
  ),
  su.cause(
    'toleranz-entzug',
    'Wie entstehen Toleranz und Entzug? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Dauerhafter Konsum einer Droge', 'Rezeptoren werden herunterreguliert, die gleiche Dosis wirkt schwächer'],
      ['Plötzliches Absetzen nach langem Konsum', 'Die Gegenregulation überwiegt und löst Entzugssymptome aus'],
      ['Wiederholte Dopaminfreisetzung nach dem Konsum', 'Reize der Umgebung werden mit der Droge verknüpft und wecken Verlangen'],
    ],
    ['Der Körper bildet dauerhaft mehr Dopamin, sodass die Droge überflüssig wird'],
    'Das Gehirn gleicht fortgesetzte Reizung durch Gegenregulation aus. Wird der Reiz weggenommen, fehlt diese Gegenwirkung nicht, und der Körper gerät aus dem Gleichgewicht.',
    'Toleranz zwingt zur Dosissteigerung und erhöht damit das Risiko einer Vergiftung. Entzugssymptome sind je nach Substanz unterschiedlich und können gefährlich sein.',
    { left: 'Ursache', right: 'Folge' },
  ),
  su.classify(
    'risiko-schutz',
    'Ordne die Faktoren zu, die das Risiko für eine Abhängigkeit erhöhen oder senken.',
    ['Risikofaktor', 'Schutzfaktor'],
    [
      ['Leichte Verfügbarkeit der Substanz im Freundeskreis', 0],
      ['Stabile und vertrauensvolle Beziehung zu Bezugspersonen', 1],
      ['Hoher Gruppendruck zum Probieren', 0],
      ['Gute Fähigkeit, Konflikte und Stress zu bewältigen', 1],
      ['Früher Beginn des Konsums im Jugendalter', 0],
      ['Sinnvolle Freizeitaktivitäten, zum Beispiel im Sportverein', 1],
    ],
    'Sucht entsteht aus dem Zusammenspiel mehrerer Faktoren und nicht aus einer einzelnen Ursache. Schutzfaktoren wirken wie ein Gegengewicht zu Belastungen.',
    'Präventionsprogramme setzen deshalb meist auf Stärkung von Lebenskompetenzen. Informationen allein verändern das Verhalten nur wenig.',
  ),
  su.classify(
    'praevention-ebene',
    'Ordne die Maßnahmen der Ebene der Prävention zu.',
    ['Primärprävention', 'Sekundärprävention', 'Tertiärprävention'],
    [
      ['Schulprojekt zur Stärkung von Lebenskompetenzen vor dem ersten Konsum', 0],
      ['Kurzberatung für Jugendliche, die erstmals riskant Alkohol konsumieren', 1],
      ['Rückfallprophylaxe nach einer Entzugsbehandlung', 2],
      ['Aufklärung in der Klasse über die Risiken von Cannabis', 0],
      ['Früherkennung und Beratung bei auffälligem Konsum', 1],
      ['Selbsthilfegruppe nach abgeschlossener Therapie', 2],
    ],
    'Die Primärprävention will das Entstehen von Problemen verhindern, die Sekundärprävention erkennt sie früh, die Tertiärprävention begrenzt Folgen und Rückfälle. Die Ebenen unterscheiden sich im Zeitpunkt.',
    'Maßnahmen wirken am besten, wenn sie früh beginnen und mehrere Ebenen verbinden. Schule, Familie und Beratungsstellen ergänzen sich.',
  ),
  su.curve(
    'toleranz-kurve',
    'Bei regelmäßigem Konsum gewöhnt sich der Körper an einen Stoff. Dadurch muss die Dosis erhöht werden, um dieselbe Wirkung zu erzielen.',
    {
      question:
        'Eine Person nimmt über 24 Wochen regelmäßig eine Substanz. In dieser Aufgabe gilt für die Dosis, die für die gleiche Wirkung nötig ist, D(t) = 10 + 40 · (1 − e^(−t/6)) in mg (t in Wochen). Zeichne den Dosisbedarf in Abhängigkeit von der Zeit.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Zeit t in Wochen' },
      yAxis: { min: 0, max: 60, step: 10, label: 'Nötige Dosis in mg' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 10 + 40 * (1 - Math.exp(-t / 6)), 0, 24, 49) },
      tolerance: { abs: 5 },
      features: [
        { type: 'passesThrough', x: 0, y: 10, tolY: 5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 24 },
      ],
      solution: 'Kurve beginnt bei 10 mg, steigt anfangs steil und flacht ab, nach 24 Wochen sind es etwa 49 mg.',
      explanation: 'Die Toleranz entwickelt sich zunächst rasch und nähert sich dann einem Grenzwert. Die Dosis, die zu Beginn wirkte, reicht nach einigen Wochen nicht mehr aus.',
    },
  ),
  su.stopRead(
    'stoppuhr-kompression',
    'Bei der Herzdruckmassage empfiehlt man eine Frequenz von etwa 100 bis 120 Kompressionen pro Minute. In Übungen wird die Zeit für eine Serie gemessen.',
    {
      question: 'Beim Training an einer Übungspuppe werden 30 Herzdruckmassagen gezählt. Die Stoppuhr zeigt die Zeit für die Serie. Lies sie ab.',
      value: 16.2,
      solution: 'Die Zeit beträgt 16,2 s.',
      explanation: 'Die Stoppuhr zeigt 16,2 Sekunden. Daraus lässt sich die Kompressionsfrequenz berechnen.',
    },
  ),
  su.calc(
    'frequenz',
    'Bei einer Übung werden 30 Herzdruckmassagen in 18 Sekunden gegeben. Wie hoch ist die Kompressionsfrequenz pro Minute?',
    100,
    '1/min',
    '30 : 18 s · 60 s = 100 pro Minute',
    'Man teilt die Zahl der Kompressionen durch die Zeit und rechnet auf 60 Sekunden um.',
    'Empfohlen werden 100 bis 120 Kompressionen pro Minute bei einer Drucktiefe von etwa 5 bis 6 Zentimetern. Die richtige Frequenz lässt sich mit dem Takt bekannter Lieder üben.',
  ),
  su.calc(
    'promille',
    'Eine Person (80 kg) trinkt 56 g reinen Alkohol. Mit der Widmark-Formel c = m / (Körpermasse · r) und r = 0,7 (in dieser Aufgabe gegeben) lässt sich die höchste Blutalkoholkonzentration ohne Abbau abschätzen. Wie hoch ist sie in Promille (g/kg)?',
    1,
    '‰',
    '56 g : (80 kg · 0,7) = 1,0 ‰',
    'Man teilt die Alkoholmenge durch das Produkt aus Körpermasse und Verteilungsfaktor.',
    'Der Verteilungsfaktor berücksichtigt, dass sich Alkohol nur im Körperwasser verteilt. Er ist bei Frauen im Mittel kleiner als bei Männern, daher steigt der Wert bei gleicher Menge höher.',
  ),
  su.calc(
    'abbau',
    'Die Leber baut in dieser Aufgabe etwa 0,15 Promille Alkohol pro Stunde ab. Eine Person hat 1,2 Promille im Blut und trinkt nichts mehr. Nach wie vielen Stunden ist der Alkohol abgebaut?',
    8,
    'Stunden',
    '1,2 ‰ : 0,15 ‰/h = 8 h',
    'Man teilt den Ausgangswert durch den Abbau pro Stunde.',
    'Der Abbau lässt sich nicht beschleunigen, weder durch Kaffee noch durch Bewegung. Nur Zeit senkt den Blutalkoholspiegel.',
  ),
  su.mc(
    'dopamin',
    'Welche Aussage über Dopamin im Belohnungssystem trifft zu?',
    'Es wird bei Belohnungen freigesetzt und verstärkt das Verhalten, das dazu geführt hat.',
    [
      'Es ist ein Hormon der Bauchspeicheldrüse, das den Blutzucker senkt und müde macht.',
      'Es hemmt die Aktivität der Nervenzellen im Belohnungssystem und dämpft das Verlangen.',
      'Es wird ausschließlich durch Drogen freigesetzt und fehlt im Gehirn Gesunder.',
    ],
    'Dopamin wirkt als Botenstoff im Gehirn und sorgt für Motivation und Lernen aus Erfolg. Drogen steigern seine Wirkung über das natürliche Maß hinaus.',
    'Das mesolimbische Belohnungssystem verbindet Bereiche im Mittelhirn mit dem Nucleus accumbens. Auch Essen, Musik und soziale Anerkennung aktivieren es.',
  ),
  su.multi(
    'notruf',
    'Welche Angaben gehören in einen Notruf? Wähle alle zutreffenden aus.',
    [
      'Wo ist es passiert, mit möglichst genauer Ortsangabe',
      'Was ist passiert',
      'Wie viele Betroffene gibt es',
    ],
    [
      'Der Beruf der Eltern des Betroffenen',
      'Die Uhrzeit der letzten Mahlzeit des Betroffenen',
      'Die Versicherungsnummer des Betroffenen',
    ],
    'Die Leitstelle braucht Ort, Art des Notfalls, Zahl der Betroffenen und Art der Verletzungen. Danach wartet man auf Rückfragen und beendet das Gespräch nicht von sich aus.',
    'Die europaweite Notrufnummer 112 ist kostenlos und immer erreichbar. Wer Hilfe holt, bleibt wenn möglich beim Betroffenen.',
  ),
  su.match(
    'substanz-angriff',
    'Ordne jeder Substanz ihren Angriffspunkt im Nervensystem zu. Ein Angriffspunkt passt zu keiner Substanz.',
    ['Nikotin', 'Kokain', 'Ethanol', 'Morphin'],
    [
      'Nikotinische Acetylcholin-Rezeptoren',
      'Dopamin-Transporter in der Präsynapse',
      'Verstärkt die Wirkung des hemmenden Botenstoffs GABA',
      'Opioid-Rezeptoren',
    ],
    'Hemmt die Acetylcholinesterase im synaptischen Spalt',
    'Die Substanzen verändern die Signalübertragung an Synapsen an unterschiedlichen Stellen. Gemeinsam ist, dass sie die Aktivität des Belohnungssystems steigern.',
    'Hemmstoffe der Acetylcholinesterase kommen in manchen Nervengiften und Medikamenten vor. Sie wirken ganz anders als die klassischen Suchtstoffe.',
  ),
  su.text(
    'toleranz-begriff',
    'Wie nennt man es, wenn bei gleichbleibender Dosis einer Droge die Wirkung nachlässt und die Dosis erhöht werden muss?',
    ['Toleranz', 'Toleranzentwicklung', 'Gewöhnung'],
    'Toleranz',
    'Der Begriff beschreibt die abnehmende Empfindlichkeit des Körpers gegenüber dem Stoff.',
    'Diese Entwicklung ist eines der Merkmale der Abhängigkeit. Sie beruht auf Anpassungen an den Zielstrukturen im Gehirn.',
  ),
  su.multi(
    'abhaengigkeit',
    'Welche Merkmale gehören zum Abhängigkeitssyndrom? Wähle alle zutreffenden aus.',
    [
      'Ein starkes, kaum zu unterdrückendes Verlangen nach der Substanz',
      'Eingeschränkte Kontrolle über Beginn, Menge und Ende des Konsums',
      'Entzugssymptome beim Absetzen oder Verringern der Substanz',
    ],
    [
      'Eine mit der Zeit abnehmende Dosis, die für die gleiche Wirkung nötig ist',
      'Gleichgültigkeit gegenüber dem Stoff und seinen Folgen',
      'Eine spontan wieder normalisierte Empfindlichkeit des Belohnungssystems',
    ],
    'Abhängigkeit zeigt sich in mehreren Merkmalen gleichzeitig und nicht nur in der Menge des Konsums. Wer weiterkonsumiert, obwohl er Schäden erlebt, zeigt ein weiteres Zeichen.',
    'Fachleute nutzen diese Kriterien, um Abhängigkeit von bloßem Konsum zu unterscheiden. Sie gelten für Alkohol, Nikotin und viele andere Stoffe gleichermaßen.',
  ),
)

// ═══ 10. Neuronale Plastizität, Langzeitpotenzierung (QP eA) ═════════════════

const np = ebank('qp-neuronale-plastizitaet', 'Wikipedia: Neuronale Plastizität', `${W}Neuronale_Plastizit%C3%A4t`)

const NEURONALE_PLASTIZITAET = gen(
  np.sort(
    'ltp',
    'Bringe die Schritte der Langzeitpotenzierung (LTP) an einer Synapse in die richtige Reihenfolge.',
    [
      'Eine Nervenzelle sendet wiederholt starke Signale und setzt viel Glutamat frei',
      'Glutamat bindet an AMPA- und NMDA-Rezeptoren der Empfängerzelle',
      'Die Depolarisation entfernt den Magnesium-Block der NMDA-Kanäle',
      'Calcium-Ionen strömen in die Empfängerzelle ein',
      'Signalketten bauen zusätzliche AMPA-Rezeptoren in die Membran ein',
      'Dieselbe Reizung löst danach eine stärkere Antwort aus',
    ],
    'Die Verstärkung beruht auf einer Kette von Ereignissen, die bei starker und wiederholter Aktivierung der Synapse ausgelöst wird. Am Ende steht eine dauerhaft höhere Empfindlichkeit.',
    'Die Langzeitpotenzierung wurde im Hippocampus entdeckt, einem Gehirnbereich, der für Gedächtnisbildung wichtig ist. Sie gilt als zellulärer Mechanismus des Lernens.',
  ),
  np.cause(
    'hebb',
    'Wie verändert Aktivität die Verschaltung im Gehirn? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Zwei verbundene Nervenzellen sind häufig gleichzeitig aktiv', 'Die Synapse zwischen ihnen wird verstärkt'],
      ['Eine Synapse wird über lange Zeit kaum genutzt', 'Die Verbindung wird abgeschwächt oder abgebaut'],
      ['Eine Fertigkeit wird wiederholt geübt', 'Die beteiligten Netze werden effizienter verschaltet'],
    ],
    ['Nach jeder Übung bilden sich im Kleinhirn sofort neue Nervenzellen'],
    'Die Regel „Gemeinsam aktive Zellen verschalten sich stärker“ geht auf Donald Hebb zurück. Wiederholte Aktivierung stärkt, fehlende Nutzung schwächt.',
    'So passt sich das Gehirn der Nutzung an. Besonders in der Kindheit werden ungenutzte Verbindungen abgebaut.',
    { left: 'Ursache', right: 'Folge' },
  ),
  np.img(
    'neuron-informationsfluss',
    'Informationen werden von Nervenzellen aufgenommen, weitergeleitet und weitergegeben. Beschrifte die Teile der Nervenzelle, die dabei eine Rolle spielen.',
    NEURON_ASSET_LK,
    ['dendriten', 'axon', 'endknoepfchen'],
    ['Ranvier-Schnürring'],
    'Die Dendriten nehmen Signale anderer Zellen auf, das Axon leitet sie weiter, und an den Endknöpfchen werden sie an die nächste Zelle übertragen. Die Synapse liegt zwischen Endknöpfchen und Empfängerzelle.',
    'Die Verbindungsstellen zwischen Nervenzellen sind die Orte der Plastizität. Hier entscheidet sich, wie stark ein Signal weitergegeben wird.',
  ),
  np.img(
    'neuron-bau',
    'Beschrifte weitere Teile der Nervenzelle.',
    NEURON_ASSET_LK,
    ['soma', 'kern', 'myelin'],
    ['Dendriten'],
    'Im Zellkörper liegt der Zellkern mit dem Erbgut. Die Myelinscheide, die vom Axon durch Hüllzellen gebildet wird, isoliert das Axon und beschleunigt die Weiterleitung.',
    'Veränderungen der Genaktivität im Zellkern sind nötig, damit eine Verstärkung dauerhaft bleibt. Dafür werden neue Proteine gebildet.',
  ),
  np.curve(
    'vergessenskurve',
    'Ohne Wiederholung nimmt das Behalten gelernter Inhalte zunächst schnell ab und nähert sich später einem niedrigeren Wert. Der Verlauf ist als Vergessenskurve bekannt.',
    {
      question:
        'Gelernte Vokabeln werden nicht wiederholt. In dieser Aufgabe gilt für den behaltenen Anteil R(t) = 20 + 80 · e^(−t/1,5) in Prozent (t in Tagen). Zeichne den behaltenen Anteil für 0 bis 8 Tage.',
      xAxis: { min: 0, max: 8, step: 2, label: 'Zeit t in Tagen' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Behaltener Anteil in %' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 20 + 80 * Math.exp(-t / 1.5), 0, 8, 33) },
      tolerance: { abs: 8 },
      features: [
        { type: 'passesThrough', x: 0, y: 100, tolY: 6 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 8 },
      ],
      solution: 'Steiler Abfall von 100 % in den ersten Tagen, danach flacher, Annäherung an etwa 20 %.',
      explanation: 'Nicht gefestigte Synapsenveränderungen klingen schnell ab. Bereits Gefestigtes bleibt dagegen lange erhalten.',
    },
  ),
  np.curve(
    'lernkurve',
    'Beim Üben nimmt die Leistung zu Beginn rasch zu. Später wird jeder weitere Fortschritt kleiner, weil die Verbindungen bereits gut gefestigt sind.',
    {
      question:
        'Eine Person lernt eine Liste von 20 Wörtern. In dieser Aufgabe gilt für die Zahl der richtig wiedergegebenen Wörter W(n) = 20 · (1 − e^(−n/3)) nach n Lernrunden. Zeichne W für 0 bis 10 Lernrunden.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Lernrunden n' },
      yAxis: { min: 0, max: 20, step: 5, label: 'Richtige Wörter' },
      target: { type: 'samples', points: cdSamplesFromFunction((n) => 20 * (1 - Math.exp(-n / 3)), 0, 10, 41) },
      tolerance: { abs: 2 },
      features: [
        { type: 'passesThrough', x: 0, y: 0, tolY: 1.5 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10 },
      ],
      solution: 'Steiler Anstieg zu Beginn, danach flacher; nach 10 Runden etwa 19 Wörter.',
      explanation: 'Mit jeder Runde nimmt die Zahl der noch nicht gelernten Wörter ab. Dadurch wird der Zuwachs pro Runde kleiner.',
    },
  ),
  np.calc(
    'behalten',
    'Von 40 gelernten Vokabeln kennt eine Schülerin nach einer Woche ohne Wiederholung noch 14. Wie viel Prozent hat sie behalten?',
    35,
    '%',
    '14 : 40 · 100 % = 35 %',
    'Man teilt die Zahl der behaltenen Vokabeln durch die Zahl der gelernten und multipliziert mit 100.',
    'Wiederholung in wachsenden Abständen festigt Gedächtnisinhalte deutlich besser als einmaliges Lernen. Dadurch wird der Anteil, der behalten wird, erheblich größer.',
  ),
  np.calc(
    'epsp-zunahme',
    'Vor einer hochfrequenten Reizung beträgt die Antwort einer Synapse 2,0 mV. Eine Stunde danach misst man bei gleicher Reizstärke 3,5 mV. Um wie viel Prozent hat die Antwort zugenommen?',
    75,
    '%',
    '(3,5 − 2,0) mV : 2,0 mV · 100 % = 75 %',
    'Man bildet die Differenz, teilt sie durch den Ausgangswert und rechnet in Prozent um.',
    'Eine solche anhaltende Zunahme ist das Kennzeichen der Langzeitpotenzierung. Sie wird mit Elektroden an Gehirnschnitten gemessen.',
  ),
  np.mc(
    'nmda',
    'Der NMDA-Rezeptor wird manchmal als Koinzidenzdetektor bezeichnet. Warum?',
    'Er öffnet erst, wenn Glutamat gebunden ist und die Membran gleichzeitig ausreichend depolarisiert ist.',
    [
      'Er öffnet nur, wenn GABA bindet und die Membran gleichzeitig hyperpolarisiert wird.',
      'Er leitet ausschließlich Chlorid-Ionen und hemmt dadurch die Empfängerzelle.',
      'Er wird erst durch Hormone aktiviert, die über das Blut zur Synapse gelangen.',
    ],
    'Der Kanal ist in Ruhe durch ein Magnesium-Ion blockiert. Nur wenn Sender und Empfänger gleichzeitig aktiv sind, wird er geöffnet und lässt Calcium einströmen.',
    'Dadurch erkennt die Synapse, ob zwei Zellen gleichzeitig aktiv waren. Das entspricht der Hebb-Regel auf molekularer Ebene.',
  ),
  np.multi(
    'plastizitaet-aussagen',
    'Welche Aussagen zur neuronalen Plastizität sind richtig? Wähle alle richtigen aus.',
    [
      'Sie ermöglicht, dass sich Verschaltungen durch Erfahrung verändern.',
      'Auch im Erwachsenenalter bleibt das Gehirn veränderbar, aber weniger stark als in sensiblen Phasen der Kindheit.',
      'Schlaf unterstützt die Festigung von Gedächtnisinhalten.',
    ],
    [
      'Nach der Pubertät können keine neuen Synapsen mehr entstehen.',
      'Ein einzelnes Neuron speichert eine Erinnerung vollständig.',
      'Die Zahl der Nervenzellen allein bestimmt die Lernfähigkeit.',
    ],
    'Erinnerungen sind in Netzwerken gespeichert, nicht in einzelnen Zellen. Ob ein Netzwerk entsteht, hängt von Nutzung, Schlaf und Alter ab.',
    'Im Schlaf werden Gedächtnisinhalte im Gehirn erneut aktiviert und gefestigt. Schlafmangel verschlechtert deshalb das Lernen.',
  ),
  np.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Langzeitpotenzierung (LTP)', 'Langzeitdepression (LTD)', 'Neuronale Plastizität', 'Hippocampus'],
    [
      'Anhaltende Verstärkung einer Synapse nach starker Aktivierung',
      'Anhaltende Abschwächung einer Synapse nach schwacher, langsamer Aktivierung',
      'Veränderbarkeit von Synapsen und Netzwerken durch Erfahrung',
      'Hirnstruktur mit wichtiger Rolle bei der Bildung neuer Gedächtnisinhalte',
    ],
    'Zeitspanne, in der kein neues Aktionspotenzial entstehen kann',
    'Die Veränderbarkeit der Synapsen geht in beide Richtungen. Verstärkung und Abschwächung zusammen formen die Netzwerke.',
    'Die Refraktärzeit ist keine Eigenschaft der Synapse, sondern der Nervenzellmembran. Sie hat mit Lernen nichts zu tun.',
  ),
  np.classify(
    'gedaechtnis',
    'Ordne die Beispiele dem Kurzzeit- oder dem Langzeitgedächtnis zu.',
    ['Kurzzeitgedächtnis', 'Langzeitgedächtnis'],
    [
      ['Eine Telefonnummer, die man nur kurz im Kopf behält', 0],
      ['Das Fahrradfahren, das man über Jahre beherrscht', 1],
      ['Eine gerade gehörte Folge von fünf Zahlen', 0],
      ['Wissen über die Hauptstädte aus dem Schulunterricht', 1],
    ],
    'Das Kurzzeitgedächtnis hält wenige Informationen für Sekunden bis Minuten bereit. Im Langzeitgedächtnis sind Inhalte dauerhaft, wenn sie durch Wiederholung gefestigt wurden.',
    'Die Überführung ins Langzeitgedächtnis braucht strukturelle Veränderungen an Synapsen. Dazu müssen neue Proteine gebildet werden.',
  ),
  np.classify(
    'lernstrategien',
    'Welche Lernstrategien fördern die Festigung von Gedächtnisinhalten, welche behindern sie?',
    ['Fördert die Festigung', 'Behindert die Festigung'],
    [
      ['Lernen in mehreren kurzen Einheiten, über Tage verteilt', 0],
      ['Ausreichend Schlaf nach dem Lernen', 0],
      ['Regelmäßiges Abfragen des gelernten Stoffs', 0],
      ['Die Nacht vor der Prüfung ohne Schlaf durchlernen', 1],
      ['Den Stoff nur einmal durchlesen', 1],
      ['Beim Lernen ständig vom Smartphone ablenken lassen', 1],
    ],
    'Wiederholte Aktivierung in zeitlichem Abstand verstärkt dieselben Verbindungen mehrfach. Schlaf und Aufmerksamkeit sind Voraussetzungen, damit die Verstärkung gelingt.',
    'Aktives Abrufen festigt Gedächtnisinhalte stärker als passives Lesen. Lernforschung belegt diesen Effekt immer wieder.',
  ),
  np.text(
    'calcium',
    'Welches Ion strömt bei der Langzeitpotenzierung durch den NMDA-Rezeptor in die Empfängerzelle und startet dort Signalketten? Nenne das Element.',
    ['Calcium', 'Ca2+', 'Calciumionen', 'Calcium-Ionen', 'Kalzium'],
    'Calcium (Ca²⁺)',
    'Das Ion dient in der Zelle als Botenstoff, der Enzyme aktiviert. Es gehört zu den wichtigsten Signalstoffen im Zellinneren.',
    'Eine zu hohe Konzentration dieser Ionen kann Nervenzellen schädigen. Deshalb ist der Einstrom streng kontrolliert.',
  ),
  np.mc(
    'taxifahrer',
    'Bei erfahrenen Taxifahrern einer Großstadt war ein Bereich des Hippocampus größer als bei Vergleichspersonen. Welche Deutung ist vorsichtig und zutreffend?',
    'Die Struktur kann auf Beanspruchung reagieren; die Ursache belegen erst Messungen vor und nach der Ausbildung.',
    [
      'Ein größerer Hippocampus ist angeboren und führt dazu, dass man Taxifahrer wird, und er verändert sich nie.',
      'Das Gehirn wächst durch jede Berufstätigkeit gleichermaßen an derselben Stelle.',
      'Der Befund beweist, dass sich das Gehirn im Erwachsenenalter nicht mehr verändert.',
    ],
    'Ein Unterschied zwischen zwei Gruppen kann viele Ursachen haben. Belastbarer sind Untersuchungen, die dieselben Personen vor und nach einer Lernphase vergleichen.',
    'Der Befund passt zur Vorstellung, dass räumliches Lernen den Hippocampus beansprucht. Querschnittsdaten allein belegen die Ursache nicht. Dafür braucht man Messungen derselben Personen im Verlauf.',
  ),
)

// ═══ 11. Mutationstypen und Modifikation (QP eA) ═════════════════════════════

const mt = ebank('qp-mutationstypen-modifikation', 'Wikipedia: Mutation', `${W}Mutation`)

const reaktionsnorm = (t: number): number => 40 * Math.exp(-(((t - 22) / 9) ** 2))
const variation = (x: number): number => 60 * Math.exp(-0.5 * ((x - 14) / 1.5) ** 2)

const MUTATIONSTYPEN = gen(
  mt.classify(
    'typ',
    'Ordne jedes Beispiel der richtigen Veränderung zu.',
    ['Genommutation', 'Chromosomenmutation', 'Genmutation', 'Modifikation'],
    [
      ['Trisomie 21 mit 47 Chromosomen', 0],
      ['Verlust eines Stücks vom kurzen Arm des Chromosoms 5 (Cri-du-chat-Syndrom)', 1],
      ['Basenaustausch im Gen für die β-Kette des Hämoglobins (Sichelzellanämie)', 2],
      ['Dunkle Ohren und Pfoten beim Himalaya-Kaninchen in der Kälte', 3],
      ['Philadelphia-Chromosom durch Stückaustausch zwischen Chromosom 9 und 22', 1],
      ['Triploide Wassermelone mit drei Chromosomensätzen', 0],
      ['Sonnenbräune der Haut im Sommer', 3],
    ],
    'Genommutationen verändern die Zahl der Chromosomen, Chromosomenmutationen deren Bau und Genmutationen einzelne Gene. Modifikationen verändern nur den Phänotyp, nicht das Erbgut.',
    'Die Unterscheidung ist bei Krankheiten wichtig, denn Mutationen können erblich sein, Modifikationen nie. Nur bei Mutationen in Keimzellen entsteht ein Risiko für Nachkommen.',
  ),
  mt.classify(
    'chromosomen-typ',
    'Bei Chromosomenmutationen ändert sich die Struktur eines Chromosoms. Ordne jede Beschreibung dem Typ zu.',
    ['Deletion', 'Duplikation', 'Inversion', 'Translokation'],
    [
      ['Ein Chromosomenabschnitt geht verloren', 0],
      ['Ein Chromosomenabschnitt liegt doppelt vor', 1],
      ['Ein Abschnitt wird um 180 Grad gedreht wieder eingebaut', 2],
      ['Ein Abschnitt wird auf ein nicht homologes Chromosom übertragen', 3],
    ],
    'Bei Deletion und Duplikation ändert sich die Menge an Erbinformation, bei Inversion und Translokation nur deren Anordnung. Die Folgen hängen davon ab, welche Gene betroffen sind.',
    'Solche Veränderungen können mikroskopisch sichtbar sein, wenn man die Chromosomen anfärbt. Daraus werden Karyogramme erstellt.',
  ),
  mt.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Reaktionsnorm', 'Modifikation', 'Mutagen', 'Polyploidie'],
    [
      'Genetisch festgelegter Spielraum eines Merkmals bei wechselnden Umweltbedingungen',
      'Nicht erbliche, umweltbedingte Veränderung des Phänotyps',
      'Faktor, der die Mutationsrate erhöht',
      'Vorliegen von mehr als zwei vollständigen Chromosomensätzen',
    ],
    'Veränderung der Basenfolge, die durch Reparatur wieder beseitigt wurde',
    'Die Reaktionsnorm ist erblich, die konkrete Ausprägung innerhalb der Norm hängt von der Umwelt ab. Dies unterscheidet Modifikationen von Mutationen.',
    'Mutationen, die repariert werden, haben keine Folgen. Erst wenn eine Veränderung bestehen bleibt, spricht man von einer Mutation.',
  ),
  mt.seq(
    'missense',
    'Eine Genmutation kann ein Codon so verändern, dass eine andere Aminosäure eingebaut wird. Die Codetabelle zeigt, welche.',
    {
      question: 'Vergleiche die beiden mRNA-Sequenzen. Tippe die veränderte Base an und bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGUGGAAAGGAUUCUAG',
      mutation: { kind: 'substitution', position: 10, to: 'C' },
      solution: 'Substitution an Base 11, Missense (Gly wird zu Ala)',
      explanation: 'Aus GGA wird GCA. GGA steht für Glycin, GCA für Alanin, die Aminosäure im Protein ist also ausgetauscht.',
    },
  ),
  mt.seq(
    'deletion-triplett',
    'Fällt eine Zahl von Basen weg, die durch drei teilbar ist, bleibt das Leseraster erhalten. Das Protein verliert dann nur einzelne Aminosäuren.',
    {
      question: 'Die Sequenz zeigt einen Ausschnitt des CFTR-Gens (vereinfacht). Vergleiche Original und mutierte Sequenz und bestimme Art und Folge der Mutation.',
      mode: 'mutate',
      sequence: 'AUGAUCAUCUUUGGUGUU',
      mutation: { kind: 'deletion', position: 9, count: 3 },
      ask: ['type', 'effect'],
      solution: 'Deletion von 3 Basen, Raster bleibt erhalten',
      explanation: 'Das Triplett UUU für Phenylalanin fehlt. Die übrigen Codons bleiben im Raster, im Protein fehlt eine Aminosäure.',
    },
  ),
  mt.pedigree(
    'achondroplasie',
    'Bei einem dominanten Erbgang tritt das Merkmal in jeder Generation auf, in der es vererbt wird. Hat ein betroffenes Elternteil ein gesundes Kind, wird das Merkmal nicht an alle Kinder weitergegeben.',
    {
      question: 'Die Abbildung zeigt eine Familie mit Achondroplasie (Kleinwuchs durch eine Genmutation). I-1 und II-3 haben keine Anlage für die Krankheit. Bestimme den Erbgang und markiere die entscheidenden Personen.',
      persons: [
        { id: 'I-1', sex: 'm', affected: false, homozygous: true },
        { id: 'I-2', sex: 'f', affected: true },
        { id: 'II-1', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
        { id: 'II-3', sex: 'f', affected: false, homozygous: true },
        { id: 'III-1', sex: 'f', affected: false, father: 'II-2', mother: 'II-3' },
        { id: 'III-2', sex: 'm', affected: true, father: 'II-2', mother: 'II-3' },
      ],
      inheritance: 'ad',
      ask: ['mode'],
      reason: true,
      trait: 'Achondroplasie',
      solution: 'autosomal-dominant',
      explanation: 'Der betroffene Vater II-2 hat eine gesunde Tochter, deshalb ist X-gebunden dominant ausgeschlossen. Sein Sohn III-2 ist betroffen, obwohl die Mutter keine Anlage trägt, daher ist das Merkmal nicht rezessiv. Es bleibt autosomal-dominant.',
    },
  ),
  mt.curve(
    'reaktionsnorm-kurve',
    'Genetisch identische Pflanzen entwickeln sich je nach Umweltbedingung unterschiedlich. Der Spielraum ist durch das Erbgut begrenzt.',
    {
      question:
        'Von genetisch identischen Pflanzen (Klon) wird die Wuchshöhe bei verschiedenen Temperaturen gemessen. In dieser Aufgabe wachsen die Pflanzen bei etwa 22 °C am besten, bei Kälte und Hitze kaum. Zeichne die Wuchshöhe in Abhängigkeit von der Temperatur.',
      xAxis: { min: 0, max: 40, step: 10, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Wuchshöhe in cm' },
      sample: cdSamplesFromFunction(reaktionsnorm, 0, 40, 41),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 22, tol: 4 },
        { type: 'monotonic', dir: 'increasing', from: 5, to: 20 },
        { type: 'monotonic', dir: 'decreasing', from: 24, to: 38 },
      ],
      solution: 'Glockenförmige Kurve mit dem Maximum bei etwa 22 °C; die Wuchshöhe sinkt bei niedrigeren und höheren Temperaturen.',
      explanation: 'Die Kurve zeigt die Reaktionsnorm: Dasselbe Erbgut führt je nach Temperatur zu verschiedenen Phänotypen. Alle Werte liegen innerhalb eines genetisch festgelegten Bereichs.',
    },
  ),
  mt.curve(
    'variationskurve',
    'Messt man ein modifizierbares Merkmal an vielen Individuen, streuen die Werte um einen Mittelwert. Extreme sind selten, mittlere Werte häufig.',
    {
      question:
        'Von genetisch einheitlichen Bohnensamen wird die Länge gemessen. Der Mittelwert liegt in dieser Aufgabe bei 14 mm. Zeichne die Häufigkeitsverteilung der Samenlänge (Anzahl der Samen je Längenklasse).',
      xAxis: { min: 8, max: 20, step: 2, label: 'Samenlänge in mm' },
      yAxis: { min: 0, max: 60, step: 20, label: 'Anzahl der Samen' },
      sample: cdSamplesFromFunction(variation, 8, 20, 49),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 14, tol: 1.2 },
        { type: 'monotonic', dir: 'increasing', from: 9, to: 13 },
        { type: 'monotonic', dir: 'decreasing', from: 15, to: 19 },
      ],
      solution: 'Glockenförmige Verteilung mit dem Maximum bei 14 mm und flachen Enden.',
      explanation: 'Umweltbedingte Unterschiede sind meist zufällig verteilt und ergeben eine Glockenkurve. Sie ändern das Erbgut nicht und werden nicht vererbt.',
    },
  ),
  mt.mc(
    'himalaya',
    'Beim Himalaya-Kaninchen sind Ohren, Pfoten und Schwanz dunkel. Rasiert man ein Rückenstück und kühlt es, wächst dort dunkles Fell nach. Was lässt sich daraus schließen?',
    'Die Fellfarbe ist eine Modifikation, denn das Pigment-Enzym arbeitet bei Kälte.',
    [
      'Die Kälte hat das Erbgut der Rückenzellen verändert, es liegt eine Genmutation vor.',
      'Die Kälte hat ein Chromosom verändert, deshalb entsteht dunkles Fell.',
      'Die Rückenzellen besitzen andere Gene als die Zellen an den Ohren.',
    ],
    'Alle Körperzellen tragen dieselben Gene. Ob das Pigment gebildet wird, hängt von der Temperatur ab, die auf das Enzym wirkt.',
    'Sobald der Rücken wieder warm ist, wächst helles Fell nach. Das zeigt, dass die Veränderung nicht im Erbgut liegt.',
  ),
  mt.multi(
    'unterschiede',
    'Welche Aussagen zum Unterschied zwischen Mutation und Modifikation sind richtig? Wähle alle richtigen aus.',
    [
      'Mutationen verändern das Erbgut, Modifikationen nicht.',
      'Modifikationen werden nicht an die Nachkommen weitergegeben.',
      'Der Spielraum einer Modifikation ist genetisch festgelegt.',
    ],
    [
      'Modifikationen entstehen zufällig, Mutationen immer als Antwort auf die Umwelt.',
      'Jede Mutation ist zugleich eine Modifikation.',
      'Mutationen treten nur in Körperzellen auf, Modifikationen nur in Keimzellen.',
    ],
    'Mutationen sind ungerichtete Änderungen des Erbguts, Modifikationen sind Reaktionen eines unveränderten Erbguts auf die Umwelt. Beide unterscheiden sich deshalb in ihrer Bedeutung für die Evolution.',
    'Für die Selektion zählen nur erbliche Unterschiede. Modifikationen können aber die Überlebenschance des einzelnen Tieres beeinflussen.',
  ),
  mt.calc(
    'trisomie',
    'Menschen haben normalerweise 46 Chromosomen. Wie viele Chromosomen enthält eine Körperzelle bei Trisomie 21?',
    47,
    'Chromosomen',
    '46 + 1 = 47',
    'Bei einer Trisomie liegt ein Chromosom dreifach statt zweifach vor.',
    'Die zusätzliche Kopie von Chromosom 21 entsteht meist durch eine Fehlverteilung in der Meiose. Das Risiko steigt mit dem Alter der Mutter.',
  ),
  mt.calc(
    'triploid',
    'Die Wassermelone hat in diploiden Zellen 22 Chromosomen. Wie viele Chromosomen haben die Zellen einer kernlosen, triploiden Wassermelone?',
    33,
    'Chromosomen',
    'Ein Chromosomensatz hat 11 Chromosomen; 3 · 11 = 33',
    'Man teilt die diploide Zahl durch 2 und multipliziert mit der Zahl der Sätze.',
    'Triploide Pflanzen sind meist steril, weil sich ungerade Chromosomensätze in der Meiose nicht gleichmäßig verteilen lassen. Das nutzt man bei kernlosen Früchten.',
  ),
  mt.calc(
    'weizen',
    'Brotweizen ist hexaploid, hat also 6 Chromosomensätze. Die Grundzahl eines Chromosomensatzes beträgt 7. Wie viele Chromosomen haben die Körperzellen?',
    42,
    'Chromosomen',
    '6 · 7 = 42',
    'Man multipliziert die Zahl der Sätze mit der Zahl der Chromosomen pro Satz.',
    'Polyploidie ist bei Pflanzen verbreitet und hat bei vielen Kulturpflanzen zu größeren Früchten geführt. Bei Tieren ist sie dagegen sehr selten.',
  ),
  mt.sort(
    'reparatur',
    'Bringe die Schritte der Excisionsreparatur eines DNA-Schadens in die richtige Reihenfolge.',
    [
      'Reparaturproteine erkennen den Schaden',
      'Der geschädigte Strangabschnitt wird herausgeschnitten',
      'Die DNA-Polymerase füllt die Lücke nach dem Gegenstrang als Vorlage auf',
      'Die DNA-Ligase verschließt die letzte Lücke im Zucker-Phosphat-Rückgrat',
    ],
    'Der unversehrte Gegenstrang dient als Matrize für die Auffüllung. Erst die Ligase stellt die durchgehende Kette wieder her.',
    'Auch die Mismatch-Reparatur, die Replikationsfehler korrigiert, nutzt den Gegenstrang als Vorlage. Gäbe es keine Reparatur, wäre die Mutationsrate weitaus höher.',
  ),
  mt.cause(
    'reparatur-folge',
    'Wie wirken sich Defekte oder Unterschiede in der Zelle aus? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Die Mismatch-Reparatur ist defekt', 'Replikationsfehler bleiben bestehen, die Mutationsrate steigt'],
      ['Die Reparatur von UV-Schäden fällt aus (Xeroderma pigmentosum)', 'UV-Schäden bleiben bestehen, das Hautkrebsrisiko ist stark erhöht'],
      ['Eine Mutation entsteht in einer Keimzelle', 'Die Veränderung kann an die Nachkommen weitergegeben werden'],
    ],
    ['Die Mutation verschwindet, sobald sich die Umwelt ändert'],
    'Reparatursysteme begrenzen die Zahl bleibender Mutationen. Fehlt ein System, sammeln sich Veränderungen schneller an.',
    'Mutationen in Körperzellen sind nicht erblich, können aber das Risiko für Tumoren erhöhen. Mutationen in Keimzellen betreffen dagegen die nächste Generation.',
    { left: 'Ursache', right: 'Folge' },
  ),
  mt.text(
    'nondisjunktion',
    'Wie heißt der Fehler, bei dem sich Chromosomen oder Chromatiden in der Meiose nicht trennen und dadurch Trisomien entstehen können? Gib den Fachbegriff ein.',
    ['Nondisjunktion', 'Non-Disjunktion', 'Nichttrennung', 'Nichttrennung der Chromosomen'],
    'Nondisjunktion',
    'Bei diesem Fehler gelangen beide Chromosomen eines Paars in dieselbe Keimzelle. Die andere Keimzelle erhält dann keines davon.',
    'Aus einer Keimzelle mit zusätzlichem Chromosom entsteht nach der Befruchtung eine Zygote mit drei Exemplaren dieses Chromosoms. Das Gegenstück ist die Monosomie.',
  ),
)

// ═══ 12. Chromatografie (Auswertung), Stärkenachweis, Plasmolyse (QP eA) ════

const pl = ebank('qp-chromatografie-plasmolyse', 'Wikipedia: Plasmolyse', `${W}Plasmolyse`)

const plantSlot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomyAsset['slots'][number] => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: label,
  wissen: label,
  concept: `bio:erg:qp-plasmolyse:bild:${id}`,
})

/** Pflanzenzelle mit Nummern 1 bis 7 (domdomegg, CC BY 4.0); Datei unverändert, Quelle in ATTRIBUTION.md. */
const PLANT_CELL_QP: AnatomyAsset = {
  id: 'plant-cell-numbers-qp',
  imageSrc: '/anatomy/zelle-pflanze-nummern.svg',
  imageAlt: 'Schema einer Pflanzenzelle mit den Nummern 1 bis 7 an Linien zu den Zellbestandteilen',
  attribution:
    'domdomegg: „Simple diagram of plant cell (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_plant_cell_(numbers).svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Pflanzenzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Pflanzenzelle',
  distractors: [],
  slots: [
    plantSlot('zellplasma', 'Zellplasma', 11, 31.9, 32.4, 31.9),
    plantSlot('zellkern', 'Zellkern', 11, 38.9, 39.6, 38.9),
    plantSlot('zellmembran', 'Zellmembran', 11, 45.9, 26.3, 45.9),
    plantSlot('zellwand', 'Zellwand', 11, 52.9, 24.7, 52.9),
    plantSlot('mitochondrium', 'Mitochondrium', 11, 63.3, 46.0, 63.3),
    plantSlot('vakuole', 'Vakuole', 11, 70.3, 59.9, 70.3),
    plantSlot('chloroplast', 'Chloroplast', 11, 77.3, 32.6, 77.3),
  ],
}

const protoplast = (c: number): number => (c <= 0.3 ? 100 : 100 - 80 * (c - 0.3))

const CHROMATOGRAFIE_PLASMOLYSE = gen(
  pl.calc(
    'rf-wert',
    'Bei einer Chromatografie hat die Laufmittelfront 8,4 cm zurückgelegt. Der Fleck von Chlorophyll a liegt 6,3 cm von der Startlinie entfernt. Berechne den Rf-Wert.',
    0.75,
    '',
    '6,3 cm : 8,4 cm = 0,75',
    'Der Rf-Wert ist die Laufstrecke des Farbstoffs geteilt durch die Laufstrecke der Front.',
    'Rf-Werte sind nur bei gleichem Laufmittel, gleichem Papier und gleicher Temperatur vergleichbar. Deshalb gehören diese Angaben ins Protokoll.',
  ),
  pl.calc(
    'rf-strecke',
    'Der Farbstoff Xanthophyll hat bei Papierchromatografie mit Petrolether und Aceton in dieser Aufgabe einen Rf-Wert von 0,80. Die Front wurde bei 7,5 cm markiert. Wie weit ist das Xanthophyll von der Startlinie gewandert?',
    6,
    'cm',
    '0,80 · 7,5 cm = 6,0 cm',
    'Man multipliziert den Rf-Wert mit der Laufstrecke der Front.',
    'Aus Laufstrecken und Rf-Werten lassen sich Banden zuordnen. Bei zwei ähnlichen Rf-Werten ist die Zuordnung unsicher.',
  ),
  pl.classify(
    'pigment-bande',
    'Ein Blattextrakt wird mit Papierchromatografie (Petrolether und Aceton) getrennt. Die Rf-Werte sind in dieser Aufgabe gegeben. Ordne jedem Fleck den Farbstoff zu.',
    ['β-Carotin', 'Xanthophylle', 'Chlorophyll a', 'Chlorophyll b'],
    [
      ['Gelborange, Rf = 0,95', 0],
      ['Gelb, Rf = 0,80', 1],
      ['Blaugrün, Rf = 0,65', 2],
      ['Gelbgrün, Rf = 0,45', 3],
    ],
    'Zugeordnet wird über Farbe und Lage der Bande. Ein hoher Rf-Wert bedeutet, dass der Stoff weit mit dem Laufmittel gewandert ist.',
    'Die genauen Zahlen hängen von Trägermaterial und Laufmittel ab. Deshalb gibt man das Verfahren an und vergleicht nur Werte, die unter gleichen Bedingungen entstanden sind.',
  ),
  pl.classify(
    'loesung-zelle',
    'Ordne jedes Beispiel der Art der Außenlösung zu, bezogen auf den Zellsaft der Zelle.',
    ['Hypotone Außenlösung', 'Isotone Außenlösung', 'Hypertone Außenlösung'],
    [
      ['Zwiebelzellen in destilliertem Wasser', 0],
      ['Rote Blutkörperchen in 0,9-prozentiger Kochsalzlösung', 1],
      ['Zwiebelzellen in gesättigter Salzlösung', 2],
      ['Rote Blutkörperchen in destilliertem Wasser, sie platzen', 0],
      ['Salatblätter in stark gesalzener Soße, die erschlaffen', 2],
    ],
    'Hypoton heißt, dass die Außenlösung weniger gelöste Teilchen enthält als die Zelle, hyperton dass sie mehr enthält. Bei isotonen Lösungen gibt es keine Netto-Wasserbewegung.',
    'Wasser wandert durch die Membran dorthin, wo mehr gelöste Teilchen sind. Das Prinzip heißt Osmose.',
  ),
  pl.cause(
    'osmose',
    'Wie reagieren Pflanzenzellen auf verschiedene Außenlösungen? Ordne jeder Bedingung die Folge zu. Eine Folge passt nicht.',
    [
      ['Die Außenlösung ist konzentrierter als der Zellsaft', 'Wasser verlässt die Vakuole, der Protoplast schrumpft und löst sich von der Zellwand'],
      ['Eine plasmolysierte Zelle wird in reines Wasser gelegt', 'Wasser strömt in die Vakuole, der Protoplast legt sich wieder an die Zellwand'],
      ['Eine Zelle liegt dauerhaft in reinem Wasser', 'Wasser strömt ein, die Zellwand begrenzt die Ausdehnung, es entsteht Turgor'],
    ],
    ['Die Zellwand löst sich auf und die Zelle platzt'],
    'Die Zellwand verhindert, dass pflanzliche Zellen in hypotonen Lösungen platzen. Der Innendruck, den sie aufbaut, heißt Turgor und hält Pflanzen aufrecht.',
    'Tierische Zellen besitzen keine Zellwand und können in reinem Wasser platzen. Deshalb sind Infusionslösungen auf den osmotischen Wert des Blutes abgestimmt.',
    { left: 'Bedingung', right: 'Folge' },
  ),
  pl.img(
    'zelle-teile',
    'Beschrifte die Teile der Pflanzenzelle, die bei der Plasmolyse eine Rolle spielen.',
    PLANT_CELL_QP,
    ['zellwand', 'zellmembran', 'vakuole'],
    ['Ribosom'],
    'Die Zellwand bleibt bei der Plasmolyse unverändert, die Zellmembran mit dem Plasma löst sich von ihr ab. Die Vakuole verliert dabei Wasser und wird kleiner.',
    'Die Vakuole enthält den Zellsaft und bestimmt den osmotischen Wert der Zelle. Bei roten Zwiebelzellen ist der Zellsaft durch Farbstoffe gefärbt, daher lässt sich die Plasmolyse gut beobachten.',
  ),
  pl.micro(
    'vergroesserung-berechnen',
    'Die Gesamtvergrößerung ergibt sich aus der Vergrößerung von Okular und Objektiv. Sie wird für die Auswertung mikroskopischer Zeichnungen angegeben.',
    {
      question: 'Zwiebelzellen werden mit einem Okular der Vergrößerung 10 und einem Objektiv der Vergrößerung 40 betrachtet. Berechne die Gesamtvergrößerung.',
      mode: 'magnify',
      ask: 'compute',
      eyepiece: 10,
      objective: 40,
      solution: '400-fach',
      explanation: 'Gesamtvergrößerung = Okularvergrößerung · Objektivvergrößerung = 10 · 40 = 400.',
    },
  ),
  pl.micro(
    'vergroesserung-einstellen',
    'Mit dem Objektivrevolver wählt man das passende Objektiv. Für das Auffinden von Zellen beginnt man mit einer kleinen Vergrößerung.',
    {
      question: 'Die Plasmolyse soll bei einer Gesamtvergrößerung von 100 beobachtet werden. Stelle das Objektiv ein; das Okular hat die Vergrößerung 10.',
      mode: 'magnify',
      ask: 'choose',
      target: 100,
      eyepieces: [10],
      objectives: [4, 10, 40],
      solution: 'Objektiv 10-fach (10 · 10 = 100)',
      explanation: 'Gesamtvergrößerung = Okular · Objektiv. Mit dem Okular 10 muss das Objektiv 10 sein, damit 100 erreicht wird.',
    },
  ),
  pl.sort(
    'plasmolyse-versuch',
    'Ein Epidermisstück der roten Zwiebel wird auf Plasmolyse untersucht. Ordne die Schritte.',
    [
      'Epidermisstück in einen Wassertropfen auf den Objektträger legen und betrachten',
      'Wasser mit Filterpapier absaugen und konzentrierte Salz- oder Zuckerlösung zugeben',
      'Nach einigen Minuten den Protoplasten beobachten und zeichnen',
      'Die Lösung wieder durch Wasser ersetzen',
      'Die Rückkehr des Protoplasten an die Zellwand beobachten',
    ],
    'Der Ausgangszustand dient als Vergleich. Erst nach der Plasmolyse zeigt der Rückversuch, dass die Zellen noch lebten.',
    'Nur lebende Zellen mit intakter Membran können plasmolysieren und sich wieder erholen. Tote Zellen zeigen diese Reaktion nicht.',
  ),
  pl.curve(
    'protoplast-volumen',
    'Solange die Außenlösung nicht stärker konzentriert ist als der Zellsaft, behält der Protoplast sein Volumen. Erst darüber verliert die Zelle Wasser.',
    {
      question:
        'Zwiebelzellen werden in Zuckerlösungen verschiedener Konzentration gelegt. In dieser Aufgabe liegt die Grenzplasmolyse bei 0,3 mol/L, bei 0,8 mol/L beträgt das Volumen des Protoplasten noch 60 % des Ausgangswerts. Zeichne das Volumen des Protoplasten in Abhängigkeit von der Außenkonzentration (Annahme: Zusammenhang geradlinig).',
      xAxis: { min: 0, max: 0.8, step: 0.2, label: 'Außenkonzentration in mol/L' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Protoplastvolumen in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(protoplast, 0, 0.8, 33) },
      tolerance: { abs: 8 },
      keyXs: [0.3],
      features: [{ type: 'flat', from: 0, to: 0.25, tol: 6 }],
      solution: 'Waagerecht bei 100 % bis 0,3 mol/L, danach gerade abfallend auf 60 % bei 0,8 mol/L.',
      explanation: 'Unterhalb der Grenzplasmolyse ist die Zelle prall gefüllt, die Zellwand begrenzt das Volumen. Oberhalb gibt die Vakuole Wasser ab, und der Protoplast schrumpft.',
    },
  ),
  pl.calc(
    'verduennung',
    'Aus einer Zuckerlösung mit 1,0 mol/L sollen 100 mL einer Lösung mit 0,25 mol/L hergestellt werden. Wie viel Stammlösung wird benötigt?',
    25,
    'mL',
    'c₁ · V₁ = c₂ · V₂; 0,25 mol/L · 100 mL : 1,0 mol/L = 25 mL',
    'Die Stoffmenge bleibt beim Verdünnen gleich, das Produkt aus Konzentration und Volumen ist vorher und nachher gleich.',
    'Mit einer Verdünnungsreihe lässt sich die Konzentration der Grenzplasmolyse eingrenzen. Man sucht die Lösung, in der etwa die Hälfte der Zellen plasmolysiert ist.',
  ),
  pl.calc(
    'zellanteil',
    'In einer Lösung werden 80 Zellen ausgezählt, 28 davon sind plasmolysiert. Wie groß ist der Anteil plasmolysierter Zellen in Prozent?',
    35,
    '%',
    '28 : 80 · 100 % = 35 %',
    'Man teilt die Zahl der plasmolysierten Zellen durch die Zahl aller Zellen.',
    'Beim Auszählen werden mehrere Gesichtsfelder bewertet, damit der Zufall keine große Rolle spielt. Die Grenzplasmolyse liegt dort, wo etwa die Hälfte der Zellen betroffen ist.',
  ),
  pl.mc(
    'grenzplasmolyse',
    'In einer Zuckerlösung sind gerade die Hälfte der Zellen plasmolysiert. Was zeigt das?',
    'Die Konzentration der Außenlösung entspricht dem osmotischen Wert des Zellsafts.',
    [
      'Die Außenlösung ist so verdünnt, dass der Protoplast stark an die Zellwand gepresst wird.',
      'Die Zellen sind abgestorben, deshalb löst sich der Protoplast von der Zellwand.',
      'Die Zellwand ist für Zucker durchlässig, deshalb bildet sich ein Konzentrationsausgleich.',
    ],
    'Bei dieser Konzentration gibt es keine Netto-Wasserbewegung. Einzelne Zellen unterscheiden sich leicht in ihrem osmotischen Wert, daher reagiert nur ein Teil.',
    'Die Grenzplasmolyse dient zur Bestimmung des osmotischen Werts von Zellen. Man sucht die Lösung, bei der gerade die Hälfte der Zellen reagiert.',
  ),
  pl.multi(
    'fehlerquellen',
    'Welche Fehler verschlechtern die Trennung bei der Papierchromatografie? Wähle alle zutreffenden aus.',
    [
      'Die Startlinie taucht in das Laufmittel ein.',
      'Der Extraktfleck ist sehr groß und verschmiert.',
      'Das Papier berührt die Gefäßwand, und das Laufmittel läuft schief.',
    ],
    [
      'Der Extrakt wird mehrfach aufgetragen und zwischendurch getrocknet.',
      'Das Gefäß ist abgedeckt, und der Dampf des Laufmittels sättigt die Luft.',
      'Die Startlinie wird mit Bleistift gezogen.',
    ],
    'Gute Ergebnisse brauchen einen kleinen Startfleck, eine trockene Startlinie über dem Laufmittel und ein gleichmäßiges Aufsteigen. Bleistift löst sich im Laufmittel nicht auf.',
    'Bei der Reflexion eines Experiments sucht man gezielt nach Fehlerquellen und überlegt Verbesserungen. Dazu gehört auch, die Ergebnisse mit Literaturwerten zu vergleichen.',
  ),
  pl.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Turgor', 'Plasmolyse', 'Deplasmolyse', 'Semipermeabilität'],
    [
      'Innendruck einer Zelle, der von der Zellwand begrenzt wird',
      'Ablösung des Protoplasten von der Zellwand durch Wasserverlust',
      'Rückkehr des Protoplasten an die Zellwand nach Wasseraufnahme',
      'Durchlässigkeit einer Membran für Wasser, aber nicht für gelöste Stoffe',
    ],
    'Aktiver Transport von Stoffen entgegen einem Konzentrationsgefälle',
    'Die Semipermeabilität der Membran ist Voraussetzung für Osmose und damit für Turgor und Plasmolyse. Ohne sie könnten sich gelöste Teilchen frei ausgleichen.',
    'Der aktive Transport benötigt Energie in Form von ATP. Die Osmose braucht dagegen keine Energie.',
  ),
  pl.text(
    'plasmolyse-name',
    'Wie nennt man den Zustand einer Pflanzenzelle, in der der Protoplast nach Wasserverlust von der Zellwand abgehoben ist?',
    ['Plasmolyse', 'plasmolysiert', 'plasmolysierte Zelle'],
    'Plasmolyse',
    'Der Begriff setzt sich aus „Plasma“ und griechisch „lysis“ für Lösung zusammen und meint die Ablösung des Plasmas.',
    'In der Landwirtschaft entsteht ein ähnlicher Zustand durch Überdüngung. Der Boden entzieht den Wurzeln Wasser, und die Pflanze welkt.',
  ),
  pl.mc(
    'staerke-entfaerben',
    'Warum wird ein Blatt vor dem Nachweis von Stärke mit Iod-Lösung in heißem Ethanol entfärbt?',
    'Der Blattfarbstoff wird herausgelöst, sodass die blauschwarze Stärkefärbung sichtbar wird.',
    [
      'Die Stärke wird durch Ethanol in Glucose umgewandelt, die man besser nachweist.',
      'Ethanol macht die Zellwand durchlässig, damit die Stärke aus den Zellen austritt.',
      'Der Alkohol verhindert, dass die Iod-Lösung die Blattzellen abtötet.',
    ],
    'Ohne Entfärbung überdeckt das Grün der Chloroplasten die blauschwarze Färbung. Zuvor muss das Blatt kurz in kochendes Wasser getaucht werden.',
    'Der Nachweis zeigt, wo in der Pflanze Stärke als Fotosyntheseprodukt gespeichert wird. Dafür wird die Pflanze vorher belichtet.',
  ),
)

// ═══ 13. Exkursion: Ökosystem analysieren (QP eA) ════════════════════════════

const oe = ebank('qp-oekosystem-exkursion', 'Wikipedia: Gewässergüte', `${W}Gew%C3%A4ssergüte`)

const sauerstoffTag = (t: number): number => 9 + 3 * Math.sin((2 * Math.PI * (t - 10)) / 24)
const lichtTiefe = (d: number): number => 100 * Math.exp(-0.8 * d)

const OEKOSYSTEM = gen(
  oe.classify(
    'methoden',
    'Bei einer Exkursion zu einem Bach werden verschiedene Größen erfasst. Ordne jede Messung der Art der Methode zu.',
    ['Physikalische Methode', 'Chemische Methode', 'Biologische Methode'],
    [
      ['Wassertemperatur mit dem Thermometer', 0],
      ['Lichtstärke mit dem Luxmeter', 0],
      ['Nitratgehalt mit Teststäbchen', 1],
      ['pH-Wert mit einem pH-Meter', 1],
      ['Sauerstoffgehalt mit einer Sauerstoffelektrode', 1],
      ['Zählen der Bachflohkrebse als Zeigerart', 2],
      ['Artenliste in einem Probequadrat', 2],
      ['Strömungsgeschwindigkeit mit Schwimmkörper und Stoppuhr', 0],
    ],
    'Physikalische Methoden messen Größen wie Temperatur, Licht oder Strömung. Chemische Methoden bestimmen Stoffe im Wasser, biologische erfassen Lebewesen und deren Häufigkeit.',
    'Erst die Kombination mehrerer Methoden ergibt ein vollständiges Bild vom Zustand eines Ökosystems. Jede Methode beantwortet nur einen Teil der Frage.',
  ),
  oe.calc(
    'mittelwert',
    'An fünf Stellen eines Bachs wird die Wassertemperatur gemessen: 12,1 °C; 12,5 °C; 12,3 °C; 12,9 °C und 12,2 °C. Berechne den Mittelwert.',
    12.4,
    '°C',
    '(12,1 + 12,5 + 12,3 + 12,9 + 12,2) °C : 5 = 12,4 °C',
    'Man addiert die Messwerte und teilt durch die Zahl der Messungen.',
    'Messungen an mehreren Stellen gleichen kleine örtliche Unterschiede aus. Ein einzelner Messwert kann zufällig ungewöhnlich sein.',
  ),
  oe.calc(
    'abweichung',
    'Der Mittelwert des pH-Werts einer Messreihe beträgt 7,5. Ein einzelner Messwert liegt bei 7,8. Um wie viel Prozent weicht er vom Mittelwert ab?',
    4,
    '%',
    '(7,8 − 7,5) : 7,5 · 100 % = 4 %',
    'Man teilt die Differenz zum Mittelwert durch den Mittelwert und rechnet in Prozent um.',
    'Die Abweichung vom Mittelwert hilft, Ausreißer zu erkennen. Sie sagt aber nichts darüber, ob der Messwert fehlerhaft ist.',
  ),
  oe.calc(
    'saprobienindex',
    'Für die Güte eines Bachs wird der Saprobienindex berechnet: SI = Σ(s · h) : Σh. Gefunden wurden drei Zeigerarten (Werte in dieser Aufgabe gegeben): Art A mit s = 1,5 und Häufigkeit h = 3, Art B mit s = 2,0 und h = 5, Art C mit s = 3,0 und h = 2. Wie groß ist der Index?',
    2.05,
    '',
    'Σ(s · h) = 4,5 + 10 + 6 = 20,5; Σh = 10; SI = 2,05',
    'Man multipliziert für jede Art Saprobienwert und Häufigkeit, addiert die Produkte und teilt durch die Summe der Häufigkeiten.',
    'Der Index gewichtet Arten nach ihrer Häufigkeit und ihrem Anspruch an die Wassergüte. Je höher er ist, desto stärker ist das Gewässer organisch belastet.',
  ),
  oe.text(
    'guete',
    'Der Saprobienindex eines Bachs beträgt 2,05. Die Güteklassen lauten: bis 1,5 Güteklasse I, bis 1,8 I–II, bis 2,3 II, bis 2,7 II–III, bis 3,2 III. Welche Güteklasse hat der Bach? Gib die römische Zahl ein.',
    ['II', 'Güteklasse II', 'Klasse II', '2'],
    'Güteklasse II (mäßig belastet)',
    'Der Wert 2,05 liegt zwischen 1,8 und 2,3. Güteklasse II bedeutet ein mäßig belastetes Gewässer mit großer Artenvielfalt.',
    'Die Gewässergüte wird in sieben Stufen von unbelastet bis übermäßig verschmutzt angegeben. Die Karte der Fließgewässer zeigt sie farbig.',
  ),
  oe.calc(
    'saettigung',
    'In einem Teich werden 7,2 mg Sauerstoff pro Liter gemessen. Bei der gemessenen Temperatur liegt der Sättigungswert bei 9,0 mg/L (in dieser Aufgabe gegeben). Wie hoch ist die Sauerstoffsättigung in Prozent?',
    80,
    '%',
    '7,2 : 9,0 · 100 % = 80 %',
    'Man teilt den gemessenen Wert durch den Sättigungswert und rechnet in Prozent um.',
    'Kaltes Wasser kann mehr Sauerstoff lösen als warmes. Deshalb gibt man Sauerstoff häufig als Sättigung an und nicht nur als Konzentration.',
  ),
  oe.calc(
    'lincoln',
    'Zur Bestimmung der Größe einer Schneckenpopulation werden 50 Tiere markiert und freigelassen. Beim zweiten Fang werden 40 Tiere gefangen, davon sind 10 markiert. Wie groß ist die Population (N = M · n : m)?',
    200,
    'Tiere',
    '50 · 40 : 10 = 200',
    'Man multipliziert die Zahl der markierten mit der Zahl der Tiere im zweiten Fang und teilt durch die Zahl der markierten Tiere darin.',
    'Die Methode setzt voraus, dass sich markierte Tiere gleichmäßig mit den anderen mischen und dass die Population in der Zwischenzeit gleich bleibt. Sonst wird das Ergebnis ungenau.',
  ),
  oe.curve(
    'tagesgang',
    'In einem Teich schwankt der Sauerstoffgehalt im Tagesverlauf. Tagsüber bilden die Pflanzen Sauerstoff, nachts verbrauchen alle Lebewesen ihn.',
    {
      question:
        'Der Sauerstoffgehalt eines Teichs wurde an einem Sommertag rund um die Uhr gemessen. In dieser Aufgabe gilt O₂(t) = 9 + 3 · sin(2π · (t − 10) : 24) in mg/L (t in Stunden seit Mitternacht). Zeichne den Tagesgang von 0 bis 24 Uhr.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Uhrzeit t in h' },
      yAxis: { min: 6, max: 12, step: 2, label: 'Sauerstoff in mg/L' },
      target: { type: 'samples', points: cdSamplesFromFunction(sauerstoffTag, 0, 24, 49) },
      tolerance: { abs: 0.9 },
      features: [{ type: 'maximum', x: 16, tol: 3 }],
      solution: 'Wellenförmige Kurve mit dem Minimum in den frühen Morgenstunden (etwa 4 Uhr) und dem Maximum am späten Nachmittag (etwa 16 Uhr).',
      explanation: 'Tagsüber überwiegt die Fotosynthese und der Sauerstoffgehalt steigt. Nachts atmen alle Lebewesen, und der Gehalt sinkt bis zum frühen Morgen.',
    },
  ),
  oe.curve(
    'lichtprofil',
    'Mit zunehmender Wassertiefe wird Licht absorbiert und gestreut. Dadurch ist die Fotosynthese in tiefen Schichten begrenzt.',
    {
      question:
        'In einem See wird die Lichtstärke in verschiedenen Tiefen gemessen. In dieser Aufgabe gilt I(d) = 100 · e^(−0,8 · d) in Prozent der Oberflächenstärke (d in Metern). Zeichne die Lichtstärke für 0 bis 6 m Tiefe.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Tiefe d in m' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Lichtstärke in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(lichtTiefe, 0, 6, 49) },
      tolerance: { abs: 8 },
      features: [
        { type: 'passesThrough', x: 0, y: 100, tolY: 6 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 6 },
      ],
      solution: 'Abfallende Kurve, die immer flacher wird: bei 1 m etwa 45 %, bei 3 m etwa 9 %, bei 6 m unter 1 %.',
      explanation: 'In jedem Meter wird derselbe Anteil des Lichts aufgenommen. Deshalb nimmt die Lichtstärke nicht gleichmäßig, sondern zunächst rasch und dann langsamer ab.',
    },
  ),
  oe.multi(
    'fehlerquellen',
    'Welche Fehlerquellen können die Messungen bei einer Exkursion verfälschen? Wähle alle zutreffenden aus.',
    [
      'Ein Messgerät wurde vor dem Einsatz nicht kalibriert.',
      'Es wurde an einer einzigen Stelle des Gewässers gemessen.',
      'Die Proben wurden zu sehr verschiedenen Tageszeiten ohne Vergleich entnommen.',
    ],
    [
      'Jede Messung wurde mehrfach wiederholt und gemittelt.',
      'Alle Proben wurden mit demselben Gerät gemessen.',
      'Ort und Uhrzeit jeder Probe wurden im Protokoll festgehalten.',
    ],
    'Gute Messungen sind wiederholt, vergleichbar und dokumentiert. Fehler entstehen vor allem durch Geräte, Auswahl der Messstellen und zeitliche Unterschiede.',
    'Die Gültigkeit von Daten hängt davon ab, wie vergleichbar die Bedingungen waren. Auch digitale Messwerterfassung ersetzt nicht die Planung der Messstellen.',
  ),
  oe.mc(
    'zeigerart',
    'Warum eignen sich Steinfliegenlarven als Zeigerart für sauberes Wasser?',
    'Sie benötigen sauerstoffreiches, wenig belastetes Wasser und verschwinden bei Verschmutzung.',
    [
      'Sie kommen in jedem Gewässer vor, auch in sauerstoffarmem Faulschlamm.',
      'Sie ernähren sich von Algen und vermehren sich bei Überdüngung besonders stark.',
      'Sie sind so groß, dass man sie leicht zählen kann, und leben auf allen Böden.',
    ],
    'Zeigerarten haben enge Ansprüche an ihre Umwelt. Ihr Vorkommen oder Fehlen erlaubt deshalb Rückschlüsse auf bestimmte Bedingungen.',
    'Biologische Methoden erfassen die Wirkung der Wasserqualität über längere Zeit. Chemische Messungen zeigen dagegen nur den Zustand zum Zeitpunkt der Probe.',
  ),
  oe.sort(
    'planung',
    'Bringe die Arbeitsschritte bei der Planung und Auswertung einer Exkursion in die richtige Reihenfolge.',
    [
      'Fragestellung und Hypothese formulieren',
      'Messstellen und Geräte festlegen',
      'Messprotokoll anlegen und konstante Bedingungen sichern',
      'Messungen mehrfach durchführen',
      'Daten auswerten und darstellen',
      'Ergebnis bewerten und Fehlerquellen diskutieren',
    ],
    'Erst die Planung legt fest, was gemessen wird und wie. Die Bewertung am Ende bezieht auch die Grenzen der Messungen ein.',
    'Ein Protokoll mit Ort, Zeit und Gerät macht die Daten später nachvollziehbar. Fehlt es, lassen sich Auffälligkeiten kaum erklären.',
  ),
  oe.cause(
    'eutrophierung',
    'Wie wirkt sich ein hoher Nährstoffeintrag auf ein Gewässer aus? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Hoher Nitrateintrag durch Düngung', 'Algen vermehren sich stark'],
      ['Massenhaftes Absterben der Algen', 'Bakterien verbrauchen beim Abbau den Sauerstoff'],
      ['Sauerstoffmangel am Gewässergrund', 'Empfindliche Arten wie Forellen sterben oder wandern ab'],
    ],
    ['Die Wassertemperatur sinkt dauerhaft auf 4 °C'],
    'Die Folgen bauen aufeinander auf: Mehr Nährstoffe fördern das Algenwachstum, beim Abbau der toten Algen wird Sauerstoff gezehrt. Dies nennt man Eutrophierung.',
    'Nitrat und Phosphat stammen vor allem aus der Landwirtschaft und aus Abwässern. Kläranlagen und angepasste Düngung können die Belastung verringern.',
    { left: 'Ursache', right: 'Folge' },
  ),
  oe.web(
    'teichnetz',
    'Ein Teich besitzt eine Vielfalt an Lebewesen. Aus der Untersuchung der Mageninhalte ergibt sich, wer wen frisst.',
    {
      question: 'Zeichne die Pfeile ein, die die Nahrungsbeziehungen im Teich darstellen.',
      variant: 'web',
      nodes: [
        { id: 'algen', label: 'Algen', level: 0, col: 1 },
        { id: 'floh', label: 'Wasserfloh', level: 1, col: 0.5 },
        { id: 'kaul', label: 'Kaulquappe', level: 1, col: 2.5 },
        { id: 'larve', label: 'Libellenlarve', level: 2, col: 1.5 },
        { id: 'stich', label: 'Stichling', level: 2, col: 3 },
        { id: 'reiher', label: 'Graureiher', level: 3, col: 2.25 },
      ],
      edges: [
        ['algen', 'floh'],
        ['algen', 'kaul'],
        ['floh', 'larve'],
        ['floh', 'stich'],
        ['kaul', 'larve'],
        ['larve', 'stich'],
        ['stich', 'reiher'],
      ],
      solution: 'Algen → Wasserfloh, Algen → Kaulquappe, Wasserfloh → Libellenlarve, Wasserfloh → Stichling, Kaulquappe → Libellenlarve, Libellenlarve → Stichling, Stichling → Graureiher',
      explanation: 'Die Pfeile zeigen vom Gefressenen zum Fresser. Algen sind Produzenten, Wasserfloh und Kaulquappe Pflanzenfresser, Libellenlarve und Stichling Fleischfresser, der Graureiher steht am Ende.',
    },
  ),
  oe.classify(
    'zeigerarten-guete',
    'Ordne die Zeigerarten der Gewässergüte zu, für die sie typisch sind.',
    ['Saubere Gewässer (Güteklasse I bis II)', 'Stark verschmutzte Gewässer (Güteklasse III bis IV)'],
    [
      ['Steinfliegenlarve', 0],
      ['Eintagsfliegenlarve', 0],
      ['Rote Zuckmückenlarve', 1],
      ['Schlammröhrenwurm', 1],
      ['Bachflohkrebs', 0],
    ],
    'Arten mit hohem Sauerstoffbedarf kommen nur in unbelasteten Gewässern vor. Arten wie Schlammröhrenwürmer vertragen Sauerstoffarmut und leben im Faulschlamm.',
    'Das Auftreten solcher Arten dient als lebender Messfühler für die Wassergüte. Besonders aussagekräftig ist das Fehlen empfindlicher Arten.',
  ),
  oe.match(
    'geraete',
    'Ordne jeder Messgröße das passende Verfahren zu. Ein Verfahren passt zu keiner Messgröße.',
    ['Lichtstärke', 'pH-Wert', 'Nitratgehalt', 'Strömungsgeschwindigkeit'],
    [
      'Luxmeter',
      'Elektrode mit Messgerät',
      'Teststäbchen mit Farbskala',
      'Schwimmkörper mit Stoppuhr',
    ],
    'Hygrometer',
    'Die Wahl des Verfahrens hängt von der Messgröße und der gewünschten Genauigkeit ab. Digitale Sensoren erleichtern die Aufzeichnung über längere Zeit.',
    'Ein Hygrometer misst die Luftfeuchtigkeit und gehört zu den abiotischen Faktoren an Land. Es ist für Wasseruntersuchungen nicht nötig.',
  ),
  oe.text(
    'bioindikator',
    'Wie nennt man Lebewesen, deren Vorkommen Rückschlüsse auf Umweltbedingungen erlaubt? Gib den Fachbegriff ein.',
    ['Zeigerart', 'Zeigerorganismus', 'Bioindikator', 'Indikatorart', 'Leitart'],
    'Zeigerart (Bioindikator)',
    'Sie zeigen zum Beispiel Wassergüte, Bodensäure oder Luftbelastung an.',
    'Flechten reagieren empfindlich auf Schwefeldioxid und verraten dadurch die Luftgüte. Pflanzen auf Wiesen zeigen den Nährstoffgehalt des Bodens an.',
  ),
)

// ═══ 14. Selektion mit Datenanalyse (QP eA) ══════════════════════════════════

const se = ebank('qp-selektion-ea', 'Wikipedia: Selektion (Evolution)', `${W}Selektion_(Evolution)`)

const gauss = (mu: number, sigma: number, peak: number) => (x: number) => peak * Math.exp(-0.5 * ((x - mu) / sigma) ** 2)
const vorher = gauss(20, 2.5, 40)
const nachGerichtet = gauss(24, 2.5, 40)
const disruptiv = (x: number): number => gauss(16, 1.6, 30)(x) + gauss(24, 1.6, 30)(x)

const SELEKTION_EA = gen(
  se.classify(
    'selektionstyp',
    'Ordne jedes Beispiel dem Selektionstyp zu.',
    ['Stabilisierende Selektion', 'Gerichtete Selektion', 'Disruptive Selektion'],
    [
      ['Neugeborene mit mittlerem Geburtsgewicht überleben am besten', 0],
      ['Im Industriegebiet setzen sich zunehmend dunkle Falter durch', 1],
      ['Finken mit sehr kleinen und mit sehr großen Schnäbeln sind erfolgreich, mittlere nicht', 2],
      ['Bei Kohlmeisen haben Gelege mittlerer Größe die meisten flüggen Jungen', 0],
      ['Unter Antibiotikagabe werden stark resistente Bakterien bevorzugt', 1],
      ['Zwei Futterquellen sind vorhanden, Tiere mit Zwischenformen finden keine passende', 2],
    ],
    'Stabilisierende Selektion benachteiligt beide Extreme, gerichtete bevorzugt ein Extrem, disruptive begünstigt beide Extreme zulasten der Mitte. Die Verteilung wird dadurch enger, verschoben oder zweigipflig.',
    'Welcher Typ wirkt, hängt von der Umwelt ab. Bleibt sie konstant, wirkt meist die stabilisierende Selektion, bei Veränderung die gerichtete.',
  ),
  se.curve(
    'gerichtet',
    'Bei gerichteter Selektion wird ein Extrem des Merkmals bevorzugt. Die Verteilung verschiebt sich über Generationen in diese Richtung.',
    {
      question:
        'Die Körperlänge einer Käferart ist in der Ausgangspopulation normalverteilt (grau gezeichnet, Mittelwert 20 mm). Größere Käfer entgehen Fressfeinden besser. Zeichne die Verteilung nach mehreren Generationen gerichteter Selektion auf größere Käfer, bei gleicher Streuung.',
      xAxis: { min: 10, max: 34, step: 4, label: 'Körperlänge in mm' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Anzahl Käfer' },
      background: { curves: [{ points: cdSamplesFromFunction(vorher, 10, 34, 49), label: 'vorher', dashed: true }] },
      sample: cdSamplesFromFunction(nachGerichtet, 10, 34, 49),
      features: [
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'maximum', x: 24, tol: 2.5 },
      ],
      solution: 'Glockenkurve von gleicher Form, deren Maximum bei etwa 24 mm liegt.',
      explanation: 'Bei gerichteter Selektion verschiebt sich der Mittelwert in Richtung des begünstigten Extrems. Die Form der Verteilung bleibt zunächst erhalten.',
    },
  ),
  se.curve(
    'disruptiv',
    'Bei disruptiver Selektion sind beide Extreme begünstigt, die mittleren Formen dagegen benachteiligt. Die Verteilung teilt sich in zwei Gruppen.',
    {
      question:
        'Eine Vogelart frisst entweder sehr kleine oder sehr harte Samen. Die Schnabellänge war ursprünglich normalverteilt um 20 mm. Nach vielen Generationen sind Vögel mit mittlerem Schnabel benachteiligt. Zeichne die neue Verteilung der Schnabellänge.',
      xAxis: { min: 10, max: 34, step: 4, label: 'Schnabellänge in mm' },
      yAxis: { min: 0, max: 50, step: 10, label: 'Anzahl Vögel' },
      background: { curves: [{ points: cdSamplesFromFunction(vorher, 10, 34, 49), label: 'vorher', dashed: true }] },
      sample: cdSamplesFromFunction(disruptiv, 10, 34, 49),
      features: [
        { type: 'extremaCount', kind: 'max', count: 2 },
        { type: 'passesThrough', x: 20, y: 3, tolY: 8 },
      ],
      solution: 'Zweigipflige Kurve mit Maxima bei etwa 16 mm und etwa 24 mm und einer Senke bei etwa 20 mm.',
      explanation: 'Weil die Mitte benachteiligt ist, nehmen die beiden Extreme zu. Aus einer Gruppe können so langfristig zwei Formen entstehen.',
    },
  ),
  se.calc(
    'relative-fitness',
    'Typ A hat im Mittel 10 Nachkommen, Typ B im Mittel 7 Nachkommen (in dieser Aufgabe gegeben). Berechne die relative Fitness von Typ B, bezogen auf Typ A.',
    0.7,
    '',
    '7 : 10 = 0,7',
    'Man teilt die mittlere Nachkommenzahl von Typ B durch die von Typ A.',
    'Die relative Fitness bezieht sich immer auf die erfolgreichste Variante. Sie erlaubt es, Unterschiede im Fortpflanzungserfolg vergleichbar zu machen.',
  ),
  se.calc(
    'selektionskoeffizient',
    'Eine Variante hat die relative Fitness 0,82. Der Selektionskoeffizient ist s = 1 − w. Wie groß ist s?',
    0.18,
    '',
    's = 1 − 0,82 = 0,18',
    'Man zieht die relative Fitness von 1 ab.',
    'Der Selektionskoeffizient gibt den Nachteil einer Variante an. Je größer er ist, desto schneller verschwindet die Variante aus der Population.',
  ),
  se.calc(
    'allel-nach-selektion',
    'In einer Population hat das Allel a zu Beginn die Häufigkeit q = 0,25. Individuen mit dem Genotyp aa sterben vor der Fortpflanzung. Die Paarung ist zufällig. Wie groß ist q in der nächsten Generation (q′ = q : (1 + q))?',
    0.2,
    '',
    'q′ = 0,25 : 1,25 = 0,2',
    'Man setzt die Häufigkeit q in die gegebene Formel ein.',
    'Ein rezessives Allel verschwindet nur langsam, weil es in heterozygoten Trägern erhalten bleibt. Heterozygote sind von der Selektion nicht betroffen.',
  ),
  se.calc(
    'hardy-weinberg',
    'In einer Population im Hardy-Weinberg-Gleichgewicht hat das rezessive Allel a die Häufigkeit q = 0,2. Wie viele von 500 Individuen sind zu erwarten, die den Genotyp aa tragen?',
    20,
    'Individuen',
    'q² = 0,04; 0,04 · 500 = 20',
    'Die Häufigkeit des Genotyps aa ist q², multipliziert mit der Zahl der Individuen.',
    'Das Gleichgewicht gilt für große Populationen ohne Selektion, Mutation und Wanderung. Abweichungen davon zeigen, dass evolutive Prozesse wirken.',
  ),
  se.calc(
    'ueberlebensrate',
    'Von 200 Käfern der dunklen Form überleben bis zur Fortpflanzung 130, von 200 Käfern der hellen Form 50. Wie hoch ist die Überlebensrate der dunklen Form in Prozent?',
    65,
    '%',
    '130 : 200 · 100 % = 65 %',
    'Man teilt die Zahl der Überlebenden durch die Zahl der Ausgangstiere.',
    'Vergleicht man beide Überlebensraten, erhält man den Selektionsvorteil. Er wird aus Daten von Fang-Wiederfang-Versuchen oder Zählungen bestimmt.',
  ),
  se.mc(
    'handicap',
    'Wie erklärt das Handicap-Prinzip auffällige Prachtmerkmale männlicher Tiere?',
    'Gesunde, kräftige Männchen können sich den Aufwand leisten, deshalb ist das Merkmal ein ehrliches Signal.',
    [
      'Das Merkmal erleichtert dem Tier die Flucht und ist deshalb ein Überlebensvorteil.',
      'Weibchen mögen jedes auffällige Merkmal, weil sie es mit ihrer eigenen Größe verwechseln.',
      'Das Merkmal entsteht durch Gebrauch und verbessert dadurch die Gesundheit des Trägers.',
    ],
    'Ein kostspieliges Merkmal kann nicht gefälscht werden. Wer es trotz der Nachteile trägt, zeigt, dass seine Gene und sein Gesundheitszustand gut sind.',
    'Das Prinzip stammt von Amotz Zahavi. Es ist eine von mehreren Hypothesen zur Evolution von Partnerwahl, die heute diskutiert werden.',
  ),
  se.multi(
    'partnerwahl',
    'Welche Aussagen zur Partnerwahl sind richtig? Wähle alle richtigen aus.',
    [
      'Weibchen können durch ihre Wahl direkte Vorteile erhalten, etwa ein gutes Revier oder Brutpflege.',
      'Prachtmerkmale können Hinweise auf gute Gene oder Gesundheit geben.',
      'Wenn Weibchen bestimmte Männchen bevorzugen, können deren Söhne ebenfalls mehr Paarungserfolg haben.',
    ],
    [
      'Weibchen wählen immer das größte Männchen, weil Größe stets den Nutzen erhöht.',
      'Die Partnerwahl hat keinen Einfluss auf die Häufigkeit von Allelen.',
      'Prachtmerkmale entstehen, weil Männchen sie nach Bedarf ausbilden.',
    ],
    'Die Vorlieben der Weibchen sind selbst Teil der Evolution. Sie wirken als Selektionsfaktor auf die Männchen und verändern die Häufigkeit von Allelen.',
    'Auch Männchen wählen in manchen Arten, besonders wenn sie viel in den Nachwuchs investieren. Die Rollen sind nicht in allen Arten gleich verteilt.',
  ),
  se.classify(
    'kosten-nutzen',
    'Prachtmerkmale haben Vor- und Nachteile. Ordne jede Folge als Nutzen oder Kosten ein.',
    ['Nutzen für die Fortpflanzung', 'Kosten für Überleben und Ressourcen'],
    [
      ['Höherer Paarungserfolg des Trägers', 0],
      ['Höhere Auffälligkeit für Fressfeinde', 1],
      ['Hoher Energie- und Stoffbedarf bei der Bildung des Merkmals', 1],
      ['Mehr Nachkommen, die das Merkmal-Allel erben', 0],
      ['Zeit- und Energieaufwand für Balz und Kämpfe', 1],
      ['Größere Auswahl an Partnern', 0],
    ],
    'Ein Merkmal verbreitet sich, wenn sein Nutzen die Kosten überwiegt. Das gilt auch dann, wenn die Kosten das Überleben verringern.',
    'Kosten und Nutzen lassen sich in Zahl der Nachkommen umrechnen. So können Evolutionsbiologen verschiedene Merkmale vergleichen.',
  ),
  se.cause(
    'selektionsdruck',
    'Wie wirkt Selektionsdruck auf die Häufigkeit von Allelen und die Verteilung eines Merkmals? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Ein Resistenzallel bringt unter Antibiotikagabe einen Überlebensvorteil', 'Die Häufigkeit des Allels nimmt zu'],
      ['Beide Extreme haben Vorteile, die Mitte hat Nachteile', 'Die Population spaltet sich in zwei Gruppen auf'],
      ['Die Umwelt bleibt gleich, und die mittlere Ausprägung ist optimal', 'Die Variationsbreite des Merkmals nimmt ab'],
    ],
    ['Die Mutationsrate steigt gezielt an'],
    'Der Selektionsdruck bestimmt, welche Varianten sich ausbreiten. Er erzeugt keine neuen Varianten, sondern verändert nur deren Häufigkeit.',
    'Mutationen entstehen unabhängig davon, ob sie nützlich sind. Erst die Selektion entscheidet, welche sich durchsetzen.',
    { left: 'Ursache', right: 'Folge' },
  ),
  se.sort(
    'analyse',
    'Ein Datensatz zeigt die Verteilung eines Merkmals vor und nach der Selektion. Bringe die Schritte der Datenanalyse in eine sinnvolle Reihenfolge.',
    [
      'Messwerte als Häufigkeitsverteilung auftragen',
      'Mittelwert und Streuung vor und nach der Selektion vergleichen',
      'Verschiebung oder Verengung der Verteilung erkennen',
      'Den Selektionstyp bestimmen',
      'Den Befund mit Selektionsfaktoren begründen',
    ],
    'Aus der Form der Verteilung lässt sich ablesen, wie die Selektion gewirkt hat. Erst am Ende folgt die Deutung durch die Selektionsfaktoren.',
    'Die Streuung gibt an, wie stark sich die Individuen unterscheiden. Sie nimmt bei stabilisierender Selektion ab.',
  ),
  se.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Fitness', 'Selektionskoeffizient', 'Allelfrequenz', 'Handicap-Prinzip'],
    [
      'Beitrag eines Individuums zur nächsten Generation',
      'Maß für den Nachteil einer Variante, s = 1 − w',
      'Anteil eines Allels an allen Allelen eines Gens in einer Population',
      'Aufwendiges Merkmal signalisiert die Qualität seines Trägers',
    ],
    'Zufällige Veränderung der Allelhäufigkeit in kleinen Populationen',
    'Fitness und Selektionskoeffizient beschreiben Unterschiede im Fortpflanzungserfolg. Die Allelfrequenz ist die Größe, die sich unter Selektion verändert.',
    'Die zufällige Veränderung der Allelhäufigkeit heißt Gendrift. Sie ist kein Ergebnis von Selektion und tritt besonders in kleinen Populationen auf.',
  ),
  se.mc(
    'gendrift',
    'In einer kleinen Inselpopulation geht ein Allel zufällig verloren, obwohl es weder Vor- noch Nachteile bringt. Wie nennt man diesen Vorgang?',
    'Gendrift: eine zufällige Veränderung der Allelhäufigkeit ohne Zusammenhang mit der Selektion.',
    [
      'Gerichtete Selektion: ein Allel ohne Nachteil wird bevorzugt verdrängt.',
      'Sexuelle Selektion: ein Allel wird durch die Partnerwahl entfernt.',
      'Rekombination: durch Neukombination der Gene verschwindet das Allel.',
    ],
    'In kleinen Populationen fallen Zufallsschwankungen stark ins Gewicht. Allele können dadurch verloren gehen oder sich ausbreiten, ohne dass sie einen Vorteil haben.',
    'Solche Zufallsprozesse verringern die genetische Vielfalt kleiner Populationen. Das ist ein Grund, warum Naturschutz auf ausreichend große Bestände achtet.',
  ),
  se.text(
    'disruptiv-begriff',
    'Wie heißt die Selektionsform, bei der beide Extreme eines Merkmals begünstigt werden und die Mittelwerte benachteiligt sind?',
    ['disruptive Selektion', 'aufspaltende Selektion', 'disruptive', 'disruptiv'],
    'disruptive Selektion',
    'Der Name leitet sich vom englischen „disrupt“ für zerreißen oder aufspalten ab. Die Verteilung wird zweigipflig.',
    'Dieser Selektionstyp kann langfristig zur Bildung neuer Arten beitragen. Voraussetzung ist, dass sich die beiden Gruppen nicht mehr untereinander paaren.',
  ),
)

// ═══ 15. Klimaregeln: Bergmannsche und Allensche Regel (QP eA) ═══════════════

const kl = ebank('qp-klimaregeln', 'Wikipedia: Bergmannsche Regel', `${W}Bergmannsche_Regel`)

const KLIMAREGELN = gen(
  kl.calc(
    'ov-wuerfel',
    'Ein Würfel mit der Kantenlänge 4 cm dient als Modell eines Tierkörpers. Wie groß ist das Verhältnis aus Oberfläche und Volumen?',
    1.5,
    'cm⁻¹',
    'O = 6 · 16 cm² = 96 cm²; V = 64 cm³; O : V = 1,5 cm⁻¹',
    'Man berechnet Oberfläche (6 · a²) und Volumen (a³) und teilt beide.',
    'Bei einem Würfel gilt O : V = 6 : a. Das Verhältnis nimmt also mit wachsender Kantenlänge ab.',
  ),
  kl.calc(
    'ov-faktor',
    'Zwei Würfel dienen als Modell zweier Tiere. Der kleine hat 2 cm, der große 6 cm Kantenlänge. Um welchen Faktor ist das Verhältnis aus Oberfläche und Volumen beim kleinen Würfel größer?',
    3,
    '',
    'O : V = 6 : a; kleiner Würfel 3 cm⁻¹, großer Würfel 1 cm⁻¹; 3 : 1 = 3',
    'Man berechnet O : V = 6 : a für beide Würfel und teilt die Werte.',
    'Kleine Körper haben im Verhältnis zum Volumen eine größere Oberfläche. Deshalb verlieren sie relativ mehr Wärme.',
  ),
  kl.calc(
    'ov-kugel',
    'Ein Tier wird als Kugel mit dem Radius 6 cm modelliert (O = 4π · r², V = 4/3 π · r³). Wie groß ist das Verhältnis O : V?',
    0.5,
    'cm⁻¹',
    'O : V = 3 : r = 3 : 6 cm = 0,5 cm⁻¹',
    'Für die Kugel vereinfacht sich O : V zu 3 : r.',
    'Auch bei der Kugel sinkt das Verhältnis mit wachsendem Radius. Kompakte Körperformen haben daher ein günstiges Verhältnis zwischen Oberfläche und Volumen.',
  ),
  kl.calc(
    'masse-vergleich',
    'Rotfüchse haben in dieser Aufgabe in Südspanien im Mittel eine Körpermasse von 4,0 kg, in Nordskandinavien von 7,0 kg. Um wie viel Prozent ist die mittlere Masse im Norden größer?',
    75,
    '%',
    '(7,0 − 4,0) kg : 4,0 kg · 100 % = 75 %',
    'Man teilt die Differenz durch den Wert aus dem Süden und rechnet in Prozent um.',
    'Solche Datenvergleiche zeigen den Trend der Bergmannschen Regel innerhalb einer Art. Dabei müssen Alter und Geschlecht der Tiere berücksichtigt werden.',
  ),
  kl.curve(
    'breitengrad',
    'Bei vielen gleichwarmen Arten steigt die Körpergröße in Richtung der Pole. Man kann den Trend aus Messwerten verschiedener Populationen ablesen.',
    {
      question:
        'Für eine Säugerart wurde die mittlere Körpermasse von Populationen verschiedener geografischer Breite bestimmt. In dieser Aufgabe gilt: m = 4,5 kg + 0,0875 kg/° · (b − 30°). Zeichne die Körpermasse für die Breiten 30° bis 70°.',
      xAxis: { min: 30, max: 70, step: 10, label: 'Breite b in Grad' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Körpermasse in kg' },
      target: { type: 'samples', points: cdSamplesFromFunction((b) => 4.5 + 0.0875 * (b - 30), 30, 70, 41) },
      tolerance: { abs: 0.8 },
      features: [{ type: 'monotonic', dir: 'increasing', from: 30, to: 70 }],
      solution: 'Gerade, die bei 30° mit 4,5 kg beginnt und bei 70° etwa 8 kg erreicht.',
      explanation: 'Die Körpermasse nimmt mit der Breite zu. Das entspricht der Bergmannschen Regel: Größere Tiere kühlen weniger stark aus.',
    },
  ),
  kl.curve(
    'ohrlaenge',
    'Körperanhänge wie Ohren geben viel Wärme ab, weil sie eine große Oberfläche haben. In kalten Regionen sind sie bei vielen Arten kürzer.',
    {
      question:
        'Bei Hasen verschiedener Klimazonen wurde die Ohrlänge in Abhängigkeit von der mittleren Jahrestemperatur gemessen. In dieser Aufgabe gilt L = 12 cm + 0,4 cm/°C · T. Zeichne die Ohrlänge für Temperaturen von −10 °C bis 20 °C.',
      xAxis: { min: -10, max: 20, step: 10, label: 'Temperatur T in °C' },
      yAxis: { min: 0, max: 24, step: 6, label: 'Ohrlänge in cm' },
      target: { type: 'samples', points: cdSamplesFromFunction((t) => 12 + 0.4 * t, -10, 20, 31) },
      tolerance: { abs: 1.5 },
      features: [{ type: 'monotonic', dir: 'increasing', from: -10, to: 20 }],
      solution: 'Gerade von 8 cm bei −10 °C bis 20 cm bei 20 °C.',
      explanation: 'Bei höherer Temperatur sind größere Ohren günstig, weil sie die überschüssige Wärme abgeben. In der Kälte sind kurze Ohren von Vorteil.',
    },
  ),
  kl.classify(
    'regel',
    'Ordne die Beispiele der passenden Klimaregel zu.',
    ['Bergmannsche Regel', 'Allensche Regel'],
    [
      ['Der Sibirische Tiger ist deutlich schwerer als der Sumatratiger', 0],
      ['Der Polarfuchs hat kürzere Ohren als der Fennek', 1],
      ['Kaiserpinguine sind größer als Galápagos-Pinguine', 0],
      ['Schneehasen haben kürzere Ohren als Eselhasen aus Trockengebieten', 1],
      ['Das Wollhaarmammut hatte kleinere Ohren als heutige Elefanten', 1],
      ['Braunbären in Nordamerika sind in kälteren Regionen größer als in südlicheren', 0],
    ],
    'Die Bergmannsche Regel beschreibt Unterschiede der Körpergröße, die Allensche Regel Unterschiede in der Länge von Körperanhängen. Beide Regeln betreffen gleichwarme Tiere.',
    'Die Regeln gelten als Tendenzen, nicht als Naturgesetze. Es gibt Ausnahmen, und manche Arten folgen ihnen nicht.',
  ),
  kl.cause(
    'waermehaushalt',
    'Wie führen Kälte und Wärmehaushalt zu den Klimaregeln? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Große Körpermasse bei ähnlichen Körperproportionen', 'Das Verhältnis O : V ist klein, die Wärmeabgabe je Volumen sinkt'],
      ['Kurze Ohren und ein kurzer Schwanz', 'Die Oberfläche ist kleiner, es geht weniger Wärme verloren'],
      ['Dauerhaft kaltes Klima über viele Generationen', 'Selektion begünstigt Individuen mit sparsamem Wärmehaushalt'],
    ],
    ['Das Tier wächst im Winter durch Gebrauch und vererbt die Größe'],
    'Wärme wird im Körpervolumen erzeugt und über die Oberfläche abgegeben. Ein günstiges Verhältnis verringert den Aufwand zur Aufrechterhaltung der Körpertemperatur.',
    'Vererbt werden Allele, nicht erworbene Merkmale. Die Anpassung entsteht über viele Generationen durch Selektion.',
    { left: 'Ursache', right: 'Folge' },
  ),
  kl.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Bergmannsche Regel', 'Allensche Regel', 'Gleichwarme Tiere', 'Oberflächen-Volumen-Verhältnis'],
    [
      'Tiere kalter Regionen sind meist größer als nahe Verwandte warmer Regionen',
      'Tiere kalter Regionen haben meist kürzere Körperanhänge',
      'Tiere, die ihre Körpertemperatur weitgehend konstant halten',
      'Quotient aus Körperoberfläche und Körpervolumen',
    ],
    'Tiere, deren Körpertemperatur mit der Umgebung schwankt, und die in der Sonne Wärme aufnehmen',
    'Die Regeln gelten für Tiere, die ihre Körpertemperatur selbst regulieren. Wechselwarme Tiere folgen ihnen deutlich seltener.',
    'Wechselwarme Tiere wie Reptilien nehmen Wärme aus der Umgebung auf und sind in kalten Regionen oft kleiner. Für sie ist eine große Oberfläche zum Aufwärmen von Vorteil.',
  ),
  kl.mc(
    'pinguine',
    'Kaiserpinguine in der Antarktis sind deutlich größer als Galápagos-Pinguine. Welche Erklärung ist zutreffend?',
    'Größere Körper haben ein kleineres Oberflächen-Volumen-Verhältnis und verlieren relativ weniger Wärme.',
    [
      'Pinguine in kaltem Wasser wachsen durch Training größer und vererben diese Eigenschaft.',
      'Kleinere Pinguine verlieren in der Kälte weniger Wärme, daher sind die Antarktis-Arten kleiner.',
      'Die Größe richtet sich nur nach dem Nahrungsangebot, die Temperatur spielt keine Rolle.',
    ],
    'Wärmeabgabe und Wärmeerzeugung wachsen mit unterschiedlichen Potenzen der Körpergröße. Daher haben größere Tiere in der Kälte einen Vorteil, sofern die Nahrung ausreicht.',
    'Auch andere Faktoren wie Nahrung und Tauchtiefe beeinflussen die Körpergröße. Die Bergmannsche Regel beschreibt nur einen Teil der Ursachen.',
  ),
  kl.mc(
    'fennek',
    'Der Fennek lebt in der Sahara und hat sehr große Ohren. Welche Erklärung ist am besten?',
    'Über die große, gut durchblutete Ohrfläche gibt er überschüssige Wärme ab und schützt sich vor Überhitzung.',
    [
      'Die Ohren speichern Wasser, das er in der Trockenzeit nutzt, und sind daher groß.',
      'Mit den großen Ohren fängt er Sonnenlicht ein, um sich in der Nacht aufzuwärmen.',
      'Die Ohren sind ein Rest früherer Ahnen und haben heute keine Funktion mehr.',
    ],
    'Große Körperanhänge vergrößern die Oberfläche und erleichtern die Wärmeabgabe. Das ist die Gegenseite der Allenschen Regel für warme Regionen.',
    'Die großen Ohren dienen dem Fennek auch dazu, Beutetiere im Sand zu orten. Eine Struktur kann mehrere Funktionen haben.',
  ),
  kl.multi(
    'aussagen',
    'Welche Aussagen zur Bergmannschen und zur Allenschen Regel sind richtig? Wähle alle richtigen aus.',
    [
      'Sie gelten für gleichwarme Tiere nah verwandter Arten oder Populationen.',
      'Sie beschreiben Tendenzen, Ausnahmen kommen vor.',
      'Ihre Erklärung beruht auf dem Verhältnis von Oberfläche zu Volumen und dem Wärmehaushalt.',
    ],
    [
      'Sie gelten für wechselwarme Tiere ohne jede Einschränkung.',
      'Eine Verdopplung der Kantenlänge verdoppelt auch das Verhältnis von Oberfläche zu Volumen.',
      'Tiere werden in der Kälte kleiner, weil sie weniger Nahrung brauchen.',
    ],
    'Bei einer Verdopplung der Länge wächst die Oberfläche um den Faktor 4 und das Volumen um den Faktor 8. Das Verhältnis halbiert sich also.',
    'Die Regeln dienen als Hypothesen, die man an Daten prüft. Ob sie in einem Fall gelten, zeigt der Vergleich vieler Populationen.',
  ),
  kl.classify(
    'sicht',
    'Die Klimaregeln lassen sich aus verschiedenen Sichtweisen erklären. Ordne jede Aussage der Sichtweise zu.',
    ['Evolutionsbiologische Sicht', 'Genetische Sicht', 'Physiologische Sicht'],
    [
      ['Größere Tiere hatten in kalten Regionen mehr überlebende Nachkommen', 0],
      ['Allele für größere Körper werden in kalten Populationen häufiger', 1],
      ['Ein kleineres Verhältnis von Oberfläche zu Volumen verringert die relative Wärmeabgabe', 2],
      ['Selektion wirkt über viele Generationen auf Populationen', 0],
      ['Die Körpergröße wird von mehreren Genen gemeinsam beeinflusst', 1],
      ['Wärme entsteht im Volumen und wird über die Oberfläche abgegeben', 2],
    ],
    'Dieselbe Regel lässt sich auf drei Ebenen erklären: Wie entsteht sie im Lauf der Stammesgeschichte, welche Allele sind beteiligt und welche Vorgänge laufen im Körper ab?',
    'Eine vollständige Erklärung verknüpft alle drei Ebenen. Kein einzelner Blickwinkel genügt allein.',
  ),
  kl.sort(
    'argumentation',
    'Bringe die Begründung der Bergmannschen Regel in eine sinnvolle Reihenfolge.',
    [
      'In einer Region herrscht dauerhaft kaltes Klima',
      'Wärmeverlust bedroht gleichwarme Tiere',
      'Individuen mit größerem Körper haben ein kleineres Verhältnis von Oberfläche zu Volumen',
      'Sie überleben und pflanzen sich häufiger fort',
      'Der Anteil der Allele für größere Körper steigt über die Generationen',
    ],
    'Die Erklärung verbindet Physik, Selektion und Genetik zu einer Kette von Ursachen. Am Ende steht eine Veränderung der Allelhäufigkeit.',
    'Es handelt sich um eine Hypothese, die durch Datenvergleiche gestützt wird. Experimentell lässt sie sich nur begrenzt prüfen.',
  ),
  kl.text(
    'allen',
    'Nach welcher Regel haben gleichwarme Tiere kalter Regionen kürzere Körperanhänge wie Ohren und Schwänze? Nenne die Regel mit Namen.',
    ['Allensche Regel', 'Allen-Regel', 'Allensche', 'Allen', 'Allen´sche Regel', "Allen'sche Regel"],
    'Allensche Regel',
    'Die Regel ist nach dem amerikanischen Zoologen Joel Asaph Allen benannt. Er beschrieb sie im 19. Jahrhundert.',
    'Der Wärmeverlust über kleine Körperteile mit großer Oberfläche wird dadurch begrenzt. Ein Beispiel ist der Vergleich zwischen Polarfuchs und Fennek.',
  ),
)

// ═══ 16. Antibiotikaresistenz und Evolution (QP eA) ══════════════════════════

const ab = ebank('qp-antibiotikaresistenz-evolution', 'Wikipedia: Antibiotikaresistenz', `${W}Antibiotikaresistenz`)

const resistenz = (t: number): number => 100 / (1 + 999 * Math.exp(-0.8 * t))

const ANTIBIOTIKA = gen(
  ab.sort(
    'selektion',
    'Bringe die Schritte der Resistenzentwicklung in einer Bakterienpopulation in die richtige Reihenfolge.',
    [
      'Einige Bakterien tragen durch zufällige Mutation ein Resistenzgen',
      'Das Antibiotikum tötet die empfindlichen Bakterien',
      'Die resistenten Bakterien überleben und vermehren sich',
      'Der Anteil resistenter Zellen in der Population steigt',
      'Plasmide übertragen das Resistenzgen auf weitere Bakterien',
    ],
    'Resistenz entsteht nicht durch das Antibiotikum, sondern wird durch es ausgelesen. Die Resistenzgene sind schon vorher durch Mutation oder Gentransfer vorhanden.',
    'Bakterien vermehren sich sehr schnell, und die Population ist groß. Deshalb setzt sich ein günstiges Allel in wenigen Generationen durch.',
  ),
  ab.curve(
    'resistenzanteil',
    'In einer Kultur unter Antibiotikum wächst der Anteil resistenter Zellen zunächst langsam, dann schnell und zuletzt nur noch langsam. Der Verlauf ähnelt dem anderer Ausbreitungsvorgänge mit Selektionsvorteil.',
    {
      question:
        'Eine Bakterienkultur enthält zu Beginn 0,1 % resistente Zellen. Unter Antibiotikum gilt in dieser Aufgabe für ihren Anteil R(t) = 100 : (1 + 999 · e^(−0,8 · t)) in Prozent (t in Stunden). Zeichne den Anteil resistenter Zellen für 0 bis 15 Stunden.',
      xAxis: { min: 0, max: 15, step: 5, label: 'Zeit t in Stunden' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Resistente Zellen in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(resistenz, 0, 15, 61) },
      tolerance: { abs: 9 },
      features: [
        { type: 'passesThrough', x: 0, y: 0.1, tolY: 8 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 15 },
      ],
      solution: 'S-förmige Kurve: kaum Anstieg in den ersten Stunden, steiler Anstieg um 8 bis 9 Stunden (etwa 50 %), danach Annäherung an 100 %.',
      explanation: 'Anfangs sind resistente Zellen selten und fallen kaum ins Gewicht. Sobald die empfindlichen Zellen sterben, wächst der Anteil der resistenten rasch.',
    },
  ),
  ab.calc(
    'generationen',
    'Eine Bakterienzelle teilt sich unter optimalen Bedingungen alle 20 Minuten (in dieser Aufgabe gegeben). Wie viele Zellen sind aus einer Zelle nach 2 Stunden entstanden?',
    64,
    'Zellen',
    '120 min : 20 min = 6 Teilungen; 2⁶ = 64',
    'Man bestimmt die Zahl der Teilungen und rechnet 2 hoch dieser Zahl.',
    'Das schnelle Wachstum erklärt, warum sich seltene Mutanten rasch ausbreiten. In der Natur wird die Teilung durch Nährstoffmangel gebremst.',
  ),
  ab.calc(
    'resistente-zellen',
    'In einer Kultur befinden sich 2 Milliarden Bakterien. Von 1 Million Bakterien ist eines resistent (in dieser Aufgabe gegeben). Wie viele resistente Zellen sind in der Kultur enthalten?',
    2000,
    'Zellen',
    '2 · 10⁹ : 10⁶ = 2000',
    'Man teilt die Zahl der Bakterien durch die Zahl, auf die ein resistentes Bakterium kommt.',
    'Schon bei seltenen Mutationen gibt es in großen Populationen viele resistente Zellen. Das Antibiotikum wählt sie aus und beseitigt die Konkurrenz.',
  ),
  ab.calc(
    'resistenzrate',
    'In einem Krankenhaus wurden 480 Bakterienisolate untersucht, 72 davon waren gegen ein bestimmtes Antibiotikum resistent. Wie hoch ist die Resistenzrate in Prozent?',
    15,
    '%',
    '72 : 480 · 100 % = 15 %',
    'Man teilt die Zahl der resistenten Isolate durch die Zahl aller Isolate.',
    'Die Resistenzrate wird von Gesundheitsbehörden über Jahre erfasst und ausgewertet. Steigt sie, ist das ein Hinweis auf zunehmenden Selektionsdruck.',
  ),
  ab.calc(
    'faktor',
    'Die Resistenzrate eines Erregers stieg in einer Region von 5 % auf 20 %. Um welchen Faktor hat sie zugenommen?',
    4,
    '',
    '20 % : 5 % = 4',
    'Man teilt den späteren Wert durch den früheren.',
    'Faktoren und Prozentpunkte beschreiben verschiedene Sachverhalte. Hier beträgt die Zunahme 15 Prozentpunkte, das ist das Vierfache.',
  ),
  ab.classify(
    'entstehung',
    'Wie gelangt ein Resistenzgen in ein Bakterium? Ordne jedes Beispiel dem Weg zu.',
    ['Mutation im eigenen Erbgut', 'Horizontaler Gentransfer'],
    [
      ['Zufällige Änderung eines Gens verändert die Zielstruktur des Antibiotikums', 0],
      ['Übertragung eines Plasmids mit Resistenzgen über einen Pilus (Konjugation)', 1],
      ['Aufnahme freier DNA aus der Umgebung (Transformation)', 1],
      ['Spontane Punktmutation im Gen für die RNA-Polymerase', 0],
      ['Übertragung eines Gens durch Bakteriophagen (Transduktion)', 1],
    ],
    'Mutationen verändern das vorhandene Erbgut einer Zelle, horizontaler Gentransfer bringt fertige Gene von außen. Über den Gentransfer können sich Resistenzen sogar zwischen verschiedenen Arten ausbreiten.',
    'Plasmide tragen oft mehrere Resistenzgene zugleich. Bakterien können dadurch auf einen Schlag gegen mehrere Antibiotika unempfindlich werden.',
  ),
  ab.classify(
    'mechanismus',
    'Resistenzen beruhen auf verschiedenen Mechanismen. Ordne jedes Beispiel dem Mechanismus zu.',
    ['Enzymatischer Abbau', 'Veränderte Zielstruktur', 'Ausschleusen aus der Zelle'],
    [
      ['Die β-Lactamase spaltet den Ring des Penicillins', 0],
      ['Das Zielprotein bindet das Antibiotikum nicht mehr, etwa das veränderte Penicillin-Bindeprotein bei MRSA', 1],
      ['Membranpumpen befördern Tetracyclin wieder aus der Zelle', 2],
    ],
    'Ein Antibiotikum wirkt nur, wenn es die Zelle erreicht, dort bleibt und sein Ziel erkennt. Resistenz bedeutet, dass mindestens eine dieser Bedingungen nicht mehr erfüllt ist.',
    'Neue Antibiotika müssen diese Mechanismen umgehen. Deshalb werden sie häufig in Kombination eingesetzt.',
  ),
  ab.cause(
    'ursachen',
    'Wie breiten sich resistente Keime aus? Ordne jeder Ursache die Folge zu. Eine Folge passt nicht.',
    [
      ['Antibiotika werden unnötig oder zu häufig eingesetzt', 'Der Selektionsdruck auf resistente Bakterien steigt'],
      ['Antibiotika werden in der Tiermast verwendet', 'Resistente Keime gelangen über Nahrung und Umwelt zum Menschen'],
      ['Hygienemaßnahmen im Krankenhaus werden eingehalten', 'Resistente Keime werden zwischen Patienten seltener übertragen'],
    ],
    ['Die Bakterien erwerben gezielt Resistenzgene, sobald sie ein Antibiotikum bemerken'],
    'Jeder Einsatz eines Antibiotikums wirkt als Selektionsfaktor. Wo viel eingesetzt wird, breiten sich resistente Varianten schneller aus.',
    'Hygiene ist deshalb ein wichtiger Teil des Resistenzmanagements. Sie verringert die Ausbreitung, ohne neue Resistenzen auszulösen.',
    { left: 'Ursache', right: 'Folge' },
  ),
  ab.mc(
    'gewoehnung',
    'Ein Patient sagt: „Die Bakterien haben sich an das Antibiotikum gewöhnt.“ Wie lautet die evolutionsbiologisch zutreffende Beschreibung?',
    'Resistente Varianten waren zufällig schon vorhanden und wurden durch das Antibiotikum ausgelesen.',
    [
      'Die Bakterien haben gezielt Resistenzgene gebildet, weil sie bedroht waren.',
      'Das Antibiotikum hat im Erbgut der Bakterien gezielt Resistenzgene erzeugt.',
      'Jede Bakterienzelle hat sich durch Training angepasst und vererbt dies an die Tochterzellen.',
    ],
    'Mutationen entstehen ungerichtet und unabhängig vom Antibiotikum. Erst durch die Selektion wird eine zufällig vorhandene Resistenz zu einem Vorteil.',
    'Ein Experiment mit Replika-Platten zeigte, dass resistente Bakterien schon vor dem Kontakt mit dem Antibiotikum existieren. Damit wurde die Annahme einer gezielten Anpassung widerlegt.',
  ),
  ab.mc(
    'quelle',
    'Für eine Arbeit über aktuelle Resistenzraten soll eine Quelle gewählt werden. Welche ist am besten geeignet?',
    'Der Bericht einer Gesundheitsbehörde mit Angaben zu Methode, Stichprobe und Erhebungsjahr',
    [
      'Ein Forumsbeitrag mit einem persönlichen Erfahrungsbericht zu Antibiotika',
      'Die Werbeseite eines Herstellers von Nahrungsergänzungsmitteln',
      'Ein Blog ohne Quellenangaben mit sehr vielen Kommentaren',
    ],
    'Seriöse Daten nennen ihre Herkunft, die Methode und den Zeitraum. Quellen mit wirtschaftlichem Interesse oder ohne Belege eignen sich nicht als Grundlage.',
    'Bei der Recherche prüft man Urheber, Aktualität und Belege. Primärquellen sind verlässlicher als Zusammenfassungen aus zweiter Hand.',
  ),
  ab.multi(
    'quellenkriterien',
    'Woran erkennt man verlässliche Daten zu Resistenzen? Wähle alle zutreffenden Aussagen aus.',
    [
      'Herkunft und Methode der Daten sind angegeben.',
      'Die Daten sind aktuell und der Zeitraum ist genannt.',
      'Die Stichprobengröße wird genannt.',
    ],
    [
      'Die Seite hat besonders viele Besucher.',
      'Das Ergebnis passt zu den eigenen Erwartungen.',
      'Die Darstellung enthält ein ansprechendes Diagramm.',
    ],
    'Verlässlichkeit hängt von Nachvollziehbarkeit ab und nicht von Beliebtheit oder Optik. Ein gutes Diagramm kann auch falsche Daten überzeugend aussehen lassen.',
    'Bei Resistenzraten ist wichtig, ob alle Patienten oder nur schwer erkrankte erfasst wurden. Die Auswahl beeinflusst das Ergebnis erheblich.',
  ),
  ab.multi(
    'massnahmen',
    'Welche Maßnahmen verringern die Ausbreitung resistenter Bakterien? Wähle alle zutreffenden aus.',
    [
      'Antibiotika nur bei bakteriellen Infektionen und gezielt nach Antibiogramm einsetzen',
      'Verordnete Antibiotika vollständig und nicht vorzeitig absetzen',
      'Hygiene und Händedesinfektion in Kliniken konsequent einhalten',
    ],
    [
      'Antibiotika bei Virusinfektionen wie einer Grippe vorbeugend einnehmen',
      'Reste aufbewahren und bei der nächsten Erkältung selbst verwenden',
      'Stets zuerst ein Breitband-Antibiotikum verordnen',
    ],
    'Ein gezielter Einsatz vermeidet unnötigen Selektionsdruck. Antibiotika wirken nicht gegen Viren und fördern bei falscher Anwendung nur die Resistenz.',
    'Das Antibiogramm zeigt, welche Antibiotika gegen einen bestimmten Erreger wirken. So kann ein passender Wirkstoff gezielt gewählt werden.',
  ),
  ab.match(
    'begriffe',
    'Ordne den Begriffen ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Selektionsdruck', 'Plasmid', 'Konjugation', 'Antibiogramm'],
    [
      'Stärke, mit der ein Umweltfaktor Varianten bevorzugt oder benachteiligt',
      'Ringförmiges DNA-Molekül, das Gene wie Resistenzen tragen kann',
      'Übertragung von DNA über direkten Zellkontakt',
      'Test, welche Antibiotika gegen einen Erreger wirken',
    ],
    'Dauerform eines Bakteriums, die Hitze und Trockenheit übersteht',
    'Plasmide sind kleine, zusätzliche DNA-Ringe in Bakterien. Sie können unabhängig vom Chromosom kopiert und weitergegeben werden.',
    'Sporen sind Dauerformen mancher Bakterien und dienen dem Überleben ungünstiger Zeiten. Mit Resistenzgenen haben sie nichts zu tun.',
  ),
  ab.text(
    'mrsa',
    'Wie lautet die gebräuchliche Abkürzung für Methicillin-resistente Staphylococcus-aureus-Stämme?',
    ['MRSA', 'mrsa'],
    'MRSA',
    'Die Abkürzung steht für Methicillin-resistenter Staphylococcus aureus. Diese Keime sind gegen viele Antibiotika unempfindlich.',
    'MRSA spielen besonders in Krankenhäusern eine Rolle, wo Patienten mit geschwächter Abwehr leben. Strenge Hygiene soll die Verbreitung begrenzen.',
  ),
  ab.sort(
    'konjugation',
    'Ein Bakterium überträgt ein Resistenzplasmid durch Konjugation auf ein anderes. Ordne die Schritte.',
    [
      'Die Spenderzelle bildet einen Pilus und heftet sich an die Empfängerzelle',
      'Ein Strang des Plasmids wird in die Empfängerzelle übertragen',
      'Beide Zellen ergänzen den fehlenden Strang zum Doppelstrang',
      'Beide Zellen tragen nun das Resistenzplasmid',
    ],
    'Die Übertragung läuft über direkten Kontakt der Zellen. Danach besitzt die Empfängerzelle dieselbe Resistenz wie die Spenderzelle.',
    'Bei der Konjugation geben Bakterien Erbgut an Zellen weiter, die nicht ihre Tochterzellen sind. Man spricht daher von horizontalem Gentransfer.',
  ),
)

// ═══ Registrierung ═══════════════════════════════════════════════════════════

export const BIOLOGIE_ERG_QP_TOPICS: readonly BiologieErgTopic[] = [
  { id: 'bio-erg-qp-experimentelle-methode', title: "Experimentelle Methode: Hypothese, Protokollschema, Kontrollansatz, konstante und variable Parameter (QP gA)", level: 'ost', generate: EXPERIMENTELLE_METHODE },
  { id: 'bio-erg-qp-mutation-genmutation', title: "Mutation, Mutagene, Genmutation (QP gA)", level: 'ost', generate: MUTATION_GENMUTATION },
  { id: 'bio-erg-qp-proteinnachweis', title: "Nachweis von Proteinen (Schülerexperiment, QP gA)", level: 'ost', generate: PROTEINNACHWEIS },
  { id: 'bio-erg-qp-chromatografie-nachweise-oeko', title: "Nachweis von Glucose und Stärke, Chromatografie von Blattfarbstoffen, Absorptions- und Wirkungsspektrum (QP gA)", level: 'ost', generate: CHROMATOGRAFIE_NACHWEISE },
  { id: 'bio-erg-qp-selektion-ga', title: "Natürliche und sexuelle Selektion (QP gA)", level: 'ost', generate: SELEKTION_GA },
  { id: 'bio-erg-qp-homologie-analogie-konvergenz', title: "Homologie, Analogie, Konvergenz; Evolutionstendenzen: Coevolution, Spezialisierung, adaptive Radiation (QP gA)", level: 'ost', generate: HOMOLOGIE },
  { id: 'bio-erg-qp-tracer-methode', title: "Tracer-Methode, experimentelle Methode, Nachweis von Stärke, Glucose, Protein in Lebensmitteln (QP eA)", level: 'ost', generate: TRACER },
  { id: 'bio-erg-qp-stress-adrenalin', title: "Stress: Adrenalin als Stresshormon, Eustress und Disstress (QP eA)", level: 'ost', generate: STRESS },
  { id: 'bio-erg-qp-sucht-praevention-sofortmassnahmen', title: "Biologische Grundlagen von Sucht, Drogen- und Suchtprävention, lebensrettende Sofortmaßnahmen (QP eA)", level: 'ost', generate: SUCHT },
  { id: 'bio-erg-qp-neuronale-plastizitaet', title: "Zelluläre Prozesse des Lernens: neuronale Plastizität, Langzeitpotenzierung (QP eA)", level: 'ost', generate: NEURONALE_PLASTIZITAET },
  { id: 'bio-erg-qp-mutationstypen-modifikation', title: "Mutation, Mutagene, Mutationstypen (Genom-, Chromosomen-, Genmutation) und Modifikation (QP eA)", level: 'ost', generate: MUTATIONSTYPEN },
  { id: 'bio-erg-qp-chromatografie-plasmolyse', title: "Chromatografie von Blattfarbstoffen (Auswertung, Reflexion); Nachweis von Stärke; Plasmolyse und Deplasmolyse (QP eA)", level: 'ost', generate: CHROMATOGRAFIE_PLASMOLYSE },
  { id: 'bio-erg-qp-oekosystem-exkursion', title: "Exkursion: Ökosystem mit physikalischen, chemischen und biologischen Methoden analysieren (QP eA)", level: 'ost', generate: OEKOSYSTEM },
  { id: 'bio-erg-qp-selektion-ea', title: "Natürliche und sexuelle Selektion mit Datenanalyse (QP eA)", level: 'ost', generate: SELEKTION_EA },
  { id: 'bio-erg-qp-klimaregeln', title: "Klimaregeln: Allensche und Bergmannsche Regel (QP eA)", level: 'ost', generate: KLIMAREGELN },
  { id: 'bio-erg-qp-antibiotikaresistenz-evolution', title: "Entstehung von Antibiotikaresistenzen recherchieren und unter evolutionären Aspekten interpretieren (QP eA)", level: 'ost', generate: ANTIBIOTIKA },
]
