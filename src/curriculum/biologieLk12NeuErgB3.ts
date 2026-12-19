/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 – Ergänzung B3:
 * synaptische Integration (EPSP/IPSP, Summation, Plastizität), Sinnesphysiologie (Rezeptorpotenzial, Fototransduktion, Adaptation),
 * Pathophysiologie der Kommunikation (Krankheitsbilder, EEG/EMG), Pharmakologie (Agonist/Antagonist, Dosis-Wirkung).
 * Werkzeugkasten `bank` aus `biologieGk12NeuErgA.ts`. Eigene IDs = bisher leere Themen, hier komplett neu gebaut.
 * Abgrenzung siehe Kopf von `biologieLk12NeuErgB.ts`.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bilder: vorhandene Commons-Dateien `neuron-ohne-beschriftung.svg`, `ohr-blank.svg`, `ohr-innen-nummeriert.svg`
 * (Quellen in `public/anatomy/ATTRIBUTION.md`), Feldgeometrie wie in `biologieK8NeuErgA.ts`.
 */
import type { AnatomyAsset } from './anatomyAssets'
import { cdSamplesFromFunction } from './curveDrawTaskHelpers'
import type { Topic } from './types'
import { bank, gen } from './biologieGk12NeuErgA'
import { NEURON_ASSET_LK } from './biologieLk12NeuErgB'

const P = 'lk12B3'

type Slot = AnatomyAsset['slots'][number]
const slot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): Slot => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: '',
  wissen: '',
  concept: `bio:lk12:ergB3:img:${id}`,
})

const EAR_NUM_ASSET: AnatomyAsset = {
  id: 'ohr-innen-nummeriert',
  imageSrc: '/anatomy/ohr-innen-nummeriert.svg',
  imageAlt: 'Mittel- und Innenohr mit Hör- und Gleichgewichtsnerv, Bauteile mit den Nummern 1 bis 10 markiert',
  attribution:
    'Patrick J. Lynch, Nummern: Uwe Gille: „Ear internal anatomy numbered“. Wikimedia Commons, CC BY-SA 2.5 — https://creativecommons.org/licenses/by-sa/2.5/ · https://commons.wikimedia.org/wiki/File:Ear_internal_anatomy_numbered.svg (ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Ohr',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Ohr',
  distractors: [],
  slots: [
    slot('hoernerv', 'Hörnerv', 9, 46, 9, 46),
    slot('schnecke', 'Schnecke', 27.5, 32.5, 27.5, 32.5),
    slot('bogengang', 'Bogengänge', 65.6, 13, 65.6, 13),
    slot('hammer', 'Hammer', 79.5, 62, 79.5, 62),
    slot('trommelfell', 'Trommelfell', 93.7, 60, 93.7, 60),
    slot('ohrtrompete', 'Ohrtrompete', 36.6, 68.8, 36.6, 68.8),
  ],
}

const EAR_BLANK_ASSET: AnatomyAsset = {
  id: 'ohr-blank',
  imageSrc: '/anatomy/ohr-blank.svg',
  imageAlt: 'Menschliches Ohr im Längsschnitt (Außen-, Mittel- und Innenohr) ohne Beschriftung',
  attribution:
    'Chittka L, Brockmann A; Bearbeitung M•Komorniczak: „Anatomy of the Human Ear blank“. Wikimedia Commons, CC BY 2.5 — https://creativecommons.org/licenses/by/2.5/ · https://commons.wikimedia.org/wiki/File:Anatomy_of_the_Human_Ear_blank.svg (Datei unverändert, Drop-Felder und Leitlinien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Ohr',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Ohr',
  distractors: [],
  slots: [
    slot('ohrmuschel', 'Ohrmuschel', 8, 93, 9, 55),
    slot('gehoergang', 'Gehörgang', 30, 93, 33, 55),
    slot('trommelfell', 'Trommelfell', 52, 93, 57, 62),
    slot('ohrtrompete', 'Ohrtrompete', 76, 93, 77.3, 75.7),
    slot('knoechelchen', 'Gehörknöchelchen', 32, 8, 56, 47),
    slot('bogengaenge', 'Bogengänge', 62, 6, 72, 30),
    slot('hoernerv', 'Hörnerv', 93, 28, 86, 52),
    slot('schnecke', 'Schnecke', 93, 76, 77, 58),
  ],
}

// ═══ Synaptische Integration (bi-lk12-lb2-synapse-integration) ═══════════════

const sy = bank('syn', 'Wikipedia: Synapse', 'https://de.wikipedia.org/wiki/Synapse', P)

/** Erregendes postsynaptisches Potenzial: Anstieg in 1 ms, Abklingen mit Zeitkonstante 10 ms. */
const psp = (t: number, t0: number, amp: number): number =>
  t < t0 ? 0 : t < t0 + 1 ? amp * (t - t0) : amp * Math.exp(-(t - t0 - 1) / 10)
const zeitlich = (t: number): number => -70 + psp(t, 5, 4) + psp(t, 10, 4)

