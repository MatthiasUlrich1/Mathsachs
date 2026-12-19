/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 4 „Biodiversität und ihre Entstehung“ – Ergänzung C2.
 * `bi-lk12-lb4-biodiversitaet__neu` = Prüfkopie mit neuen Aufgaben, die übrigen Themen sind bisher leer und hier komplett neu gebaut.
 * Abgrenzung: biodiversitaet = Messung und Funktion von Vielfalt (Diversitätsindizes, Hypothesen, Inselbiogeographie);
 * artbildung = Isolationsmechanismen, Polyploidie, sympatrische Artbildung, quantitative Selektionsantwort;
 * schutz = Populationsgröße, Metapopulationen, Instrumente und Recht; gendrift = Fixierung, effektive Populationsgröße,
 * Genfluss und adaptive Radiation.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder (keine geprüften frei lizenzierten Assets).
 * Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

const NS = 'lk12c2'
const W = 'https://de.wikipedia.org/wiki/'

// ═══ lb4 Biodiversität und ihre Entstehung (Kopie mit neuen Aufgaben) ═══════════

const bd = bank(NS, 'biod', 'Wikipedia: Biodiversität', W + 'Biodiversit%C3%A4t')

const sammlung = (n: number): number => 24 * (1 - Math.exp(-n / 60))
const breitengrad = (b: number): number => 100 * Math.exp(-((b / 45) ** 2))
const stoerung = (s: number): number => 6 + 24 * Math.exp(-(((s - 5) / 2.6) ** 2))

