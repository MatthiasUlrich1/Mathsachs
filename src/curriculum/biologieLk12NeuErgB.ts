/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 „Kommunikation zwischen Zellen“ – Ergänzung B:
 * neue, handgeschriebene Aufgaben (Werkzeugkasten `bank` aus `biologieGk12NeuErgA.ts`, Identitäten `bio:gk12:lk12B…`).
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Diese Datei: Überblick (kommunikation), Signalwege und Zielzellen, Störungen durch Gifte und Drogen (stoerung),
 * angewandte Immunbiologie (immun), Neurophysiologie (Membranpotenzial, Ionenkanäle, Erregungsleitung).
 * Weitere Themen: `biologieLk12NeuErgB2.ts`, `biologieLk12NeuErgB3.ts`.
 * Abgrenzung (Dubletten): signalwege = Rezeptortypen und Zielzell-Antworten; signaltransduktion (B2) = molekulare Kaskaden;
 * stoerung = Gifte, Drogen, Endorphine an Synapsen; stoerungen (B3) = Krankheitsbilder und EEG/EMG;
 * immun = HIV, Transplantation, Impfung, Resistenz; immun-spezifisch/-unspezifisch (B2) = Mechanismen der Abwehr;
 * neuro = Membranpotenzial, Ionenkanäle, Erregungsleitung; synapse-integration (B3) = EPSP/IPSP, Summation, Plastizität.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bild: vorhandene Commons-Datei `neuron-ohne-beschriftung.svg` (Quelle in `public/anatomy/ATTRIBUTION.md`).
 */
import type { AnatomyAsset } from './anatomyAssets'
import { cdSamplesFromFunction } from './curveDrawTaskHelpers'
import type { Topic } from './types'
import { bank, gen } from './biologieGk12NeuErgA'

const P = 'lk12B'

// ═══ Bild: Nervenzelle ohne Beschriftung (Felder mit Leitlinien) ═════════════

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
  concept: `bio:lk12:ergB:img:${id}`,
})

export const NEURON_ASSET_LK: AnatomyAsset = {
  id: 'neuron-ohne-beschriftung',
  imageSrc: '/anatomy/neuron-ohne-beschriftung.svg',
  imageAlt: 'Nervenzelle mit Dendriten, Zellkörper, Zellkern, Axon mit Hüllzellen und Endverzweigungen, ohne Beschriftung',
  attribution:
    'Dhp1080, SVG-Bearbeitung Actam: „Derived Neuron schema with no labels“. Wikimedia Commons, CC BY-SA 3.0 — https://creativecommons.org/licenses/by-sa/3.0/ · https://commons.wikimedia.org/wiki/File:Derived_Neuron_schema_with_no_labels.svg (ShareAlike: Bearbeitungen unter gleicher/kompatibler Lizenz; Datei unverändert, Drop-Felder und Leitlinien nur UI-Overlay)',
  drawLeaders: true,
  fachwissenQuelle: 'Wikipedia: Nervenzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Nervenzelle',
  distractors: [],
  slots: [
    slot('dendriten', 'Dendriten', 10, 11, 12, 26),
    slot('soma', 'Zellkörper', 33, 88, 26, 57),
    slot('kern', 'Zellkern', 9, 88, 22.7, 64),
    slot('myelin', 'Myelinscheide (Hüllzellen)', 61, 88, 45.5, 67),
    slot('axon', 'Axon', 60, 11, 74, 40),
    slot('endknoepfchen', 'Endknöpfchen', 88, 11, 85.3, 23.4),
  ],
}

// ═══ Kommunikation zwischen Zellen (bi-lk12-lb2-kommunikation__neu) ══════════

const ko = bank('komm', 'Wikipedia: Zell-Zell-Kommunikation', 'https://de.wikipedia.org/wiki/Zellkommunikation', P)

const saett = (c: number): number => (100 * c) / (c + 2)