const SYNAPSE_INTEGRATION = gen(
  sy.curve(
    'summation~zeitlich',
    'Treffen mehrere Erregungen kurz nacheinander an derselben Synapse ein, bevor das erste Potenzial abgeklungen ist, addieren sich die Potenziale. Dies nennt man Summation.',
    {
      question:
        'Eine erregende Synapse wird zum Zeitpunkt 5 ms und erneut bei 10 ms aktiviert. Jedes einzelne EPSP hebt das Membranpotenzial in dieser Aufgabe um 4 mV an (Anstieg in etwa 1 ms) und klingt innerhalb von etwa 10 ms wieder ab. Das Ruhepotenzial beträgt −70 mV. Zeichne den Potenzialverlauf am Axonhügel für 30 ms.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit in ms' },
      yAxis: { min: -75, max: -55, step: 5, label: 'Membranpotenzial in mV' },
      target: { type: 'samples', points: cdSamplesFromFunction(zeitlich, 0, 30, 120) },
      tolerance: { abs: 2 },
      features: [
        { type: 'startsAt', y: -70, tol: 2 },
        { type: 'maximum', x: 11, tol: 2.5, value: -63.6, valueTol: 2 },
      ],
      solution: 'Erster Anstieg auf etwa −66 mV, vor dem Abklingen zweiter Anstieg auf etwa −63,6 mV (höher als der erste), danach Rückkehr zu −70 mV.',
      explanation: 'Das zweite EPSP setzt auf das noch nicht abgeklungene erste auf. Der Maximalwert ist deshalb höher als bei einem einzelnen EPSP.',
    },
  ),
  sy.calc(
    'summation~anzahl',
    'Ein Neuron hat ein Ruhepotenzial von −70 mV und eine Schwelle von −55 mV (in dieser Aufgabe gegeben). Jede gleichzeitig aktive erregende Synapse trägt 2,5 mV bei, jede gleichzeitig aktive hemmende Synapse −2 mV. Zwei hemmende Synapsen sind aktiv. Wie viele erregende Synapsen müssen mindestens gleichzeitig aktiv sein, damit die Schwelle erreicht wird?',
    8,
    'Synapsen',
    'Benötigt werden 15 mV + 2 · 2 mV = 19 mV; 19 : 2,5 = 7,6 → mindestens 8 erregende Synapsen',
    'Zuerst bestimmt man die nötige Depolarisation einschließlich des Ausgleichs für die Hemmung. Dann teilt man durch den Beitrag einer Synapse und rundet auf.',
    'Neurone verrechnen viele hundert Eingänge zugleich. Erst wenn die Summe am Axonhügel die Schwelle überschreitet, entsteht ein Aktionspotenzial.',
  ),
  sy.classify(
    'epsp-ipsp',
    'Gehört die Eigenschaft zu einem EPSP oder zu einem IPSP? Ordne zu.',
    ['EPSP (erregend)', 'IPSP (hemmend)'],
    [
      ['Öffnung von Kationenkanälen für Natrium- und Kalium-Ionen', 0],
      ['Depolarisation der postsynaptischen Membran', 0],
      ['Transmitter Glutamat', 0],
      ['Öffnung von Chlorid- oder Kaliumkanälen', 1],
      ['Hyperpolarisation der postsynaptischen Membran', 1],
      ['Transmitter GABA oder Glycin', 1],
    ],
    'Ob ein Potenzial erregend oder hemmend wirkt, hängt vom Ionenkanal ab, der sich öffnet. Dasselbe gilt für den Transmitter, der den Kanal steuert.',
    'Das Verhältnis von Erregung zu Hemmung im Gehirn muss ausgewogen sein. Gerät es aus dem Gleichgewicht, können Krämpfe entstehen.',
  ),
  sy.mc(
    'axonhuegel',
    'Alle postsynaptischen Potenziale eines Neurons werden am Axonhügel verrechnet, und dort entsteht auch das Aktionspotenzial. Was ist der Grund dafür, dass die Entstehung gerade dort erfolgt?',
    'Dort liegen besonders viele spannungsgesteuerte Natriumkanäle, sodass die Schwelle am niedrigsten ist.',
    [
      'Dort liegen die meisten Synapsen des Neurons, sodass hier die größten Potenziale entstehen.',
      'Dort befindet sich der Zellkern, der das Aktionspotenzial genetisch steuert.',
      'Dort ist die Membran besonders dick und verhindert den Verlust von Ionen.',
    ],
    'Der Ursprung des Axons unterscheidet sich im Kanalbesatz von den übrigen Teilen der Zelle. Er bestimmt damit, wo die Zelle am leichtesten erregbar ist.',
    'Die Potenziale der Dendriten und des Zellkörpers erreichen den Axonhügel nur abgeschwächt. Entscheidend ist ihre Summe an dieser Stelle.',
  ),
  sy.cause(
    'integration',
    'Wie wirken sich die Bedingungen auf die Integration aus? Ordne jeder Bedingung die Folge zu. Eine Folge passt nicht.',
    [
      ['Zwei erregende Synapsen werden gleichzeitig aktiviert', 'Räumliche Summation: Die Depolarisation ist größer als bei einer einzelnen'],
      ['Eine erregende Synapse feuert dreimal schnell nacheinander', 'Zeitliche Summation: Die Potenziale addieren sich vor dem Abklingen'],
      ['Erregende und hemmende Synapse sind gleichzeitig aktiv', 'Die Potenziale heben sich teilweise auf'],
      ['Die aktive Synapse liegt weit vom Axonhügel entfernt', 'Das Potenzial wird auf dem Weg schwächer und trägt weniger bei'],
    ],
    ['Schon an der Synapse entsteht ein Aktionspotenzial nach dem Alles-oder-nichts-Gesetz'],
    'Die Integration beruht darauf, dass postsynaptische Potenziale graduiert sind. Sie lassen sich daher addieren und gegeneinander verrechnen.',
    'Die Lage der Synapse auf dem Neuron beeinflusst ihr Gewicht. Hemmende Synapsen liegen oft nahe am Zellkörper und beeinflussen die Verrechnung dadurch stark.',
    { left: 'Bedingung', right: 'Folge' },
  ),
  sy.sort(
    'uebertragung',
    'Bringe die Schritte der Übertragung an einer chemischen erregenden Synapse in die richtige Reihenfolge.',
    [
      'Ein Aktionspotenzial erreicht das Endknöpfchen',
      'Spannungsgesteuerte Calciumkanäle öffnen sich und Calcium strömt ein',
      'Vesikel verschmelzen mit der Membran und setzen den Transmitter frei',
      'Der Transmitter bindet an Rezeptoren der postsynaptischen Membran',
      'Ligandengesteuerte Kanäle öffnen sich und es entsteht ein EPSP',
      'Der Transmitter wird abgebaut oder in die Präsynapse zurückgeholt',
    ],
    'Calcium ist das Signal, das die elektrische Erregung in die chemische Übertragung umsetzt. Ohne es unterbleibt die Freisetzung.',
    'Die chemische Übertragung ist langsamer als die elektrische, ermöglicht aber Verstärkung und Hemmung. Eine Synapse arbeitet nur in einer Richtung.',
  ),
  sy.multi(
    'psp-eigenschaften',
    'Welche Aussagen zu postsynaptischen Potenzialen sind richtig? Wähle alle richtigen aus.',
    [
      'Ihre Amplitude hängt von der Menge des freigesetzten Transmitters ab.',
      'Sie klingen mit der Entfernung vom Entstehungsort ab.',
      'Sie lassen sich zeitlich und räumlich summieren.',
    ],
    [
      'Sie folgen dem Alles-oder-nichts-Gesetz.',
      'Sie besitzen wie das Aktionspotenzial eine Refraktärzeit.',
      'Sie werden ohne Amplitudenverlust über das ganze Axon weitergeleitet.',
    ],
    'Postsynaptische Potenziale sind lokale, abgestufte Änderungen der Membranspannung. Ihre Größe richtet sich nach der Zahl der geöffneten Kanäle.',
    'Aus diesen Eigenschaften folgt die Fähigkeit des Neurons, Information zu verrechnen. Das Aktionspotenzial überträgt nur das Ergebnis.',
  ),
  sy.match(
    'transmitter',
    'Ordne den Transmittern ihre Rolle zu. Eine Rolle passt zu keinem Transmitter.',
    ['Glutamat', 'GABA', 'Acetylcholin', 'Dopamin'],
    [
      'Wichtigster erregender Transmitter des Zentralnervensystems',
      'Wichtigster hemmender Transmitter des Gehirns',
      'Überträgt Signale von Motoneuronen auf Skelettmuskelfasern',
      'Wichtig für Belohnung und Bewegungssteuerung, Mangel bei Parkinson',
    ],
    'Spaltet Acetylcholin im synaptischen Spalt',
    'Ein Transmitter kann je nach Rezeptor erregend oder hemmend wirken. Die genannten Zuordnungen beschreiben die jeweils häufigste Rolle.',
    'Insgesamt sind über hundert Botenstoffe des Nervensystems bekannt. Viele Medikamente und Drogen greifen an diesen Systemen an.',
  ),
  sy.calc(
    'reflexzeit',
    'Bei einem Reflex läuft das Signal 0,6 m über Axone mit einer Geschwindigkeit von 60 m/s. Dabei werden zwei Synapsen überquert, deren Verzögerung in dieser Aufgabe 0,5 ms je Synapse beträgt. Wie lang dauert die Weiterleitung insgesamt?',
    11,
    'ms',
    'Leitung: 0,6 m : 60 m/s = 0,01 s = 10 ms; Synapsen: 2 · 0,5 ms = 1 ms; Summe 11 ms',
    'Die Zeit für die Leitung und die Verzögerung an den Synapsen werden getrennt berechnet und addiert.',
    'Die Verzögerung an chemischen Synapsen entsteht durch Calciumeinstrom, Freisetzung und Diffusion. Je mehr Synapsen ein Weg hat, desto langsamer ist er.',
  ),
  sy.text(
    'ltp',
    'Eine länger anhaltende Verstärkung der synaptischen Übertragung nach intensiver Aktivität gilt als zelluläre Grundlage des Lernens. Wie heißt dieser Vorgang (Name oder Abkürzung)?',
    ['Langzeitpotenzierung', 'LTP', 'Long-term potentiation', 'Long Term Potentiation', 'Langzeit-Potenzierung'],
    'Langzeitpotenzierung (LTP)',
    'Bei dieser Veränderung wird die Antwort der postsynaptischen Zelle auf denselben Reiz größer und bleibt es über Stunden oder länger. Man findet sie besonders im Hippocampus.',
    'Gegenspieler ist eine langanhaltende Abschwächung der Übertragung. Beide Vorgänge werden als synaptische Plastizität bezeichnet.',
  ),
  sy.img(
    'neuron-eingaenge',
    'Beschrifte an der Nervenzelle die Strukturen, an denen die meisten Eingänge ankommen, den Teil, in dem die Eingänge verrechnet werden und die Ausgangsstelle am Axonende.',
    NEURON_ASSET_LK,
    ['dendriten', 'soma', 'endknoepfchen'],
    ['Axonhügel', 'Synaptischer Spalt'],
    'An den verzweigten Fortsätzen sitzen oft viele tausend Kontaktstellen. Das Axon endet mit verdickten Abschnitten, in denen Botenstoffe gespeichert sind.',
    'Je stärker ein Neuron verzweigt ist, desto mehr Eingänge kann es verrechnen. Purkinje-Zellen des Kleinhirns tragen mehr als hunderttausend Synapsen.',
  ),
  sy.classify(
    'synapsentyp',
    'Gehört die Eigenschaft zu einer elektrischen oder zu einer chemischen Synapse? Ordne zu.',
    ['Elektrische Synapse', 'Chemische Synapse'],
    [
      ['Verbindung der Zellen durch Gap Junctions', 0],
      ['Kann Signale in beide Richtungen weiterleiten', 0],
      ['Sehr geringe Verzögerung', 0],
      ['Übertragung durch Transmitter über einen Spalt', 1],
      ['Kann erregend oder hemmend wirken', 1],
      ['Das Signal kann verstärkt oder abgeschwächt werden', 1],
    ],
    'Die beiden Synapsentypen unterscheiden sich im Aufbau und in der Art der Signalübertragung. Daraus ergeben sich unterschiedliche Fähigkeiten.',
    'Im Menschen überwiegen chemische Synapsen. Elektrische Kopplungen findet man in einigen Hirnregionen und im Herzmuskel.',
  ),
  sy.mc(
    'beseitigung',
    'Nach der Freisetzung wird ein Transmitter durch Enzyme abgebaut oder durch Transporter zurückgeholt. Welche Bedeutung hat das?',
    'Die Wirkung bleibt zeitlich begrenzt, sodass die Synapse auf schnell aufeinanderfolgende Signale einzeln reagieren kann.',
    [
      'Die Beseitigung verstärkt das Signal, weil der Transmitter dadurch mehrfach verwendet werden kann.',
      'Die Beseitigung verhindert, dass die Präsynapse neue Vesikel bildet und überlastet wird.',
      'Die Beseitigung führt zur Bildung eines Aktionspotenzials in der postsynaptischen Zelle.',
    ],
    'Ohne Beseitigung würde der Transmitter den Rezeptor dauerhaft aktivieren. Die zeitliche Auflösung der Übertragung wäre dann verloren.',
    'Der Abbau erfolgt durch Enzyme wie die Acetylcholinesterase, die Rückholung durch Transportproteine der Präsynapse. Je nach Transmitter überwiegt der eine oder der andere Weg.',
  ),
  sy.cloze(
    'summation-arten',
    'Ergänze die fehlenden Begriffe.',
    'Addieren sich gleichzeitig eintreffende Potenziale verschiedener Synapsen, spricht man von ___ Summation. Addieren sich schnell aufeinanderfolgende Potenziale derselben Synapse, spricht man von ___ Summation.',
    [['räumlicher', 'räumliche', 'räumlich'], ['zeitlicher', 'zeitliche', 'zeitlich']],
    'Die Unterscheidung bezieht sich darauf, ob die Eingänge an verschiedenen Orten oder nacheinander am gleichen Ort eintreffen. Beide Formen können gemeinsam auftreten.',
    'Ein einzelnes postsynaptisches Potenzial erreicht die Schwelle meist nicht. Erst das Zusammenwirken vieler Eingänge löst ein Aktionspotenzial aus.',
  ),
  sy.mc(
    'rezeptor-entscheidet',
    'Acetylcholin erregt Skelettmuskelfasern, hemmt aber die Schrittmacherzellen des Herzens. Wie lässt sich das erklären?',
    'Die Wirkung hängt vom Rezeptortyp ab, am Herzen öffnet der Rezeptor über einen Signalweg Kaliumkanäle.',
    [
      'Acetylcholin verändert sich im Herzen chemisch, sodass es dort die Gegenwirkung entfaltet.',
      'Im Herzen wird Acetylcholin sofort abgebaut und kann daher nur als Hemmstoff wirken.',
      'Die Skelettmuskulatur bildet selbst Acetylcholin, das Herz dagegen nicht.',
    ],
    'Ein Transmitter wirkt nicht an sich erregend oder hemmend. Entscheidend sind die Rezeptoren der Empfängerzelle.',
    'Am Herzen wirkt Acetylcholin des Parasympathikus verlangsamend auf die Herzfrequenz. Der Vagusnerv überträgt diese Wirkung.',
  ),
)