const BIODIVERSITAET = gen(
  bd.calc(
    'shannon~calc',
    'In einer Probefläche leben vier Arten, jede mit 25 % der Individuen. Der Shannon-Index ist H = −Σ pᵢ · ln pᵢ (pᵢ = Anteil der Art i). Wie groß ist H, auf zwei Nachkommastellen gerundet? (ln 4 ≈ 1,386)',
    1.39,
    '',
    'H = −4 · 0,25 · ln 0,25 = ln 4 ≈ 1,386, gerundet 1,39',
    'Bei gleichen Anteilen vereinfacht sich die Summe zu ln S.',
    'Der Index berücksichtigt Artenzahl und Gleichverteilung zugleich. Er ist bei gleichverteilten Arten am größten.',
  ),
  bd.calc(
    'evenness~calc',
    'In einer Probefläche leben zwei Arten im Verhältnis 90 : 10. Der Shannon-Index beträgt in dieser Aufgabe H = 0,325. Die Evenness ist E = H : ln S (ln 2 ≈ 0,693). Wie groß ist E, auf zwei Nachkommastellen gerundet?',
    0.47,
    '',
    'E = 0,325 : 0,693 ≈ 0,469, gerundet 0,47',
    'ln S ist der größtmögliche Wert von H bei S Arten. E gibt an, welcher Anteil davon erreicht wird.',
    'E liegt zwischen 0 und 1. Sie beschreibt, wie gleichmäßig die Individuen auf die Arten verteilt sind.',
  ),
  bd.calc(
    'beta~calc',
    'Ein Gebiet besitzt insgesamt 60 Arten (γ-Diversität). An den einzelnen Standorten leben im Mittel 12 Arten (α-Diversität). Nach Whittaker gilt γ = α · β. Wie groß ist die β-Diversität?',
    5,
    '',
    'β = γ : α = 60 : 12 = 5',
    'Die Gleichung wird nach β umgestellt.',
    'β beschreibt, wie viele „Artengemeinschaften“ sich in der Region unterscheiden. Ein Wert von 1 bedeutet, dass alle Standorte dieselben Arten tragen.',
  ),
  bd.calc(
    'sar~calc',
    'Die Artenzahl wächst nach S = c · A^z mit der Fläche A. Auf 1 000 ha leben 80 Arten, es gilt z = 0,25 und (0,01)^0,25 ≈ 0,316. Wie viele Arten erwartet man auf 10 ha, auf ganze Zahlen gerundet?',
    25,
    'Arten',
    'S₂ = 80 · (10 : 1 000)^0,25 = 80 · 0,316 ≈ 25',
    'Das Flächenverhältnis wird mit dem Exponenten z potenziert und mit der Ausgangsartenzahl multipliziert.',
    'Die Art-Areal-Beziehung dient dazu, Verluste bei Flächenverkleinerung abzuschätzen. Der Exponent z liegt für Inseln häufig um 0,25.',
  ),
  bd.curve(
    'sammel~kurve',
    'Je mehr Individuen einer Lebensgemeinschaft gesammelt werden, desto mehr Arten werden entdeckt. Anfangs kommen schnell neue Arten hinzu, später fast keine mehr.',
    {
      question:
        'Zeichne die Zahl der gefundenen Arten in Abhängigkeit von der Zahl der gesammelten Individuen. In dieser Aufgabe leben insgesamt etwa 24 Arten im Gebiet, nach 60 Individuen sind etwa 15 davon gefunden.',
      xAxis: { min: 0, max: 300, step: 50, label: 'Gesammelte Individuen' },
      yAxis: { min: 0, max: 30, step: 5, label: 'Gefundene Arten' },
      target: { type: 'samples', points: samples(sammlung, 0, 300, 40) },
      tolerance: { abs: 3 },
      xTolerance: 0.1,
      features: [
        { type: 'passesThrough', x: 0, y: 0 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 300 },
      ],
      solution: 'Steiler Anstieg am Anfang, dann abflachend gegen etwa 24 Arten.',
      explanation: 'Häufige Arten werden früh gefunden, seltene erst bei großem Aufwand.',
    },
  ),
  bd.classify(
    'insel~classify',
    'Nach der Inselbiogeographie von MacArthur und Wilson bestimmen Immigration und Extinktion die Artenzahl einer Insel. Welche Wirkung hat der Faktor? Ordne zu.',
    ['Höhere Immigrationsrate', 'Niedrigere Immigrationsrate', 'Höhere Extinktionsrate', 'Niedrigere Extinktionsrate'],
    [
      ['Die Insel liegt nahe am Festland', 0],
      ['Zwischen Festland und Insel liegen Trittsteininseln', 0],
      ['Die Insel liegt weit vom Festland entfernt', 1],
      ['Eine starke Meeresströmung führt vom Festland weg', 1],
      ['Die Insel ist sehr klein, ihre Populationen sind klein', 2],
      ['Es gibt nur einen einzigen Lebensraumtyp', 2],
      ['Die Insel ist groß, ihre Populationen sind größer', 3],
      ['Die Insel bietet viele verschiedene Lebensräume', 3],
    ],
    'Die Wahrscheinlichkeit der Besiedlung hängt von der Entfernung zur Quelle ab. Die Wahrscheinlichkeit des Verschwindens einer Art hängt von Populationsgröße und Lebensraumangebot ab.',
    'Die Artenzahl stellt sich nach dem Modell dort ein, wo beide Raten gleich sind. Das Modell wurde an Mangroveninseln und an Inseln nach dem Ausbruch des Krakatau überprüft.',
  ),
  bd.match(
    'hypothesen~match',
    'Ordne den Hypothesen zum Zusammenhang von Artenvielfalt und Ökosystemfunktion ihre Aussage zu. Eine Aussage passt zu keiner Hypothese.',
    ['Versicherungshypothese', 'Redundanzhypothese', 'Nietenhypothese', 'Idiosynkratische Hypothese'],
    [
      'Arten mit verschiedenen Reaktionen auf Störungen stabilisieren die Funktion bei wechselnden Bedingungen',
      'Oberhalb einer geringen Artenzahl bringen weitere Arten kaum zusätzliche Funktion, weil sie ökologisch ähnlich sind',
      'Jede Art leistet einen Beitrag, jeder Verlust verringert die Funktion allmählich',
      'Die Wirkung hängt von den beteiligten Arten ab und lässt sich nicht aus der Artenzahl vorhersagen',
    ],
    'Die Funktion steigt mit jeder neuen Art um denselben Betrag und kann nie abnehmen',
    'Die Hypothesen unterscheiden sich in der erwarteten Form des Zusammenhangs. Experimente mit künstlichen Artengemeinschaften prüfen sie.',
    'In Grünlandversuchen steigt die Biomasse mit der Artenzahl meist an und sättigt dann. Das stützt einen Teil der Hypothesen, schließt aber andere nicht aus.',
  ),
  bd.mc(
    'tilman~mc',
    'In Grünlandversuchen wurden Parzellen mit einer unterschiedlichen Zahl von Pflanzenarten angelegt. Nach einer Dürre schwankte die Biomasse in artenreichen Parzellen weniger stark als in artenarmen. Welche Schlussfolgerung ist am besten begründet?',
    'Artenreiche Bestände fangen Störungen besser ab, weil ihre Arten unterschiedlich auf Trockenheit reagieren.',
    [
      'Artenarme Bestände sind unter allen Bedingungen produktiver und deshalb auch stabiler.',
      'Jede einzelne Art ist für die Biomasse gleich wichtig und nicht durch andere ersetzbar.',
      'Die Artenzahl hat keinen Einfluss, die Unterschiede entstehen allein durch Zufall im Versuch.',
    ],
    'Solche Versuche kontrollieren Bodenbedingungen und Artenzahl. So lässt sich der Einfluss der Vielfalt von anderen Einflüssen trennen.',
    'Der Befund passt zur Versicherungshypothese. Im Versuch wirken außerdem Zusammensetzung und Häufigkeit der Arten mit.',
  ),
  bd.classify(
    'alphabeta~classify',
    'Welche Diversitätsebene nach Whittaker wird beschrieben? Ordne zu.',
    ['α-Diversität', 'β-Diversität', 'γ-Diversität'],
    [
      ['Artenzahl auf einer Probefläche von 1 m²', 0],
      ['Artenzahl eines einzelnen Teichs', 0],
      ['Wie stark unterscheidet sich die Artenzusammensetzung von Nord- und Südhang?', 1],
      ['Ausmaß des Artenaustauschs entlang eines Höhengradienten', 1],
      ['Gesamtartenzahl aller Wiesen eines Bundeslandes', 2],
      ['Gesamtartenzahl eines Biosphärenreservats', 2],
    ],
    'Die Ebenen betrachten Vielfalt an einem Ort, zwischen Orten und in der gesamten Region. Sie sind verknüpft: Die Regionalvielfalt ergibt sich aus der Vielfalt an einem Ort und dem Austausch zwischen Orten.',
    'Mit den Ebenen lässt sich klären, wo ein Artenverlust ansetzt. Er kann einzelne Standorte verarmen lassen oder verschiedene Standorte einander angleichen.',
  ),
  bd.calc(
    'heterozygotie~calc',
    'Ein Gen hat in einer Population drei Allele mit den Häufigkeiten 0,5, 0,3 und 0,2. Die erwartete Heterozygotie ist H = 1 − Σ pᵢ². Wie groß ist H?',
    0.62,
    '',
    'Σ pᵢ² = 0,25 + 0,09 + 0,04 = 0,38; H = 1 − 0,38 = 0,62',
    'Zuerst werden die Quadrate der Allelhäufigkeiten addiert und dann von 1 abgezogen.',
    'Die genetische Vielfalt innerhalb einer Art ist die Grundlage für Anpassung. Die erwartete Heterozygotie ist ein Standardmaß dafür.',
  ),
  bd.cause(
    'artbegriff-grenzen~cause',
    'Wo stößt ein Artbegriff an Grenzen? Ordne dem Problem die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Arten, die sich ungeschlechtlich fortpflanzen, etwa viele Bakterien', 'Der biologische Artbegriff lässt sich nicht anwenden'],
      ['Fossile Organismen', 'Nur Merkmalsvergleiche sind möglich, Kreuzungsversuche nicht'],
      ['Eichenarten, die sich in Überlappungszonen kreuzen', 'Fortpflanzungsgrenzen sind durchlässig und die Artabgrenzung wird unscharf'],
    ],
    ['Alle Arten lassen sich zweifelsfrei durch ein einziges Merkmal unterscheiden'],
    'Jeder Artbegriff beruht auf bestimmten Kriterien. Wo diese nicht prüfbar sind oder sich überlagern, wird die Zuordnung unsicher.',
    'Deshalb werden in der Praxis mehrere Kriterien kombiniert. Dazu zählen Merkmale, Gensequenzen, Verbreitung und Fortpflanzungsverhalten.',
  ),
  bd.curve(
    'breitengrad~kurve',
    'Die Zahl der Arten nimmt von den Tropen zu den Polen deutlich ab. Dieses Muster gilt für viele Tier- und Pflanzengruppen.',
    {
      question:
        'Zeichne die relative Baumartenzahl in Abhängigkeit vom Breitengrad (0° = Äquator). In dieser Aufgabe beträgt sie am Äquator 100 % und nimmt zu höheren Breiten hin ab, bei 45° sind es etwa 37 %.',
      xAxis: { min: 0, max: 90, step: 15, label: 'Breitengrad in °' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Artenzahl in %' },
      target: { type: 'samples', points: samples(breitengrad, 0, 90, 36) },
      tolerance: { abs: 12 },
      xTolerance: 0.1,
      features: [
        { type: 'startsAt', y: 100, tol: 10 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 90 },
      ],
      solution: 'Abfallende Kurve von 100 % am Äquator auf nahezu 0 % an den Polen.',
      explanation: 'Der Gradient wird mit Energieangebot, Klimastabilität und Alter der Lebensräume in Verbindung gebracht.',
    },
  ),
  bd.curve(
    'idh~kurve',
    'Nach der Hypothese der mittleren Störung (Connell) ist die Artenzahl bei mittlerer Störungshäufigkeit am höchsten. Bei sehr seltenen Störungen verdrängen konkurrenzstarke Arten die anderen, bei sehr häufigen überleben nur wenige störungsangepasste Arten.',
    {
      question:
        'Zeichne die Artenzahl einer Lebensgemeinschaft in Abhängigkeit von der Häufigkeit von Störungen. In dieser Aufgabe liegt das Maximum von etwa 30 Arten bei mittlerer Häufigkeit (Wert 5), an beiden Enden sind es nur etwa 6 Arten.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Störungshäufigkeit (0-10)' },
      yAxis: { min: 0, max: 35, step: 5, label: 'Artenzahl' },
      target: { type: 'samples', points: samples(stoerung, 0, 10, 40) },
      tolerance: { abs: 5 },
      xTolerance: 0.1,
      features: [
        { type: 'maximum', x: 5, tol: 1.5 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve mit Maximum bei mittlerer Störungshäufigkeit.',
      explanation: 'Mittlere Störungen verhindern, dass einzelne Arten dominieren, und lassen zugleich Zeit zur Wiederbesiedlung.',
    },
  ),
  bd.cause(
    'gause~cause',
    'Welches Ergebnis zeigen die Mischkulturen der Pantoffeltierchen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Paramecium aurelia und P. caudatum in einer Kultur mit begrenzter Nahrung', 'P. caudatum stirbt aus, P. aurelia bleibt'],
      ['Paramecium caudatum und P. bursaria in einer Kultur mit begrenzter Nahrung', 'Beide Arten bestehen nebeneinander, weil sie verschiedene Nahrungsnischen nutzen'],
      ['Zwei Arten besetzen in einem Versuch dieselbe Nische vollständig', 'Langfristig bleibt nur eine Art übrig'],
    ],
    ['Beide Arten vermehren sich ohne gegenseitigen Einfluss unbegrenzt'],
    'Gause prüfte in den 1930er Jahren, wie sich Konkurrenz auf das Zusammenleben auswirkt. Entscheidend ist der Grad der Überlappung der Nischen.',
    'Das Ergebnis führte zum Konkurrenzausschlussprinzip. In der Natur wird es durch Nischendifferenzierung und Störungen abgeschwächt.',
  ),
  bd.text(
    'gause~text',
    'Wie heißt das Prinzip, nach dem zwei Arten mit vollständig übereinstimmender ökologischer Nische langfristig nicht nebeneinander bestehen?',
    ['Konkurrenzausschlussprinzip', 'Konkurrenzausschluss', 'Gause-Prinzip', 'Gausesches Prinzip', 'Konkurrenz-Ausschluss-Prinzip', 'Gausesches Konkurrenzausschlussprinzip'],
    'Konkurrenzausschlussprinzip',
    'Das Prinzip wird auch nach einem russischen Biologen benannt, der es an Einzellern prüfte. Es beschreibt den Ausgang starker Konkurrenz um dieselbe Ressource.',
    'Die Nischenüberlappung bestimmt, ob Arten zusammenleben können. Geringe Unterschiede in der Ressourcennutzung ermöglichen Koexistenz.',
  ),
  bd.sort(
    'sukzession~sort',
    'Ordne die Stadien einer Primärsukzession auf nacktem Fels, bis sich ein Wald entwickelt hat.',
    [
      'Flechten und Moose besiedeln den Fels',
      'Gräser und Kräuter wachsen im entstehenden Boden',
      'Sträucher breiten sich aus',
      'Pionierbäume wie Birke und Kiefer bilden einen lichten Wald',
      'Schattenverträgliche Bäume wie die Buche bilden den Schlusswald',
    ],
    'Die Pflanzen verändern jeweils die Bedingungen für die nächste Gesellschaft. So entsteht ein Boden mit Humus, Wasserspeicher und Nährstoffen.',
    'Die Artenzahl ist in mittleren Stadien häufig am höchsten. Im Schlusswald nimmt sie durch Konkurrenzausschluss oft wieder ab.',
  ),
  bd.cloze(
    'insel~cloze',
    'Ergänze die fehlenden Begriffe.',
    'Nach dem Gleichgewichtsmodell der Inselbiogeographie stellt sich die Artenzahl einer Insel dort ein, wo die ___ und die ___ gleich groß sind.',
    [['Immigrationsrate', 'Einwanderungsrate', 'Besiedlungsrate'], ['Extinktionsrate', 'Aussterberate']],
    'Der Gleichgewichtswert ist kein fester Satz von Arten. Die Artenzusammensetzung kann wechseln, während die Zahl etwa gleich bleibt.',
    'Das Modell stammt von MacArthur und Wilson aus den 1960er Jahren. Es wird bis heute für die Planung von Schutzgebieten diskutiert.',
  ),
)