const KOMMUNIKATION = gen(
  ko.classify(
    'signalart',
    'Über welchen Weg erreicht das Signal seine Zielzelle? Ordne die Beispiele zu.',
    ['Endokrin', 'Parakrin', 'Autokrin', 'Synaptisch'],
    [
      ['Insulin gelangt über die Blutbahn zu Muskelzellen', 0],
      ['Das Schilddrüsenhormon Thyroxin wird im Blut zu allen Körperzellen transportiert', 0],
      ['Endothelzellen setzen Stickstoffmonoxid frei, das in benachbarte Gefäßmuskelzellen diffundiert', 1],
      ['Histamin aus Mastzellen wirkt auf Zellen in unmittelbarer Umgebung', 1],
      ['Eine Tumorzelle gibt einen Wachstumsfaktor ab, der an Rezeptoren derselben Zelle bindet', 2],
      ['Eine T-Zelle bildet Interleukin-2 und wird dadurch selbst zur Teilung angeregt', 2],
      ['Glutamat wird in einen nur etwa 20 Nanometer breiten Spalt freigesetzt', 3],
      ['Acetylcholin aktiviert die Muskelfaser an der motorischen Endplatte', 3],
    ],
    'Entscheidend sind Entfernung und Weg des Signalstoffs. Endokrine Signale werden über das Blut verteilt, parakrine diffundieren über kurze Strecken.',
    'Die Reichweite eines Signals hängt davon ab, wie schnell es abgebaut wird. Kurzlebige Stoffe wirken nur lokal, langlebige können im ganzen Körper wirken.',
  ),
  ko.classify(
    'rezeptortyp',
    'Zu welchem Rezeptortyp gehört der Rezeptor? Ordne zu.',
    ['Ligandengesteuerter Ionenkanal', 'G-Protein-gekoppelter Rezeptor', 'Rezeptor im Zellinneren'],
    [
      ['Nikotinischer Acetylcholinrezeptor der Muskelendplatte', 0],
      ['GABA-A-Rezeptor', 0],
      ['β-Adrenozeptor für Adrenalin', 1],
      ['Rhodopsin in den Stäbchen', 1],
      ['Östrogenrezeptor', 2],
      ['Glucocorticoid-Rezeptor für Cortisol', 2],
    ],
    'Rezeptoren in der Membran haben sehr unterschiedlichen Bau. Manche bilden selbst einen Kanal, andere leiten das Signal über Zwischenschritte ins Zellinnere.',
    'Der Typ des Rezeptors bestimmt, wie schnell eine Zelle antworten kann. Ionenkanäle reagieren in Millisekunden, Genaktivierungen brauchen Stunden.',
  ),
  ko.mc(
    'lipophil',
    'Steroidhormone wie Cortisol wirken über Rezeptoren im Zellinneren, Peptidhormone wie Insulin über Rezeptoren in der Zellmembran. Wie lässt sich dieser Unterschied begründen?',
    'Steroidhormone sind fettlöslich und durchqueren die Membran, Peptidhormone sind wasserlöslich und bleiben außen.',
    [
      'Steroidhormone werden durch Kanalproteine aufgenommen, Peptidhormone sind dafür zu klein und gehen verloren.',
      'Peptidhormone enthalten keine Aminosäuren und binden darum nur an Lipide in der Plasmamembran.',
      'Steroidhormone bilden Vesikel, in denen sie gezielt in den Zellkern transportiert werden.',
    ],
    'Die Biomembran ist für Moleküle je nach Polarität sehr unterschiedlich durchlässig. Dies bestimmt, wo ein Signalstoff angreifen kann.',
    'Wasserlösliche Hormone werden frei im Blut transportiert. Fettlösliche Hormone benötigen im Blut dagegen Trägerproteine.',
  ),
  ko.text(
    'quorum',
    'Bakterien verständigen sich über Signalstoffe, deren Konzentration mit der Zelldichte steigt. Erst ab einer Schwelle werden gemeinsam bestimmte Gene aktiv, etwa für Biofilm oder Leuchten. Wie heißt dieses Prinzip? Gib den Namen ein.',
    ['Quorum Sensing', 'Quorum-Sensing', 'Quorumsensing', 'Quorum sensing'],
    'Quorum Sensing',
    'Die Bakterien „zählen“ sich über die Konzentration des Signalstoffs. Erst bei ausreichend vielen Zellen lohnt sich ein gemeinsames Verhalten.',
    'Das Meeresbakterium Vibrio fischeri leuchtet nur bei hoher Dichte, etwa im Leuchtorgan von Tintenfischen. Das Prinzip ist ein Beispiel für Kommunikation ohne Nervensystem.',
  ),
  ko.calc(
    'halbwertszeit',
    'Ein Hormon hat in dieser Aufgabe eine Halbwertszeit von 4 Minuten im Blut. Direkt nach der Ausschüttung beträgt die Konzentration 64 nmol/L, danach wird kein Hormon mehr nachgebildet. Wie hoch ist die Konzentration nach 12 Minuten?',
    8,
    'nmol/L',
    '12 min : 4 min = 3 Halbierungen; 64 → 32 → 16 → 8',
    'Zuerst bestimmt man, wie viele Halbwertszeiten vergangen sind, dann halbiert man entsprechend oft.',
    'Eine kurze Halbwertszeit ermöglicht es dem Körper, Hormonsignale schnell wieder zu beenden. Adrenalin wirkt deshalb nur kurz, Schilddrüsenhormone dagegen tagelang.',
  ),
  ko.curve(
    'besetzung',
    'Je mehr Ligand vorhanden ist, desto mehr Rezeptoren sind besetzt. Da die Zahl der Rezeptoren begrenzt ist, kann die Besetzung nicht beliebig steigen.',
    {
      question:
        'Ein Rezeptor bindet seinen Liganden so, dass die Besetzung in Prozent nach B = 100 · c / (c + 2) berechnet wird (c in nmol/L, 2 nmol/L in dieser Aufgabe gegeben). Zeichne die Besetzung in Abhängigkeit von der Ligandenkonzentration von 0 bis 20 nmol/L.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Ligand c in nmol/L' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Besetzte Rezeptoren in %' },
      target: { type: 'samples', points: cdSamplesFromFunction(saett, 0, 20, 40) },
      tolerance: { abs: 8 },
      features: [
        { type: 'passesThrough', x: 0, y: 0, tolY: 6 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20 },
      ],
      solution: 'Steiler Anstieg, der immer flacher wird: bei 2 nmol/L sind 50 % besetzt, bei 20 nmol/L etwa 91 %. Die Kurve nähert sich 100 %.',
      explanation: 'Bei hoher Konzentration sind fast alle Rezeptoren besetzt, weitere Liganden finden keine freie Bindestelle mehr (Sättigung).',
    },
  ),
  ko.cause(
    'acetylcholin',
    'Acetylcholin wirkt je nach Zielzelle verschieden. Ordne jeder Zielzelle die Reaktion zu. Eine Reaktion passt nicht.',
    [
      ['Skelettmuskelfaser an der Endplatte', 'Kontraktion durch Depolarisation'],
      ['Schrittmacherzellen des Herzens', 'Die Herzfrequenz sinkt'],
      ['Zellen der Speicheldrüse', 'Die Sekretion von Speichel nimmt zu'],
    ],
    ['Die Pupille wird erweitert'],
    'Derselbe Botenstoff löst je nach Rezeptortyp und Zelle unterschiedliche Antworten aus. Nicht der Botenstoff, sondern die Zielzelle bestimmt die Wirkung.',
    'Am Skelettmuskel wirkt Acetylcholin über einen Ionenkanal, am Herzen und in Drüsen über G-Protein-gekoppelte Rezeptoren. So sind schnelle und langsame Wirkungen möglich.',
    { left: 'Zielzelle', right: 'Reaktion' },
  ),
  ko.match(
    'bausteine',
    'Ordne den Begriffen der Signalübertragung ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Ligand', 'Rezeptor', 'Second Messenger', 'Effektorprotein'],
    [
      'Signalstoff, der spezifisch an ein Protein bindet',
      'Protein, das den Signalstoff erkennt und seine Form ändert',
      'Kleines Molekül, das das Signal im Zellinneren verteilt',
      'Protein, das am Ende der Kette die Zellantwort ausführt',
    ],
    'Zelle, die das Signal ursprünglich bildet und abgibt',
    'Der Ligand ist der „erste Bote“, der Second Messenger der „zweite Bote“. Am Ende der Kette steht ein Protein, das die Zellantwort bewirkt.',
    'Nicht jedes Signal benötigt einen Second Messenger. Bei Ionenkanal-Rezeptoren ändert sich das Membranpotenzial direkt.',
  ),
  ko.sort(
    'ablauf',
    'Bringe die Schritte der Signalübertragung an einem membranständigen Rezeptor in die richtige Reihenfolge.',
    [
      'Der Ligand bindet an die Außenseite des Rezeptors',
      'Der Rezeptor ändert seine Raumstruktur',
      'Signalproteine im Zellinneren werden aktiviert',
      'Second Messenger werden gebildet oder freigesetzt',
      'Effektorproteine ändern ihre Aktivität',
    ],
    'Der Rezeptor ist die Schnittstelle zwischen außen und innen. Erst die Veränderung seiner Struktur macht das Signal im Zellinneren wirksam.',
    'Jeder Schritt bietet der Zelle einen Angriffspunkt zur Regulation. Dadurch kann sie das Signal verstärken, abschwächen oder beenden.',
  ),
  ko.multi(
    'zielzelle',
    'Welche Aussagen zur Spezifität von Hormonwirkungen sind richtig? Wähle alle richtigen aus.',
    [
      'Ein Hormon wirkt nur auf Zellen, die den passenden Rezeptor tragen.',
      'Zellen mit gleichem Rezeptor können durch verschiedene Signalwege nachgeschaltet unterschiedlich antworten.',
      'Die Empfindlichkeit einer Zelle lässt sich über die Zahl ihrer Rezeptoren verändern.',
    ],
    [
      'Hormone erreichen über das Blut nur diejenigen Zellen, die sie benötigen.',
      'Gleiche Rezeptoren führen in jeder Zelle zwangsläufig zur gleichen Reaktion.',
      'Die Spezifität entsteht dadurch, dass Hormone nur in der Nähe der Zielzellen freigesetzt werden.',
    ],
    'Hormone werden mit dem Blut im ganzen Körper verteilt und erreichen daher auch Zellen ohne passenden Rezeptor. Diese reagieren nicht.',
    'Die Zellantwort hängt von den vorhandenen Signalproteinen ab. So kann Adrenalin am Herzen und in der Leber ganz verschiedene Folgen haben.',
  ),
  ko.img(
    'neuron-empfang',
    'Eine Nervenzelle empfängt Signale an einem Teil der Zelle und gibt sie an einem anderen Teil weiter. Beschrifte die Abschnitte, die diese beiden Aufgaben übernehmen, sowie den Teil, der den Zellkern enthält.',
    NEURON_ASSET_LK,
    ['dendriten', 'soma', 'endknoepfchen'],
    ['Axonhügel', 'Synaptischer Spalt'],
    'Die verzweigten Fortsätze tragen viele Kontaktstellen für Signale anderer Zellen. Am Ende des langen Fortsatzes sitzen Verdickungen mit gespeicherten Botenstoffen.',
    'Die Aufgabenteilung der Nervenzelle spiegelt sich im Bau wider. Die Fortsätze unterscheiden sich in Länge, Verzweigung und Besetzung mit Kontaktstellen.',
  ),
  ko.calc(
    'diffusion',
    'Die Diffusionszeit eines Signalstoffs wächst mit dem Quadrat der Strecke (t ~ x²). In dieser Aufgabe braucht er für 10 µm etwa 0,05 s. Wie viele Sekunden würde er für eine Strecke von 1 mm (1000 µm) benötigen?',
    500,
    's',
    '1000 µm : 10 µm = 100-fache Strecke; 100² = 10 000-fache Zeit; 0,05 s · 10 000 = 500 s',
    'Die Strecke wird um einen Faktor länger, die Zeit wächst mit dem Quadrat dieses Faktors.',
    'Über kurze Strecken ist Diffusion sehr schnell, über längere Strecken dagegen extrem langsam. Das erklärt, warum der Körper für weite Wege Blutkreislauf und Nervenleitung nutzt.',
  ),
  ko.mc(
    'gap-junction',
    'Zwischen benachbarten Herzmuskelzellen verbinden Gap Junctions die Zellen. Welche Aussage über diese Verbindungen trifft zu?',
    'Ionen und kleine Moleküle gelangen direkt von Zelle zu Zelle, Erregung breitet sich ohne Botenstoff aus.',
    [
      'Sie geben Hormone in das Blut ab, die die Nachbarzellen zur Kontraktion anregen.',
      'Sie verschließen den Zellzwischenraum vollständig und verhindern jeden Stoffaustausch.',
      'Sie übertragen Signale ausschließlich in eine Richtung, ähnlich wie eine chemische Synapse.',
    ],
    'Gap Junctions bestehen aus Proteinröhren, die benachbarte Zellmembranen durchziehen. Sie sind für Ionen durchlässig.',
    'Auf diese Weise arbeiten die Zellen des Herzmuskels als funktionelle Einheit. Auch Zellen der glatten Muskulatur sind so gekoppelt.',
  ),
  ko.text(
    'no',
    'Endothelzellen bilden ein kleines, gasförmiges Signalmolekül, das in die Gefäßmuskulatur diffundiert und diese erschlaffen lässt. Wie heißt dieses Molekül (Name oder Formel)?',
    ['Stickstoffmonoxid', 'Stickstoffmonooxid', 'NO', 'Stickoxid', 'Stickstoff(II)-oxid'],
    'Stickstoffmonoxid (NO)',
    'Das Gas ist sehr kurzlebig und wirkt deshalb nur in unmittelbarer Nähe seiner Bildung. Es aktiviert in den Muskelzellen ein Enzym, das einen Second Messenger bildet.',
    'Auf diesem Weg wirken auch bestimmte Medikamente zur Erweiterung der Herzkranzgefäße. Das Signalmolekül benötigt keinen Membranrezeptor.',
  ),
  ko.cloze(
    'peptid',
    'Ergänze die fehlenden Begriffe.',
    'Peptidhormone sind ___ und können die Zellmembran nicht durchdringen. Ihre Rezeptoren liegen deshalb in der ___.',
    [['wasserlöslich', 'hydrophil', 'polar'], ['Zellmembran', 'Plasmamembran', 'Membran']],
    'Die Löslichkeit eines Signalstoffs bestimmt den Ort seines Rezeptors. Große, geladene Moleküle bleiben vor der Lipidschicht der Membran stehen.',
    'Die Bindung wird an der Außenseite der Membran in ein Signal im Inneren umgewandelt. Dazu dient ein Transduktionsmechanismus.',
  ),
)

// ═══ Signaltransduktion und Zielzellen (bi-lk12-lb2-signalwege) ═════════════

const sw = bank('sigw', 'Wikipedia: Rezeptor (Biochemie)', 'https://de.wikipedia.org/wiki/Rezeptor_(Biochemie)', P)