// ═══ Sinnesphysiologie (bi-lk12-lb2-sinnesphysio) ═══════════════════════════

const sp = bank('sinne', 'Wikipedia: Sinneszelle', 'https://de.wikipedia.org/wiki/Sinneszelle', P)

const rezeptorPot = (x: number): number => 30 * (1 - Math.exp(-x / 25))
const phasisch = (t: number): number => (t < 1 ? 0 : t < 1.2 ? 400 * (t - 1) : 80 * Math.exp(-(t - 1.2) / 0.5))

const SINNESPHYSIO = gen(
  sp.classify(
    'primaer-sekundaer',
    'Handelt es sich um eine primäre oder eine sekundäre Sinneszelle? Ordne zu.',
    ['Primäre Sinneszelle', 'Sekundäre Sinneszelle'],
    [
      ['Riechzelle der Nasenschleimhaut', 0],
      ['Dehnungsrezeptor der Muskelspindel', 0],
      ['Berührungsrezeptor mit eigener Nervenendigung', 0],
      ['Stäbchen der Netzhaut', 1],
      ['Haarzelle im Innenohr', 1],
      ['Geschmackssinneszelle', 1],
    ],
    'Primäre Sinneszellen sind Nervenzellen mit eigenem Axon. Sekundäre Sinneszellen sind spezialisierte Zellen, die ihr Signal an eine nachgeschaltete Nervenzelle übertragen.',
    'Die Einteilung ist wichtig, um die Entstehung der Signale zu verstehen. Sie beruht auf dem Bau der Sinneszelle.',
  ),
  sp.curve(
    'rezeptorpotenzial',
    'In der Sinneszelle löst der Reiz zunächst ein Rezeptorpotenzial aus. Es ist graduiert, seine Höhe hängt von der Reizstärke ab.',
    {
      question:
        'Das Rezeptorpotenzial einer Sinneszelle steigt in dieser Aufgabe mit der Reizstärke zunächst steil und dann immer flacher an und nähert sich einem Höchstwert von etwa 30 mV. Zeichne das Rezeptorpotenzial in Abhängigkeit von der Reizstärke von 0 bis 100 Einheiten.',
      xAxis: { min: 0, max: 100, step: 25, label: 'Reizstärke (rel. Einheiten)' },
      yAxis: { min: 0, max: 30, step: 10, label: 'Rezeptorpotenzial in mV' },
      target: { type: 'samples', points: cdSamplesFromFunction(rezeptorPot, 0, 100, 40) },
      tolerance: { abs: 4 },
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100 },
        { type: 'startsAt', y: 0, tol: 4 },
      ],
      solution: 'Steiler Anstieg bei schwachen Reizen, dann flacher werdend bis zu etwa 28 mV bei 100 Einheiten.',
      explanation: 'Bei starken Reizen sind fast alle Kanäle geöffnet, der Zuwachs wird kleiner. Dadurch kann die Zelle einen sehr großen Reizbereich abbilden.',
    },
  ),
  sp.curve(
    'adaptation',
    'Viele Sinneszellen antworten auf einen Dauerreiz mit nachlassender Aktionspotenzialfrequenz. Dies nennt man Adaptation. Sie verläuft bei verschiedenen Rezeptortypen unterschiedlich.',
    {
      question:
        'Ab der Sekunde 1 wirkt ein Reiz konstant weiter. Ein Druckrezeptor der Haut (phasischer Rezeptor) antwortet in dieser Aufgabe zunächst mit etwa 80 Aktionspotenzialen je Sekunde, die Frequenz sinkt innerhalb von etwa 2 Sekunden fast auf null. Zeichne die Aktionspotenzialfrequenz für 6 Sekunden.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zeit in s' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Frequenz in Hz' },
      target: { type: 'samples', points: cdSamplesFromFunction(phasisch, 0, 6, 120) },
      tolerance: { abs: 15 },
      features: [
        { type: 'startsAt', y: 0, tol: 10 },
        { type: 'maximum', x: 1.2, tol: 0.5, value: 80, valueTol: 20 },
        { type: 'endsAt', y: 0, tol: 12 },
      ],
      solution: 'Kein Signal vor dem Reiz, sprunghafter Anstieg auf etwa 80 Hz bei etwa 1,2 s, dann schneller Abfall nahezu auf null.',
      explanation: 'Phasische Rezeptoren melden nur Veränderungen. Deshalb spürt man die Kleidung auf der Haut nach kurzer Zeit nicht mehr.',
    },
  ),
  sp.sort(
    'fototransduktion',
    'Bringe die Schritte der Fototransduktion im Stäbchen in die richtige Reihenfolge.',
    [
      'Ein Lichtquant trifft auf Rhodopsin, und das gebundene Retinal ändert seine Form',
      'Das G-Protein Transducin wird aktiviert',
      'Eine Phosphodiesterase wird aktiviert und baut cGMP ab',
      'cGMP-gesteuerte Natriumkanäle schließen sich',
      'Die Zelle hyperpolarisiert, und die Transmitterfreisetzung sinkt',
    ],
    'Das Licht löst eine Signalkette aus, die der Hormonwirkung über G-Proteine ähnelt. Das Ergebnis ist am Ende eine Änderung des Membranpotenzials.',
    'Die Reaktion läuft in den Membranscheibchen des Außensegments ab. Sie ist so empfindlich, dass schon einzelne Lichtquanten messbare Antworten auslösen.',
  ),
  sp.mc(
    'dunkelstrom',
    'Wie verändert sich das Membranpotenzial eines Stäbchens, wenn es im Dunkeln plötzlich belichtet wird?',
    'Es wird stärker negativ, weil sich die offenen Natriumkanäle schließen, und die Zelle gibt weniger Glutamat ab.',
    [
      'Es wird weniger negativ, weil Licht zusätzliche Natriumkanäle öffnet, und die Zelle gibt mehr Glutamat ab.',
      'Es bleibt unverändert, weil nur die Zahl der Aktionspotenziale in der Zelle steigt.',
      'Es wird kurzzeitig positiv, weil ein Aktionspotenzial nach dem Alles-oder-nichts-Gesetz ausgelöst wird.',
    ],
    'Im Dunkeln ist das Stäbchen auffällig stark depolarisiert, weil Kanäle offen sind und ein Dunkelstrom fließt. Die Zelle schüttet dann ständig Transmitter aus.',
    'Stäbchen sind so empfindlich, dass sie schon auf einzelne Lichtquanten reagieren. Das Membranpotenzial hängt von der Öffnung bestimmter Kanäle im Außensegment ab.',
  ),
  sp.calc(
    'verstaerkung',
    'In dieser Aufgabe aktiviert ein belichtetes Rhodopsin 100 Transducin-Moleküle. Jedes aktiviert eine Phosphodiesterase, die in einer Sekunde 1000 cGMP-Moleküle abbaut. Wie viele cGMP-Moleküle werden durch ein Rhodopsin in einer Sekunde abgebaut?',
    100000,
    'cGMP-Moleküle',
    '100 · 1 000 = 100 000',
    'Die Zahl der aktivierten Enzyme wird mit der Umsatzrate je Enzym multipliziert.',
    'Dank dieser Verstärkung genügt ein einzelnes Lichtquant für ein messbares Signal. Die Zahlen in der Aufgabe sind vereinfachte Richtwerte.',
  ),
  sp.classify(
    'staebchen-zapfen',
    'Gehört die Eigenschaft zu den Stäbchen oder zu den Zapfen? Ordne zu.',
    ['Stäbchen', 'Zapfen'],
    [
      ['Sehr lichtempfindlich, Dämmerungssehen', 0],
      ['Enthalten den Sehfarbstoff Rhodopsin', 0],
      ['Überwiegen in der Peripherie der Netzhaut', 0],
      ['Ermöglichen Farbensehen', 1],
      ['Drei Typen mit unterschiedlichen Opsinen', 1],
      ['Am dichtesten im Bereich des schärfsten Sehens', 1],
    ],
    'Die beiden Typen von Lichtsinneszellen ergänzen sich in ihren Eigenschaften. Die eine Gruppe ist auf Empfindlichkeit, die andere auf Auflösung und Farbe spezialisiert.',
    'Beim Wechsel von hell nach dunkel braucht das Auge eine Weile, bis die empfindlichen Zellen voll arbeiten. Diese Dunkeladaptation dauert etwa eine halbe Stunde.',
  ),
  sp.img(
    'ohr-schallweg',
    'Beschrifte die Strukturen, über die der Schall zur Hörsinneszelle gelangt: die Membran am Ende des Gehörgangs, die Knochenkette im Mittelohr, das Hörorgan im Innenohr und den Nerv zum Gehirn.',
    EAR_BLANK_ASSET,
    ['trommelfell', 'knoechelchen', 'schnecke', 'hoernerv'],
    ['Glaskörper', 'Hornhaut'],
    'Die Schallwellen werden auf mehrere Strukturen nacheinander übertragen. Die Hörsinneszellen liegen in einem aufgewundenen, mit Flüssigkeit gefüllten Organ.',
    'Das Mittelohr passt den Schall an die Flüssigkeit im Innenohr an. Ohne diese Anpassung ginge der größte Teil der Schallenergie verloren.',
  ),
  sp.img(
    'ohr-gleichgewicht',
    'Beschrifte die Teile des Innenohrs: das Organ der Hörwahrnehmung, die Bogengänge des Gleichgewichtsorgans, den Nerv und die Membran, die als Erstes vom Schall getroffen wird.',
    EAR_NUM_ASSET,
    ['schnecke', 'bogengang', 'hoernerv', 'trommelfell'],
    ['Netzhaut', 'Pupille'],
    'Das Innenohr enthält zwei Sinnesorgane, die ähnlich gebaut sind. Das eine registriert Schall, das andere Drehbewegungen des Kopfes.',
    'Beide Organe nutzen Haarzellen als Sinneszellen. Die Verbindung zum Gehirn läuft über Nervenfasern, die zu einem gemeinsamen Nerv gebündelt sind.',
  ),
  sp.sort(
    'schallweg',
    'Bringe die Stationen des Schalls bis zum Rezeptorpotenzial der Hörsinneszelle in die richtige Reihenfolge.',
    [
      'Schallwellen treffen auf das Trommelfell und versetzen es in Schwingung',
      'Die Gehörknöchelchen übertragen die Schwingung auf das ovale Fenster',
      'In der Flüssigkeit der Schnecke entsteht eine Wanderwelle',
      'Die Basilarmembran schwingt und die Sinneshärchen der Haarzellen werden abgeknickt',
      'In den Haarzellen entsteht ein Rezeptorpotenzial',
    ],
    'Bei der Hörwahrnehmung wird mechanische Energie in mehreren Stufen übertragen. Erst am Ende steht die Umwandlung in ein elektrisches Signal.',
    'Hohe und tiefe Töne regen verschiedene Abschnitte der Basilarmembran an. Das ist die Grundlage der Tonhöhenwahrnehmung.',
  ),
  sp.match(
    'reiz',
    'Ordne dem Rezeptortyp den adäquaten Reiz zu. Ein Reiz passt zu keinem Rezeptortyp.',
    ['Chemorezeptor', 'Mechanorezeptor', 'Photorezeptor', 'Thermorezeptor'],
    [
      'Duftstoffmoleküle',
      'Verformung der Membran oder der Sinneshärchen',
      'Lichtquanten',
      'Änderung der Temperatur',
    ],
    'Radioaktive Strahlung',
    'Als adäquat bezeichnet man den Reiz, auf den ein Rezeptor besonders empfindlich reagiert. Andere Reize wirken nur bei sehr hoher Stärke.',
    'Die Reizart bestimmt, welcher Sinneseindruck im Gehirn entsteht. Entscheidend ist, welche Nervenbahn erregt wird. Das Gehirn ordnet das Signal der Bahn dem Sinn zu.',
  ),
  sp.calc(
    'konvergenz',
    'In der Peripherie der Netzhaut laufen in dieser Aufgabe die Signale von 100 Stäbchen auf eine Ganglienzelle zusammen. Wie viele Ganglienzellen werden für 12 000 Stäbchen benötigt?',
    120,
    'Ganglienzellen',
    '12 000 : 100 = 120',
    'Die Zahl der Stäbchen wird durch die Zahl der Stäbchen je Ganglienzelle geteilt.',
    'Die Konvergenz erhöht die Lichtempfindlichkeit, weil die Signale addiert werden. Sie verringert aber die räumliche Auflösung.',
  ),
  sp.text(
    'rhodopsin',
    'Wie heißt der Sehfarbstoff der Stäbchen, der aus einem Protein und dem Molekül Retinal besteht?',
    ['Rhodopsin', 'Sehpurpur'],
    'Rhodopsin',
    'Der Farbstoff ist in Membranscheibchen im Außensegment der Zelle eingebaut. Er ist ein G-Protein-gekoppelter Rezeptor.',
    'Das Retinal wird aus Vitamin A gebildet. Ein Mangel an dem Vitamin führt daher zu Nachtblindheit.',
  ),
  sp.multi(
    'rezeptorpotenzial-aussagen',
    'Welche Aussagen zum Rezeptorpotenzial sind richtig? Wähle alle richtigen aus.',
    [
      'Die Höhe hängt von der Reizstärke ab.',
      'Es entsteht durch eine Änderung der Ionenleitfähigkeit der Rezeptormembran.',
      'Die Reizstärke wird danach in die Frequenz der Aktionspotenziale umgesetzt.',
    ],
    [
      'Es folgt dem Alles-oder-nichts-Gesetz.',
      'Es ist bei allen Sinneszellen eine Depolarisation.',
      'Es wird ohne Verlust über das ganze Axon geleitet.',
    ],
    'Das Rezeptorpotenzial ist der erste elektrische Schritt in der Sinneszelle. Es ist lokal begrenzt und abgestuft.',
    'Die Reizstärke wird erst im weiteren Verlauf in eine Aktionspotenzialfolge übersetzt. Dafür ist ein bestimmter Bereich der Zelle oder der nachgeschalteten Nervenzelle zuständig.',
  ),
  sp.cloze(
    'adaptation-begriffe',
    'Ergänze die fehlenden Begriffe.',
    'Lässt die Antwort einer Sinneszelle bei konstantem Reiz nach, nennt man das ___. Rezeptoren, die ihre Antwort fast ganz verlieren, heißen ___.',
    [['Adaptation', 'Anpassung'], ['phasisch', 'phasische', 'phasische Rezeptoren', 'PD-Rezeptoren']],
    'Die Anpassung an einen gleichbleibenden Reiz macht das Nervensystem für Veränderungen empfindlicher. Sie schützt auch vor einer Überlastung durch Dauerinformation.',
    'Rezeptoren, die ihre Antwort kaum verändern, heißen tonische Rezeptoren. Sie sind etwa für die Messung der Körperhaltung wichtig.',
  ),
  sp.cause(
    'verschaltung',
    'Wie wirken sich Verschaltungen in der Netzhaut aus? Ordne jeder Verschaltung die Folge zu. Eine Folge passt nicht.',
    [
      ['Stark belichtete Zellen hemmen über Horizontalzellen ihre Nachbarn', 'Der Kontrast an Hell-Dunkel-Grenzen wird verstärkt'],
      ['Viele Stäbchen sind auf eine Ganglienzelle geschaltet', 'Hohe Lichtempfindlichkeit bei geringer Auflösung'],
      ['Ein Zapfen ist in der Fovea mit einer eigenen Ganglienzelle verbunden', 'Hohe Sehschärfe'],
    ],
    ['Farbensehen ist auch bei sehr schwachem Licht möglich'],
    'Die Auswertung der Lichtsignale beginnt schon in der Netzhaut. Die Verschaltung bestimmt, welche Eigenschaften des Reizes besonders hervorgehoben werden.',
    'Die gegenseitige Hemmung benachbarter Zellen heißt laterale Hemmung. Sie sorgt auch dafür, dass Kanten im Bild schärfer erscheinen.',
    { left: 'Verschaltung', right: 'Folge' },
  ),
)