// ═══ lb4 Artbildung und Selektion (neu gebaut) ═══════════════════════════════════

const ab = bank(NS, 'artb', 'Wikipedia: Artbildung', W + 'Artbildung')

const finkenVerteilung = (x: number): number => 100 * Math.exp(-(((x - 9.56) / 0.5) ** 2) / 2)
const hybridzone = (x: number): number => 1 / (1 + Math.exp(-(x - 50) / 6))

const ARTBILDUNG = gen(
  ab.classify(
    'reprod~classify',
    'Gehört der Isolationsmechanismus zu den präzygotischen oder den postzygotischen Barrieren? Ordne zu.',
    ['Präzygotisch (vor der Zygotenbildung)', 'Postzygotisch (nach der Zygotenbildung)'],
    [
      ['Unterschiedliche Balzgesänge verhindern die Paarung', 0],
      ['Zwei Pflanzenarten blühen zu verschiedenen Zeiten', 0],
      ['Spermien können die Eizelle der anderen Art nicht befruchten', 0],
      ['Der Hybridembryo stirbt früh in der Entwicklung', 1],
      ['Die Hybriden sind lebensfähig, aber steril, etwa das Maultier', 1],
      ['Die Nachkommen der Hybriden (F₂) haben stark verminderte Lebensfähigkeit', 1],
    ],
    'Der Zeitpunkt der Barriere im Lebenszyklus unterscheidet die Gruppen. Die einen verhindern die Bildung von Hybridzygoten, die anderen vermindern deren Erfolg.',
    'Postzygotische Barrieren sind für die beteiligten Tiere teurer, weil Energie in Nachkommen ohne Erfolg investiert wird. Deshalb kann Selektion präzygotische Barrieren verstärken.',
  ),
  ab.calc(
    'weizen~calc',
    'Emmer (Triticum turgidum) ist tetraploid mit 2n = 28 Chromosomen. Er kreuzte sich mit dem diploiden Ziegengras (Aegilops tauschii, 2n = 14). Der Hybrid verdoppelte danach spontan seinen Chromosomensatz. Wie viele Chromosomen (2n) hat der entstandene Saatweizen?',
    42,
    'Chromosomen',
    'Gameten: 14 + 7 = 21 im Hybrid, nach Verdopplung 42',
    'Zuerst werden die haploiden Chromosomenzahlen der Eltern addiert, danach wird der Satz verdoppelt.',
    'Die Verdopplung stellt paarige Chromosomen her und macht die Meiose wieder möglich. Das ist ein Weg zur Artbildung in einer einzigen Generation.',
  ),
  ab.calc(
    'finken~calc',
    'In einer Finkenpopulation beträgt die mittlere Schnabeltiefe 9,2 mm. Nach einer Dürre haben die überlebenden Eltern im Mittel 9,8 mm. Die Heritabilität der Schnabeltiefe beträgt in dieser Aufgabe h² = 0,6. Mit R = h² · S (S = Differenz zwischen überlebenden Eltern und Ausgangspopulation) erhält man die Veränderung der Nachkommen. Wie groß ist die mittlere Schnabeltiefe der Nachkommen in mm?',
    9.56,
    'mm',
    'S = 9,8 − 9,2 = 0,6 mm; R = 0,6 · 0,6 = 0,36 mm; 9,2 + 0,36 = 9,56 mm',
    'Zuerst wird das Selektionsdifferenzial bestimmt, dann die Selektionsantwort berechnet und zum Ausgangsmittel addiert.',
    'Die Gleichung verknüpft Selektionsstärke und Vererbung. Auf Galápagos wurden solche Verschiebungen nach Dürrejahren von Grants gemessen.',
  ),
  ab.curve(
    'finken~kurve',
    'Ein quantitatives Merkmal wie die Schnabeltiefe ist in einer Population etwa glockenförmig verteilt. Selektion verschiebt den Mittelwert.',
    {
      question:
        'Zeichne die Häufigkeitsverteilung der Schnabeltiefe in der Nachkommengeneration. In dieser Aufgabe beträgt der Mittelwert 9,56 mm bei einer Streuung von etwa 0,5 mm.',
      xAxis: { min: 8, max: 11, step: 0.5, label: 'Schnabeltiefe in mm' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Häufigkeit in %' },
      target: { type: 'samples', points: samples(finkenVerteilung, 8, 11, 40) },
      tolerance: { abs: 14 },
      xTolerance: 0.1,
      features: [
        { type: 'maximum', x: 9.56, tol: 0.4 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenkurve mit dem Maximum bei etwa 9,5 bis 9,6 mm.',
      explanation: 'Die Verteilung entspricht der Ausgangsverteilung, ist aber um die Selektionsantwort nach rechts verschoben.',
    },
  ),
  ab.cause(
    'sympatrisch~cause',
    'Die Apfelfruchtfliege Rhagoletis pomonella lebte ursprünglich am Weißdorn. Welche Folge hat jeder Befund für die Aufspaltung in Wirtsrassen? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Der in Nordamerika eingeführte Apfel wird als Wirt genutzt', 'Eine Fliegenrasse entwickelt sich am Apfel neben der Rasse am Weißdorn'],
      ['Paarung und Eiablage finden an der Wirtsfrucht statt', 'Die Tiere paaren sich überwiegend innerhalb ihrer Wirtsgruppe'],
      ['Äpfel reifen früher als Weißdornfrüchte', 'Die Aktivitätszeiten der Rassen sind verschoben, was die Trennung unterstützt'],
    ],
    ['Es sind innerhalb weniger Jahre zwei vollständig getrennte Arten entstanden'],
    'Ein Wechsel der Wirtspflanze ändert Paarungsplatz und Zeitpunkt der Entwicklung. Beides sorgt dafür, dass sich die Gruppen kaum noch vermischen.',
    'Das Beispiel gilt als Hinweis auf eine beginnende sympatrische Artbildung. Zwischen den Rassen findet noch ein geringer Genfluss statt.',
  ),
  ab.mc(
    'cichliden~mc',
    'Im Kratersee Apoyo (Nicaragua) leben zwei Arten von Buntbarschen der Gattung Amphilophus. Genetische Befunde zeigen, dass beide aus einer einzigen Gründerpopulation stammen, die aus dem benachbarten Nicaraguasee einwanderte. Innerhalb des Sees gibt es keine räumlichen Barrieren. Welche Artbildungsform erklärt die Entstehung der zweiten Art im See?',
    'Sympatrische Artbildung durch ökologische Differenzierung und Partnerwahl',
    [
      'Allopatrische Artbildung durch eine räumliche Barriere innerhalb des Sees',
      'Artbildung durch Polyploidisierung bei einem Teil der Gründerpopulation',
      'Artbildung durch plötzliches Verschwinden aller Tiere bis auf wenige Reste',
    ],
    'Kraterseen sind kleine, abgeschlossene Lebensräume. Das erleichtert die Prüfung, ob die Arten in einem See entstanden sind.',
    'Die beiden Formen unterscheiden sich in Körperform und Nutzung der Nahrung. Die Differenzierung geschah nach den Befunden in wenigen Tausend Jahren.',
  ),
  ab.curve(
    'hybridzone~kurve',
    'Zwischen zwei Populationen, die sich nur unvollständig vermischen, liegt eine Hybridzone. Die Häufigkeit eines Allels ändert sich entlang eines Transekts durch die Zone von einem Wert nahe 0 auf einen Wert nahe 1.',
    {
      question:
        'Zeichne die Häufigkeit des Allels für die Nebelkrähen-Färbung entlang eines 100 km langen Transekts von West nach Ost. In dieser Aufgabe steigt sie von nahezu 0 auf nahezu 1 und beträgt in der Mitte der Zone bei 50 km etwa 0,5.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Position am Transekt in km' },
      yAxis: { min: 0, max: 1, step: 0.2, label: 'Allelfrequenz' },
      target: { type: 'samples', points: samples(hybridzone, 0, 100, 40) },
      tolerance: { abs: 0.18 },
      xTolerance: 0.1,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100 },
        { type: 'passesThrough', x: 50, y: 0.5, tolX: 8, tolY: 0.15 },
      ],
      solution: 'S-förmiger Anstieg von nahezu 0 auf nahezu 1 mit steilster Stelle bei 50 km.',
      explanation: 'Die Steilheit der Kurve gibt die Breite der Hybridzone an. Eine schmale Zone zeigt, dass Hybriden benachteiligt sind.',
    },
  ),
  ab.classify(
    'haldane~classify',
    'Nach der Haldane-Regel ist bei Hybriden das heterogametische Geschlecht stärker betroffen (unfruchtbar oder nicht lebensfähig). Welches Geschlecht ist in den Beispielen stärker betroffen? Ordne zu.',
    ['Männchen stärker betroffen', 'Weibchen stärker betroffen'],
    [
      ['Hybride zwischen zwei Fruchtfliegenarten (XY-Männchen)', 0],
      ['Hybride zwischen zwei Säugetierarten (XY-Männchen)', 0],
      ['Hybride zwischen zwei Schmetterlingsarten (ZW-Weibchen)', 1],
      ['Hybride zwischen zwei Entenarten (ZW-Weibchen)', 1],
    ],
    'Das heterogametische Geschlecht besitzt zwei verschiedene Geschlechtschromosomen. Bei Säugetieren und Fliegen sind das die Männchen, bei Vögeln und Schmetterlingen die Weibchen.',
    'Die Regel gilt für viele, aber nicht für alle Tiergruppen. Zur Erklärung werden Wirkungen rezessiver Allele auf den Geschlechtschromosomen und weitere Mechanismen diskutiert.',
  ),
  ab.cause(
    'dobzhansky~cause',
    'Das Dobzhansky-Muller-Modell erklärt die Unverträglichkeit von Hybriden. Ordne jeder Stufe die Folge zu. Eine Folge bleibt übrig.',
    [
      ['In Population 1 entsteht ein Allel a, in Population 2 ein Allel b an einem anderen Genort', 'Jedes Allel ist im Erbgut der eigenen Population unschädlich'],
      ['Ein Hybrid trägt a und b gemeinsam', 'Die Genprodukte können unverträglich zusammenwirken'],
      ['Hybride sind steril oder wenig lebensfähig', 'Der Genfluss zwischen den Populationen wird verringert'],
    ],
    ['Jede neu entstandene Mutation schadet ihrem Träger sofort'],
    'Das Modell kommt ohne Zwischenstufen mit verringerter Fitness aus. Die Unverträglichkeit entsteht erst durch die Kombination getrennt entstandener Allele.',
    'Dadurch lässt sich erklären, wie reproduktive Isolation allmählich entsteht. Eine Selektion gegen die Hybridität selbst ist dafür nicht nötig.',
  ),
  ab.sort(
    'verstaerkung~sort',
    'Ordne den Ablauf der Verstärkung (Reinforcement) der reproduktiven Isolation.',
    [
      'Zwei getrennt entstandene Populationen treffen wieder aufeinander und kreuzen sich',
      'Die Hybriden haben eine geringere Fitness',
      'Tiere, die nur mit der eigenen Population paaren, haben mehr überlebensfähige Nachkommen',
      'Merkmale der Partnerwahl, etwa Balzsignale, werden unterschiedlicher',
      'Die präzygotische Isolation ist stärker als zuvor',
    ],
    'Selektion wirkt gegen die Paarung mit der anderen Population, solange deren Nachkommen benachteiligt sind. So wird aus einer teilweisen eine stärkere Isolation.',
    'Der Vorgang wird in Überlappungszonen von Arten beobachtet. Dort sind die Unterschiede in der Partnerwahl oft größer als weit entfernt von der Zone.',
  ),
  ab.cause(
    'sexuell~cause',
    'Wie erklärt das Modell der „davonlaufenden“ sexuellen Selektion (Fisher) die Entstehung auffälliger Merkmale? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Weibchen bevorzugen Männchen mit langem Schwanz', 'Söhne erben den langen Schwanz, Töchter erben die Vorliebe'],
      ['Vorliebe und Merkmal verstärken sich gegenseitig', 'Das Merkmal wird über viele Generationen immer stärker ausgeprägt'],
      ['Das Merkmal verursacht hohe Kosten durch Feinde und Energieverbrauch', 'Es stellt sich ein Gleichgewicht mit der natürlichen Selektion ein'],
    ],
    ['Das Merkmal verbessert die Überlebenschance seines Trägers in jedem Fall'],
    'Das Modell erklärt auffällige Merkmale ohne Nutzen für das Überleben. Entscheidend ist der Fortpflanzungserfolg der Träger.',
    'Unterschiedliche Vorlieben in getrennten Populationen können die Paarung zwischen ihnen verringern. So kann sexuelle Selektion zur Artbildung beitragen.',
  ),
  ab.calc(
    'viktoria~calc',
    'Im Viktoriasee sind in einigen Tausend Jahren mehrere hundert Buntbarscharten entstanden. Angenommen, aus einer Art entstehen durch aufeinanderfolgende Aufspaltungen jeweils doppelt so viele Arten. Wie viele Verdopplungsrunden sind mindestens nötig, um mindestens 500 Arten zu erreichen?',
    9,
    'Runden',
    '2⁸ = 256 < 500, 2⁹ = 512 ≥ 500, also 9 Runden',
    'Die Artenzahl nach n Runden ist 2 hoch n. Gesucht ist das kleinste n mit mindestens 500.',
    'Das Rechenmodell zeigt, wie schnell die Artenzahl bei wiederholter Aufspaltung wächst. In der Natur laufen die Aufspaltungen nicht gleichzeitig ab.',
  ),
  ab.text(
    'polyploid~text',
    'Wie heißt die Vervielfachung kompletter Chromosomensätze, die in einem Schritt zu reproduktiver Isolation führen kann?',
    ['Polyploidie', 'Polyploidisierung', 'Allopolyploidie', 'Autopolyploidie', 'Genomverdopplung'],
    'Polyploidie',
    'Die Veränderung wirkt auf der Ebene des Genoms. Sie betrifft alle Chromosomen gleichzeitig und nicht einzelne Gene.',
    'Sie kommt bei Pflanzen deutlich häufiger vor als bei Tieren. Viele Kulturpflanzen, etwa Weizen und Raps, sind polyploid.',
  ),
  ab.multi(
    'isolation~multi',
    'Welche Faktoren können zur Entstehung reproduktiver Isolation zwischen Populationen beitragen? Wähle alle zutreffenden aus.',
    [
      'Unterschiedliche Selektionsdrücke in getrennten Lebensräumen',
      'Zufällige Gendrift in kleinen Teilpopulationen',
      'Chromosomenumbauten wie Inversionen oder Translokationen',
    ],
    [
      'Erworbene Eigenschaften der Eltern werden ohne Veränderung des Erbguts weitergegeben',
      'Gleichmäßiger Genfluss zwischen allen Teilpopulationen',
      'Die bewusste Entscheidung der Tiere, sich zu trennen',
    ],
    'Isolation entsteht, wenn sich Populationen genetisch unabhängig voneinander verändern. Die Veränderungen häufen sich an, bis die Kreuzung nicht mehr gelingt.',
    'Meist wirken mehrere Faktoren zusammen. Welche überwiegen, muss für jedes Beispiel untersucht werden.',
  ),
  ab.calc(
    'maultier~calc',
    'Das Pferd hat 64 Chromosomen (2n = 64), der Esel 62 (2n = 62). Wie viele Chromosomen besitzen die Körperzellen eines Maultiers?',
    63,
    'Chromosomen',
    '64 : 2 + 62 : 2 = 32 + 31 = 63',
    'Je ein haploider Satz stammt von jedem Elternteil.',
    'Die ungerade Chromosomenzahl verhindert in der Meiose die Paarung der Chromosomen. Deshalb sind Maultiere in aller Regel unfruchtbar.',
  ),
  ab.cloze(
    'heritabilitaet',
    'Ergänze die fehlenden Begriffe.',
    'Der Anteil der Merkmalsvarianz, der auf genetische Unterschiede zurückgeht, heißt ___ (Symbol h²). Die Selektionsantwort ergibt sich als R = h² · ___.',
    [['Heritabilität'], ['S', 'Selektionsdifferenzial', 'Selektionsdifferential']],
    'Die Antwort auf Selektion ist nur so groß wie der erbliche Anteil der Unterschiede. Bei einem Wert von null ändert Selektion den Mittelwert der nächsten Generation nicht.',
    'Die Größe wird in Zucht und Evolutionsforschung genutzt. Sie gilt jeweils für eine bestimmte Population unter bestimmten Umweltbedingungen.',
  ),
)