const SIGNALWEGE = gen(
  sw.sort(
    'steroidweg',
    'Bringe die Schritte der Wirkung eines Steroidhormons in die richtige Reihenfolge.',
    [
      'Das Hormon diffundiert durch die Zellmembran',
      'Das Hormon bindet an seinen Rezeptor im Zellinneren',
      'Der Hormon-Rezeptor-Komplex gelangt in den Zellkern',
      'Der Komplex bindet an bestimmte DNA-Abschnitte',
      'Die Transkription bestimmter Gene wird verändert',
    ],
    'Steroidhormone benötigen keinen Second Messenger, weil sie selbst ins Zellinnere gelangen. Die Antwort besteht in einer veränderten Genexpression.',
    'Die Bindestelle an der DNA wird Hormon-Response-Element genannt. Dadurch werden nur ausgewählte Gene beeinflusst.',
  ),
  sw.classify(
    'zeitskala',
    'Wie schnell tritt die Zellantwort auf? Ordne die Vorgänge zu.',
    ['Millisekunden', 'Sekunden bis Minuten', 'Stunden'],
    [
      ['Öffnen des nikotinischen Acetylcholinrezeptors', 0],
      ['Öffnen des GABA-A-Rezeptors', 0],
      ['Anstieg von cAMP nach Adrenalinbindung', 1],
      ['Glykogenabbau in der Leberzelle nach Glucagon', 1],
      ['Neubildung von Proteinen nach Östrogenwirkung', 2],
      ['Zunahme der Enzymmenge nach Cortisolwirkung', 2],
    ],
    'Je mehr Zwischenschritte ein Signalweg hat, desto länger dauert er. Wenn neue Proteine gebildet werden müssen, vergehen mindestens Stunden.',
    'Ionenkanal-Rezeptoren sind die schnellsten Systeme und kommen vor allem bei Nerven und Muskeln vor. Hormonelle Wirkungen über Genaktivierung halten dafür lange an.',
  ),
  sw.match(
    'beispiele',
    'Ordne den Rezeptortypen je ein Beispiel für einen passenden Liganden zu. Ein Beispiel passt zu keinem Typ.',
    ['Ligandengesteuerter Ionenkanal', 'G-Protein-gekoppelter Rezeptor', 'Rezeptor mit Tyrosinkinase-Aktivität', 'Rezeptor im Zellkern'],
    [
      'Acetylcholin an der motorischen Endplatte',
      'Adrenalin am β-Rezeptor des Herzens',
      'Insulin an der Fettzelle',
      'Östradiol in der Gebärmutterzelle',
    ],
    'Fibrinogen als Auslöser der Blutgerinnung',
    'Insulin bindet an einen Rezeptor, der selbst als Enzym Phosphatgruppen überträgt. Östradiol kann die Membran durchqueren.',
    'Die großen Rezeptorfamilien sind jeweils auf bestimmte Signalstoffe und Zeitskalen spezialisiert. Viele Medikamente richten sich gezielt gegen einen Rezeptortyp.',
  ),
  sw.cause(
    'adrenalin-rezeptoren',
    'Adrenalin wirkt an verschiedenen Rezeptortypen verschieden. Ordne jeder Zielzelle die Reaktion zu. Eine Reaktion passt nicht.',
    [
      ['Herzmuskelzelle (β1-Rezeptor)', 'Die Schlagkraft und -frequenz steigen'],
      ['Muskelzelle der Bronchien (β2-Rezeptor)', 'Die Atemwege erweitern sich'],
      ['Glatte Muskelzelle der Hautgefäße (α1-Rezeptor)', 'Das Gefäß verengt sich'],
    ],
    ['Die Pupille verengt sich'],
    'Auch bei einem einzigen Hormon unterscheiden sich die Rezeptortypen der verschiedenen Zellen. Das gleiche Signal hat dadurch ganz unterschiedliche Folgen.',
    'In der Stressreaktion werden Muskeln stärker durchblutet, während Haut und Verdauungsorgane weniger Blut erhalten. Diese Umverteilung entsteht allein durch die Rezeptorausstattung.',
    { left: 'Zielzelle', right: 'Reaktion' },
  ),
  sw.mc(
    'gleicher-rezeptor',
    'Adrenalin bindet in Leberzellen und in Fettzellen an β-Rezeptoren, die gleiche Signalkette beginnt, die Zellen reagieren aber verschieden. Welche Erklärung ist am besten?',
    'Die Zellen besitzen unterschiedliche Zielenzyme und Effektorproteine, die von der gemeinsamen Kette aktiviert werden.',
    [
      'Adrenalin verändert sich im Blut so, dass es in jedem Gewebe eine andere Raumstruktur annimmt.',
      'Der Rezeptor ändert nach der Bindung seine Aminosäuresequenz in Abhängigkeit vom Gewebe.',
      'Leber- und Fettzellen besitzen jeweils nur einen Teil des Erbguts, der die Antwort festlegt.',
    ],
    'Die Antwort einer Zelle richtet sich nach ihrer Proteinausstattung. Diese ist vom Zelltyp abhängig und wird durch Genexpression festgelegt.',
    'Alle Körperzellen enthalten das vollständige Erbgut, nutzen aber nur einen Teil der Gene. So können verschiedene Zelltypen aus demselben Signal unterschiedliche Antworten erzeugen.',
  ),
  sw.multi(
    'rtk',
    'Insulin bindet an einen Rezeptor mit Tyrosinkinase-Aktivität. Welche Aussagen zu solchen Rezeptoren sind richtig? Wähle alle richtigen aus.',
    [
      'Die Ligandenbindung führt dazu, dass sich Rezeptorteile zusammenlagern.',
      'Rezeptoruntereinheiten phosphorylieren sich gegenseitig an Tyrosinresten.',
      'Die phosphorylierten Stellen dienen als Andockstellen für Signalproteine im Zellinneren.',
    ],
    [
      'Der Rezeptor öffnet nach Bindung direkt einen Kanal für Natrium-Ionen.',
      'Als Second Messenger entsteht zwingend cAMP.',
      'Der Rezeptor wandert nach der Ligandenbindung in den Zellkern.',
    ],
    'Solche Rezeptoren sind gleichzeitig Rezeptor und Enzym. Ihr Signal wird über Phosphatgruppen weitergegeben.',
    'Auch viele Wachstumsfaktoren wirken auf diesem Weg. Fehler in dieser Signalkette können zu unkontrolliertem Zellwachstum beitragen.',
  ),
  sw.calc(
    'internalisierung',
    'Eine Zelle trägt in dieser Aufgabe 20 000 Rezeptoren an der Oberfläche. Bei Dauerreizung werden 35 % davon durch Endocytose ins Zellinnere aufgenommen. Wie viele Rezeptoren bleiben an der Oberfläche?',
    13000,
    'Rezeptoren',
    '20 000 · 0,35 = 7 000 aufgenommen; 20 000 − 7 000 = 13 000',
    'Zuerst berechnet man den aufgenommenen Anteil und zieht ihn dann vom Ausgangswert ab.',
    'Die Zelle schützt sich so vor Überstimulation. Dieser Vorgang trägt zur Gewöhnung an ein Dauersignal bei.',
  ),
  sw.text(
    'downregulation',
    'Bei dauerhaft hoher Ligandenkonzentration verringert eine Zelle die Zahl ihrer Rezeptoren und wird weniger empfindlich. Wie heißt dieser Vorgang?',
    ['Downregulation', 'Down-Regulation', 'Herunterregulierung', 'Herunterregulation', 'Down Regulation', 'Desensibilisierung'],
    'Downregulation',
    'Die Zelle passt ihre Empfindlichkeit an die Signalstärke an. Dabei werden Rezeptoren aus der Membran entfernt oder weniger neu gebildet.',
    'Ein Beispiel ist die Gewöhnung an Medikamente und Drogen. Die gleiche Dosis wirkt dann schwächer.',
  ),
  sw.curve(
    'proteinbildung',
    'Steroidhormone wirken über Genexpression. Zwischen der Hormonzugabe und dem Auftreten neu gebildeter Proteine vergeht daher Zeit.',
    {
      question:
        'Zu einer Zellkultur wird zur Zeit 0 ein Steroidhormon gegeben. Die Menge eines hormonabhängigen Proteins steigt zunächst kaum, dann deutlich an und nähert sich schließlich einem Höchstwert (in dieser Aufgabe etwa nach 5 Stunden halbmaximal). Zeichne den Verlauf über 12 Stunden.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit nach Zugabe in h' },
      yAxis: { min: 0, max: 100, step: 25, label: 'Protein in % vom Maximum' },
      sample: cdSamplesFromFunction((h) => 100 / (1 + Math.exp(-(h - 5) * 0.9)), 0, 12, 24),
      tolerance: { abs: 14 },
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 12 },
        { type: 'startsAt', y: 1, tol: 14 },
        { type: 'endsAt', y: 97, tol: 14 },
      ],
      solution: 'S-förmige Kurve: anfangs nahezu flach, steilster Anstieg bei etwa 5 Stunden, danach Annäherung an 100 %.',
      explanation: 'Zuerst müssen Rezeptorkomplex, Transkription und Translation ablaufen. Erst dann entsteht messbar neues Protein.',
    },
  ),
  sw.classify(
    'loeslichkeit',
    'Wo liegt der Rezeptor für den Signalstoff? Ordne zu.',
    ['Rezeptor in der Zellmembran', 'Rezeptor im Zellinneren'],
    [
      ['Glucagon', 0],
      ['Noradrenalin', 0],
      ['Oxytocin', 0],
      ['Aldosteron', 1],
      ['Vitamin D (Calcitriol)', 1],
      ['Testosteron', 1],
    ],
    'Peptide und Catecholamine sind wasserlöslich, Steroide und verwandte Stoffe sind fettlöslich. Die Löslichkeit entscheidet, ob die Zellmembran passiert werden kann.',
    'Hormone mit Rezeptoren im Zellinneren verändern meist die Genexpression. Membranrezeptoren starten dagegen meist schnellere Reaktionen.',
  ),
  sw.cloze(
    'gpcr',
    'Ergänze die fehlenden Angaben zum Bau eines G-Protein-gekoppelten Rezeptors.',
    'Der Rezeptor durchspannt die Zellmembran mit ___ Transmembranhelices. Das G-Protein liegt auf der ___ der Membran.',
    [['7', 'sieben'], ['Innenseite', 'Cytoplasmaseite', 'Zellinnenseite', 'Innenseite der Zellmembran']],
    'Die Helices bilden zusammen eine Tasche, in der der Ligand gebunden wird. Die zum Zellinneren gewandte Seite des Rezeptors koppelt an das nachgeschaltete Protein.',
    'Dieser Rezeptortyp ist die größte Familie membranständiger Rezeptoren des Menschen. Auch Geruchs- und Lichtrezeptoren gehören dazu.',
  ),
  sw.cause(
    'hormon-zielzelle',
    'Hormone wirken auf verschiedene Zielzellen. Ordne jedem Hormon die richtige Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Glucagon an Leberzellen', 'Glykogen wird zu Glucose abgebaut'],
      ['Insulin an Muskelzellen', 'Mehr Glucosetransporter gelangen in die Membran'],
      ['ADH an Zellen des Sammelrohrs', 'Wasserkanäle werden in die Membran eingebaut'],
    ],
    ['Die Zelle schüttet gespeichertes Calcium aus dem Knochen aus'],
    'Hormone steuern gezielt die Funktion ihrer Zielzellen. Dabei verändern sie häufig die Aktivität oder die Menge von Membranproteinen.',
    'ADH wird bei Wassermangel verstärkt ausgeschüttet. Die Niere kann dadurch Wasser zurückhalten und einen konzentrierten Harn bilden.',
    { left: 'Hormon und Zielzelle', right: 'Wirkung' },
  ),
  sw.text(
    'aquaporin',
    'ADH bewirkt in den Zellen des Sammelrohrs den Einbau von Kanalproteinen für den Wassertransport. Wie heißen diese Kanäle?',
    ['Aquaporine', 'Aquaporin', 'Aquaporin-2', 'Aquaporine 2'],
    'Aquaporine',
    'Die Kanäle liegen zunächst in Vesikeln im Zellinneren. Das Hormonsignal sorgt dafür, dass sie mit der Membran verschmelzen.',
    'Die Entdeckung dieser Kanäle wurde mit dem Nobelpreis für Chemie 2003 ausgezeichnet. Ohne sie wäre Wassertransport durch Membranen viel langsamer.',
  ),
  sw.sort(
    'insulinweg',
    'Bringe die Schritte der Insulinwirkung an einer Muskelzelle in die richtige Reihenfolge.',
    [
      'Insulin bindet an seinen Rezeptor',
      'Der Rezeptor phosphoryliert sich selbst an Tyrosinresten',
      'Eine Signalkette im Zellinneren wird aktiviert',
      'Vesikel mit Glucosetransportern verschmelzen mit der Zellmembran',
      'Die Glucoseaufnahme in die Zelle steigt',
    ],
    'Die Insulinwirkung beruht auf einer Umverteilung vorhandener Transportproteine. Dadurch reagiert die Zelle innerhalb weniger Minuten.',
    'Die Aufnahme von Glucose in Muskel- und Fettzellen hängt stark vom Hormonsignal ab. Ohne Insulin bleibt sie gering.',
  ),
  sw.calc(
    'reserve',
    'Eine Zelle trägt in dieser Aufgabe 50 000 Rezeptoren. Die maximale Zellantwort wird schon erreicht, wenn nur 5 % der Rezeptoren besetzt sind. Wie viele Rezeptoren genügen für die maximale Antwort?',
    2500,
    'Rezeptoren',
    '50 000 · 0,05 = 2 500',
    'Der Anteil in Prozent wird in einen Faktor umgerechnet und mit der Gesamtzahl multipliziert.',
    'Solche überzähligen Rezeptoren erhöhen die Empfindlichkeit der Zelle für sehr schwache Signale. Sie werden als Reserverezeptoren bezeichnet.',
  ),
)