// ═══ Pathophysiologie der Kommunikation (bi-lk12-lb2-stoerungen) ═════════════

const pa = bank('patho', 'Wikipedia: Pathophysiologie', 'https://de.wikipedia.org/wiki/Pathophysiologie', P)

const myasthenie = (n: number): number => 100 * (0.5 + 0.5 * Math.exp(-(n - 1) / 3))

const STOERUNGEN = gen(
  pa.cause(
    'krankheitsursachen',
    'Ordne der Krankheit ihre Ursache auf zellulärer Ebene zu. Eine Ursache passt nicht.',
    [
      ['Multiple Sklerose', 'Immunzellen zerstören Myelinscheiden im Zentralnervensystem'],
      ['Myasthenia gravis', 'Autoantikörper blockieren Acetylcholinrezeptoren der Endplatte'],
      ['Morbus Parkinson', 'Dopaminbildende Neurone der Substantia nigra sterben ab'],
      ['Diabetes mellitus Typ 2', 'Zielzellen sprechen schlechter auf Insulin an'],
    ],
    ['Der Dopamintransporter ist durch einen Hemmstoff blockiert'],
    'Krankheiten lassen sich auf Störungen einzelner Schritte der Kommunikation zurückführen. Die Ursache bestimmt, welche Behandlung sinnvoll ist.',
    'Bei der Mehrzahl der genannten Erkrankungen sind die Ursachen nur teilweise geklärt. Genetische und Umweltfaktoren wirken zusammen.',
    { left: 'Krankheit', right: 'Ursache' },
  ),
  pa.classify(
    'diabetes',
    'Gehört die Eigenschaft zu Diabetes Typ 1 oder Typ 2? Ordne zu.',
    ['Typ 1', 'Typ 2'],
    [
      ['Autoimmunzerstörung der β-Zellen der Bauchspeicheldrüse', 0],
      ['Absoluter Insulinmangel', 0],
      ['Behandlung mit Insulin ist von Beginn an nötig', 0],
      ['Verminderte Wirkung von Insulin an den Zielzellen', 1],
      ['Tritt oft zusammen mit Übergewicht und Bewegungsmangel auf', 1],
      ['Der Insulinspiegel ist anfangs oft erhöht', 1],
    ],
    'Beide Formen führen zu erhöhtem Blutzucker, haben aber unterschiedliche Ursachen. Entsprechend verschieden sind die Behandlungen.',
    'Die dauerhaft erhöhten Zuckerwerte schädigen Gefäße und Nerven. Zu den Spätfolgen gehören Nierenschäden und Netzhautschäden.',
  ),
  pa.sort(
    'cholera',
    'Bringe die Schritte der Wirkung des Choleratoxins in der Darmzelle in die richtige Reihenfolge.',
    [
      'Das Toxin gelangt in die Zellen der Darmschleimhaut',
      'Es verändert die α-Untereinheit eines G-Proteins, sodass sie GTP nicht mehr spalten kann',
      'Die Adenylatcyclase bleibt dauerhaft aktiv',
      'Der cAMP-Spiegel steigt stark an',
      'Chlorid-Ionen werden in den Darm abgegeben',
      'Wasser folgt osmotisch, es kommt zu massivem Durchfall',
    ],
    'Das Toxin schaltet einen Schalter dauerhaft ein, der sich sonst selbst ausschaltet. Die Folgen für den Wasserhaushalt sind dramatisch.',
    'Die Behandlung besteht im Ersatz von Wasser und Salzen. Die Gabe von Glucose verbessert die Aufnahme dieser Salze im Darm.',
  ),
  pa.curve(
    'myasthenie',
    'Bei der Myasthenia gravis ermüden die Muskeln bei wiederholter Erregung rasch. Dies lässt sich mit einer wiederholten Reizung des Nervs messen.',
    {
      question:
        'Ein Nerv wird zehnmal nacheinander mit der gleichen Frequenz gereizt. Bei einem Gesunden bleibt die Amplitude des Muskelsummenpotenzials in dieser Aufgabe bei etwa 100 %. Bei einem Patienten mit Myasthenia gravis nimmt sie von 100 % auf etwa 50 % ab. Zeichne den Verlauf für den Patienten.',
      xAxis: { min: 1, max: 10, step: 1, label: 'Nummer des Reizes' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Amplitude in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(myasthenie, 1, 10, 36) },
      tolerance: { abs: 14 },
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 1, to: 10 },
        { type: 'startsAt', y: 100, tol: 14 },
      ],
      solution: 'Beginn bei etwa 100 %, danach Abfall mit abnehmender Steilheit auf etwa 50 % beim zehnten Reiz.',
      explanation: 'Bei jedem Reiz wird weniger Transmitter freigesetzt. Wegen der verminderten Rezeptorzahl wird die Schwelle der Muskelfaser dann immer seltener erreicht.',
    },
  ),
  pa.calc(
    'ms-leitung',
    'Eine Nervenfaser ist 0,7 m lang. Mit intakter Myelinscheide leitet sie in dieser Aufgabe mit 70 m/s, bei Demyelinisierung nur mit 7 m/s. Um wie viele Millisekunden verzögert sich das Signal durch die Schädigung?',
    90,
    'ms',
    'intakt: 0,7 m : 70 m/s = 10 ms; geschädigt: 0,7 m : 7 m/s = 100 ms; Differenz 90 ms',
    'Man berechnet die Leitungszeit in beiden Fällen und bildet die Differenz.',
    'Bei der Multiplen Sklerose kann zusätzlich die Leitung ganz ausfallen. Die Symptome hängen davon ab, welche Bahnen betroffen sind.',
  ),
  pa.text(
    'alzheimer',
    'Bei der Alzheimer-Krankheit ist in bestimmten Hirnregionen ein Transmitter vermindert, dessen Abbau durch Medikamente gehemmt wird. Wie heißt dieser Transmitter?',
    ['Acetylcholin', 'ACh'],
    'Acetylcholin',
    'Eine Gruppe von Neuronen im Vorderhirn, die für Lernen und Gedächtnis wichtig sind, geht zugrunde. Die Medikamente verlängern die Wirkung der verbliebenen Transmittermenge.',
    'Die Medikamente verzögern den Verlauf, heilen die Krankheit aber nicht. Typisch sind außerdem Ablagerungen von Proteinen im Gehirn.',
  ),
  pa.match(
    'verfahren',
    'Ordne dem Messverfahren zu, was es erfasst. Eine Beschreibung passt zu keinem Verfahren.',
    ['EEG', 'EMG', 'EKG', 'Patch-Clamp'],
    [
      'Summierte elektrische Aktivität von Nervenzellgruppen der Hirnrinde',
      'Elektrische Aktivität von Muskelfasern',
      'Elektrische Aktivität des Herzens',
      'Ströme durch einzelne Ionenkanäle einer Zelle',
    ],
    'Konzentration von Hormonen im Blutplasma',
    'Die Verfahren messen elektrische Signale in verschiedener Größenordnung. Sie reichen vom einzelnen Kanal bis zum ganzen Organ.',
    'Bei EEG, EMG und EKG werden die Signale mit Elektroden auf der Haut abgeleitet. Die Patch-Clamp-Methode benötigt dagegen eine Elektrode direkt an der Zellmembran.',
  ),
  pa.classify(
    'eeg-wellen',
    'Welche EEG-Welle ist für den Zustand typisch? Ordne zu.',
    ['Alpha-Wellen (etwa 8–13 Hz)', 'Beta-Wellen (über 13 Hz)', 'Theta-Wellen (etwa 4–8 Hz)', 'Delta-Wellen (unter 4 Hz)'],
    [
      ['Entspannter Wachzustand mit geschlossenen Augen', 0],
      ['Konzentriertes Lösen einer Rechenaufgabe', 1],
      ['Aufgeregter, angespannter Wachzustand', 1],
      ['Einschlafphase und leichter Schlaf', 2],
      ['Tiefschlaf', 3],
    ],
    'Je wacher und aktiver das Gehirn ist, desto höher ist die Frequenz bei kleinerer Amplitude. Im Tiefschlaf überwiegen langsame, große Wellen.',
    'Das EEG entsteht aus der Summe der Potenziale sehr vieler synchron aktiver Nervenzellen. Einzelne Aktionspotenziale sind darin nicht erkennbar.',
  ),
  pa.multi(
    'epilepsie',
    'Welche Aussagen zur Epilepsie sind richtig? Wähle alle richtigen aus.',
    [
      'Beim Anfall entladen sich große Gruppen von Neuronen übermäßig und synchron.',
      'Im EEG zeigen sich während eines Anfalls auffällige, hochamplitudige Spitzen.',
      'Ein Ungleichgewicht zwischen Erregung und Hemmung begünstigt Anfälle.',
    ],
    [
      'Ursache ist stets ein Mangel an Dopamin in der Substantia nigra.',
      'Im EEG ist auch während eines Anfalls immer ein unauffälliges Bild zu sehen.',
      'Autoantikörper gegen Acetylcholinrezeptoren der Endplatte lösen den Anfall aus.',
    ],
    'Anfälle entstehen, wenn die Verrechnung von Erregung und Hemmung im Gehirn entgleist. Die Ursachen sind vielfältig und reichen von genetischen Varianten bis zu Hirnverletzungen.',
    'Viele Medikamente gegen Epilepsie verstärken die Hemmung durch GABA oder dämpfen die Aktivität spannungsgesteuerter Kanäle. So werden Anfälle seltener.',
  ),
  pa.mc(
    'insulinresistenz',
    'Im frühen Stadium von Diabetes Typ 2 ist der Insulinspiegel im Blut oft erhöht und der Blutzucker trotzdem hoch. Wie lässt sich das erklären?',
    'Zielzellen sprechen schlecht auf Insulin an, die β-Zellen gleichen das durch mehr Insulin aus.',
    [
      'Die β-Zellen sind bereits zerstört, und das gemessene Insulin stammt aus anderen Geweben.',
      'Insulin wird im Blut nicht abgebaut und häuft sich daher bei Typ-2-Diabetes an.',
      'Die Zielzellen nehmen Insulin vollständig auf und lassen im Blut nur Glucose zurück.',
    ],
    'Dieses Muster zeigt, dass nicht die Hormonbildung, sondern die Wirkung am Zielgewebe gestört ist. Daraus ergibt sich ein anderer Ansatz der Therapie als bei Typ 1.',
    'Auf Dauer können die β-Zellen erschöpfen. Dann kommt zusätzlich ein Mangel an Insulin hinzu.',
  ),
  pa.cause(
    'hormon-symptome',
    'Ordne jeder Hormonstörung das typische Symptom zu. Ein Symptom passt nicht.',
    [
      ['Schilddrüsenüberfunktion', 'Gewichtsabnahme, Herzrasen und Schwitzen'],
      ['Schilddrüsenunterfunktion', 'Müdigkeit, Kälteempfindlichkeit und Gewichtszunahme'],
      ['Dauerhaft erhöhtes Cortisol', 'Stammfettsucht und Bluthochdruck'],
      ['Cortisolmangel bei Nebennierenrindeninsuffizienz', 'Schwäche und niedriger Blutdruck'],
    ],
    ['Stark erhöhter Blutzucker bei normalem Cortisol und Thyroxin'],
    'Hormone steuern den Stoffwechsel und den Kreislauf. Zu viel oder zu wenig des Hormons verändert daher viele Körperfunktionen zugleich.',
    'Anhand der Symptome und der Hormonwerte lässt sich die Ebene der Störung ermitteln. Dazu gehört auch die Frage, ob die übergeordnete Hormonebene betroffen ist.',
    { left: 'Störung', right: 'Symptom' },
  ),
  pa.calc(
    'insulindosis',
    'Ein Patient mit Typ-1-Diabetes rechnet in dieser Aufgabe mit 1 Einheit Insulin je 12 g Kohlenhydrate. Seine Mahlzeit enthält 84 g Kohlenhydrate. Wie viele Einheiten Insulin sind zur Mahlzeit nötig?',
    7,
    'Einheiten',
    '84 g : 12 g je Einheit = 7 Einheiten',
    'Die Kohlenhydratmenge wird durch die Menge geteilt, die eine Einheit Insulin abdeckt.',
    'Der Faktor ist von Person zu Person und sogar von der Tageszeit abhängig. Er wird in der Therapie individuell festgelegt.',
  ),
  pa.sort(
    'myasthenie-ablauf',
    'Bringe die Schritte der Entstehung der Muskelschwäche bei Myasthenia gravis in die richtige Reihenfolge.',
    [
      'Autoantikörper binden an Acetylcholinrezeptoren der Muskelendplatte',
      'Die Rezeptoren werden blockiert oder vermehrt abgebaut',
      'Weniger Acetylcholin kann Kanäle öffnen, das Endplattenpotenzial ist kleiner',
      'Die Schwelle zum Muskelaktionspotenzial wird seltener erreicht',
      'Der Muskel erlahmt vor allem bei wiederholter Belastung',
    ],
    'Die Autoimmunreaktion richtet sich gegen den Empfänger des Transmitters. Die Menge des freigesetzten Transmitters ist dabei zunächst normal.',
    'Die Krankheit betrifft häufig zuerst Augenlider und Augenmuskeln. Typisch ist, dass die Beschwerden im Tagesverlauf zunehmen.',
  ),
  pa.cloze(
    'ms',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Multiplen Sklerose greift das Immunsystem die ___ der Axone im Zentralnervensystem an. Dadurch wird die ___ Erregungsleitung gestört.',
    [['Myelinscheiden', 'Markscheiden', 'Myelinscheide', 'Myelin'], ['saltatorische', 'sprunghafte']],
    'Die Hüllen der Nervenfasern werden durch Entzündungsherde geschädigt. Dadurch gehen die Eigenschaften einer schnellen Weiterleitung verloren.',
    'Die Symptome treten oft in Schüben auf, zum Beispiel als Sehstörungen oder Lähmungen. Zwischen den Schüben können sich Beschwerden zurückbilden.',
  ),
  pa.classify(
    'ort-der-stoerung',
    'An welcher Stelle der Kommunikation liegt die Störung? Ordne zu.',
    ['Erregungsleitung im Axon', 'Synaptische Übertragung', 'Signalweg in der Zielzelle'],
    [
      ['Multiple Sklerose', 0],
      ['Diabetische Neuropathie mit geschädigten Nervenfasern', 0],
      ['Myasthenia gravis', 1],
      ['Botulismus', 1],
      ['Diabetes mellitus Typ 2', 2],
      ['Cholera', 2],
      ['Basedow-Krankheit', 2],
    ],
    'Eine Störung kann an jeder Stelle der Kette vom Sender zum Empfänger auftreten. Ihre Folgen und Behandlungen richten sich nach dem betroffenen Abschnitt.',
    'Eine Krankheit kann mehrere Ebenen betreffen. Zugeordnet wird die Ebene, auf der die Hauptstörung liegt.',
  ),
)

