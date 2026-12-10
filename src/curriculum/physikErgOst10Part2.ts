/**
 * Physik-Ergaenzungspool, Gruppe Ost10, Teil 2 (Themen 4 bis 6, Niveau Oberstufe / Gym ST Jg. 10):
 *   - ph-erg-ost10-stefan-boltzmann-erde
 *   - ph-erg-ost10-klimaschutz-ozeane
 *   - ph-erg-ost10-kern-nukleonen-isotope
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:ost10:<slug>:<fakt>`.
 * Stoffwerte und Beispielzahlen (Solarkonstante, Albedo, Waermekapazitaet, Emissionsbudget) sind in den Aufgaben
 * als gegeben angegeben und dienen nur zum Rechnen.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, bar, ce, click, cloze, eqs, mc, ms, pm, slots, srt, val, withScenarioGroups } from './physikErgOst10Kit'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ─── ph-erg-ost10-stefan-boltzmann-erde ────────────────────────────────────────

const sb = K('stefan')

const stefan: Topic['generate'] = mixedVariants(
  mc({
    key: sb('t4-verdopplung'),
    q: 'Ein Körper strahlt wie ein Schwarzer Körper. Seine absolute Temperatur wird verdoppelt. Wie ändert sich die abgestrahlte Leistung?',
    right: 'Sie wird 16-mal so groß.',
    wrong: ['Sie wird doppelt so groß.', 'Sie wird 4-mal so groß.', 'Sie wird 8-mal so groß.'],
    why: 'Nach dem Stefan-Boltzmann-Gesetz gilt P = σ · A · T⁴. Bei doppelter Temperatur wächst P um den Faktor 2⁴ = 16.',
    fw: 'Die Strahlungsleistung wächst mit der vierten Potenz der absoluten Temperatur. Schon kleine Temperaturerhöhungen führen deshalb zu deutlich mehr Abstrahlung.',
  }),
  ms({
    key: sb('aussagen'),
    q: 'Welche Aussagen zum Stefan-Boltzmann-Gesetz P = σ · A · T⁴ sind richtig?',
    right: [
      'Die Temperatur T muss in Kelvin eingesetzt werden.',
      'Bei gleicher Temperatur strahlt eine doppelt so große Fläche doppelt so viel Leistung ab.',
      'Die Konstante σ beträgt etwa 5,67 · 10⁻⁸ W/(m²·K⁴).',
    ],
    wrong: [
      'Die Leistung ist proportional zur Temperatur in °C.',
      'Die abgestrahlte Leistung hängt nicht von der Temperatur ab.',
      'Das Gesetz gilt nur für Körper, die heißer als 1 000 °C sind.',
    ],
    why: 'In das Gesetz geht die absolute Temperatur in Kelvin ein, weil die Strahlung von der Wärmebewegung der Teilchen herrührt. P wächst proportional zu A. Der Wert von σ ist etwa 5,67 · 10⁻⁸ W/(m²·K⁴). Jeder Körper oberhalb von 0 K strahlt, auch bei Raumtemperatur.',
    fw: 'Das Gesetz beschreibt die Gesamtstrahlung eines idealen Schwarzen Körpers. Reale Körper strahlen etwas weniger ab, das berücksichtigt man mit dem Emissionsgrad.',
  }),
  cloze({
    key: sb('luecke-formel'),
    q: 'Ergänze die Aussage zum Stefan-Boltzmann-Gesetz.',
    segments: [
      'Die abgestrahlte Leistung P = σ · A · T⁴ ist proportional zur ',
      ' Potenz der Temperatur. Dabei muss T in der Einheit ',
      ' angegeben werden.',
    ],
    accepted: [['vierten', '4.'], ['Kelvin', 'K']],
    solution: 'vierten; Kelvin',
    why: 'Die Temperatur steht mit dem Exponenten 4 in der Formel. Außerdem muss sie als absolute Temperatur in Kelvin eingesetzt werden: T = θ + 273 K.',
    fw: 'Die Umrechnung ist T in K = θ in °C + 273,15. Der Nullpunkt der Kelvin-Skala ist der absolute Nullpunkt.',
  }),
  val({
    key: sb('faktor-81'),
    q: 'Die absolute Temperatur eines Schwarzen Körpers steigt von 200 K auf 600 K. Um welchen Faktor nimmt die abgestrahlte Leistung zu?',
    value: 81,
    unit: '',
    kind: 'integer',
    why: 'Die Temperatur wird verdreifacht (600 K : 200 K = 3). Wegen P ~ T⁴ steigt die Leistung um den Faktor 3⁴ = 81.',
    fw: 'Bei Vervielfachung der Temperatur um den Faktor k wächst die Strahlungsleistung um k⁴. Das erklärt, warum heiße Körper so viel stärker strahlen.',
  }),
  val({
    key: sb('leistung-flaeche'),
    q: 'Ein Schwarzer Körper hat die Temperatur 1 000 K. Berechne seine abgestrahlte Leistung je Quadratmeter mit P : A = σ · T⁴ und σ = 5,67 · 10⁻⁸ W/(m²·K⁴) (gegeben). Gib das Ergebnis in kW/m² an.',
    value: 56.7,
    unit: 'kW/m²',
    kind: 'decimal',
    why: 'T⁴ = (1 000 K)⁴ = 10¹² K⁴. P : A = 5,67 · 10⁻⁸ · 10¹² W/m² = 56 700 W/m² = 56,7 kW/m².',
    fw: 'Die Strahlungsleistung je Fläche ist die spezifische Ausstrahlung. Bei 1 000 K, also etwa der Temperatur einer glühenden Herdplatte, liegt sie bei knapp 57 kW/m².',
    eps: 0.05,
  }),
  val({
    key: sb('einstrahlung-mittel'),
    q: 'Die Solarkonstante beträgt 1 360 W/m² (gegeben): So viel Strahlungsleistung trifft senkrecht auf eine Fläche am Rand der Atmosphäre. Die Erde fängt die Strahlung auf ihrer Kreisfläche πR² ein, verteilt sich aber auf die Kugeloberfläche 4πR². Wie groß ist die mittlere Einstrahlung je Quadratmeter Erdoberfläche?',
    value: 340,
    unit: 'W/m²',
    kind: 'integer',
    why: 'Fangfläche : Oberfläche = πR² : 4πR² = 1 : 4. Die mittlere Einstrahlung ist also 1 360 W/m² : 4 = 340 W/m².',
    fw: 'Auf der ganzen Erde wechseln Tag und Nacht, und die Sonne steht schräg oder gar nicht über dem Ort. Der Faktor 1 : 4 gibt den Mittelwert über Zeit und Fläche an.',
  }),
  val({
    key: sb('absorbiert-albedo'),
    q: 'Die Erde bekommt im Mittel 340 W/m² Einstrahlung. Ihre Albedo beträgt 0,30: 30 % der Einstrahlung werden zurück in den Weltraum reflektiert (gegeben). Wie viel Leistung je Quadratmeter wird im Mittel absorbiert?',
    value: 238,
    unit: 'W/m²',
    kind: 'integer',
    why: 'Absorbiert werden 100 % − 30 % = 70 % der Einstrahlung: 0,70 · 340 W/m² = 238 W/m². Reflektiert werden 0,30 · 340 W/m² = 102 W/m².',
    fw: 'Die Albedo ist der Anteil des einfallenden Lichts, der reflektiert wird. Nur der nicht reflektierte Teil kann die Erde erwärmen.',
  }),
  val({
    key: sb('gleichgewichtstemperatur'),
    q: 'Im Strahlungsgleichgewicht strahlt die Erde im Mittel genauso viel ab, wie sie absorbiert: σ · T⁴ = 238 W/m². Berechne T mit σ = 5,67 · 10⁻⁸ W/(m²·K⁴) (gegeben) in Kelvin, gerundet auf eine ganze Zahl. Die Treibhauswirkung der Atmosphäre ist hier nicht berücksichtigt.',
    value: 255,
    unit: 'K',
    kind: 'integer',
    eps: 1,
    why: 'T⁴ = 238 : (5,67 · 10⁻⁸) K⁴ ≈ 4,20 · 10⁹ K⁴. Die vierte Wurzel ergibt T ≈ 254,5 K, gerundet etwa 255 K. Das sind rund −18 °C.',
    fw: 'Ohne Treibhauseffekt läge die mittlere Temperatur der Erde bei etwa −18 °C. Tatsächlich beträgt sie etwa +15 °C, also rund 33 K mehr.',
  }),
  mc({
    key: sb('kugel-kreis'),
    q: 'Warum teilt man die Solarkonstante bei der mittleren Einstrahlung der Erde durch 4?',
    right: 'Die Erde fängt die Strahlung mit ihrer Kreisfläche ein, verteilt sie aber auf die vierfach größere Kugeloberfläche.',
    wrong: [
      'Weil nur ein Viertel der Sonnenstrahlung die Atmosphäre durchdringt.',
      'Weil die Erde nur ein Viertel des Jahres von der Sonne beschienen wird.',
      'Weil die Sonne nur mit einem Viertel ihrer Leistung strahlt.',
    ],
    why: 'Der Querschnitt der Erde ist die Kreisfläche πR². Die Oberfläche der Kugel beträgt 4πR². Dieselbe Leistung verteilt sich auf viermal so viel Fläche, die mittlere Einstrahlung ist also ein Viertel der Solarkonstante.',
    fw: 'Die Albedo und die Absorption in der Atmosphäre kommen in einem zweiten Schritt hinzu. Der Faktor 1 : 4 folgt allein aus der Geometrie.',
  }),
  mc({
    key: sb('treibhaus-qualitativ'),
    q: 'Die berechnete Gleichgewichtstemperatur ohne Atmosphäre ist etwa 255 K, die tatsächliche Mitteltemperatur etwa 288 K. Wie erklärt man den Unterschied von etwa 33 K?',
    right: 'Treibhausgase lassen das Sonnenlicht durch, halten aber einen Teil der Wärmestrahlung der Erde zurück und strahlen sie zur Oberfläche zurück.',
    wrong: [
      'Die Erde erzeugt im Inneren so viel Wärme, dass die Oberfläche deutlich wärmer wird.',
      'Die Atmosphäre verstärkt die Sonnenstrahlung wie ein Brennglas.',
      'Die Messwerte sind ungenau, der Unterschied ist nur ein Rechenfehler.',
    ],
    why: 'Sonnenlicht (kurzwellig) gelangt weitgehend zur Oberfläche. Die Erde strahlt Wärmestrahlung (infrarot) ab, die Gase wie Wasserdampf und CO₂ teilweise absorbieren und wieder in alle Richtungen aussenden. Dadurch wird die Oberfläche zusätzlich erwärmt.',
    fw: 'Der natürliche Treibhauseffekt macht die Erde bewohnbar. Besorgniserregend ist die zusätzliche Verstärkung durch menschliche Emissionen.',
  }),
  cdVariant({
    key: sb('diagramm-p-t'),
    question: 'Ein Körper hat bei T = 1 Einheit (100 K) die Strahlungsleistung P = 1 Einheit. Es gilt P ~ T⁴. Zeichne die Kurve P(T) für T von 0 bis 2 Einheiten.',
    xAxis: { min: 0, max: 2, step: 0.5, label: 'Temperatur T in 100 K' },
    yAxis: { min: 0, max: 16, step: 2, label: 'Leistung P in Einheiten' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => t ** 4, 0, 2, 41) },
    keyXs: [1, 1.5],
    tolerance: { abs: 1.3 },
    features: [
      { type: 'startsAt', y: 0, tol: 1.3 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 2 },
      { type: 'passesThrough', x: 1, y: 1, tolX: 0.15, tolY: 1.3 },
    ],
    solution: 'Immer steiler ansteigende Kurve durch (0 | 0), (1 | 1), (1,5 | etwa 5) und (2 | 16).',
    explanation: 'Wegen P ~ T⁴ gilt bei T = 2 der Wert P = 2⁴ · 1 = 16, bei T = 1,5 etwa 1,5⁴ ≈ 5. Bei T = 0 strahlt der Körper nichts ab. Die Kurve ist keine Gerade, sondern steigt immer steiler an.',
    fw: 'Die P(T)-Kurve ist keine Gerade, sondern steigt immer steiler an. Eine Verdopplung von T erhöht P auf das 16-Fache.',
  }),
  bar({
    key: sb('bilanz-balken'),
    q: 'Die mittlere Einstrahlung der Erde beträgt 340 W/m², die Albedo 0,30. Zeichne ein Balkendiagramm mit der Einstrahlung, dem reflektierten Anteil und dem absorbierten Anteil (jeweils in W/m²).',
    categories: ['Einstrahlung', 'Reflexion', 'Absorption'],
    data: [340, 102, 238],
    yMax: 340,
    step: 34,
    yLabel: 'Leistung in W/m²',
    visual: 'Einstrahlung: 340 W/m² · Albedo: 0,30 (30 % werden reflektiert)',
    solution: 'Einstrahlung 340, Reflexion 102, Absorption 238 (W/m²)',
    why: 'Reflexion: 0,30 · 340 W/m² = 102 W/m². Absorption: 340 W/m² − 102 W/m² = 238 W/m². Die Balken für Reflexion und Absorption ergeben zusammen den Balken der Einstrahlung.',
    fw: 'Die Strahlungsbilanz der Erde ist im Mittel ausgeglichen: Die absorbierten 238 W/m² werden im Gleichgewicht wieder als Wärmestrahlung abgegeben.',
  }),
  cloze({
    key: sb('luecke-albedo'),
    q: 'Ergänze die Aussagen zur Albedo.',
    segments: [
      'Die Albedo gibt den Anteil der ',
      ' Strahlung an, der von einer Fläche reflektiert wird. Frischer Schnee hat eine ',
      ' Albedo, dunkles Wasser eine niedrige.',
    ],
    accepted: [['einfallenden', 'eintreffenden', 'auftreffenden', 'ankommenden'], ['hohe', 'große', 'sehr hohe']],
    solution: 'einfallenden; hohe',
    why: 'Die Albedo ist der Quotient aus reflektierter und einfallender Strahlung. Schnee reflektiert bis zu 80 % und hat daher eine hohe Albedo, dunkle Flächen absorbieren dagegen viel.',
    fw: 'Ändert sich die Albedo, ändert sich auch die Gleichgewichtstemperatur. Das ist die Grundlage der Eis-Albedo-Rückkopplung.',
  }),
  pm({
    key: sb('albedo-flaechen'),
    q: 'Ordne die Oberflächen den ungefähren Albedowerten zu.',
    leftTitle: 'Oberfläche',
    rightTitle: 'Albedo (ungefähr)',
    pairs: [
      ['Neuschnee', '0,8'],
      ['helle Sandwüste', '0,3'],
      ['Wald', '0,15'],
      ['offenes Meer', '0,06'],
    ],
    why: 'Helle Flächen reflektieren viel Licht (Schnee), dunkle wenig (Meer, Wald). Wüstensand liegt dazwischen.',
    fw: 'Die Albedo der Erde als Ganzes beträgt im Mittel etwa 0,3. Wolken tragen dazu erheblich bei.',
  }),
  ce({
    key: sb('albedo-rueckkopplung'),
    q: 'Ordne jede Änderung der Folge für die Strahlungsbilanz zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    pairs: [
      ['Mehr Treibhausgase in der Atmosphäre', 'Mehr Wärmestrahlung kehrt zur Oberfläche zurück, Erwärmung.'],
      ['Meereis und Schnee schmelzen.', 'Die Albedo sinkt, es wird mehr Strahlung absorbiert.'],
      ['Große Vulkanausbrüche schleudern Aerosole in die Stratosphäre.', 'Mehr Sonnenlicht wird reflektiert, kurzfristige Abkühlung.'],
      ['Die Sonne strahlt etwas stärker.', 'Die Einstrahlung wächst, die Gleichgewichtstemperatur steigt.'],
    ],
    why: 'Treibhausgase und eine kleinere Albedo erhöhen die absorbierte Energie. Aerosole erhöhen die Reflexion. Eine stärkere Sonne vergrößert direkt die Einstrahlung.',
    fw: 'Die Gleichgewichtstemperatur stellt sich so ein, dass abgestrahlte und absorbierte Leistung gleich groß sind.',
  }),
  srt({
    key: sb('sort-leistung'),
    q: 'Vier Körper haben dieselbe Oberfläche und strahlen wie Schwarze Körper. Ordne sie nach der abgestrahlten Leistung, die kleinste zuerst.',
    inOrder: ['Eiswürfel (273 K)', 'Raumtemperatur (293 K)', 'Herdplatte (450 K)', 'Glühfaden einer Lampe (2 800 K)'],
    why: 'Wegen P ~ T⁴ nimmt die abgestrahlte Leistung mit der absoluten Temperatur stark zu. Die Reihenfolge entspricht der Temperaturreihenfolge: 273 K < 293 K < 450 K < 2 800 K.',
    fw: 'Auch kalte Körper strahlen Wärme ab, nur viel schwächer. Warme Körper sieht man mit einer Wärmebildkamera.',
  }),
)

const stefanGroups: Record<string, string> = {
  [sb('einstrahlung-mittel')]: sb('szenario-einstrahlung'),
  [sb('kugel-kreis')]: sb('szenario-einstrahlung'),
  [sb('absorbiert-albedo')]: sb('szenario-bilanz'),
  [sb('bilanz-balken')]: sb('szenario-bilanz'),
  [sb('t4-verdopplung')]: sb('szenario-t4'),
  [sb('faktor-81')]: sb('szenario-t4'),
}

export const OST10_STEFAN: Topic['generate'] = withScenarioGroups(stefanGroups, stefan)

// ─── ph-erg-ost10-klimaschutz-ozeane ───────────────────────────────────────────

const o = K('ozean')

const ozean: Topic['generate'] = mixedVariants(
  mc({
    key: o('waermespeicher'),
    q: 'Warum erwärmen sich die Ozeane trotz großer Wärmeaufnahme nur langsam?',
    right: 'Wasser hat eine sehr große spezifische Wärmekapazität, und die Wassermasse der Ozeane ist enorm groß.',
    wrong: [
      'Weil Meerwasser Wärmestrahlung vollständig reflektiert.',
      'Weil die Ozeane keine Sonnenstrahlung aufnehmen.',
      'Weil Wasser Wärme sofort in den Weltraum abgibt.',
    ],
    why: 'Um 1 kg Wasser um 1 K zu erwärmen, braucht man etwa 4,2 kJ, das ist viermal so viel wie bei Luft. Dazu kommt die riesige Masse der Ozeane. Sie können deshalb sehr viel Wärme aufnehmen, ohne dass sich ihre Temperatur stark ändert.',
    fw: 'Die Ozeane haben mehr als 90 % der zusätzlichen Wärme aufgenommen, die durch den verstärkten Treibhauseffekt im Klimasystem verbleibt. Sie bremsen die Erwärmung der Luft.',
  }),
  ms({
    key: o('massnahmen'),
    q: 'Welche Maßnahmen senken direkt den Ausstoß von CO₂?',
    right: [
      'Heizen mit einer Wärmepumpe und Ökostrom statt mit Heizöl',
      'Gebäude besser dämmen, sodass weniger geheizt werden muss',
      'Kurze Wege mit dem Fahrrad statt mit dem Benzinauto fahren',
    ],
    wrong: [
      'Fenster nur bei Wind öffnen',
      'Das Auto im Winter länger im Leerlauf warmlaufen lassen',
      'Mehr Elektrogeräte im Standby-Betrieb laufen lassen',
    ],
    why: 'Erneuerbare Energien, Effizienz (Dämmung) und verändertes Verhalten (Fahrrad) senken den Verbrauch fossiler Brennstoffe und damit die CO₂-Emissionen. Die anderen Maßnahmen verändern die Emissionen nicht oder erhöhen sie sogar.',
    fw: 'Klimaschutz stützt sich auf drei Säulen: erneuerbare Energien, Energieeffizienz und Suffizienz, also weniger Verbrauch.',
  }),
  mc({
    key: o('kipppunkt'),
    q: 'Was versteht man in der Klimaforschung unter einem Kipppunkt?',
    right: 'Ein Schwellenwert, ab dem sich ein Teil des Klimasystems durch Selbstverstärkung stark und kaum umkehrbar verändert.',
    wrong: [
      'Die Temperatur, bei der Wasser anfängt zu kochen.',
      'Der Zeitpunkt, an dem alle Klimaschutzziele erreicht sind.',
      'Ein Messfehler bei der Auswertung von Temperaturdaten.',
    ],
    why: 'Beispiele für Kipppunkte sind das Abschmelzen großer Eisschilde oder das Auftauen von Permafrostböden. Wird die Schwelle überschritten, verstärken Rückkopplungen den Prozess und er lässt sich kaum noch stoppen.',
    fw: 'Rückkopplungen können die Erwärmung verstärken (positiv) oder abschwächen (negativ). Kipppunkte sind der Grund für die Vorsicht bei Emissionsbudgets.',
  }),
  val({
    key: o('waerme-ozean'),
    q: 'Eine Wassermenge von 2 000 kg Meerwasser wird um 0,5 K erwärmt. Berechne die zugeführte Wärme mit Q = c · m · Δθ und c = 4,2 kJ/(kg·K) (in dieser Aufgabe gegeben). Gib das Ergebnis in kJ an.',
    value: 4200,
    unit: 'kJ',
    kind: 'integer',
    why: 'Q = 4,2 kJ/(kg·K) · 2 000 kg · 0,5 K = 4 200 kJ. Das sind 4,2 MJ.',
    fw: 'Die Formel Q = c · m · Δθ verbindet Wärme, Masse, spezifische Wärmekapazität und Temperaturänderung. Wasser hat unter den üblichen Stoffen eine sehr große Wärmekapazität.',
  }),
  val({
    key: o('erwaermung-wasser'),
    q: 'Eine Meeresschicht von 1 m² Fläche und 10 m Tiefe hat eine Masse von 10 000 kg. Sie nimmt 8,4 MJ Wärme auf (gegeben, c = 4,2 kJ/(kg·K)). Um wie viel Kelvin steigt ihre Temperatur?',
    value: 0.2,
    unit: 'K',
    kind: 'decimal',
    why: 'Δθ = Q : (c · m) = 8 400 kJ : (4,2 kJ/(kg·K) · 10 000 kg) = 8 400 : 42 000 K = 0,2 K. Die gleiche Wärme würde dieselbe Masse Luft sehr viel stärker erwärmen.',
    fw: 'Wegen ihrer Masse und der großen Wärmekapazität zeigen die Ozeane auch bei hoher Wärmeaufnahme nur kleine Temperaturänderungen. Der Wärmeinhalt der Ozeane nimmt dennoch deutlich zu.',
    eps: 0.005,
  }),
  val({
    key: o('emissionsbudget'),
    q: 'Zahlenbeispiel: Für ein Klimaziel dürfen noch insgesamt 400 Gigatonnen CO₂ ausgestoßen werden (Restbudget). Die Emissionen betragen jährlich 40 Gigatonnen. Nach wie vielen Jahren ist das Budget aufgebraucht, wenn die Emissionen gleich bleiben?',
    value: 10,
    unit: 'Jahre',
    kind: 'integer',
    why: '400 Gt : 40 Gt pro Jahr = 10 Jahre. Sinken die Emissionen, reicht das Budget länger, steigen sie, wird es früher aufgebraucht.',
    fw: 'Ein Emissionsbudget ist die Menge CO₂, die noch ausgestoßen werden darf, ohne eine bestimmte Erwärmungsgrenze zu überschreiten. Die Zahlen in dieser Aufgabe dienen nur dem Rechnen.',
  }),
  click({
    key: o('zeitreihe-klick'),
    q: 'Die Temperaturanomalie (Abweichung vom Mittelwert) einer Beispielreihe beträgt 1990: 0,5 °C, 2000: 0,6 °C und 2010: 0,8 °C (Werte in dieser Aufgabe gegeben). Im Diagramm steht waagerecht (Jahr − 1980) : 10 und senkrecht die Anomalie in Zehntelgrad (1 Einheit = 0,1 °C). Der Punkt für 1980 (0,3 °C) ist markiert. Tippe die Punkte für 1990 und 2010 an.',
    points: [
      { x: 1, y: 5 },
      { x: 3, y: 8 },
    ],
    markers: [{ x: 0, y: 3, label: '1980' }],
    xRange: [0, 4],
    yRange: [0, 10],
    cell: 32,
    instruction: 'Tippe die Punkte für 1990 und 2010 an:',
    solution: 'Punkte (1 | 5) und (3 | 8)',
    why: '1990 liegt eine Dekade nach 1980, also bei x = 1. Der Wert 0,5 °C sind 5 Zehntelgrad, also (1 | 5). 2010 liegt drei Dekaden nach 1980, also bei x = 3. Der Wert 0,8 °C sind 8 Zehntelgrad, also (3 | 8).',
    fw: 'Eine Temperaturanomalie gibt die Abweichung von einem Referenzmittelwert an. Aus einer Zeitreihe liest man einen Trend ab, auch wenn einzelne Jahre schwanken.',
  }),
  bar({
    key: o('haushalt-bilanz'),
    q: 'Ein Haushalt verursacht 10 t CO₂ im Jahr. Zeichne die Balken nach den Maßnahmen: Die Heizung wird auf eine Wärmepumpe umgestellt und halbiert ihre Emissionen, der Verkehr sinkt durch ein Deutschlandticket um 2 t. Strom und Konsum bleiben unverändert.',
    categories: ['Heizung', 'Verkehr', 'Strom', 'Konsum'],
    data: [2, 1, 1, 2],
    yMax: 5,
    step: 1,
    yLabel: 'CO₂ in t pro Jahr',
    visual: 'Vorher: Heizung 4 t · Verkehr 3 t · Strom 1 t · Konsum 2 t',
    solution: 'Heizung 2 t, Verkehr 1 t, Strom 1 t, Konsum 2 t',
    why: 'Heizung: 4 t : 2 = 2 t. Verkehr: 3 t − 2 t = 1 t. Strom bleibt 1 t, Konsum 2 t. Die Summe sinkt von 10 t auf 6 t. Die Maßnahmen im Bereich Heizen und Verkehr bringen hier den größten Effekt.',
    fw: 'Mit Daten aus Diagrammen lassen sich Maßnahmen vergleichen: Man betrachtet, wo viel emittiert wird und wie stark sich dort Emissionen senken lassen. Die Zahlen sind ein Rechenbeispiel.',
  }),
  ce({
    key: o('rueckkopplungen'),
    q: 'Ordne jedem Vorgang die verstärkende Rückkopplung zu.',
    leftTitle: 'Vorgang',
    rightTitle: 'Rückkopplung',
    pairs: [
      ['Eisflächen schmelzen.', 'Dunkles Wasser absorbiert mehr Strahlung, weitere Erwärmung.'],
      ['Permafrostböden tauen auf.', 'Methan und CO₂ werden freigesetzt, weitere Erwärmung.'],
      ['Warme Luft nimmt mehr Wasserdampf auf.', 'Der Treibhauseffekt wird verstärkt, weitere Erwärmung.'],
      ['Wärmeres Meerwasser löst weniger CO₂.', 'Mehr CO₂ bleibt in der Atmosphäre, weitere Erwärmung.'],
    ],
    why: 'Bei jeder dieser Rückkopplungen verstärkt die Erwärmung selbst den Anlass der Erwärmung. Solche selbstverstärkenden Prozesse können Kipppunkte auslösen.',
    fw: 'Positive Rückkopplungen verstärken eine Änderung, negative dämpfen sie. Im Klimasystem überwiegen bei der Erwärmung die verstärkenden Effekte.',
  }),
  ce({
    key: o('ozean-folgen'),
    q: 'Ordne jede Veränderung im Ozean der passenden Folge zu.',
    leftTitle: 'Veränderung',
    rightTitle: 'Folge',
    pairs: [
      ['Der Ozean nimmt mehr CO₂ aus der Luft auf.', 'Das Wasser versauert, Kalkschalen werden angegriffen.'],
      ['Das Oberflächenwasser erwärmt sich.', 'Wasser dehnt sich aus, der Meeresspiegel steigt.'],
      ['Eisschilde an Land schmelzen.', 'Zusätzliches Wasser gelangt ins Meer, der Meeresspiegel steigt.'],
      ['Warmes Wasser löst weniger Sauerstoff.', 'Meerestiere haben weniger Sauerstoff zur Verfügung.'],
    ],
    why: 'CO₂ bildet mit Wasser Kohlensäure, der pH-Wert sinkt. Wärmeres Wasser dehnt sich aus und löst weniger Gas. Schmelzendes Landeis erhöht die Wassermenge im Meer.',
    fw: 'Ozeane sind CO₂-Senke und Wärmespeicher zugleich. Beides hat Folgen für das Leben im Meer und für den Meeresspiegel.',
  }),
  pm({
    key: o('begriffe'),
    q: 'Ordne die Begriffe ihrer Bedeutung zu.',
    leftTitle: 'Begriff',
    rightTitle: 'Bedeutung',
    pairs: [
      ['Senke', 'nimmt mehr CO₂ auf, als sie abgibt'],
      ['Emissionsbudget', 'Menge CO₂, die noch ausgestoßen werden darf'],
      ['Temperaturanomalie', 'Abweichung vom langjährigen Mittelwert'],
      ['Kipppunkt', 'Schwelle für selbstverstärkende, kaum umkehrbare Änderungen'],
    ],
    why: 'Die Begriffe kommen in Klimaberichten und Diagrammen häufig vor. Wer sie kennt, kann Daten richtig deuten.',
    fw: 'Der Pariser Klimavertrag von 2015 setzt das Ziel, die Erwärmung deutlich unter 2 °C zu halten und möglichst auf 1,5 °C zu begrenzen.',
  }),
  srt({
    key: o('sort-kette'),
    q: 'Ordne die Kette der Ursachen und Folgen. Beginne mit der Ursache.',
    inOrder: [
      'Verbrennen fossiler Brennstoffe',
      'Mehr CO₂ in der Atmosphäre',
      'Mehr Wärmestrahlung wird zur Oberfläche zurückgestrahlt',
      'Die Ozeane nehmen Wärme auf und erwärmen sich',
      'Der Meeresspiegel steigt durch Ausdehnung des Wassers',
    ],
    why: 'Die Verbrennung setzt CO₂ frei. Mehr CO₂ verstärkt den Treibhauseffekt. Die zusätzliche Wärme wird großenteils vom Ozean aufgenommen, und das wärmere Wasser dehnt sich aus.',
    fw: 'Ursache-Wirkungs-Ketten helfen, Klimaphänomene Schritt für Schritt zu erklären.',
  }),
  cloze({
    key: o('luecke-ozean'),
    q: 'Ergänze die Aussagen zum Ozean.',
    segments: [
      'Die Ozeane nehmen den größten Teil der zusätzlichen ',
      ' auf. Löst sich CO₂ im Meerwasser, entsteht Kohlensäure und das Wasser wird ',
      '.',
    ],
    accepted: [['Wärme', 'Energie'], ['saurer', 'sauer', 'versauert']],
    solution: 'Wärme; saurer',
    why: 'Die Ozeane puffern als Wärmespeicher die Erwärmung der Luft und als CO₂-Senke den Anstieg des CO₂ in der Atmosphäre. Dabei sinkt der pH-Wert des Wassers, man spricht von Versauerung.',
    fw: 'Die Versauerung der Meere gefährdet Organismen mit Kalkschalen wie Korallen und manche Muscheln und Schnecken.',
  }),
  cloze({
    key: o('luecke-paris'),
    q: 'Ergänze das Ziel des Pariser Klimaabkommens (Jahr 2015).',
    segments: [
      'Die Erwärmung soll deutlich unter ',
      ' °C gegenüber der vorindustriellen Zeit bleiben, möglichst bei höchstens ',
      ' °C.',
    ],
    accepted: [['2'], ['1,5', '1.5']],
    solution: '2; 1,5',
    why: 'Das Abkommen von Paris nennt zwei Zahlen: deutlich unter 2 °C und Anstrengungen für höchstens 1,5 °C. Daraus lassen sich Emissionsbudgets ableiten.',
    fw: 'Bezugspunkt ist die vorindustrielle Zeit. Die globale Mitteltemperatur lag zuletzt rund 1 °C bis 1,3 °C darüber.',
  }),
  ms({
    key: o('daten-deuten'),
    q: 'Das Diagramm zeigt die Temperaturanomalie der Erde über mehrere Jahrzehnte mit Schwankungen von Jahr zu Jahr und insgesamt steigendem Verlauf. Welche Schlüsse sind zulässig?',
    right: [
      'Der langfristige Trend zeigt eine Erwärmung.',
      'Ein einzelnes kühleres Jahr widerlegt den Trend nicht.',
      'Je länger der betrachtete Zeitraum, desto verlässlicher ist der Trend.',
    ],
    wrong: [
      'Jedes Jahr ist wärmer als das Jahr davor.',
      'Weil es im Winter kalt ist, kann es keine Erwärmung geben.',
      'Aus den Daten folgt, dass die Temperatur im nächsten Jahr genau um 0,1 °C steigt.',
    ],
    why: 'Schwankungen von Jahr zu Jahr gehören zu Wetter und Klima. Der Trend zeigt sich erst über viele Jahre. Eine genaue Vorhersage für ein einzelnes Jahr ist aus einem Trend nicht möglich.',
    fw: 'Wetter beschreibt kurzfristige Zustände, Klima den statistischen Mittelwert über etwa 30 Jahre. Deshalb betrachtet man Zeitreihen über lange Zeiträume.',
  }),
)

const ozeanGroups: Record<string, string> = {
  [o('waerme-ozean')]: o('szenario-waerme'),
  [o('erwaermung-wasser')]: o('szenario-waerme'),
  [o('waermespeicher')]: o('szenario-waerme'),
  [o('luecke-ozean')]: o('szenario-ozean-aufnahme'),
  [o('ozean-folgen')]: o('szenario-ozean-aufnahme'),
  [o('luecke-paris')]: o('szenario-paris'),
  [o('emissionsbudget')]: o('szenario-paris'),
}

export const OST10_OZEAN: Topic['generate'] = withScenarioGroups(ozeanGroups, ozean)

// ─── ph-erg-ost10-kern-nukleonen-isotope ───────────────────────────────────────

const k = K('kern')

const kern: Topic['generate'] = mixedVariants(
  val({
    key: k('neutronen-u235'),
    q: 'Das Uranisotop ²³⁵U hat die Massenzahl A = 235 und die Kernladungszahl Z = 92. Wie viele Neutronen enthält ein Kern?',
    value: 143,
    unit: '',
    kind: 'integer',
    why: 'Die Massenzahl A ist die Zahl der Nukleonen, also Protonen plus Neutronen. N = A − Z = 235 − 92 = 143.',
    fw: 'Die Neutronenzahl N berechnet man aus der Massenzahl A und der Kernladungszahl Z: N = A − Z.',
  }),
  eqs({
    key: k('gleichung-u238'),
    q: 'Das Isotop ²³⁸U hat 92 Protonen. Mit der Neutronenzahl x gilt: x + 92 = 238 (Neutronen plus Protonen gleich Massenzahl). Löse die Gleichung nach x.',
    start: { ax: 1, b: 92, cx: 0, d: 238 },
    buttons: [
      { kind: 'sub', n: 92 },
      { kind: 'add', n: 92 },
      { kind: 'div', n: 2 },
      { kind: 'mul', n: 92 },
    ],
    ops: [{ kind: 'sub', n: 92 }],
    x: 146,
    why: 'Subtrahiere auf beiden Seiten 92: x = 238 − 92 = 146. ²³⁸U hat also 146 Neutronen, das sind 3 mehr als ²³⁵U.',
    fw: 'Isotope eines Elements haben dieselbe Protonenzahl und unterscheiden sich in der Neutronenzahl. Natururan besteht zu etwa 99,3 % aus ²³⁸U und zu etwa 0,7 % aus ²³⁵U.',
    instruction: 'Tippe die Umformung, bis x allein steht:',
  }),
  val({
    key: k('neutronen-aluminium'),
    q: 'Ein Aluminiumkern hat die Massenzahl 27 und die Kernladungszahl 13. Wie viele Neutronen hat er?',
    value: 14,
    unit: '',
    kind: 'integer',
    why: 'N = A − Z = 27 − 13 = 14. Der Kern enthält 13 Protonen und 14 Neutronen, zusammen 27 Nukleonen.',
    fw: 'Die Kernladungszahl Z bestimmt das Element: Alle Kerne mit Z = 13 sind Aluminium.',
  }),
  val({
    key: k('massenzahl-eisen'),
    q: 'Ein Eisenkern enthält 26 Protonen und 30 Neutronen. Welche Massenzahl hat er?',
    value: 56,
    unit: '',
    kind: 'integer',
    why: 'Die Massenzahl A ist die Summe der Nukleonen: A = Z + N = 26 + 30 = 56. Der Kern heißt ⁵⁶Fe.',
    fw: 'Die Massenzahl steht links oben am Elementsymbol, die Kernladungszahl links unten. Die Massenzahl ist ganzzahlig, die tatsächliche Kernmasse nicht.',
  }),
  val({
    key: k('kernradius'),
    q: 'Für den Radius eines Atomkerns gilt näherungsweise r = r₀ · ∛A mit r₀ = 1,2 fm (1 fm = 10⁻¹⁵ m; gegeben). Berechne den Radius eines Kerns mit der Massenzahl A = 27 in fm.',
    value: 3.6,
    unit: 'fm',
    kind: 'decimal',
    why: 'Die dritte Wurzel von 27 ist 3. Also r = 1,2 fm · 3 = 3,6 fm = 3,6 · 10⁻¹⁵ m.',
    fw: 'Das Kernvolumen wächst proportional zur Nukleonenzahl, der Radius daher mit ∛A. Das bedeutet: Die Dichte der Kernmaterie ist bei allen Kernen etwa gleich.',
    eps: 0.02,
  }),
  val({
    key: k('groessenverhaeltnis'),
    q: 'Ein Atom hat einen Radius von etwa 10⁻¹⁰ m, sein Kern einen Radius von etwa 10⁻¹⁵ m. Um welchen Faktor ist der Atomradius größer als der Kernradius?',
    value: 100000,
    unit: '',
    kind: 'integer',
    why: '10⁻¹⁰ m : 10⁻¹⁵ m = 10⁵ = 100 000. Wäre der Kern so groß wie ein Fußball (Radius 11 cm), hätte das Atom einen Radius von etwa 11 km.',
    fw: 'Fast die gesamte Masse eines Atoms steckt im winzigen Kern. Der größte Teil des Atoms ist leerer Raum, in dem sich die Elektronen aufhalten.',
  }),
  mc({
    key: k('kernkraft'),
    q: 'Protonen stoßen sich im Atomkern wegen ihrer gleichen Ladung ab. Warum fliegt der Kern nicht auseinander?',
    right: 'Die starke Kernkraft zieht benachbarte Nukleonen an. Sie hat nur eine sehr kurze Reichweite, ist dort aber stärker als die elektrische Abstoßung.',
    wrong: [
      'Die Neutronen sind elektrisch negativ und ziehen die Protonen an.',
      'Die Gravitationskraft der Nukleonen hält den Kern zusammen.',
      'Die Elektronen der Atomhülle drücken den Kern von außen zusammen.',
    ],
    why: 'Die Kernkraft wirkt nur auf Entfernungen von wenigen Femtometern und ist zwischen Nukleonen, auch zwischen Protonen und Neutronen, anziehend. Die Gravitation ist viel zu schwach, Neutronen sind elektrisch neutral.',
    fw: 'In großen Kernen wächst die elektrische Abstoßung stärker als die kurzreichweitige Kernkraft. Deshalb brauchen schwere Kerne relativ mehr Neutronen und sind oft instabil.',
  }),
  ms({
    key: k('isotope-aussagen'),
    q: 'Welche Aussagen über Isotope eines Elements sind richtig?',
    right: [
      'Sie haben dieselbe Protonenzahl.',
      'Sie unterscheiden sich in der Neutronenzahl.',
      'Sie haben nahezu dieselben chemischen Eigenschaften.',
    ],
    wrong: [
      'Sie haben dieselbe Massenzahl.',
      'Sie unterscheiden sich in der Zahl der Protonen.',
      'Alle Isotope eines Elements sind instabil.',
    ],
    why: 'Isotope sind Kerne mit gleicher Kernladungszahl Z, aber verschiedener Neutronenzahl N und damit verschiedener Massenzahl. Die Elektronenhülle hängt nur von Z ab, deshalb verhalten sich die Isotope chemisch fast gleich. Viele Elemente haben stabile und instabile Isotope.',
    fw: 'Wasserstoff hat die Isotope ¹H, ²H (Deuterium) und ³H (Tritium). Kohlenstoff kommt als ¹²C, ¹³C und radioaktives ¹⁴C vor.',
  }),
  mc({
    key: k('einheit-u'),
    q: 'Wofür verwendet man die atomare Masseneinheit u?',
    right: 'Für die Massen von Atomen und Kernen: 1 u ist ein Zwölftel der Masse eines ¹²C-Atoms, etwa 1,66 · 10⁻²⁷ kg.',
    wrong: [
      'Für die Ladung von Atomkernen: 1 u ist eine Elementarladung.',
      'Für die Energie von Kernen: 1 u ist ein Joule.',
      'Für Längen im Atom: 1 u ist ein Femtometer.',
    ],
    why: 'Die Massen von Atomen sind in kg sehr kleine Zahlen. Mit der Einheit u (unified atomic mass unit) erhält man handlichere Werte. Ein Proton oder Neutron hat etwa die Masse 1 u.',
    fw: 'Die Masse eines Kerns ist etwas kleiner als die Summe der Massen seiner Nukleonen. Diesen Massendefekt nutzt man, um die Bindungsenergie zu berechnen.',
  }),
  click({
    key: k('nuklidkarte-c14'),
    q: 'Die Nuklidkarte zeigt waagerecht die Neutronenzahl N und senkrecht die Protonenzahl Z. Markiert sind ¹²C (N = 6) und ¹³C (N = 7). Tippe den Platz des Kohlenstoffisotops ¹⁴C an (Kohlenstoff hat Z = 6).',
    points: [{ x: 8, y: 6 }],
    markers: [
      { x: 6, y: 6, label: '12C' },
      { x: 7, y: 6, label: '13C' },
    ],
    xRange: [0, 10],
    yRange: [0, 9],
    cell: 32,
    instruction: 'Tippe den Platz von ¹⁴C in der Nuklidkarte an:',
    solution: 'Punkt (8 | 6)',
    why: 'Für ¹⁴C gilt A = 14 und Z = 6, also N = 14 − 6 = 8. Der Platz in der Karte ist (N | Z) = (8 | 6), in derselben Zeile wie die anderen Kohlenstoffisotope.',
    fw: 'In einer Nuklidkarte stehen Isotope eines Elements in einer Zeile (gleiches Z). Stabile Kerne liegen in einem schmalen Band, instabile rechts und links davon.',
  }),
  click({
    key: k('nuklidkarte-sauerstoff'),
    q: 'In der Nuklidkarte (waagerecht N, senkrecht Z) ist ¹⁶O markiert (Z = 8, N = 8). Tippe die Plätze der beiden Sauerstoffisotope ¹⁷O und ¹⁸O an.',
    points: [
      { x: 9, y: 8 },
      { x: 10, y: 8 },
    ],
    markers: [{ x: 8, y: 8, label: '16O' }],
    xRange: [0, 11],
    yRange: [0, 10],
    cell: 30,
    instruction: 'Tippe die Plätze von ¹⁷O und ¹⁸O an:',
    solution: 'Punkte (9 | 8) und (10 | 8)',
    why: 'Sauerstoff hat immer Z = 8. Für ¹⁷O gilt N = 17 − 8 = 9, für ¹⁸O gilt N = 18 − 8 = 10. Die Plätze sind (9 | 8) und (10 | 8).',
    fw: 'Alle Isotope eines Elements liegen in der Nuklidkarte in derselben Zeile.',
  }),
  pm({
    key: k('wasserstoff-isotope'),
    q: 'Ordne den Wasserstoffnukliden ihren Kernaufbau zu.',
    leftTitle: 'Nuklid',
    rightTitle: 'Kernaufbau',
    pairs: [
      ['¹H (Wasserstoff)', '1 Proton, 0 Neutronen'],
      ['²H (Deuterium)', '1 Proton, 1 Neutron'],
      ['³H (Tritium)', '1 Proton, 2 Neutronen'],
      ['⁴He (Helium)', '2 Protonen, 2 Neutronen'],
    ],
    why: 'Die Massenzahl gibt die Nukleonen an. Bei Wasserstoff ist Z = 1, also N = A − 1. Helium hat Z = 2, also N = 4 − 2 = 2.',
    fw: 'Deuterium kommt in schwerem Wasser vor, Tritium ist radioaktiv. Alle drei Wasserstoffisotope haben ein Proton und ein Elektron und verhalten sich chemisch sehr ähnlich.',
  }),
  pm({
    key: k('nuklidschreibweise'),
    q: 'Ordne den Angaben im Nuklidsymbol (z. B. ¹⁴₆C) ihre Bedeutung zu.',
    leftTitle: 'Angabe',
    rightTitle: 'Bedeutung',
    pairs: [
      ['Zahl oben (A)', 'Massenzahl, Anzahl der Nukleonen'],
      ['Zahl unten (Z)', 'Kernladungszahl, Anzahl der Protonen'],
      ['A − Z', 'Anzahl der Neutronen'],
      ['Elementsymbol', 'wird durch Z festgelegt'],
    ],
    why: 'Im Nuklidsymbol steht die Massenzahl A oben links und die Kernladungszahl Z unten links. Die Neutronenzahl liest man nicht direkt ab, sondern berechnet sie als A − Z.',
    fw: 'Das Elementsymbol und Z sind gleichwertig: Z = 6 bedeutet immer Kohlenstoff.',
  }),
  slots({
    key: k('slots-c14'),
    q: 'Das Nuklid ¹⁴₆C hat die Massenzahl 14 und die Kernladungszahl 6. Ziehe die passenden Zahlen in die Felder.',
    items: ['6', '8', '14', '20'],
    correctSlots: [0, 1, 2],
    slotLabels: ['Protonen', 'Neutronen', 'Nukleonen insgesamt'],
    solution: 'Protonen 6; Neutronen 8; Nukleonen 14',
    why: 'Die Kernladungszahl 6 gibt die Protonen an. Neutronen: 14 − 6 = 8. Nukleonen insgesamt: 14 (Massenzahl).',
    fw: 'Protonen und Neutronen zusammen heißen Nukleonen. Ihre Anzahl ist die Massenzahl.',
  }),
  cloze({
    key: k('luecke-nukleonen'),
    q: 'Ergänze den Aufbau des Atomkerns.',
    segments: ['Atomkerne bestehen aus ', ' und ', '. Beide zusammen nennt man ', '.'],
    accepted: [['Protonen', 'Neutronen'], ['Neutronen', 'Protonen'], ['Nukleonen']],
    solution: 'Protonen; Neutronen; Nukleonen',
    why: 'Protonen sind positiv geladen, Neutronen elektrisch neutral. Zusammen heißen sie Nukleonen (von lateinisch nucleus, Kern).',
    fw: 'Im Kern stecken zwar fast 99,95 % der Masse eines Atoms, aber nur ein winziger Bruchteil seines Volumens.',
  }),
  srt({
    key: k('sort-groessen'),
    q: 'Ordne die Längen nach ihrer Größe, die kleinste zuerst.',
    inOrder: ['Atomkern (etwa 10⁻¹⁵ m)', 'Atom (etwa 10⁻¹⁰ m)', 'Virus (etwa 10⁻⁷ m)', 'Haardicke (etwa 10⁻⁴ m)'],
    why: 'Die Zehnerpotenzen zeigen die Reihenfolge: 10⁻¹⁵ m < 10⁻¹⁰ m < 10⁻⁷ m < 10⁻⁴ m. Der Atomkern ist rund 100 000-mal kleiner als das Atom.',
    fw: 'Der Kern ist etwa so groß wie ein Femtometer (1 fm = 10⁻¹⁵ m). Diese Einheit heißt auch Fermi.',
  }),
  ce({
    key: k('ursache-wirkung'),
    q: 'Ordne jeder Änderung am Kern die Folge zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    pairs: [
      ['Die Protonenzahl ändert sich um 1.', 'Es entsteht ein anderes Element.'],
      ['Nur die Neutronenzahl ändert sich.', 'Es entsteht ein anderes Isotop desselben Elements.'],
      ['Ein Kern hat zu viele Neutronen im Verhältnis zu den Protonen.', 'Er ist instabil und kann zerfallen.'],
      ['Der Abstand zweier Nukleonen wird größer als wenige Femtometer.', 'Die Kernkraft zwischen ihnen wird vernachlässigbar.'],
    ],
    why: 'Das Element hängt allein von Z ab. Isotope unterscheiden sich nur in N. Ungünstige Verhältnisse von N zu Z machen Kerne instabil. Die Kernkraft hat nur eine kurze Reichweite.',
    fw: 'Stabile Kerne liegen in der Nuklidkarte in einem Band. Bei leichten Kernen ist N ≈ Z, bei schweren Kernen ist N größer als Z.',
  }),
)

const kernGroups: Record<string, string> = {
  [k('neutronen-u235')]: k('szenario-uran'),
  [k('gleichung-u238')]: k('szenario-uran'),
  [k('nuklidkarte-c14')]: k('szenario-nuklidkarte'),
  [k('nuklidkarte-sauerstoff')]: k('szenario-nuklidkarte'),
  [k('luecke-nukleonen')]: k('szenario-aufbau'),
  [k('nuklidschreibweise')]: k('szenario-aufbau'),
}

export const OST10_KERN: Topic['generate'] = withScenarioGroups(kernGroups, kern)