// ═══ Störungen: Gifte, Drogen, Endorphine (bi-lk12-lb2-stoerung) ═════════════

const st = bank('stoer', 'Wikipedia: Neurotoxin', 'https://de.wikipedia.org/wiki/Neurotoxin', P)

const dopaminKokain = (t: number): number => (t <= 20 ? 100 + 350 * Math.sin((Math.PI / 2) * (t / 20)) : 100 + 350 * Math.exp(-(t - 20) / 25))

const STOERUNG = gen(
  st.cause(
    'gift-wirkung',
    'Ordne dem Nervengift seine Wirkung an der Synapse zu. Eine Wirkung passt nicht.',
    [
      ['Botulinumtoxin', 'Die Freisetzung von Acetylcholin unterbleibt'],
      ['Curare', 'Der Rezeptor der Muskelendplatte wird blockiert'],
      ['Tetrodotoxin', 'Spannungsgesteuerte Natriumkanäle werden blockiert'],
      ['Organophosphat (z. B. E 605)', 'Die Acetylcholinesterase wird gehemmt'],
    ],
    ['Die Wiederaufnahme von Dopamin wird gehemmt'],
    'Nervengifte greifen an ganz verschiedenen Stellen der Erregungsübertragung an. Die Folgen unterscheiden sich entsprechend.',
    'Die Gifte stammen aus Bakterien, Pflanzen, Tieren oder wurden synthetisch hergestellt. Manche Wirkungen werden in der Medizin gezielt genutzt.',
    { left: 'Gift', right: 'Wirkung' },
  ),
  st.classify(
    'angriffsort',
    'An welcher Stelle der Erregungsübertragung greift der Stoff an? Ordne zu.',
    ['Axon (Aktionspotenzial)', 'Präsynaptische Endigung', 'Synaptischer Spalt', 'Postsynaptische Membran'],
    [
      ['Saxitoxin der Algen', 0],
      ['Botulinumtoxin', 1],
      ['Neostigmin', 2],
      ['Organophosphat-Insektizide', 2],
      ['Curare', 3],
      ['α-Bungarotoxin der Kobra', 3],
    ],
    'Eine Synapse hat mehrere Funktionsorte. An jedem von ihnen lässt sich die Übertragung stören.',
    'Das Wissen über Angriffsorte der Gifte hat zur Aufklärung der Synapsenfunktion beigetragen. Es dient auch zur Entwicklung von Medikamenten.',
  ),
  st.mc(
    'tetanus-botulinum',
    'Botulinumtoxin führt zu schlaffen Lähmungen, Tetanustoxin dagegen zu Krämpfen mit steifer Muskulatur. Wie lässt sich das erklären?',
    'Botulinumtoxin hemmt die erregende Übertragung auf Muskeln, Tetanustoxin hemmt im Rückenmark hemmende Synapsen.',
    [
      'Botulinumtoxin blockiert hemmende Synapsen, Tetanustoxin dagegen blockiert die Muskelendplatte.',
      'Beide Toxine wirken an der Endplatte, nur die Dosis bestimmt, ob die Muskeln schlaff oder verkrampft sind.',
      'Tetanustoxin verhindert den Abbau von Acetylcholin, Botulinumtoxin den Abbau von Glycin im Rückenmark.',
    ],
    'Beide Toxine spalten Proteine, die die Verschmelzung von Vesikeln mit der Membran ermöglichen. Sie wirken aber an verschiedenen Zelltypen.',
    'Botulinumtoxin wird in kleinen Mengen medizinisch gegen Muskelverkrampfungen eingesetzt. Das Tetanustoxin gelangt entlang von Nerven ins Rückenmark.',
  ),
  st.text(
    'esterase',
    'Organophosphate wie das Insektizid E 605 hemmen ein Enzym im synaptischen Spalt, sodass Acetylcholin nicht mehr abgebaut wird und die Muskeln dauererregt bleiben. Wie heißt dieses Enzym?',
    ['Acetylcholinesterase', 'AChE', 'Cholinesterase'],
    'Acetylcholinesterase',
    'Das Enzym spaltet seinen Transmitter in zwei Bestandteile. Die Spaltprodukte werden von der Präsynapse teilweise wieder aufgenommen.',
    'Auch Kampfstoffe wie Sarin wirken auf diesem Weg. Ein Gegenmittel ist Atropin, das die Wirkung des Überschusses an Transmitter mindert.',
  ),
  st.classify(
    'droge-prinzip',
    'Wie wirkt der Stoff an der Synapse? Ordne zu.',
    ['Aktiviert Rezeptoren (Agonist)', 'Hemmt die Wiederaufnahme des Transmitters'],
    [
      ['Nikotin', 0],
      ['Morphin', 0],
      ['THC aus Cannabis', 0],
      ['Kokain', 1],
      ['Methylphenidat (Ritalin)', 1],
      ['Fluoxetin (Antidepressivum)', 1],
    ],
    'Die Wirkstoffe nutzen unterschiedliche Angriffspunkte, erhöhen aber alle die Aktivität eines Transmittersystems. Das erklärt ihre Wirkung im Gehirn.',
    'Die Wirkung eines Stoffes hängt auch davon ab, wie schnell er im Gehirn anflutet. Rasch anflutende Stoffe haben ein höheres Suchtpotenzial.',
  ),
  st.multi(
    'endorphine',
    'Endorphine sind körpereigene Stoffe, die Schmerzen lindern. Welche Aussagen dazu sind richtig? Wähle alle richtigen aus.',
    [
      'Sie binden an dieselben Rezeptoren wie Morphin.',
      'Sie sind Peptide, die bei Schmerz oder Stress freigesetzt werden.',
      'Sie hemmen die Weiterleitung von Schmerzsignalen im Rückenmark.',
    ],
    [
      'Sie sind Enzyme, die Schmerzstoffe im Gewebe abbauen.',
      'Sie wirken ausschließlich über Ionenkanäle der motorischen Endplatte.',
      'Naloxon verstärkt ihre Wirkung, indem es die Rezeptoren zusätzlich aktiviert.',
    ],
    'Die Bezeichnung „Endorphin“ leitet sich von „endogenes Morphin“ ab. Die Pflanzenstoffe wirken, weil sie körpereigene Rezeptoren imitieren.',
    'Das Wohlgefühl nach Ausdauerbelastung wird zum Teil mit diesen Stoffen in Verbindung gebracht. Der Beitrag ist aber nicht abschließend geklärt.',
  ),
  st.mc(
    'naloxon',
    'Bei einer Überdosis Heroin wird Naloxon gespritzt. Es hebt die Atemlähmung innerhalb von Minuten auf. Wie wirkt es?',
    'Es bindet mit hoher Affinität an Opioidrezeptoren, aktiviert sie aber nicht, und verdrängt dadurch das Heroin.',
    [
      'Es baut Heroin in der Leber rasch zu unwirksamen Stoffen ab und beendet so die Wirkung.',
      'Es aktiviert die Opioidrezeptoren noch stärker und gleicht die Hemmung des Atemzentrums aus.',
      'Es regt die Freisetzung von Endorphinen an, die das Heroin chemisch binden.',
    ],
    'Rezeptoren kann man besetzen, ohne sie zu aktivieren. Die Wirkung hängt davon ab, welcher Stoff stärker an die Bindestelle bindet.',
    'Da Naloxon nur kurz wirkt, kann die Atemlähmung nach einiger Zeit zurückkehren. Daher ist eine ärztliche Überwachung notwendig.',
  ),
  st.curve(
    'kokain-dopamin',
    'Kokain hemmt den Dopamintransporter. Dadurch verbleibt der Transmitter länger im synaptischen Spalt.',
    {
      question:
        'Nach dem Konsum von Kokain steigt die Dopaminkonzentration im Belohnungssystem in dieser Aufgabe innerhalb von etwa 20 Minuten von 100 % auf etwa 450 % des Normalwerts und fällt dann innerhalb von etwa 60 weiteren Minuten wieder in Richtung Ausgangswert. Zeichne den Verlauf über 100 Minuten.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Zeit nach Konsum in min' },
      yAxis: { min: 0, max: 500, step: 100, label: 'Dopamin in % der Norm' },
      target: { type: 'samples', points: cdSamplesFromFunction(dopaminKokain, 0, 100, 50) },
      tolerance: { abs: 80 },
      features: [
        { type: 'maximum', x: 20, tol: 12, value: 450, valueTol: 90 },
        { type: 'startsAt', y: 100, tol: 80 },
      ],
      solution: 'Rascher Anstieg auf etwa 450 % bei etwa 20 Minuten, danach allmähliches Absinken in Richtung 100 %.',
      explanation: 'Der Transmitter wird weiter freigesetzt, aber nicht mehr zurückgeholt. Solange das Kokain wirkt, bleibt die Konzentration erhöht.',
    },
  ),
  st.calc(
    'alkohol-abbau',
    'Die Alkoholkonzentration im Blut sinkt in dieser Aufgabe um 0,15 ‰ pro Stunde. Eine Person hat 1,2 ‰ erreicht und trinkt nicht weiter. Wie hoch ist ihre Konzentration 4 Stunden später?',
    0.6,
    '‰',
    '4 · 0,15 ‰ = 0,6 ‰; 1,2 ‰ − 0,6 ‰ = 0,6 ‰',
    'Der Abbau verläuft in dieser Aufgabe gleichmäßig. Man berechnet den Gesamtabbau und zieht ihn vom Ausgangswert ab.',
    'Der Abbau von Ethanol läuft über Enzyme der Leber und ist kaum zu beschleunigen. Er ist bei Männern und Frauen unterschiedlich schnell.',
  ),
  st.sort(
    'botulinum-ablauf',
    'Bringe die Schritte der Wirkung von Botulinumtoxin in die richtige Reihenfolge.',
    [
      'Das Toxin wird in die motorische Nervenendigung aufgenommen',
      'Es spaltet Proteine, die für die Vesikelverschmelzung nötig sind',
      'Acetylcholin-Vesikel können nicht mehr mit der Membran verschmelzen',
      'Es wird kein Acetylcholin in den synaptischen Spalt freigesetzt',
      'Der Muskel bleibt ohne Erregung schlaff',
    ],
    'Die Vesikelverschmelzung ist ein Schlüsselschritt der Übertragung. Wird sie unterbrochen, kommt kein Signal an der Muskelfaser an.',
    'Aus diesem Grund kann bereits eine sehr kleine Menge des Gifts lebensgefährlich werden. Die Atemmuskulatur ist ebenfalls betroffen.',
  ),
  st.match(
    'wirkstoffe',
    'Ordne den Stoffen ihre Wirkung an cholinergen Synapsen zu. Eine Wirkung passt zu keinem Stoff.',
    ['Atropin', 'Physostigmin', 'Nikotin', 'Tubocurarin'],
    [
      'Blockiert muskarinische Acetylcholinrezeptoren',
      'Hemmt die Acetylcholinesterase vorübergehend',
      'Aktiviert nikotinische Acetylcholinrezeptoren',
      'Blockiert nikotinische Rezeptoren der Muskelendplatte',
    ],
    'Hemmt die Wiederaufnahme von Dopamin in die Präsynapse',
    'Die Namen „muskarinisch“ und „nikotinisch“ stammen von Stoffen, die jeweils einen der beiden Rezeptortypen selektiv aktivieren. Beide Typen binden den gleichen Transmitter.',
    'Atropin stammt aus der Tollkirsche und erweitert die Pupille. Tubocurarin ist der Wirkstoff des Pfeilgifts Curare.',
  ),
  st.cause(
    'sucht',
    'Wie entsteht Abhängigkeit? Ordne jedem Vorgang die Folge zu. Eine Folge passt nicht.',
    [
      ['Dauerhafte Aktivierung des Belohnungssystems durch die Droge', 'Rezeptoren werden herunterreguliert, es entsteht Toleranz'],
      ['Plötzliches Absetzen der Droge', 'Entzugserscheinungen, weil die Aktivität des Systems zu gering ist'],
      ['Erinnerung an Reize, die mit dem Konsum verbunden waren', 'Starkes Verlangen (Craving)'],
    ],
    ['Die Wirkung der Droge steigt bei gleicher Dosis immer weiter an'],
    'Das Gehirn passt sich an dauerhaft erhöhte Reizung an. Dabei verändert es seine Rezeptoren und Verschaltungen.',
    'Die Anpassung erklärt, warum Konsumenten die Dosis steigern müssen. Zugleich macht sie das Aufhören schwierig.',
    { left: 'Vorgang', right: 'Folge' },
  ),
  st.text(
    'belohnung',
    'Welcher Transmitter wird von vielen Drogen im Belohnungssystem vermehrt wirksam und gilt als wichtiger Vermittler von Motivation und Belohnung?',
    ['Dopamin', 'Dopamine'],
    'Dopamin',
    'Der Transmitter wird von Neuronen des Mittelhirns gebildet und wirkt im Vorderhirn. Er ist nicht nur an Lustgefühlen, sondern auch an der Steuerung von Bewegungen beteiligt.',
    'Dieselbe Substanz ist auch an der Steuerung von Bewegungen beteiligt. Daher sind die Folgen von Veränderungen dieses Systems vielfältig.',
  ),
  st.classify(
    'gift-muskel',
    'Wie reagiert der Muskel auf die Vergiftung? Ordne zu.',
    ['Schlaffe Lähmung', 'Krampf oder Dauererregung'],
    [
      ['Botulinumtoxin', 0],
      ['Curare', 0],
      ['Tetrodotoxin', 0],
      ['Organophosphat-Insektizid', 1],
      ['Strychnin', 1],
      ['Tetanustoxin', 1],
    ],
    'Es hängt vom Angriffsort ab, ob die Erregung blockiert oder gesteigert wird. Eine Blockade der Erregung führt zu Schlaffheit, eine Enthemmung zu Krämpfen.',
    'Strychnin blockiert Glycinrezeptoren im Rückenmark, die hemmende Signale übertragen. Dadurch genügen schon schwache Reize für Krämpfe.',
  ),
  st.cloze(
    'kokain',
    'Ergänze die fehlenden Begriffe.',
    'Kokain hemmt die ___ von Dopamin aus dem synaptischen Spalt. Dadurch ___ die Dopaminkonzentration im Spalt.',
    [['Wiederaufnahme', 'Rückaufnahme', 'Rückresorption', 'Wiederaufnahme in die Präsynapse'], ['steigt', 'erhöht sich', 'nimmt zu', 'wächst']],
    'Nach der Freisetzung wird der Transmitter normalerweise über Transportproteine in die Endigung zurückgeholt. Wird dieser Weg blockiert, bleibt er länger im Spalt.',
    'Die verlängerte Wirkung am Rezeptor wird als Hochgefühl erlebt. Auf Dauer passt sich das System aber an und reagiert schwächer.',
  ),
)