// ═══ lb4 Erhalt der Biodiversität (neu gebaut) ════════════════════════════════════

const sc = bank(NS, 'schutz', 'Wikipedia: Naturschutz', W + 'Naturschutz')

const extinktion = (n: number): number => 100 * Math.exp(-n / 45)

const SCHUTZ = gen(
  sc.calc(
    'ne~calc',
    'Eine Population besteht aus 10 fortpflanzungsfähigen Männchen und 40 Weibchen. Die effektive Populationsgröße ist Nₑ = 4 · Nₘ · N_w : (Nₘ + N_w). Wie groß ist Nₑ?',
    32,
    'Tiere',
    '4 · 10 · 40 : (10 + 40) = 1 600 : 50 = 32',
    'Die Werte werden in die Formel eingesetzt.',
    'Die effektive Größe ist kleiner als die Zahl der Tiere, wenn das Geschlechterverhältnis ungleich ist. Sie bestimmt, wie schnell genetische Vielfalt verloren geht.',
  ),
  sc.calc(
    'heterozygotie~calc',
    'Pro Generation geht in einer Population mit der effektiven Größe Nₑ = 10 der Anteil 1 : (2 · Nₑ) der Heterozygotie verloren. Wie viel Prozent der ursprünglichen Heterozygotie sind nach 2 Generationen noch vorhanden?',
    90.25,
    '%',
    '(1 − 1/20)² = 0,95² = 0,9025 = 90,25 %',
    'Der verbleibende Anteil je Generation wird quadriert, weil zwei Generationen vergehen.',
    'Auch ein mäßig kleiner Bestand verliert Vielfalt Schritt für Schritt. Der Verlust summiert sich über viele Generationen.',
  ),
  sc.curve(
    'mvp~kurve',
    'Kleine Populationen sind durch Zufallsschwankungen, Inzucht und Umweltereignisse stärker gefährdet. Die Wahrscheinlichkeit, innerhalb von 100 Jahren auszusterben, sinkt mit der Populationsgröße.',
    {
      question:
        'Zeichne die Aussterbewahrscheinlichkeit innerhalb von 100 Jahren in Abhängigkeit von der Populationsgröße. In dieser Aufgabe beträgt sie bei 5 Tieren etwa 90 %, bei 45 Tieren etwa 37 % und bei 200 Tieren knapp 1 %.',
      xAxis: { min: 0, max: 200, step: 40, label: 'Populationsgröße (Tiere)' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Aussterberisiko in %' },
      target: { type: 'samples', points: samples(extinktion, 0, 200, 40) },
      tolerance: { abs: 11 },
      xTolerance: 0.1,
      features: [
        { type: 'startsAt', y: 100, tol: 12 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 200 },
      ],
      solution: 'Stark fallende Kurve von nahezu 100 % bei sehr kleinen Beständen auf fast 0 % bei 200 Tieren.',
      explanation: 'Unterhalb einer kritischen Größe steigt das Risiko steil an. Diese Größe ist die Grundlage der Bestimmung einer Mindestgröße.',
    },
  ),
  sc.calc(
    'levins~calc',
    'In einem Metapopulationsmodell nach Levins gilt für den Anteil besetzter Lebensraumflecken im Gleichgewicht p* = 1 − e : c (e = Aussterberate, c = Besiedlungsrate). Es gilt c = 0,5 und e = 0,2 je Jahr. Wie viel Prozent der Flecken sind im Gleichgewicht besetzt?',
    60,
    '%',
    'p* = 1 − 0,2 : 0,5 = 1 − 0,4 = 0,6 = 60 %',
    'Zuerst wird das Verhältnis von Aussterbe- und Besiedlungsrate gebildet und von 1 abgezogen.',
    'Das Modell zeigt, dass eine Art auch dann bestehen kann, wenn einzelne Teilpopulationen immer wieder erlöschen. Voraussetzung ist, dass die Besiedlungsrate die Aussterberate übertrifft.',
  ),
  sc.mc(
    'panther~mc',
    'Florida-Panther zeigten in den 1990er Jahren Herzfehler und Spermienanomalien. 1995 wurden acht Pumaweibchen aus Texas eingesetzt. Die Nachkommen überlebten deutlich besser. Welcher Mechanismus erklärt das am besten?',
    'Neue Allele verringerten die Homozygotie für schädliche rezessive Allele.',
    [
      'Die Texas-Pumas übertrugen erlernte Jagdtechniken auf ihre Nachkommen.',
      'Der Zuzug erhöhte die Mutationsrate der gesamten Population.',
      'Durch den Zuzug sank die Zahl der Tiere und damit die Konkurrenz um Nahrung.',
    ],
    'Sehr kleine, isolierte Populationen verlieren Allele und paaren sich häufig mit Verwandten. Dadurch treten schädliche rezessive Allele öfter homozygot auf.',
    'Die gezielte Zufuhr von Genen aus einer anderen Population heißt genetische Rettung. Sie ist mit Risiken wie dem Verlust lokaler Anpassungen verbunden.',
  ),
  sc.classify(
    'rotelist~classify',
    'Die IUCN ordnet Arten anhand von Kriterien einer Gefährdungskategorie zu (vereinfacht). Welche Kategorie passt zu den Angaben? Ordne zu.',
    ['CR: vom Aussterben bedroht', 'EN: stark gefährdet', 'VU: gefährdet'],
    [
      ['Bestandsrückgang um mehr als 80 % in drei Generationen', 0],
      ['Aussterben in der Natur mit mindestens 50 % Wahrscheinlichkeit in 10 Jahren', 0],
      ['Bestandsrückgang um mehr als 50 % in drei Generationen', 1],
      ['Aussterben mit mindestens 20 % Wahrscheinlichkeit in 20 Jahren', 1],
      ['Bestandsrückgang um mehr als 30 % in drei Generationen', 2],
      ['Aussterben mit mindestens 10 % Wahrscheinlichkeit in 100 Jahren', 2],
    ],
    'Die Kategorien beruhen auf Schwellenwerten für Rückgang und Aussterberisiko. Je höher der Rückgang und das Risiko, desto höher die Kategorie.',
    'Die Roten Listen sind Fachgutachten und keine Gesetze. Sie dienen als Grundlage für Schutzprogramme und Planungen.',
  ),
  sc.match(
    'recht~match',
    'Ordne den Regelungen ihren Inhalt zu. Ein Inhalt passt zu keiner Regelung.',
    ['Übereinkommen über die biologische Vielfalt (1992)', 'FFH-Richtlinie (1992)', 'Vogelschutz-Richtlinie (1979)', 'Washingtoner Artenschutzübereinkommen (CITES)'],
    [
      'Völkerrechtlicher Vertrag zu Erhalt, nachhaltiger Nutzung und gerechtem Vorteilsausgleich',
      'EU-Richtlinie zum Schutz von Lebensräumen und Arten, Grundlage des Netzes Natura 2000',
      'EU-Richtlinie zum Schutz wild lebender Vogelarten und ihrer Lebensräume',
      'Regelung des internationalen Handels mit gefährdeten Arten',
    ],
    'Gesetz über die Festlegung der Jagdzeiten in einem einzelnen Bundesland',
    'Die Regelungen wirken auf verschiedenen Ebenen von internationalen Verträgen bis zu EU-Recht. Gemeinsam bilden sie den Rahmen des Naturschutzes in Deutschland.',
    'Die Umsetzung erfolgt durch nationales Recht, etwa das Bundesnaturschutzgesetz. Die Vorschriften unterscheiden sich in Reichweite und Rechtsverbindlichkeit.',
  ),
  sc.cause(
    'massnahme~cause',
    'Welche Maßnahme passt zum Problem? Ordne zu. Eine Maßnahme bleibt übrig.',
    [
      ['Teilpopulationen sind durch Straßen voneinander getrennt', 'Wildbrücken und Biotopverbund stellen den Austausch von Tieren wieder her'],
      ['In einer Zoopopulation schwindet die genetische Vielfalt', 'Ein Zuchtbuch plant die Paarungen nach geringer Verwandtschaft'],
      ['Ein Lebensraum wird von einer eingeschleppten Art verdrängt', 'Die eingeschleppte Art wird zurückgedrängt und der Lebensraum zurückentwickelt'],
    ],
    ['Alle verbliebenen Tiere werden dauerhaft im Zoo gehalten und der Lebensraum wird aufgegeben'],
    'Schutzmaßnahmen setzen an den Ursachen des Rückgangs an. Dabei werden Lebensraum, Bestand und genetische Vielfalt gemeinsam betrachtet.',
    'Erhaltungsmaßnahmen außerhalb des Lebensraums (ex situ) ergänzen solche im Lebensraum (in situ). Sie ersetzen sie nicht.',
  ),
  sc.calc(
    'flaeche~calc',
    'Eine Art braucht für eine überlebensfähige Population mindestens 500 Tiere. Jedes Tier beansprucht ein Revier von 4 km². Wie viel Fläche in km² benötigt die Population mindestens (ohne Überlappung der Reviere)?',
    2000,
    'km²',
    '500 · 4 km² = 2 000 km²',
    'Die Zahl der Tiere wird mit der Reviergröße multipliziert.',
    'Der Flächenbedarf großer Raubtiere übersteigt oft die Größe einzelner Schutzgebiete. Deshalb sind Verbundsysteme wichtig.',
  ),
  sc.match(
    'schirmart~match',
    'Ordne den Begriffen aus dem Artenschutz ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Flaggschiffart', 'Schirmart', 'Schlüsselart', 'Zeigerart'],
    [
      'Beliebte Art, die Aufmerksamkeit und Spenden für den Naturschutz gewinnt',
      'Art mit großem Raumanspruch, deren Schutz zugleich viele andere Arten im selben Lebensraum schützt',
      'Art mit Wirkung auf das Ökosystem, die weit über ihre Häufigkeit hinausgeht',
      'Art, deren Vorkommen auf bestimmte Umweltbedingungen hinweist',
    ],
    'Art, die sich nur in menschlicher Obhut fortpflanzt',
    'Die Begriffe beschreiben unterschiedliche Rollen einer Art im Schutzprojekt. Eine Art kann mehrere Rollen zugleich haben.',
    'Die Begriffe stammen aus der Naturschutzpraxis. Sie helfen, begrenzte Mittel auf wirksame Schutzmaßnahmen zu lenken.',
  ),
  sc.calc(
    'randeffekt~calc',
    'Ein quadratischer Wald von 10 km × 10 km wird durch Straßen in vier Quadrate von 5 km × 5 km geteilt. An jedem Rand ist ein 0,5 km breiter Streifen vom Randeffekt betroffen (Kernfläche = Fläche ohne Randstreifen). Wie viel km² Kernfläche bleiben nach der Teilung insgesamt?',
    64,
    'km²',
    'Je Quadrat (5 − 1)² = 16 km²; 4 · 16 = 64 km²',
    'Von jeder Seite eines Quadrats werden 0,5 km abgezogen, also insgesamt 1 km je Richtung.',
    'Vor der Teilung betrug die Kernfläche 81 km². Fragmentierung verringert die Kernfläche stärker als die Gesamtfläche.',
  ),
  sc.classify(
    'gefahr~classify',
    'Welche Art von Gefährdung kleiner Populationen liegt vor? Ordne zu.',
    ['Genetische Gefahr', 'Demografische Zufallsschwankung', 'Umweltzufall'],
    [
      ['Inzuchtdepression durch Paarung von Verwandten', 0],
      ['Zufälliger Verlust von Allelen durch Drift', 0],
      ['In einem Jahr werden zufällig nur Männchen geboren', 1],
      ['Alle Weibchen einer kleinen Gruppe sterben zufällig vor der Fortpflanzung', 1],
      ['Ein Waldbrand zerstört den gesamten Lebensraum', 2],
      ['Ein strenger Winter lässt den Bestand einbrechen', 2],
    ],
    'Die Gefahren unterscheiden sich in ihrer Ursache. Die einen betreffen das Erbgut, die anderen Geburten und Todesfälle, die dritten das Umfeld.',
    'In sehr kleinen Populationen verstärken sich die Gefahren gegenseitig. Man spricht deshalb vom Aussterbewirbel.',
  ),
  sc.text(
    'nagoya~text',
    'Wie heißt das 2010 beschlossene Zusatzprotokoll zur Biodiversitätskonvention, das den Vorteilsausgleich bei der Nutzung genetischer Ressourcen regelt?',
    ['Nagoya-Protokoll', 'Nagoya Protokoll', 'Nagoya'],
    'Nagoya-Protokoll',
    'Das Protokoll trägt den Namen der japanischen Stadt, in der es verabschiedet wurde. Es soll verhindern, dass genetische Ressourcen ohne Beteiligung der Herkunftsländer genutzt werden.',
    'Es betrifft zum Beispiel Pflanzen, aus denen Arzneimittel entwickelt werden. Nutzer müssen den Zugang und die Aufteilung der Vorteile mit den Herkunftsländern vereinbaren.',
  ),
  sc.calc(
    'gruender~calc',
    'Eine Zuchtpopulation geht auf n Gründertiere zurück. Im Mittel bleibt der Anteil 1 − 1 : (2n) der genetischen Vielfalt erhalten. Wie viel Prozent sind es bei 25 Gründertieren?',
    98,
    '%',
    '1 − 1 : 50 = 0,98 = 98 %',
    'Der Verlust 1 : (2n) wird von 1 abgezogen.',
    'Mit mehr Gründertieren bleibt mehr Vielfalt erhalten. Der Zugewinn nimmt jedoch mit jedem weiteren Tier ab.',
  ),
  sc.cloze(
    'fragmentierung',
    'Ergänze die fehlenden Begriffe.',
    'Die ___ von Lebensräumen verringert den Austausch von Tieren zwischen Teilpopulationen. Ein ___ kann den Austausch wiederherstellen.',
    [['Fragmentierung', 'Zerschneidung', 'Isolierung'], ['Biotopverbund', 'Verbund', 'Korridor']],
    'Getrennte Teilpopulationen verlieren genetische Vielfalt schneller als verbundene. Zugleich können erloschene Teilpopulationen nicht mehr neu besiedelt werden.',
    'Verbundelemente sind Hecken, Gewässerufer und Grünbrücken. Ihre Wirksamkeit hängt davon ab, ob die betroffenen Arten sie nutzen.',
  ),
  sc.multi(
    'genetik~multi',
    'Welche Maßnahmen können die genetische Verarmung kleiner Restpopulationen verringern? Wähle alle zutreffenden aus.',
    [
      'Austausch von Tieren zwischen getrennten Teilpopulationen',
      'Wiederherstellung von Verbundflächen zwischen Lebensräumen',
      'Planung der Paarungen in der Erhaltungszucht nach geringer Verwandtschaft',
    ],
    [
      'Gezielte Verpaarung naher Verwandter, damit Anpassungen erhalten bleiben',
      'Absichtliche Verkleinerung der Population auf wenige Tiere',
      'Strikte Trennung aller Teilpopulationen voneinander',
    ],
    'Genetische Verarmung entsteht durch Drift und Inzucht in kleinen, isolierten Beständen. Maßnahmen müssen Größe und Austausch der Populationen erhöhen.',
    'Gleichzeitig muss geprüft werden, ob zugeführte Tiere an die örtlichen Bedingungen angepasst sind. Sonst droht ein Verlust lokaler Anpassungen.',
  ),
)