// ═══ Angriffspunkte von Wirkstoffen (bi-lk12-lb2-pharmakologie) ══════════════

const ph = bank('pharma', 'Wikipedia: Pharmakologie', 'https://de.wikipedia.org/wiki/Pharmakologie', P)

const dosisA = (x: number): number => 100 / (1 + 10 ** (2 - x))
const dosisB = (x: number): number => 100 / (1 + 10 ** (3 - x))

const PHARMAKOLOGIE = gen(
  ph.curve(
    'dosis-wirkung~agonist',
    'Trägt man die Wirkung eines Stoffes gegen den Logarithmus der Konzentration auf, entsteht eine S-förmige Kurve. Der Wendepunkt zeigt die Konzentration der halbmaximalen Wirkung.',
    {
      question:
        'Ein Agonist hat in dieser Aufgabe einen EC₅₀-Wert von 100 nmol/L, also lg c = 2. Die Wirkung beträgt bei sehr kleiner Konzentration etwa 0 % und nähert sich bei sehr großer Konzentration 100 %. Zeichne die Dosis-Wirkungs-Kurve für lg c von 0 bis 4.',
      xAxis: { min: 0, max: 4, step: 1, label: 'lg (c in nmol/L)' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Wirkung in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(dosisA, 0, 4, 40) },
      tolerance: { abs: 9 },
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 4 },
        { type: 'passesThrough', x: 2, y: 50, tolY: 9 },
      ],
      solution: 'S-förmiger Anstieg von etwa 1 % auf etwa 99 %, der Wendepunkt liegt bei lg c = 2 mit 50 % Wirkung.',
      explanation: 'Bei kleiner Konzentration sind nur wenige Rezeptoren besetzt, bei großer fast alle. Die Wirkung kann nicht über das Maximum steigen.',
    },
  ),
  ph.curve(
    'dosis-wirkung~antagonist',
    'Ein kompetitiver Antagonist besetzt die Bindestelle des Agonisten, ohne den Rezeptor zu aktivieren. Der Agonist muss ihn mit höherer Konzentration verdrängen.',
    {
      question:
        'Bei Anwesenheit eines kompetitiven Antagonisten liegt der EC₅₀-Wert des Agonisten aus der vorigen Aufgabe in dieser Aufgabe bei lg c = 3. Die maximale Wirkung von 100 % wird bei sehr hoher Konzentration weiterhin erreicht. Zeichne die Kurve für lg c von 0 bis 4.',
      xAxis: { min: 0, max: 4, step: 1, label: 'lg (c in nmol/L)' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Wirkung in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(dosisB, 0, 4, 40) },
      tolerance: { abs: 9 },
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 4 },
        { type: 'passesThrough', x: 3, y: 50, tolY: 9 },
      ],
      solution: 'S-Kurve wie zuvor, aber um eine Zehnerpotenz nach rechts verschoben: 50 % Wirkung bei lg c = 3, bei lg c = 4 etwa 91 %.',
      explanation: 'Der Antagonist verschiebt die Kurve nach rechts, ohne das Maximum zu senken. Mit mehr Agonist lässt er sich überwinden.',
    },
  ),
  ph.mc(
    'partiell',
    'Ein Stoff bindet an einen Rezeptor und löst auch bei vollständiger Besetzung nur 40 % der maximal möglichen Wirkung aus. Um welchen Typ handelt es sich?',
    'Um einen partiellen Agonisten, der den Rezeptor nur teilweise aktivieren kann.',
    [
      'Um einen vollständigen Agonisten, der bei niedriger Dosis noch nicht seine volle Wirkung entfaltet.',
      'Um einen kompetitiven Antagonisten, der den Rezeptor vollständig blockiert.',
      'Um einen inversen Agonisten, der die Grundaktivität des Rezeptors steigert.',
    ],
    'Die Wirkung hängt nicht nur davon ab, wie fest ein Stoff bindet, sondern auch davon, wie stark er den Rezeptor danach aktiviert. Diese Eigenschaft heißt intrinsische Aktivität.',
    'Solche Stoffe werden genutzt, wenn eine Überstimulation vermieden werden soll. In Anwesenheit eines vollen Agonisten schwächen sie dessen Wirkung ab.',
  ),
  ph.classify(
    'wirkprinzip',
    'Welches Wirkprinzip hat der Stoff? Ordne zu.',
    ['Agonist am Rezeptor', 'Antagonist am Rezeptor', 'Hemmer der Wiederaufnahme', 'Hemmer des Transmitterabbaus'],
    [
      ['Morphin', 0],
      ['Salbutamol (β₂-Agonist bei Asthma)', 0],
      ['Naloxon', 1],
      ['Propranolol (Betablocker)', 1],
      ['Atropin', 1],
      ['Fluoxetin (SSRI)', 2],
      ['Methylphenidat', 2],
      ['Neostigmin', 3],
    ],
    'Wirkstoffe greifen an verschiedenen Stellen der Übertragung ein. Man unterscheidet Stoffe, die Rezeptoren aktivieren oder blockieren, und solche, die Transport oder Abbau beeinflussen.',
    'Wirkstoffe tragen oft Namen nach ihrem Zielprotein oder ihrer Wirkung. Dieselbe Wirkung kann auf verschiedenen Wegen erreicht werden.',
  ),
  ph.calc(
    'therapeutische-breite',
    'Für einen Wirkstoff beträgt die mittlere letale Dosis LD₅₀ 200 mg/kg und die mittlere wirksame Dosis ED₅₀ 4 mg/kg (in dieser Aufgabe gegeben). Wie groß ist der therapeutische Index LD₅₀ : ED₅₀?',
    50,
    'Index',
    '200 mg/kg : 4 mg/kg = 50',
    'Der therapeutische Index ist der Quotient aus der Dosis, die tödlich wirkt, und der Dosis, die wirkt.',
    'Ein großer Wert bedeutet einen großen Sicherheitsabstand zwischen Wirkung und Vergiftung. Stoffe mit geringer therapeutischer Breite müssen genau dosiert werden.',
  ),
  ph.calc(
    'besetzung',
    'Der Anteil besetzter Rezeptoren in Prozent beträgt 100 · c / (c + K_D). Ein Wirkstoff hat in dieser Aufgabe eine Dissoziationskonstante K_D von 3 nmol/L. Wie viel Prozent der Rezeptoren sind bei einer Konzentration von 9 nmol/L besetzt?',
    75,
    '%',
    '100 · 9 : (9 + 3) = 100 · 0,75 = 75',
    'Man setzt die Konzentration und K_D in die Formel ein und berechnet den Quotienten.',
    'Bei einer Konzentration, die K_D entspricht, wären genau die Hälfte der Rezeptoren besetzt. Ein kleiner K_D-Wert bedeutet eine hohe Affinität.',
  ),
  ph.cause(
    'angriffspunkt',
    'Wie wirkt der Stoff an der Synapse? Ordne jedem Wirkstoff die Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Kokain', 'Die Dopaminkonzentration im Spalt steigt durch gehemmte Wiederaufnahme'],
      ['Neostigmin', 'Acetylcholin wird langsamer abgebaut und wirkt länger'],
      ['Atropin', 'Muskarinische Acetylcholinrezeptoren werden blockiert'],
      ['Salbutamol', 'β₂-Rezeptoren der Bronchien werden aktiviert, die Atemwege weiten sich'],
    ],
    ['Natriumkanäle der Axone werden dauerhaft geöffnet'],
    'Die Wirkung eines Stoffes ergibt sich aus dem Angriffspunkt, nicht aus seinem Namen. Die Folge hängt von den beteiligten Zellen und Rezeptoren ab.',
    'Medikamente nutzen diese Angriffspunkte gezielt. Salbutamol wird zum Beispiel bei akuten Asthmaanfällen inhaliert.',
    { left: 'Stoff', right: 'Wirkung' },
  ),
  ph.multi(
    'dosis-aussagen',
    'Welche Aussagen zu Dosis-Wirkungs-Beziehungen sind richtig? Wähle alle richtigen aus.',
    [
      'Der EC₅₀-Wert ist die Konzentration, bei der die halbmaximale Wirkung auftritt.',
      'Ein kompetitiver Antagonist lässt sich durch eine höhere Konzentration des Agonisten überwinden.',
      'Ein partieller Agonist erreicht auch bei hoher Dosis nicht die volle Maximalwirkung.',
    ],
    [
      'Ein niedriger EC₅₀-Wert bedeutet, dass der Stoff eine geringe Potenz besitzt.',
      'Ein kompetitiver Antagonist senkt das Maximum der Wirkung dauerhaft ab.',
      'Der EC₅₀-Wert gibt an, bei welcher Dosis die Hälfte der Probanden stirbt.',
    ],
    'Die Dosis-Wirkungs-Kurve beschreibt die Beziehung zwischen Konzentration und Wirkung. Aus ihrer Lage und ihrer Höhe lassen sich Eigenschaften des Stoffes ableiten.',
    'Die Potenz beschreibt, welche Konzentration für eine bestimmte Wirkung nötig ist. Die Wirksamkeit beschreibt dagegen die erreichbare Höchstwirkung.',
  ),
  ph.mc(
    'ldopa',
    'Bei Morbus Parkinson wird L-Dopa gegeben, Dopamin selbst aber nicht. Wie lässt sich das erklären?',
    'L-Dopa passiert die Blut-Hirn-Schranke und wird im Gehirn zu Dopamin, Dopamin selbst passiert sie nicht.',
    [
      'L-Dopa wirkt direkt an den Dopaminrezeptoren stärker als Dopamin selbst und ist daher vorzuziehen.',
      'Dopamin wird im Magen vollständig zerstört, L-Dopa bleibt dagegen unverändert erhalten.',
      'L-Dopa blockiert den Abbau von Dopamin durch die Monoaminoxidase in der Synapse.',
    ],
    'Das Gehirn ist durch eine selektive Barriere vom Blut abgeschirmt. Manche Stoffe passieren sie über spezielle Transportproteine, andere gar nicht.',
    'Bei Morbus Parkinson sterben dopaminbildende Neurone der Substantia nigra ab. Die Therapie soll den Mangel im Gehirn ausgleichen.',
  ),
  ph.text(
    'antagonist',
    'Wie nennt man einen Stoff, der an einen Rezeptor bindet, ihn aber nicht aktiviert und dadurch die Wirkung des körpereigenen Liganden verhindert?',
    ['Antagonist', 'Rezeptorantagonist', 'Rezeptorblocker', 'kompetitiver Antagonist', 'Blocker'],
    'Antagonist',
    'Der Stoff besetzt die Bindestelle des Liganden. Die Wirkung hängt davon ab, wie stark er bindet und in welcher Menge er vorliegt.',
    'Der Stoff konkurriert mit dem körpereigenen Liganden um dieselbe Bindestelle. Solche Stoffe werden zum Beispiel bei Bluthochdruck und Allergien eingesetzt.',
  ),
  ph.sort(
    'pharmakokinetik',
    'Bringe die Stationen einer Tablette im Körper in die richtige Reihenfolge.',
    [
      'Die Tablette löst sich auf und gibt den Wirkstoff frei',
      'Der Wirkstoff wird im Darm in das Blut aufgenommen',
      'Das Blut verteilt den Wirkstoff im Körper',
      'Die Leber verändert den Wirkstoff durch Enzyme',
      'Die Niere scheidet den Wirkstoff und seine Abbauprodukte aus',
    ],
    'Die Wirkung eines Medikaments hängt nicht nur vom Angriffspunkt ab. Auch Aufnahme, Verteilung, Umbau und Ausscheidung bestimmen, wie viel am Zielort ankommt.',
    'Bei der ersten Passage durch die Leber wird bereits ein Teil mancher Wirkstoffe abgebaut. Man nennt das den First-Pass-Effekt.',
  ),
  ph.match(
    'kenngroessen',
    'Ordne den pharmakologischen Kenngrößen ihre Bedeutung zu. Eine Bedeutung passt zu keiner Kenngröße.',
    ['EC₅₀', 'LD₅₀', 'Affinität', 'Intrinsische Aktivität'],
    [
      'Konzentration, die die halbmaximale Wirkung hervorruft',
      'Dosis, die für die Hälfte der Versuchstiere tödlich ist',
      'Stärke der Bindung eines Stoffes an den Rezeptor',
      'Fähigkeit des gebundenen Stoffes, den Rezeptor zu aktivieren',
    ],
    'Zeit, nach der die Konzentration im Blut auf die Hälfte gesunken ist',
    'Kenngrößen ermöglichen es, Wirkstoffe zu vergleichen. Sie beschreiben unterschiedliche Aspekte der Wirkung.',
    'Die Halbwertszeit ist eine weitere wichtige Größe, sie beschreibt aber die Ausscheidung. Sie gehört deshalb nicht zu den Kenngrößen der Rezeptorwirkung.',
  ),
  ph.calc(
    'halbwertszeit',
    'Ein Patient nimmt 200 mg eines Wirkstoffs ein. Die Halbwertszeit im Körper beträgt in dieser Aufgabe 4 Stunden, und es wird keine weitere Dosis gegeben. Wie viel mg des Wirkstoffs sind nach 12 Stunden noch vorhanden?',
    25,
    'mg',
    '12 h : 4 h = 3 Halbwertszeiten; 200 → 100 → 50 → 25',
    'Man bestimmt, wie viele Halbwertszeiten vergangen sind, und halbiert die Menge entsprechend oft.',
    'Die Halbwertszeit bestimmt, wie oft ein Medikament eingenommen werden muss. Wirkstoffe mit kurzer Halbwertszeit benötigen mehrere Gaben am Tag.',
  ),
  ph.cloze(
    'antagonist-begriffe',
    'Ergänze die fehlenden Begriffe.',
    'Ein Antagonist besitzt keine ___ Aktivität am Rezeptor. Ein ___ Antagonist wird durch eine hohe Agonistenkonzentration verdrängt.',
    [['intrinsische', 'intrinsiche', 'eigene'], ['kompetitiver', 'kompetitive', 'kompetitiv']],
    'Ein Antagonist erkennt die Bindestelle, schaltet den Rezeptor aber nicht um. Die Verdrängung hängt vom Verhältnis der Konzentrationen und Affinitäten ab.',
    'Je nach Bindungsart unterscheidet man verschiedene Typen von Antagonisten. Ihre Wirkung lässt sich unterschiedlich aufheben.',
  ),
  ph.cause(
    'nebenwirkung',
    'Viele Nebenwirkungen lassen sich aus dem Wirkprinzip erklären. Ordne jedem Wirkstoff die typische Nebenwirkung zu. Eine Nebenwirkung passt nicht.',
    [
      ['Unselektiver Betablocker', 'Verengung der Bronchien, bei Asthma gefährlich'],
      ['Atropin und andere Anticholinergika', 'Mundtrockenheit durch geringere Speichelbildung'],
      ['Opioide wie Morphin', 'Hemmung des Atemzentrums und Verstopfung'],
      ['Benzodiazepine', 'Müdigkeit durch verstärkte GABA-Wirkung'],
    ],
    ['Gesteigerte Speichelbildung durch verstärkte Acetylcholinwirkung'],
    'Rezeptoren sitzen meist in mehreren Organen. Ein Wirkstoff beeinflusst daher nicht nur das Zielorgan, sondern auch andere Gewebe mit demselben Rezeptor.',
    'Man versucht, Wirkstoffe möglichst selektiv für einen Rezeptortyp zu entwickeln. Dennoch lassen sich Nebenwirkungen nie ganz ausschließen.',
    { left: 'Wirkstoff', right: 'Nebenwirkung' },
  ),
)

export const BIOLOGIE_LK12_NEU_ERG_B3_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb2-synapse-integration': SYNAPSE_INTEGRATION,
  'bi-lk12-lb2-sinnesphysio': SINNESPHYSIO,
  'bi-lk12-lb2-stoerungen': STOERUNGEN,
  'bi-lk12-lb2-pharmakologie': PHARMAKOLOGIE,
}