// ═══ Immunbiologie vertieft (bi-lk12-lb2-immun) ══════════════════════════════

const im = bank('immun', 'Wikipedia: Immunsystem', 'https://de.wikipedia.org/wiki/Immunsystem', P)

const IMMUN = gen(
  im.sort(
    'hiv-zyklus',
    'Bringe die Schritte der HIV-Vermehrung in eine Zelle in die richtige Reihenfolge.',
    [
      'Das Virus bindet an CD4-Rezeptor und Korezeptor der Wirtszelle',
      'Die Virushülle verschmilzt mit der Zellmembran, das Kapsid gelangt in die Zelle',
      'Die Reverse Transkriptase schreibt die Virus-RNA in DNA um',
      'Die Virus-DNA wird in das Erbgut der Wirtszelle eingebaut',
      'Die Wirtszelle bildet Virusproteine und Virus-RNA',
      'Neue Viren werden zusammengebaut und knospen aus der Zelle aus',
    ],
    'HIV ist ein Retrovirus. Es muss sein Erbgut erst in DNA umschreiben, bevor die Zelle es ablesen kann.',
    'Ein Vermehrungszyklus dauert in der Größenordnung von Tagen. Pro infizierter Zelle entstehen sehr viele neue Viruspartikel.',
  ),
  im.classify(
    'hiv-therapie',
    'An welchem Schritt der HIV-Vermehrung greift die Wirkstoffgruppe an? Ordne zu.',
    ['Eintritt in die Zelle', 'Umschreiben von RNA in DNA', 'Einbau in das Erbgut', 'Reifung der Viruspartikel'],
    [
      ['Fusionshemmer', 0],
      ['Korezeptor-Blocker (CCR5-Antagonisten)', 0],
      ['Nukleosidanaloga der Reverse-Transkriptase-Hemmer', 1],
      ['Nicht-nukleosidische Reverse-Transkriptase-Hemmer', 1],
      ['Integrasehemmer', 2],
      ['Proteasehemmer', 3],
    ],
    'Jeder Schritt der Vermehrung benötigt virale Proteine, die als Ziel dienen können. Die Hemmung blockiert genau diesen Schritt.',
    'In der Therapie werden mehrere Wirkstoffe kombiniert. Damit sinkt die Wahrscheinlichkeit, dass Viren gegen alle gleichzeitig resistent werden.',
  ),
  im.curve(
    'cd4~kurve',
    'Die CD4-T-Helferzellen koordinieren die Immunantwort und sind die Hauptzielzellen des Virus. Ihre Zahl im Blut ist ein wichtiger Messwert für das Stadium der Infektion.',
    {
      question:
        'Ein gesunder Mensch hat etwa 900 CD4-Zellen je µl Blut. Ohne Behandlung sinkt der Wert in dieser Aufgabe gleichmäßig um etwa 70 Zellen je Jahr. Zeichne den Verlauf über 10 Jahre.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 1000, step: 200, label: 'CD4-Zellen je µl Blut' },
      target: { type: 'samples', points: cdSamplesFromFunction((j) => 900 - 70 * j, 0, 10, 20) },
      tolerance: { abs: 110 },
      features: [{ type: 'monotonic', dir: 'decreasing', from: 0, to: 10 }],
      solution: 'Gerade fallende Linie von etwa 900 Zellen/µl auf etwa 200 Zellen/µl nach 10 Jahren.',
      explanation: 'Das Virus zerstört fortlaufend CD4-Zellen. Unter etwa 200 Zellen je µl liegt eine Immunschwäche mit AIDS-Erkrankungen vor.',
    },
  ),
  im.calc(
    'cd4~rechnen',
    'Bei einer Patientin sinkt die CD4-Zellzahl in dieser Aufgabe gleichmäßig um 80 Zellen je µl und Jahr, ausgehend von 1000 Zellen je µl. AIDS-definierende Erkrankungen treten unter etwa 200 Zellen je µl auf. Nach wie vielen Jahren wird dieser Wert erreicht?',
    10,
    'Jahre',
    '(1000 − 200) : 80 = 10',
    'Man teilt den Gesamtverlust bis zur Grenze durch den jährlichen Verlust.',
    'Die tatsächliche Dauer schwankt zwischen Menschen stark. Eine wirksame Therapie hält die Zellzahl stabil oder lässt sie wieder ansteigen.',
  ),
  im.mc(
    'hiv-mutation',
    'HIV entwickelt in einem Patienten schnell Resistenzen gegen einzelne Wirkstoffe. Was ist die wichtigste Ursache?',
    'Fehleranfällige Vermehrung erzeugt viele Varianten, von denen resistente unter dem Wirkstoff selektiert werden.',
    [
      'Die Viren lernen aus dem Kontakt mit dem Wirkstoff und bauen gezielt passende Abwehrproteine.',
      'Die Wirkstoffe verändern das Virus-Erbgut so, dass die Viren resistent werden und sich vermehren.',
      'Resistenz entsteht nur, wenn die Patienten die Medikamente in zu hoher Dosis einnehmen.',
    ],
    'Dem Enzym fehlt eine Korrekturlesefunktion. In einem Infizierten werden täglich Milliarden Viruspartikel gebildet.',
    'Die Mutationen entstehen ungerichtet. Der Wirkstoff selektiert nur diejenigen Varianten, die ihn überstehen.',
  ),
  im.cause(
    'hiv-eigenschaften',
    'Ordne den Eigenschaften von HIV die Folge für Behandlung und Verlauf zu. Eine Folge passt nicht.',
    [
      ['Das Provirus wird in das Zellerbgut eingebaut und ruht in langlebigen Zellen', 'Die Infektion kann bisher nicht vollständig geheilt werden'],
      ['HIV infiziert CD4-T-Helferzellen', 'Die Abwehr bricht zusammen, und es treten Infektionen mit sonst harmlosen Erregern auf'],
      ['Hohe Mutationsrate der Viren', 'Ein Impfstoff ist schwer zu entwickeln'],
    ],
    ['Infizierte entwickeln nie Antikörper gegen das Virus'],
    'Die Eigenschaften des Erregers erklären die großen Schwierigkeiten bei Therapie und Impfstoff. Sie machen HIV zu einem besonders schwierigen Gegner.',
    'Die Behandlung unterdrückt die Virusvermehrung, entfernt aber nicht die ruhenden Proviren. Deshalb müssen die Medikamente dauerhaft eingenommen werden.',
    { left: 'Eigenschaft', right: 'Folge' },
  ),
  im.classify(
    'transplantat',
    'Um welche Art von Transplantat handelt es sich? Ordne zu.',
    ['Autotransplantat', 'Isotransplantat', 'Allotransplantat', 'Xenotransplantat'],
    [
      ['Haut vom Oberschenkel wird auf eine Brandwunde derselben Person verpflanzt', 0],
      ['Niere eines eineiigen Zwillings', 1],
      ['Niere eines nicht verwandten Spenders', 2],
      ['Leber der Schwester', 2],
      ['Herzklappe vom Schwein', 3],
    ],
    'Entscheidend ist die genetische Beziehung zwischen Spender und Empfänger. Je ähnlicher die Gewebemerkmale, desto geringer das Abstoßungsrisiko.',
    'Allotransplantate sind der häufigste Fall in der Praxis. Hier muss die Immunantwort des Empfängers durch Medikamente gedämpft werden.',
  ),
  im.multi(
    'abstossung',
    'Welche Aussagen zur Abstoßung eines Spenderorgans sind richtig? Wähle alle richtigen aus.',
    [
      'T-Zellen erkennen fremde MHC-Moleküle des Spenders als Antigene.',
      'Eine möglichst genaue Übereinstimmung der HLA-Merkmale senkt das Risiko.',
      'Immunsuppressiva dämpfen die Aktivierung der T-Zellen.',
    ],
    [
      'Die Abstoßung wird ausschließlich durch Antikörper gegen Bakterien ausgelöst.',
      'Immunsuppressiva steigern die Immunantwort und verbessern die Verträglichkeit.',
      'Spenderorgane lösen keine Immunantwort aus, weil ihre Zellen nicht mehr leben.',
    ],
    'Die MHC-Moleküle sind zwischen Menschen sehr unterschiedlich. Die Immunzellen des Empfängers prüfen sie an jeder Zelle.',
    'Die HLA-Merkmale werden vor einer Transplantation bestimmt. Trotzdem müssen die meisten Empfänger lebenslang Medikamente einnehmen.',
  ),
  im.calc(
    'hla-geschwister',
    'Die Eltern tragen die HLA-Haplotypen a/b und c/d. Jedes Kind erhält von jedem Elternteil einen Haplotyp, alle Kombinationen sind gleich wahrscheinlich. Wie hoch ist in Prozent die Wahrscheinlichkeit, dass ein Geschwisterkind dieselben HLA-Merkmale wie ein erkranktes Kind (a/c) besitzt?',
    25,
    '%',
    '4 gleich wahrscheinliche Kombinationen (a/c, a/d, b/c, b/d); 1 : 4 = 25 %',
    'Man bestimmt alle möglichen Kombinationen der Haplotypen und zählt, welche mit der des Kindes übereinstimmt.',
    'Bei Geschwistern ist die Chance auf einen passenden Spender daher höher als bei nicht verwandten Personen. Die Haplotypen werden als Block vererbt.',
  ),
  im.match(
    'fehlreaktion',
    'Ordne den Begriffen die zutreffende Beschreibung zu. Eine Beschreibung passt zu keinem Begriff.',
    ['Allergie', 'Autoimmunerkrankung', 'Immundefekt', 'Abstoßungsreaktion'],
    [
      'Überschießende Reaktion auf an sich harmlose Fremdstoffe',
      'Das Immunsystem richtet sich gegen körpereigene Strukturen',
      'Ein Teil der Abwehr fehlt oder arbeitet nicht ausreichend',
      'Reaktion auf die fremden MHC-Merkmale eines verpflanzten Organs',
    ],
    'Dauerhafter Schutz durch Gedächtniszellen nach einer Impfung',
    'Allergien beruhen oft auf IgE-Antikörpern, die auf Mastzellen sitzen. Bei Autoimmunerkrankungen sind die Toleranzmechanismen gestört.',
    'Die vier Begriffe beschreiben ganz verschiedene Störungen des Immunsystems. Gemeinsam ist, dass die Abwehr nicht angemessen arbeitet.',
  ),
  im.cause(
    'impfstofftypen',
    'Impfstoffe sind unterschiedlich aufgebaut. Ordne jedem Impfstofftyp seine Besonderheit zu. Eine Besonderheit passt nicht.',
    [
      ['Lebendimpfstoff', 'Abgeschwächte Erreger vermehren sich begrenzt und lösen eine starke, lang anhaltende Antwort aus'],
      ['Totimpfstoff', 'Die Bestandteile können sich nicht vermehren, daher sind Auffrischungen nötig'],
      ['mRNA-Impfstoff', 'Körperzellen stellen das Antigen nach der Bauanleitung selbst her'],
      ['Passive Impfung', 'Fertige Antikörper wirken sofort, aber ohne Gedächtnis'],
    ],
    ['Der Impfstoff verändert dauerhaft das Erbgut der Körperzellen'],
    'Die Impfstofftypen unterscheiden sich in Wirkstärke, Wirkdauer und Sicherheit. Je nach Erreger und Zielgruppe ist ein anderer Typ geeignet.',
    'Lebendimpfstoffe sind bei Menschen mit stark geschwächter Abwehr nicht geeignet. Die passive Impfung wird etwa nach Verletzungen bei fehlendem Schutz eingesetzt.',
    { left: 'Impfstofftyp', right: 'Besonderheit' },
  ),
  im.calc(
    'herdenimmunitaet',
    'Der Anteil der Bevölkerung, der immun sein muss, damit sich ein Erreger nicht ausbreitet, beträgt 1 − 1/R₀. Wie viel Prozent müssen immun sein, wenn die Basisreproduktionszahl in dieser Aufgabe R₀ = 5 beträgt?',
    80,
    '%',
    '1 − 1/5 = 1 − 0,2 = 0,8 = 80 %',
    'Zuerst wird der Kehrwert von R₀ berechnet, dann von 1 abgezogen.',
    'R₀ gibt an, wie viele Personen eine infizierte Person im Mittel ansteckt, wenn niemand immun ist. Bei hoch ansteckenden Erregern ist die nötige Impfquote besonders hoch.',
  ),
  im.mc(
    'resistenz',
    'In einem Krankenhaus finden sich nach langem Antibiotikaeinsatz überwiegend resistente Bakterien. Welche Erklärung ist richtig?',
    'Resistente Varianten gab es schon vorher in kleiner Zahl und konnten sich unter dem Antibiotikum als einzige vermehren.',
    [
      'Das Antibiotikum hat die Bakterien gezielt mutieren lassen, sodass sie sich daran anpassten.',
      'Die Bakterien haben sich bewusst auf das Antibiotikum eingestellt und neue Gene entwickelt.',
      'Antibiotika schädigen nur die resistenten Bakterien und lassen die übrigen unberührt.',
    ],
    'Mutationen sind zufällig und entstehen unabhängig vom Antibiotikum. Das Antibiotikum wirkt als Selektionsfaktor.',
    'Auch der Austausch von Resistenzgenen zwischen Bakterien über Plasmide trägt zur Ausbreitung bei. Deshalb ist der gezielte Einsatz von Antibiotika wichtig.',
  ),
  im.sort(
    'resistenz-ablauf',
    'Bringe die Schritte der Entstehung einer Antibiotikaresistenz in der Population in die richtige Reihenfolge.',
    [
      'Durch zufällige Mutation entstehen einzelne resistente Bakterien',
      'Ein Antibiotikum wird eingesetzt',
      'Empfindliche Bakterien sterben ab, resistente überleben',
      'Die resistenten Bakterien vermehren sich stark',
      'Die Population besteht überwiegend aus resistenten Bakterien',
    ],
    'Die Veränderung der Population folgt dem Prinzip der natürlichen Selektion. Das Antibiotikum verändert die Umweltbedingungen der Bakterien.',
    'Die Entwicklung kann in wenigen Tagen ablaufen, weil Bakterien sich in Minuten bis Stunden teilen. Eine unvollständige Behandlung begünstigt resistente Stämme.',
  ),
  im.classify(
    'immunitaetsarten',
    'Um welche Form der Immunität handelt es sich? Ordne zu.',
    ['Aktiv natürlich', 'Aktiv künstlich', 'Passiv natürlich', 'Passiv künstlich'],
    [
      ['Durchgemachte Masernerkrankung', 0],
      ['Impfung mit einem Totimpfstoff', 1],
      ['mRNA-Impfung', 1],
      ['Antikörper des Säuglings aus Muttermilch und Plazenta', 2],
      ['Injektion von Tetanus-Immunglobulin nach einer Verletzung', 3],
      ['Gabe von Antiserum gegen Schlangengift', 3],
    ],
    'Man unterscheidet, ob der Körper selbst Antikörper bildet und ob der Schutz auf natürlichem Weg oder durch medizinische Maßnahmen entsteht.',
    'Aktive Immunität bildet Gedächtniszellen und hält lange an. Passive Immunität wirkt sofort, lässt aber nach einigen Wochen bis Monaten nach.',
  ),
)

