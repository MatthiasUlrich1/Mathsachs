/**
 * Physik-Ergaenzungspool, Gruppe Wahl, Teil 6: Groessen in Maerchen und Geschichten abschaetzen und berechnen (hs).
 * Handgeschriebene Aufgaben (eigene Formulierungen). Alle Maße sind Rechenwerte dieser Aufgaben (gerundet, teils
 * ausdrücklich vorgegeben, z. B. 1 Meile = 4 km und Dichte von Gold 19 g/cm³).
 */
import { numberLineMultiTask } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'
import { kit, makeTopic } from './physikErgWahlKit'

const mg = kit('groessen')
const mgGroups: Record<string, string> = {
  [mg.key('stiefel-weg')]: mg.key('szenario-stiefel'),
  [mg.key('stiefel-tempo')]: mg.key('szenario-stiefel'),
  [mg.key('riese-hoehe')]: mg.key('szenario-riese'),
  [mg.key('riese-masse-mc')]: mg.key('szenario-riese'),
  [mg.key('skalierung')]: mg.key('szenario-riese'),
  [mg.key('gold-masse')]: mg.key('szenario-dichte'),
  [mg.key('dichte-luecke')]: mg.key('szenario-dichte'),
  [mg.key('zahlengerade')]: mg.key('szenario-laengen'),
  [mg.key('laengen-sortieren')]: mg.key('szenario-laengen'),
}
const maerchenGroessen = makeTopic(
  'ph-erg-wahl-maerchen-groessen',
  'Größen (Weg, Zeit, Geschwindigkeit, Masse, Volumen, Dichte) in Geschichten abschätzen und berechnen',
  'hs',
  mgGroups,
  [
    mg.val({
      k: 'stiefel-weg',
      q: 'Mit Siebenmeilenstiefeln macht man mit jedem Schritt 7 Meilen. In dieser Aufgabe gilt: 1 Meile = 4 km. Wie viele Kilometer legt man in 10 Schritten zurück?',
      v: 280,
      unit: 'km',
      kind: 'integer',
      why: 'Ein Schritt sind 7 mal 4 km = 28 km. In 10 Schritten sind es 10 mal 28 km = 280 km.',
      fw: 'Um Wege zu berechnen, rechnet man zuerst die Länge eines Schritts in eine Einheit um und multipliziert sie dann mit der Anzahl der Schritte.',
    }),
    mg.val({
      k: 'stiefel-tempo',
      q: 'Ein Riese legt in 4 Stunden 80 km zurück. Wie groß ist seine Geschwindigkeit in km/h?',
      v: 20,
      unit: 'km/h',
      kind: 'integer',
      why: 'v = s : t = 80 km : 4 h = 20 km/h.',
      fw: 'Die Geschwindigkeit ist der Weg geteilt durch die Zeit. Sie gibt an, wie weit jemand in einer Stunde kommt.',
    }),
    mg.val({
      k: 'gold-masse',
      q: 'Ein Goldbarren im Märchenschatz hat das Volumen 100 cm³. In dieser Aufgabe hat Gold die Dichte 19 g/cm³. Welche Masse hat der Barren in g?',
      v: 1900,
      unit: 'g',
      kind: 'integer',
      why: 'Masse = Dichte mal Volumen = 19 g/cm³ mal 100 cm³ = 1 900 g, also 1,9 kg.',
      fw: 'Aus Dichte und Volumen berechnet man die Masse: m = ρ · V. Gold ist viel schwerer als gleich große Körper aus Holz oder Stein.',
    }),
    mg.val({
      k: 'kruemel-anzahl',
      q: 'Hänsel lässt auf dem Weg durch den Wald bei jedem 5. Schritt einen Brotkrümel fallen. Der Weg ist 200 Schritte lang. Wie viele Krümel sind das?',
      v: 40,
      kind: 'integer',
      why: '200 Schritte : 5 Schritte je Krümel = 40 Krümel.',
      fw: 'Wie oft etwas passiert, erhält man, indem man die Gesamtlänge durch den Abstand teilt.',
    }),
    mg.val({
      k: 'riese-hoehe',
      q: 'Ein Mensch ist 1,8 m groß. Ein Riese ist in allen Richtungen 10-mal so groß. Wie hoch ist der Riese in m?',
      v: 18,
      unit: 'm',
      kind: 'integer',
      why: '10 mal 1,8 m = 18 m. Das ist etwa so hoch wie ein sechsstöckiges Haus.',
      fw: 'Wenn man eine Länge verzehnfacht, wird sie zehnmal so groß. Das gilt für die Höhe, nicht für die Masse.',
    }),
    mg.val({
      k: 'fliege-laenge',
      q: 'Eine Fliege ist 6 mm lang. In einer Geschichte ist sie 100-mal so lang. Wie viele Zentimeter misst sie dort?',
      v: 60,
      unit: 'cm',
      kind: 'integer',
      why: '100 mal 6 mm = 600 mm. Da 10 mm einem cm entsprechen, sind das 60 cm.',
      fw: 'Bei Größenvergleichen rechnet man erst, dann wandelt man die Einheit um. 10 mm sind 1 cm.',
    }),
    mg.tag(
      () =>
        numberLineMultiTask({
          question: 'In einer Geschichte treten ein Zwerg (1 m), ein Mensch (2 m) und ein Riese (18 m) auf. Ordne die Figuren (Zwerg, Mensch, Riese) auf der Zahlengeraden nach ihrer Körpergröße in Metern ein.',
          min: 0,
          max: 20,
          step: 2,
          snap: 1,
          tolerance: 0.5,
          labelEvery: 2,
          items: [
            { id: 'zwerg', label: 'Zwerg', value: 1 },
            { id: 'mensch', label: 'Mensch', value: 2 },
            { id: 'riese', label: 'Riese', value: 18 },
          ],
          instruction: 'Ziehe jede Figur an die passende Stelle der Zahlengeraden.',
          solution: 'Zwerg bei 1 m, Mensch bei 2 m, Riese bei 18 m',
          explanation: 'Der Zwerg misst 1 m, der Mensch 2 m und der Riese 18 m. Der Riese steht weit rechts, die beiden anderen dicht beieinander.',
        }),
      'zahlengerade',
      'Auf einer Zahlengeraden sieht man, wie groß Unterschiede sind. Gleiche Abstände auf der Geraden entsprechen gleichen Unterschieden in der Größe.',
    ),
    mg.srt({
      k: 'laengen-sortieren',
      q: 'Ordne die Figuren einer Geschichte nach ihrer Länge. Beginne mit der kürzesten.',
      order: ['Fliege (6 mm)', 'Zwerg (1 m)', 'Mensch (1,8 m)', 'Riese (18 m)'],
      why: 'Die Fliege ist mit 6 mm am kleinsten. Der Zwerg ist 1 m groß, der Mensch 1,8 m, der Riese 18 m.',
      fw: 'Beim Vergleichen von Längen wandelt man alle Angaben in dieselbe Einheit um und ordnet dann nach der Größe.',
    }),
    mg.srt({
      k: 'massen-sortieren',
      q: 'Ordne nach der Masse. Beginne mit der kleinsten.',
      order: ['Goldmünze (etwa 10 g)', 'Apfel (etwa 200 g)', 'Mensch (etwa 70 kg)', 'Riese, zehnmal so groß in alle Richtungen (etwa 70 t)'],
      why: 'Eine Goldmünze wiegt 10 g, ein Apfel 200 g, ein Mensch etwa 70 kg. Der Riese hat 1 000-mal die Masse eines Menschen, also etwa 70 t.',
      fw: 'Bei Massenangaben stehen Gramm, Kilogramm und Tonnen für Faktoren von 1 000. Man muss die Einheit genau beachten.',
    }),
    mg.ms({
      k: 'plausibel',
      q: 'Welche Zahlenangaben aus Geschichten sind plausibel?',
      ok: [
        'Ein Brotkrümel wiegt etwa 0,1 g.',
        'Ein Schritt eines Menschen ist etwa 70 cm lang.',
        'Ein Zwerg im Märchen ist etwa 1 m groß.',
      ],
      bad: [
        'Ein Brotkrümel wiegt etwa 1 kg.',
        'Ein Schritt eines Menschen ist etwa 7 m lang.',
        'Ein Goldbarren von 1 kg passt in einen Fingerhut.',
      ],
      why: 'Ein Krümel ist sehr leicht, ein normaler Schritt etwa 70 cm lang und ein Zwerg etwa 1 m groß. Ein Kilogramm Gold hat ein Volumen von etwa 52 cm³ und passt nicht in einen Fingerhut.',
      fw: 'Mit Vergleichswerten aus dem Alltag prüft man, ob eine Zahlenangabe in der richtigen Größenordnung liegt.',
    }),
    mg.sq({
      k: 'goldsack',
      q: 'Wie schwer sind die Münzen im Sack zusammen?',
      text: 'Der Müller trug einen Sack mit 50 Goldmünzen nach Hause. Jede Münze wog 10 g. „Der Sack ist so schwer wie ein Ochse!“, jammerte er.',
      ok: '500 g, also viel leichter als ein Ochse.',
      bad: ['5 kg, also so schwer wie ein Kind.', '50 kg, also so schwer wie ein Hund.', '500 kg, also so schwer wie ein Ochse.'],
      why: '50 Münzen mal 10 g sind 500 g. Das ist ein halbes Kilogramm und gar nicht mit dem Gewicht eines Ochsen von etwa 500 kg zu vergleichen.',
      fw: 'Mehrere gleiche Körper haben zusammen die Masse: Anzahl mal Masse eines Körpers. Beim Umrechnen von Gramm in Kilogramm teilt man durch 1 000.',
    }),
    mg.cz({
      k: 'geschwindigkeit-luecke',
      q: 'Ergänze die Formel für die Geschwindigkeit.',
      seg: ['Die Geschwindigkeit berechnet man, indem man den Weg ', ' die Zeit teilt.'],
      acc: [['durch']],
      sol: 'durch',
      why: 'Die Formel lautet v = s : t. Der Weg steht im Zähler, die Zeit im Nenner.',
      fw: 'Geschwindigkeit ist Weg pro Zeit. Typische Einheiten sind m/s und km/h.',
    }),
    mg.cz({
      k: 'dichte-luecke',
      q: 'Ergänze die Formel für die Dichte.',
      seg: ['Die Dichte ρ berechnet man als Masse geteilt durch das ', '.'],
      acc: [['Volumen']],
      sol: 'Volumen',
      why: 'Die Formel lautet ρ = m : V. Die Dichte gibt an, wie viel Masse in einem bestimmten Volumen steckt.',
      fw: 'Stoffe mit hoher Dichte, wie Gold, sind bei gleichem Volumen viel schwerer als Stoffe mit niedriger Dichte.',
    }),
    mg.pm({
      k: 'groesse-einheit',
      q: 'Ordne jeder Größe aus den Geschichten eine passende Einheit zu.',
      pairs: [
        ['Weg', 'Kilometer'],
        ['Zeit', 'Stunde'],
        ['Masse', 'Kilogramm'],
        ['Volumen', 'Liter'],
      ],
      leftTitle: 'Größe',
      rightTitle: 'Einheit',
      why: 'Wege misst man in Metern oder Kilometern, Zeiten in Sekunden oder Stunden. Die Masse gibt man in Kilogramm an, das Volumen in Litern oder Kubikzentimetern.',
      fw: 'Jede physikalische Größe hat ihre eigene Art von Einheit. Man darf Einheiten verschiedener Größen nicht verwechseln.',
    }),
    mg.ce({
      k: 'skalierung',
      q: 'Wenn man Längen verändert, ändern sich andere Größen mit. Ordne jeder Änderung die Folge zu.',
      leftTitle: 'Änderung',
      rightTitle: 'Folge',
      pairs: [
        ['Die Länge eines Körpers wird verzehnfacht.', 'Sein Volumen wird 1 000-mal so groß.'],
        ['Die Seitenlänge eines Quadrats wird verdoppelt.', 'Seine Fläche wird 4-mal so groß.'],
        ['Man geht doppelt so schnell (gleiche Zeit).', 'Man kommt doppelt so weit.'],
        ['Das Volumen wird verdoppelt (gleicher Stoff).', 'Die Masse wird doppelt so groß.'],
      ],
      why: 'Verzehnfacht man Länge, Breite und Höhe, wächst das Volumen mit 10 · 10 · 10 = 1 000. Beim Quadrat gilt 2 · 2 = 4. Beim doppelten Tempo verdoppelt sich der Weg, und gleicher Stoff bedeutet gleiche Dichte.',
      fw: 'Länge, Fläche und Volumen wachsen nicht gleich schnell. Deshalb sind Riesen im Märchen für die Physik problematisch.',
    }),
    mg.mc({
      k: 'riese-masse-mc',
      q: 'Ein Riese ist in allen Richtungen 10-mal so groß wie ein Mensch und aus dem gleichen Stoff. Wie viel mal so schwer ist er?',
      ok: '1 000-mal so schwer',
      bad: ['10-mal so schwer', '100-mal so schwer', '30-mal so schwer'],
      why: 'Das Volumen wächst mit der dritten Potenz: 10 · 10 · 10 = 1 000. Bei gleicher Dichte ist die Masse ebenfalls 1 000-mal so groß.',
      fw: 'Wenn man alle drei Richtungen eines Körpers verzehnfacht, wächst sein Volumen auf das Tausendfache. Die Masse folgt dem Volumen.',
      instr: 'Wähle die richtige Antwort:',
    }),
  ],
)

export const PHYSIK_ERG_WAHL_PART6: PhysikErgTopic[] = [maerchenGroessen]