// ═══ lb4 Gendrift, Migration und Radiation (neu gebaut) ═════════════════════════

const gd = bank(NS, 'drift', 'Wikipedia: Genetische Drift', W + 'Genetische_Drift')

const heteroVerlust = (t: number): number => 0.5 * 0.975 ** t
const fixLinie = (p: number): number => p

const GENDRIFT = gen(
  gd.calc(
    'fixation~calc',
    'Ein selektiv neutrales Allel hat in einer Population die Häufigkeit 0,2. Die Wahrscheinlichkeit, dass es irgendwann in der Population fixiert wird, entspricht seiner Anfangshäufigkeit. Wie groß ist sie in Prozent?',
    20,
    '%',
    '0,2 = 20 %',
    'Für neutrale Allele entspricht die Fixierungswahrscheinlichkeit der Anfangshäufigkeit.',
    'Bei neutralen Allelen ist das Schicksal vom Zufall bestimmt. Die Häufigkeit gibt nur die Wahrscheinlichkeit an, nicht den Ausgang.',
  ),
  gd.curve(
    'fixation~kurve',
    'Bei Gendrift entscheidet der Zufall, welches Allel sich durchsetzt. Je häufiger ein neutrales Allel am Anfang ist, desto wahrscheinlicher wird es fixiert.',
    {
      question:
        'Zeichne die Wahrscheinlichkeit der Fixierung eines neutralen Allels in Abhängigkeit von seiner Anfangshäufigkeit (zwischen 0 und 1). In dieser Aufgabe entspricht sie bei jedem Wert genau der Anfangshäufigkeit.',
      xAxis: { min: 0, max: 1, step: 0.2, label: 'Anfangshäufigkeit des Allels' },
      yAxis: { min: 0, max: 1, step: 0.2, label: 'Fixierungswahrscheinlichkeit' },
      target: { type: 'samples', points: samples(fixLinie, 0, 1, 20) },
      tolerance: { abs: 0.12 },
      xTolerance: 0.1,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 1 },
        { type: 'passesThrough', x: 0.5, y: 0.5, tolX: 0.1, tolY: 0.12 },
      ],
      solution: 'Eine Gerade durch (0|0) und (1|1) mit der Steigung 1.',
      explanation: 'Jede Kopie des Gens hat dieselbe Chance, Vorfahre aller künftigen Kopien zu werden.',
    },
  ),
  gd.calc(
    'harmonisch~calc',
    'Die Populationsgröße einer Art beträgt über drei Generationen 1 000, 10 und 1 000 Tiere. Die effektive Größe ist das harmonische Mittel Nₑ = 3 : (1/N₁ + 1/N₂ + 1/N₃). Wie groß ist Nₑ, auf eine Dezimalstelle gerundet?',
    29.4,
    'Tiere',
    '1/1000 + 1/10 + 1/1000 = 0,102; 3 : 0,102 ≈ 29,4',
    'Die Kehrwerte werden addiert und die Anzahl der Generationen durch die Summe geteilt.',
    'Das harmonische Mittel wird von den kleinsten Werten bestimmt. Ein kurzer Flaschenhals hat deshalb lang anhaltende Folgen.',
  ),
  gd.calc(
    'streuung~calc',
    'Durch Gendrift schwankt die Allelhäufigkeit p von Generation zu Generation. Die Varianz der Änderung beträgt p · (1 − p) : (2N). Es gilt p = 0,5 und N = 50. Wie groß ist die Standardabweichung der Änderung?',
    0.05,
    '',
    'Varianz = 0,25 : 100 = 0,0025; Standardabweichung = √0,0025 = 0,05',
    'Zuerst wird die Varianz berechnet, dann die Wurzel gezogen.',
    'Die Schwankung ist in kleinen Populationen größer. Deshalb driften kleine Populationen schneller auseinander.',
  ),
  gd.calc(
    'genfluss~calc',
    'Ein Teil m = 0,1 einer Population besteht jede Generation aus Zuwanderern. Das Allel hat in der Population die Häufigkeit p = 0,2, bei den Zuwanderern pₘ = 0,8. Die neue Häufigkeit ist p′ = p + m · (pₘ − p). Wie groß ist p′?',
    0.26,
    '',
    'p′ = 0,2 + 0,1 · (0,8 − 0,2) = 0,2 + 0,06 = 0,26',
    'Die Differenz der Häufigkeiten wird mit der Zuwanderungsrate gewichtet.',
    'Genfluss gleicht Populationen einander an. Schon geringe Wanderungsraten verhindern, dass Populationen genetisch stark auseinanderdriften.',
  ),
  gd.classify(
    'kraefte~classify',
    'Welche Wirkung hat der Vorgang auf die Vielfalt? Ordne zu.',
    ['Erhöht die Vielfalt innerhalb einer Population', 'Verringert die Vielfalt innerhalb einer Population', 'Vergrößert Unterschiede zwischen Populationen', 'Verringert Unterschiede zwischen Populationen'],
    [
      ['Mutation schafft ein neues Allel', 0],
      ['Zufälliger Verlust von Allelen in einer kleinen Population', 1],
      ['Stabilisierende Selektion entfernt Extremformen', 1],
      ['Verschiedene Populationen verlieren zufällig verschiedene Allele', 2],
      ['Unterschiedliche Selektion in verschiedenen Lebensräumen', 2],
      ['Regelmäßiger Austausch von Individuen gleicht Allelhäufigkeiten an', 3],
    ],
    'Man unterscheidet, ob die Vielfalt innerhalb einer Population oder der Unterschied zwischen Populationen betrachtet wird. Dieselbe Kraft kann beides verschieden beeinflussen.',
    'Die Gleichgewichte der Kräfte bestimmen die genetische Struktur einer Art im Raum. Sie werden mit Kennzahlen wie dem Fixierungsindex beschrieben.',
  ),
  gd.cause(
    'gepard~cause',
    'Geparden haben nach einem Flaschenhals nur geringe genetische Variabilität. Welche Befunde werden damit in Verbindung gebracht? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Sehr geringe genetische Unterschiede zwischen nicht verwandten Tieren', 'Hauttransplantate zwischen Tieren werden teils ohne starke Abstoßung angenommen'],
      ['Geringe Vielfalt der Immungene', 'Die Population ist gegenüber neuen Krankheitserregern anfälliger'],
      ['Eng verwandte Elterntiere in kleinen Beständen', 'Spermienfehlbildungen treten häufiger auf'],
    ],
    ['Alle Geparden sind gegen alle Krankheitserreger immun'],
    'Ein Flaschenhals verringert die Zahl der Allele auf einen Schlag. Die Variabilität steigt danach nur langsam durch Mutationen wieder an.',
    'Die Befunde stammen aus Untersuchungen an Wildtieren und Zoopopulationen. Ihre Deutung ist teilweise noch Gegenstand der Forschung.',
  ),
  gd.mc(
    'schlange~mc',
    'Auf Inseln im Eriesee sind Nordamerikanische Wasserschlangen überwiegend ungebändert und auf Kalkfelsen besser getarnt, auf dem Festland sind die meisten gebändert. Immer wieder gelangen gebänderte Schlangen auf die Inseln. Wie wirkt der Genfluss hier?',
    'Er bringt Allele ein, gegen die auf den Inseln selektiert wird, und bremst die Anpassung.',
    [
      'Er fördert die Anpassung, weil gebänderte Tiere auf den Inseln besser getarnt sind.',
      'Er hat keine Wirkung, weil Allelhäufigkeiten nur durch Mutation steigen.',
      'Er führt zur vollständigen Fixierung der Bänderung auf allen Inseln des Sees.',
    ],
    'Genfluss und Selektion wirken hier gegeneinander. Der Ausgang hängt davon ab, wie stark jeder der beiden Faktoren ist.',
    'Das Beispiel zeigt, dass Genfluss Anpassung an Orte begrenzen kann. Es ist ein Standardbeispiel für das Gleichgewicht aus Selektion und Migration.',
  ),
  gd.match(
    'radiation~match',
    'Ordne den Beispielen für adaptive Radiation die passende Beschreibung zu. Eine Beschreibung passt zu keinem Beispiel.',
    ['Darwinfinken (Galápagos)', 'Buntbarsche im Viktoriasee', 'Hawaiianische Silberschwertgewächse', 'Beuteltiere Australiens'],
    [
      'Aus einer Ahnart entstanden Arten mit unterschiedlichen Schnäbeln für verschiedene Nahrung',
      'In wenigen Zehntausend Jahren entstanden mehrere hundert Arten mit unterschiedlicher Ernährungsweise',
      'Aus einer eingewanderten Ahnart gingen Formen von Rosettenpflanzen bis zu Sträuchern und Bäumen hervor',
      'Nach der Isolation spalteten sich Formen mit grabender, gleitender und laufender Lebensweise auf',
    ],
    'Aus einer Art entstand durch Verdopplung des Chromosomensatzes sofort eine neue Art',
    'Adaptive Radiationen treten auf, wenn Nischen frei sind. Das ist etwa auf Inselgruppen oder nach einem Massenaussterben der Fall.',
    'Die Formen unterscheiden sich in Merkmalen, die mit der Nutzung der Umwelt zusammenhängen. Das zeigt die Besetzung unterschiedlicher ökologischer Nischen.',
  ),
  gd.curve(
    'heterozygotie~kurve',
    'In einer kleinen, geschlossenen Population geht durch Gendrift in jeder Generation ein Teil der Heterozygotie verloren. Der Verlust beträgt 1 : (2N) je Generation.',
    {
      question:
        'Zeichne die erwartete Heterozygotie einer Population mit N = 20 Tieren über 40 Generationen. In dieser Aufgabe beträgt sie am Anfang 0,5 und sinkt je Generation um 2,5 % ihres Wertes (nach 40 Generationen etwa 0,18).',
      xAxis: { min: 0, max: 40, step: 10, label: 'Generation' },
      yAxis: { min: 0, max: 0.6, step: 0.1, label: 'Erwartete Heterozygotie' },
      target: { type: 'samples', points: samples(heteroVerlust, 0, 40, 40) },
      tolerance: { abs: 0.07 },
      xTolerance: 0.1,
      features: [
        { type: 'startsAt', y: 0.5, tol: 0.07 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 40 },
      ],
      solution: 'Gleichmäßig fallende, leicht gekrümmte Kurve von 0,5 auf etwa 0,18.',
      explanation: 'Der Verlust je Generation bezieht sich auf den jeweils vorhandenen Rest und nimmt deshalb absolut ab.',
    },
  ),
  gd.sort(
    'radiation~sort',
    'Ordne den Ablauf einer adaptiven Radiation auf einer Vulkaninsel.',
    [
      'Eine Ahnart erreicht die unbesiedelte Insel',
      'Viele ökologische Nischen sind frei und Konkurrenz ist gering',
      'Teilpopulationen nutzen unterschiedliche Ressourcen und werden unterschiedlich selektiert',
      'Zwischen den Teilpopulationen bildet sich reproduktive Isolation',
      'Die neuen Arten teilen die Nischen untereinander auf (Einnischung)',
    ],
    'Die Radiation geht von wenigen Gründertieren aus und verläuft über die Besetzung freier Nischen. Dabei wirken Selektion, Drift und Isolation zusammen.',
    'Wo kaum Konkurrenz besteht, setzt sich jede Variante durch, die eine neue Ressource erschließt. Deshalb ist die Artenbildung nach einer Besiedlung zunächst besonders schnell.',
  ),
  gd.text(
    'radiation~text',
    'Wie nennt man die rasche Aufspaltung einer Ahnart in viele Arten, die verschiedene ökologische Nischen besetzen?',
    ['adaptive Radiation', 'Adaptive Radiation', 'adaptive Radiationen', 'Radiation'],
    'adaptive Radiation',
    'Der Begriff verbindet den Gedanken an Anpassung mit dem der strahlenförmigen Ausbreitung. Er beschreibt ein Muster der Stammesgeschichte und keinen einzelnen Mechanismus.',
    'Als Beispiele gelten die Darwinfinken und die Buntbarsche ostafrikanischer Seen. Beide besiedelten Lebensräume mit zunächst wenig Konkurrenz.',
  ),
  gd.multi(
    'drift~multi',
    'Welche Aussagen zur Gendrift treffen zu? Wähle alle zutreffenden aus.',
    [
      'Ihre Wirkung ist in kleinen Populationen stärker als in großen.',
      'Sie verändert Allelhäufigkeiten zufällig, unabhängig von der Fitness der Träger.',
      'Sie kann zum Verlust oder zur Fixierung eines Allels führen.',
    ],
    [
      'Sie führt in großen Populationen rasch zur Fixierung vorteilhafter Allele.',
      'Sie erzeugt neue Allele im Erbgut der Population.',
      'Ihr Ausmaß hängt vom Selektionskoeffizienten des Allels ab.',
    ],
    'Gendrift ist ein Stichprobeneffekt bei der Weitergabe der Gene an die nächste Generation. Je kleiner die Stichprobe, desto größer die Zufallsschwankung.',
    'Neue Allele entstehen nur durch Mutation. Gendrift wirkt auf bereits vorhandene Varianten.',
  ),
  gd.calc(
    'fixzeit~calc',
    'Ein neutrales Allel, das durch Drift fixiert wird, braucht im Mittel etwa 4 · Nₑ Generationen. Die Population hat Nₑ = 250, eine Generation dauert 5 Jahre. Wie viele Jahre dauert die Fixierung im Mittel?',
    5000,
    'Jahre',
    '4 · 250 = 1 000 Generationen; 1 000 · 5 Jahre = 5 000 Jahre',
    'Zuerst wird die Zahl der Generationen bestimmt, danach mit der Generationsdauer multipliziert.',
    'Die Zeitspanne wächst mit der Populationsgröße. In sehr großen Populationen dauert die Fixierung durch Zufall sehr lange.',
  ),
  gd.cloze(
    'genfluss',
    'Ergänze die fehlenden Begriffe.',
    'Gelangen Individuen mit anderen Allelen in eine Population, nennt man das ___ oder ___. Dabei werden die Allelhäufigkeiten der beteiligten Populationen einander angeglichen.',
    [['Genfluss', 'Migration'], ['Migration', 'Genfluss', 'Zuwanderung']],
    'Der Vorgang betrifft die Häufigkeiten, nicht die Art der Allele. Neue Allele für die Gesamtart entstehen dadurch nicht.',
    'Genfluss wirkt der Aufspaltung von Populationen entgegen. Die Wirkung ist umso größer, je mehr Tiere wandern.',
  ),
  gd.classify(
    'ursache~classify',
    'Spricht die Beobachtung eher für Selektion oder für Gendrift? Ordne zu.',
    ['Spricht für Selektion', 'Spricht für Gendrift'],
    [
      ['Ein Resistenzallel steigt in vielen unabhängigen Teilpopulationen unter Pestizideinsatz an', 0],
      ['Die dunkle Form wird in einer verschmutzten Umgebung häufig', 0],
      ['Dasselbe Allel steigt in vielen unabhängigen Populationen in dieselbe Richtung', 0],
      ['Zwei isolierte kleine Populationen fixieren unterschiedliche Allele eines neutralen Markers', 1],
      ['Ein seltenes Allel geht nach einer Katastrophe verloren, weil die Überlebenden es zufällig nicht tragen', 1],
      ['Die Häufigkeit eines Allels schwankt in einer kleinen Population richtungslos', 1],
    ],
    'Selektion erzeugt gerichtete, wiederholbare Veränderungen in Abhängigkeit von der Umwelt. Gendrift erzeugt richtungslose Veränderungen, die sich zwischen Populationen unterscheiden.',
    'In der Praxis wirken beide Kräfte zugleich. Statistische Tests prüfen, ob die beobachtete Änderung durch Zufall allein erklärt werden kann.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK12_NEU_ERG_C2_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb4-biodiversitaet__neu': BIODIVERSITAET,
  'bi-lk12-lb4-artbildung': ARTBILDUNG,
  'bi-lk12-lb4-schutz': SCHUTZ,
  'bi-lk12-lb4-gendrift': GENDRIFT,
}