// ═══ Neurophysiologie vertieft (bi-lk12-lb2-neuro) ══════════════════════════

const ne = bank('neuro', 'Wikipedia: Aktionspotenzial', 'https://de.wikipedia.org/wiki/Aktionspotential', P)

const gNa = (t: number): number => 10 * Math.exp(-(((t - 1.2) / 0.45) ** 2))
const gK = (t: number): number => 8 * Math.exp(-(((t - 2.3) / 0.8) ** 2))

const NEURO = gen(
  ne.mc(
    'ruhepotenzial',
    'Das Ruhepotenzial einer Nervenzelle liegt bei etwa −70 mV und damit nahe am Gleichgewichtspotenzial für Kalium. Welche Aussage erklärt das am besten?',
    'Im Ruhezustand ist die Membran vor allem für Kalium-Ionen durchlässig, die nach außen strömen.',
    [
      'Die Membran ist im Ruhezustand vor allem für Natrium-Ionen durchlässig, die aus der Zelle strömen.',
      'Die Natrium-Kalium-Pumpe erzeugt das Ruhepotenzial allein, ohne dass Ionen durch Kanäle fließen.',
      'Negative Ladungen werden durch die Membran aktiv in das Zellinnere transportiert.',
    ],
    'Das Ruhepotenzial entsteht aus dem Zusammenspiel von Konzentrationsgefälle und Durchlässigkeit der Membran. Die Pumpe hält die Konzentrationsgefälle langfristig aufrecht.',
    'Im Zellinneren liegen viele negativ geladene Proteine, die die Membran nicht passieren können. Das verstärkt die negative Ladung im Inneren.',
  ),
  ne.classify(
    'ionenverteilung',
    'Wo liegt die höhere Konzentration der Ionen im Ruhezustand einer Nervenzelle? Ordne zu.',
    ['Innen höher konzentriert', 'Außen höher konzentriert'],
    [
      ['Kalium-Ionen', 0],
      ['Organische Anionen (Proteine)', 0],
      ['Natrium-Ionen', 1],
      ['Chlorid-Ionen', 1],
      ['Calcium-Ionen', 1],
    ],
    'Die Natrium-Kalium-Pumpe und die Kanäle der Membran halten diese Verteilung aufrecht. Sie ist die Grundlage der elektrischen Erregbarkeit.',
    'Die Konzentrationsunterschiede sind der Speicher der elektrischen Energie. Bei geöffneten Kanälen strömen die Ionen entlang ihres Gefälles.',
  ),
  ne.calc(
    'nernst',
    'Das Gleichgewichtspotenzial für Kalium lässt sich in dieser Aufgabe mit E = 61 mV · lg(c außen / c innen) berechnen. Innen sind es 150 mmol/L, außen werden die Kalium-Ionen auf 15 mmol/L erhöht. Berechne E in mV.',
    -61,
    'mV',
    'lg(15 : 150) = lg(0,1) = −1; E = 61 mV · (−1) = −61 mV',
    'Man bildet den Quotienten der Konzentrationen, bestimmt den Zehnerlogarithmus und multipliziert mit dem gegebenen Faktor.',
    'Bei der normalen Außenkonzentration von etwa 5 mmol/L liegt das Gleichgewichtspotenzial weit negativer. Eine erhöhte Außenkonzentration depolarisiert die Zelle.',
  ),
  ne.curve(
    'leitfaehigkeit~na',
    'Während eines Aktionspotenzials ändern sich die Durchlässigkeiten der Membran für Natrium und Kalium zeitlich nacheinander. Die zeitliche Staffelung bestimmt die Form des Potenzialverlaufs.',
    {
      question:
        'Die Leitfähigkeit der Membran für Natrium-Ionen steigt nach Erreichen der Schwelle (Zeit 0 bis 5 ms betrachtet) sehr schnell an, erreicht nach etwa 1,2 ms ihr Maximum und sinkt wegen der Inaktivierung der Kanäle rasch wieder ab. Zeichne den Verlauf.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Zeit in ms' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Na⁺-Leitfähigkeit (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(gNa, 0, 5, 50) },
      tolerance: { abs: 2 },
      features: [{ type: 'maximum', x: 1.2, tol: 0.5, value: 10, valueTol: 2.5 }],
      solution: 'Schmaler Gipfel mit dem Maximum bei etwa 1,2 ms, danach Rückgang auf nahezu null.',
      explanation: 'Natriumkanäle öffnen schnell und werden dann inaktiviert. Dadurch ist der Natriumeinstrom nur kurz.',
    },
  ),
  ne.curve(
    'leitfaehigkeit~k',
    'Die Kaliumkanäle öffnen verzögert und bleiben länger geöffnet als die Natriumkanäle. Das ist wichtig für die Rückkehr zum Ruhepotenzial.',
    {
      question:
        'Die Leitfähigkeit der Membran für Kalium-Ionen steigt in dieser Aufgabe erst nach einer Verzögerung an, erreicht nach etwa 2,3 ms ihr Maximum und sinkt danach langsam wieder ab. Zeichne den Verlauf über 5 ms.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Zeit in ms' },
      yAxis: { min: 0, max: 10, step: 2, label: 'K⁺-Leitfähigkeit (rel.)' },
      target: { type: 'samples', points: cdSamplesFromFunction(gK, 0, 5, 50) },
      tolerance: { abs: 2 },
      features: [{ type: 'maximum', x: 2.3, tol: 0.7, value: 8, valueTol: 2.5 }],
      solution: 'Breiter Gipfel mit dem Maximum bei etwa 2,3 ms, der später und niedriger als beim Natrium liegt.',
      explanation: 'Der Kaliumausstrom setzt verspätet ein und bewirkt die Repolarisation. Das späte Schließen verursacht die kurze Hyperpolarisation.',
    },
  ),
  ne.sort(
    'ap-phasen',
    'Bringe die Vorgänge während eines Aktionspotenzials in die richtige Reihenfolge.',
    [
      'Das Membranpotenzial erreicht den Schwellenwert',
      'Spannungsgesteuerte Natriumkanäle öffnen, Natrium strömt ein',
      'Die Natriumkanäle werden inaktiviert, Kaliumkanäle öffnen',
      'Kalium strömt aus, die Membran repolarisiert',
      'Die Kaliumkanäle schließen verzögert, es kommt kurz zur Hyperpolarisation',
      'Das Ruhepotenzial stellt sich wieder ein',
    ],
    'Die Kanäle öffnen und schließen in einer festen zeitlichen Abfolge. Diese Reihenfolge sorgt dafür, dass das Aktionspotenzial gerichtet abläuft.',
    'Die Natrium-Kalium-Pumpe ist für den Ablauf eines einzelnen Aktionspotenzials nicht entscheidend. Sie stellt die ursprünglichen Konzentrationen erst über längere Zeit wieder her.',
  ),
  ne.multi(
    'patch-clamp',
    'In einem Patch-Clamp-Experiment an einer Nervenzelle verschwinden nach Zugabe von Tetrodotoxin (TTX) die schnellen Einwärtsströme, der verzögerte Auswärtsstrom bleibt. Nach Zugabe von Tetraethylammonium (TEA) verschwindet dagegen der Auswärtsstrom. Welche Schlussfolgerungen sind zulässig? Wähle alle zulässigen aus.',
    [
      'Der schnelle Einwärtsstrom wird durch Kanäle getragen, die TTX hemmt.',
      'Der verzögerte Auswärtsstrom wird durch Kanäle getragen, die TEA hemmt.',
      'Die beiden Ströme fließen durch verschiedene Kanaltypen.',
    ],
    [
      'TTX hemmt die Kaliumkanäle der Zelle.',
      'Einwärts- und Auswärtsstrom fließen durch denselben Kanal.',
      'TEA hemmt die Natrium-Kalium-Pumpe und damit den Einwärtsstrom.',
    ],
    'Aus dem Verhalten bei selektiver Hemmung lässt sich auf die Beteiligung unterschiedlicher Kanaltypen schließen. Die Hemmstoffe wirken jeweils auf einen Kanaltyp.',
    'Mit der Patch-Clamp-Technik kann man Ströme durch einzelne Kanäle messen. Dafür erhielten Neher und Sakmann 1991 den Nobelpreis.',
  ),
  ne.cause(
    'experiment',
    'Was ist bei dem Experiment zu erwarten? Ordne jedem Eingriff die Beobachtung zu. Eine Beobachtung passt nicht.',
    [
      ['Die Kaliumkonzentration im Außenmedium wird stark erhöht', 'Das Ruhepotenzial wird weniger negativ'],
      ['Tetrodotoxin wird zugegeben', 'Der Reiz löst kein Aktionspotenzial mehr aus'],
      ['Die Natriumkonzentration außen wird stark verringert', 'Die Amplitude des Aktionspotenzials sinkt'],
      ['Die Natrium-Kalium-Pumpe wird mit Ouabain gehemmt', 'Nach längerer Zeit nehmen die Konzentrationsgefälle ab'],
    ],
    ['Das Ruhepotenzial wird negativer als −90 mV'],
    'Die Experimente zeigen, welche Ionen und Transportproteine für welche Phase verantwortlich sind. Manche Effekte treten sofort, andere erst nach längerer Zeit auf.',
    'Solche Versuche am Riesenaxon des Tintenfischs trugen zur Entwicklung der Ionentheorie bei. Der Axondurchmesser ermöglichte das Einführen von Messelektroden.',
    { left: 'Eingriff', right: 'Beobachtung' },
  ),
  ne.calc(
    'leitung',
    'Ein Signal läuft in einem markhaltigen Axon mit einer Geschwindigkeit von 80 m/s. Wie viele Millisekunden benötigt es für eine Strecke von 1,6 m?',
    20,
    'ms',
    't = s : v = 1,6 m : 80 m/s = 0,02 s = 20 ms',
    'Zeit ist Strecke geteilt durch Geschwindigkeit. Das Ergebnis wird von Sekunden in Millisekunden umgerechnet.',
    'Ohne Myelinscheide wären Nervenleitungen von mehr als einem Meter Länge deutlich langsamer. Der Körper wäre auf Reaktionen angewiesen, die um ein Vielfaches träger wären.',
  ),
  ne.cause(
    'leitgeschwindigkeit',
    'Von welchen Faktoren hängt die Leitungsgeschwindigkeit ab? Ordne jedem Faktor die Wirkung zu. Eine Wirkung passt nicht.',
    [
      ['Myelinscheide um das Axon', 'Erregung springt zwischen den Schnürringen, die Geschwindigkeit steigt'],
      ['Größerer Axondurchmesser', 'Der Längswiderstand sinkt, die Geschwindigkeit steigt'],
      ['Starke Abkühlung des Nervs', 'Die Kanäle schalten langsamer, die Geschwindigkeit sinkt'],
    ],
    ['Die Amplitude des Aktionspotenzials nimmt mit der Strecke ab'],
    'Die Geschwindigkeit hängt von elektrischen Eigenschaften des Axons und von der Schaltgeschwindigkeit der Kanäle ab. Die Amplitude bleibt dagegen konstant.',
    'Dicke Axone ohne Myelin kommen bei Wirbellosen vor. Bei Wirbeltieren erreicht man die gleiche Geschwindigkeit mit viel dünneren, myelinisierten Axonen.',
    { left: 'Faktor', right: 'Wirkung' },
  ),
  ne.text(
    'repolarisation',
    'Welches Ion strömt bei der Repolarisation hauptsächlich aus der Zelle?',
    ['Kalium', 'Kaliumionen', 'Kalium-Ionen', 'K+', 'K⁺'],
    'Kalium (K⁺)',
    'Der Ausstrom folgt dem Konzentrationsgefälle und der Ladungsverteilung nach der Depolarisation. Er macht das Zellinnere wieder negativer.',
    'Die verzögerte Öffnung dieser Kanäle ist für die Form des Aktionspotenzials wichtig. Sie bewirkt, dass die Erregung nach kurzer Zeit endet.',
  ),
  ne.classify(
    'kanaltypen',
    'Zu welchem Kanaltyp gehört der Kanal? Ordne zu.',
    ['Spannungsgesteuert', 'Ligandengesteuert', 'Dauerhaft offen (Leckkanal)'],
    [
      ['Schneller Natriumkanal des Axons', 0],
      ['Calciumkanal im Endknöpfchen', 0],
      ['Nikotinischer Acetylcholin-Rezeptor', 1],
      ['GABA-A-Rezeptor', 1],
      ['Kaliumkanal, der das Ruhepotenzial mitbestimmt', 2],
    ],
    'Kanalproteine unterscheiden sich in dem Reiz, der sie öffnet. Manche reagieren auf Spannung, manche auf einen gebundenen Stoff, manche sind kaum regulierbar.',
    'Die Zusammensetzung der Kanäle in einer Membranregion bestimmt ihre elektrischen Eigenschaften. Dadurch erfüllen Axon und Dendrit unterschiedliche Aufgaben.',
  ),
  ne.calc(
    'pumpe',
    'Die Natrium-Kalium-Pumpe transportiert pro Zyklus unter Verbrauch von einem ATP drei Natrium-Ionen aus der Zelle und zwei Kalium-Ionen in die Zelle. Wie viele positive Elementarladungen werden bei 50 Zyklen netto nach außen transportiert?',
    50,
    'Elementarladungen',
    '3 − 2 = 1 pro Zyklus; 50 · 1 = 50',
    'Pro Zyklus berechnet man die Differenz der transportierten Ladungen und multipliziert mit der Zahl der Zyklen.',
    'Die Pumpe trägt damit nur wenig direkt zum Membranpotenzial bei. Ihre wichtigere Aufgabe ist die Aufrechterhaltung der Ionengradienten.',
  ),
  ne.img(
    'neuron-ort',
    'Das Aktionspotenzial entsteht am Ursprung des langen Fortsatzes und wird entlang einer isolierten Leitung geführt. Beschrifte die Hülle um das Axon, die Strukturen mit der Signalaufnahme und das Ende, an dem die Synapse liegt.',
    NEURON_ASSET_LK,
    ['dendriten', 'myelin', 'endknoepfchen'],
    ['Axonhügel', 'Ranvier-Schnürring'],
    'Die Isolierung besteht aus Hüllzellen, die das Axon abschnittsweise umwickeln. Das Signal wird am Ende des langen Fortsatzes auf andere Zellen übertragen.',
    'Die Aufgabenverteilung der Nervenzelle erlaubt eine gerichtete Signalleitung. Das Signal läuft von den Eingängen zu den Ausgängen.',
  ),
  ne.cloze(
    'permeabilitaet',
    'Ergänze die fehlenden Begriffe.',
    'Im Ruhezustand ist die Membran vor allem für ___-Ionen durchlässig, beim Aktionspotenzial kurzzeitig für ___-Ionen.',
    [['Kalium', 'K+', 'K⁺'], ['Natrium', 'Na+', 'Na⁺']],
    'Die relative Durchlässigkeit der Membran bestimmt, auf welches Gleichgewichtspotenzial sich das Membranpotenzial zubewegt. Beim Aktionspotenzial verschiebt sie sich schnell.',
    'Das Membranpotenzial nähert sich jeweils dem Gleichgewichtspotenzial des Ions, für das die Membran am durchlässigsten ist. So erklärt sich der Wechsel zwischen den Phasen.',
  ),
  ne.classify(
    'potenzialarten',
    'Gilt die Eigenschaft für das Aktionspotenzial oder für graduierte Potenziale (z. B. Rezeptorpotenzial, EPSP)? Ordne zu.',
    ['Aktionspotenzial', 'Graduiertes Potenzial'],
    [
      ['Gehorcht dem Alles-oder-nichts-Gesetz', 0],
      ['Wird ohne Amplitudenverlust weitergeleitet', 0],
      ['Besitzt eine Refraktärzeit', 0],
      ['Die Amplitude hängt von der Reizstärke ab', 1],
      ['Nimmt entlang der Membran mit der Entfernung ab', 1],
      ['Kann durch Summation vergrößert werden', 1],
    ],
    'Die beiden Potenzialarten haben unterschiedliche Aufgaben. Das eine dient der verlustfreien Weiterleitung, das andere der Verrechnung von Eingängen.',
    'Graduierte Potenziale entstehen an Sinneszellen und an Synapsen. Nur wenn sie am Axonhügel die Schwelle erreichen, wird ein Aktionspotenzial ausgelöst.',
  ),
)

export const BIOLOGIE_LK12_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb2-kommunikation__neu': KOMMUNIKATION,
  'bi-lk12-lb2-signalwege': SIGNALWEGE,
  'bi-lk12-lb2-stoerung': STOERUNG,
  'bi-lk12-lb2-immun': IMMUN,
  'bi-lk12-lb2-neuro': NEURO,
}
