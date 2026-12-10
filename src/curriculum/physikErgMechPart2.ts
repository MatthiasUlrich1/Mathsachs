/**
 * Physik-Ergaenzungspool, Gruppe Mechanik, Teil 2: Chaos, Schwingungsenergie, Wuerfe,
 * Anfangsbedingungen/Ueberlagerung, Gleichgewichtsarten. Alle Aufgaben handgeschrieben,
 * dedupeKey `ph:erg:mech:<slug>:<fakt>`. Rechnungen mit g = 10 m/s^2 (in den Aufgaben genannt).
 */
import { makeKit, withScenarioGroups } from './physikErgMechKit'
import { iconBelongTask, mixedVariants } from './taskHelpers'
import { cdSamplesFromFunction, cdVariant, swVariant } from './physikErgWidgetKit'
import type { Task, Topic } from './types'

// ═══ 6. Ordnung und Chaos bei Bewegungen (rs) ═══════════════════════════════════
const OC = makeKit('ordnung-chaos')

const ordnungChaos: Topic['generate'] = mixedVariants(
  () =>
    OC.ms({
      f: 'ms-determinismus',
      q: 'Welche Aussagen über deterministische und chaotische Bewegungen sind richtig?',
      ok: [
        'Bei einer deterministischen Bewegung führen gleiche Anfangsbedingungen immer zum gleichen Verlauf.',
        'Beim Doppelpendel können winzige Unterschiede beim Start nach kurzer Zeit zu ganz anderen Bahnen führen.',
      ],
      bad: [
        'Chaotische Bewegungen folgen keinen physikalischen Gesetzen.',
        'Mit einem schnelleren Computer lässt sich das Wetter für beliebig lange Zeit genau vorhersagen.',
      ],
      e: 'Auch chaotische Systeme folgen festen Gesetzen. Sie reagieren aber so empfindlich auf kleine Änderungen am Start, dass Vorhersagen nur für kurze Zeit gelingen. Mehr Rechenleistung hilft nicht gegen die ungenaue Messung des Anfangszustands.',
      fw: 'Chaos bedeutet nicht Zufall: Die Gesetze sind bekannt, doch winzige Unterschiede im Anfangszustand wachsen schnell an.',
    }),
  (rng) =>
    OC.pair(rng, {
      f: 'pair-systeme-vorhersage',
      q: 'Ordne jedem System zu, wie gut sich sein Verlauf vorhersagen lässt.',
      left: ['Bahn der Erde um die Sonne', 'Doppelpendel mit großem Ausschlag', 'Fadenpendel mit kleinem Ausschlag', 'Wetter in drei Wochen'],
      right: ['über sehr lange Zeit genau vorhersagbar', 'schon nach kurzer Zeit unvorhersagbar', 'regelmäßig, jede Schwingung gleich', 'nur wenige Tage verlässlich'],
      e: 'Planetenbahnen sind sehr regelmäßig. Das Fadenpendel schwingt bei kleinem Ausschlag immer gleich. Doppelpendel und Wetter sind empfindlich gegenüber kleinen Unterschieden im Start.',
      fw: 'Regelmäßige Bewegungen lassen sich weit vorausberechnen. Bei chaotischen Systemen wächst der Fehler der Vorhersage schnell.',
    }),
  (rng) =>
    OC.sort(rng, {
      f: 'sort-divergenz',
      q: 'Zwei Doppelpendel werden fast gleich gestartet. Bringe die Beobachtungen in die richtige zeitliche Reihenfolge.',
      items: [
        'Beide Doppelpendel starten mit fast gleichem Winkel.',
        'Anfangs laufen beide Bewegungen kaum unterscheidbar ab.',
        'Der kleine Unterschied wächst von Schwung zu Schwung.',
        'Nach einiger Zeit schwingen die beiden Pendel völlig verschieden.',
      ],
      sol: 'gleicher Start, gleicher Anfang, wachsender Unterschied, völlig verschieden',
      e: 'Bei Chaos wächst ein kleiner Unterschied am Anfang schnell an. Zuerst sind die Bahnen kaum zu unterscheiden, später gar nicht mehr ähnlich.',
      fw: 'Das Anwachsen kleiner Unterschiede nennt man empfindliche Abhängigkeit von den Anfangsbedingungen.',
    }),
  () =>
    OC.draw({
      f: 'draw-regelmaessig',
      q: 'Ein Pendel schwingt regelmäßig. Seine Auslenkung (in cm) nach 0, 1, 2, 3 und 4 s beträgt: 2, 0, −2, 0, 2. Zeichne den Verlauf als Zickzacklinie mit den Strecken zwischen den fünf Punkten (waagerecht: Zeit in s, senkrecht: Auslenkung in cm).',
      xMax: 4,
      yMax: 2,
      yMin: -2,
      segments: [
        [0, 2, 1, 0],
        [1, 0, 2, -2],
        [2, -2, 3, 0],
        [3, 0, 4, 2],
      ],
      sol: 'Strecken (0|2)–(1|0)–(2|−2)–(3|0)–(4|2)',
      e: 'Die Punkte (0|2), (1|0), (2|−2), (3|0) und (4|2) werden der Reihe nach verbunden. Das Muster wiederholt sich regelmäßig: so sieht eine periodische Bewegung im Diagramm aus.',
      fw: 'Regelmäßige Bewegungen erkennt man im Diagramm an einem sich wiederholenden Muster. Chaotische Verläufe wiederholen ihr Muster nicht.',
    }),
  (rng) =>
    OC.mc(rng, {
      f: 'mc-was-ist-chaos',
      q: 'Was bedeutet „Chaos“ in der Physik?',
      ok: 'Das Verhalten folgt Gesetzen, aber winzige Unterschiede am Start wachsen stark an.',
      bad: ['Das Verhalten hat keine Ursache und ist reiner Zufall.', 'Das Verhalten wiederholt sich nach immer genau derselben Zeit.', 'Das Verhalten tritt nur bei sehr schweren Körpern auf.'],
      e: 'Chaotische Systeme sind deterministisch: Ihr Verlauf ist durch Gesetze festgelegt. Wegen der starken Empfindlichkeit gegenüber dem Anfangszustand ist er aber auf lange Sicht nicht vorhersagbar.',
      fw: 'Beispiele für chaotische Systeme: Doppelpendel, Wetter, die Kugel im Roulette-Kessel nach vielen Umläufen.',
    }),
  () =>
    OC.txt({
      f: 'txt-deterministisch',
      q: 'Wie nennt man eine Bewegung, bei der gleiche Anfangsbedingungen immer zum gleichen Verlauf führen, es also keinen Zufall gibt?',
      acc: ['deterministisch', 'determiniert'],
      sol: 'deterministisch',
      e: 'Eine Bewegung, deren Verlauf durch den Anfangszustand und die Gesetze eindeutig festgelegt ist, heißt deterministisch.',
      fw: 'Auch chaotische Bewegungen sind deterministisch. Weil man den Anfangszustand nie unendlich genau kennt, sind sie trotzdem schwer vorherzusagen.',
    }),
  (rng) =>
    OC.pair(rng, {
      f: 'cause-kleine-aenderung',
      q: 'Ein System wird mit einer winzigen Änderung neu gestartet. Ordne die Wirkung zu.',
      left: ['Zwei Billardkugeln werden mit fast gleichem Winkel gestoßen und stoßen mehrfach an Banden.', 'Ein Wettermodell startet mit leicht geänderten Messwerten.', 'Ein Fadenpendel mit kleinem Ausschlag wird minimal anders losgelassen.'],
      right: ['Nach mehreren Stößen enden die Kugeln an ganz verschiedenen Stellen.', 'Nach ein bis zwei Wochen weichen die Vorhersagen stark voneinander ab.', 'Die Schwingung bleibt praktisch gleich.'],
      cause: ['Änderung am Start', 'Folge'],
      instr: 'Ordne jeder Änderung die Folge zu.',
      e: 'Billard und Wetter reagieren empfindlich auf den Start, kleine Unterschiede wachsen. Das Fadenpendel mit kleinem Ausschlag ist dagegen gutmütig: kleine Unterschiede bleiben klein.',
      fw: 'Ob kleine Unterschiede anwachsen oder klein bleiben, entscheidet, ob ein System chaotisch oder regelmäßig ist.',
    }),
  (rng) =>
    OC.mc(rng, {
      f: 'mc-wettervorhersage',
      q: 'Der Wetterdienst sagt das Wetter für morgen zuverlässig voraus, für den Tag in drei Wochen aber nicht. Warum?',
      ok: 'Kleine Messfehler am Anfang wachsen im Wettersystem mit der Zeit stark an.',
      bad: ['Das Wetter folgt keinen Naturgesetzen.', 'Die Wetterdienste messen nur morgens.', 'Nach drei Wochen ist die Erde auf einer anderen Bahn.'],
      e: 'Die Atmosphäre ist ein chaotisches System. Messungen haben immer kleine Fehler, und diese wachsen im Rechenmodell von Tag zu Tag an.',
      fw: 'Deshalb gibt es verlässliche Wettervorhersagen nur für einige Tage im Voraus, auch bei sehr leistungsfähigen Computern.',
    }),
  () =>
    OC.ms({
      f: 'ms-regelmaessige-bewegungen',
      q: 'Welche Bewegungen sind regelmäßig und lassen sich gut vorhersagen?',
      ok: ['Die Schwingung des Pendels einer Standuhr', 'Die Bahn der Erde um die Sonne'],
      bad: ['Die Bahn eines Doppelpendels mit großem Ausschlag', 'Der Weg eines Blattes im Herbstwind'],
      e: 'Uhrpendel und Planetenbahn wiederholen sich in festen Abständen. Doppelpendel und Blatt im Wind reagieren auf kleinste Einflüsse und sind kaum vorhersagbar.',
      fw: 'Regelmäßige Bewegungen sind periodisch: Sie wiederholen sich nach einer festen Zeit.',
    }),
  () =>
    OC.cloze({
      f: 'cloze-empfindlich',
      q: 'Ergänze den Satz über chaotische Systeme.',
      segs: ['Chaotische Systeme hängen sehr ', ' von den Anfangsbedingungen ab. Vorhersagen sind deshalb nur für eine ', ' Zeit möglich.'],
      acc: [['empfindlich', 'stark'], ['kurze', 'begrenzte']],
      sol: 'empfindlich; kurze',
      e: 'Kleine Unterschiede im Anfangszustand führen zu stark abweichenden Verläufen. Daher sind Prognosen nur für kurze Zeit sinnvoll.',
      fw: 'Die Zeit, bis Prognosen unbrauchbar werden, nennt man Vorhersagehorizont. Beim Wetter beträgt er etwa ein bis zwei Wochen.',
    }),
  (rng) =>
    OC.pair(rng, {
      f: 'pair-verlaeufe',
      q: 'Ordne jede Beschreibung eines Diagramms der passenden Bewegungsart zu.',
      left: ['Wellenlinie mit immer demselben Muster', 'Kurve, die nie dasselbe Muster wiederholt und scheinbar wirr verläuft', 'Wellenlinie, die immer flacher wird'],
      right: ['regelmäßige Schwingung', 'chaotische Bewegung', 'gedämpfte Schwingung'],
      e: 'Gleiches Muster bedeutet periodisch. Ein nie wiederkehrendes, wirres Muster ist typisch für Chaos. Immer kleinere Ausschläge zeigen eine gedämpfte Schwingung.',
      fw: 'Aus dem Verlauf im Diagramm lässt sich die Art der Bewegung erkennen.',
    }),
  () =>
    OC.draw({
      f: 'draw-billard-bande',
      q: 'Eine Billardkugel startet bei (0|0), trifft an der Bande bei (4|4) auf und wird wie ein Lichtstrahl reflektiert. Zeichne ihre Bahn bis zum Punkt (8|0). Starte man sie genauso noch einmal, nimmt sie wieder dieselbe Bahn.',
      xMax: 8,
      yMax: 4,
      segments: [
        [0, 0, 4, 4],
        [4, 4, 8, 0],
      ],
      sol: 'Strecken (0|0)–(4|4) und (4|4)–(8|0)',
      e: 'Die Kugel läuft von (0|0) zur Bande bei (4|4) und wird dort so reflektiert, dass Einfalls- und Ausfallswinkel gleich sind: weiter nach (8|0). Gleicher Start ergibt dieselbe Bahn, das ist eine deterministische Bewegung.',
      fw: 'Bei einem einzigen Stoß ist die Bahn leicht vorhersagbar. Erst nach vielen Stößen wächst ein winziger Anfangsfehler stark an.',
    }),
  () =>
    OC.txt({
      f: 'txt-doppelpendel',
      q: 'Wie heißt das Pendel aus zwei aneinander gehängten Stäben, das bei großem Ausschlag chaotisch schwingt?',
      acc: ['Doppelpendel'],
      sol: 'Doppelpendel',
      e: 'Das Doppelpendel besteht aus einem zweiten Pendel am Ende des ersten. Seine Bewegung ist bei großen Ausschlägen chaotisch.',
      fw: 'Das Doppelpendel ist ein Standardbeispiel für Chaos in der Mechanik, weil man es leicht nachbauen kann.',
    }),
  () =>
    OC.click({
      f: 'click-fehler-waechst',
      q: 'Der Fehler einer Wettervorhersage verdoppelt sich jeden Tag. Am Start (Tag 0) beträgt er 1 Einheit. Tippe im Diagramm (waagerecht: Tage, senkrecht: Fehler in Einheiten) die Punkte für Tag 0, 1, 2 und 3.',
      points: [[0, 1], [1, 2], [2, 4], [3, 8]],
      xMax: 4,
      yMax: 8,
      sol: '(0|1), (1|2), (2|4), (3|8)',
      e: 'Der Fehler verdoppelt sich täglich: 1, 2, 4, 8. Die Punkte (0|1), (1|2), (2|4) und (3|8) steigen immer steiler an.',
      fw: 'Wächst ein Fehler in gleichen Zeitabschnitten um denselben Faktor, nennt man das exponentielles Wachstum. Es begrenzt die Vorhersagbarkeit chaotischer Systeme.',
    }),
)

// ═══ 7. Energieumwandlungen bei Schwingungen (rs) ═══════════════════════════════
const SE = makeKit('schwingungsenergie')

const schwingungsenergie: Topic['generate'] = mixedVariants(
  (rng) =>
    SE.pair(rng, {
      f: 'pair-stellungen',
      q: 'Ordne jeder Pendelstellung die passende Energieaussage zu.',
      left: ['Fadenpendel im Umkehrpunkt (höchste Stelle)', 'Fadenpendel im tiefsten Punkt', 'Federpendel im untersten Umkehrpunkt', 'Federpendel beim Durchgang durch die Ruhelage'],
      right: ['größte potenzielle Energie, kinetische Energie null', 'größte kinetische Energie, kleinste potenzielle Energie', 'größte Spannenergie der Feder, Geschwindigkeit null', 'größte Geschwindigkeit, kinetische Energie am größten'],
      e: 'Im Umkehrpunkt steht der Körper kurz still: Dort steckt die Energie in der Höhe (Fadenpendel) oder in der Spannung der Feder. Beim Durchgang durch die tiefste Stelle bzw. Ruhelage ist die Geschwindigkeit am größten.',
      fw: 'Bei Schwingungen wechselt die Energie zwischen Lage- oder Spannenergie und Bewegungsenergie hin und her.',
    }),
  (rng) =>
    SE.mc(rng, {
      f: 'mc-schnellste-stelle',
      q: 'An welcher Stelle ist ein Fadenpendel am schnellsten?',
      ok: 'im tiefsten Punkt, beim Durchgang durch die Ruhelage',
      bad: ['in den beiden Umkehrpunkten', 'auf halber Höhe, bevor es umkehrt', 'dort, wo es am langsamsten ist'],
      e: 'Auf dem Weg nach unten wandelt sich potenzielle Energie in kinetische Energie um. Im tiefsten Punkt ist die potenzielle Energie am kleinsten und die kinetische Energie am größten.',
      fw: 'Ohne Reibung gilt: E_pot + E_kin bleibt konstant. Am tiefsten Punkt ist E_pot am kleinsten, also E_kin am größten.',
    }),
  () =>
    SE.ms({
      f: 'ms-gedaempft',
      q: 'Welche Aussagen über gedämpfte und ungedämpfte Schwingungen sind richtig?',
      ok: [
        'Bei einer gedämpften Schwingung wird mechanische Energie durch Reibung in Wärme umgewandelt.',
        'Bei einem Fadenpendel ohne Reibung bleibt die Summe aus potenzieller und kinetischer Energie gleich.',
      ],
      bad: [
        'Bei einer gedämpften Schwingung wächst die Amplitude mit der Zeit.',
        'Beim Durchgang durch die Ruhelage ist die potenzielle Energie des Fadenpendels am größten.',
      ],
      e: 'Reibung entzieht dem Pendel Energie, daher nimmt die Amplitude ab. Ohne Reibung bleibt die Gesamtenergie erhalten. In der Ruhelage ist die kinetische, nicht die potenzielle Energie maximal.',
      fw: 'Dämpfung durch Reibung heißt: Die Schwingung klingt ab. Eine ungedämpfte Schwingung erhält man nur, wenn man Energie nachliefert.',
    }),
  () =>
    SE.num({
      f: 'epot-pendel',
      q: 'Die Kugel eines Fadenpendels (Masse 0,1 kg) wird 20 cm über dem tiefsten Punkt losgelassen. Wie groß ist ihre potenzielle Energie dort, bezogen auf den tiefsten Punkt? Rechne mit g = 10 N/kg und gib die Energie in J an.',
      v: 0.2,
      dec: true,
      u: 'J',
      sol: '0,2 J',
      e: 'E_pot = m · g · h = 0,1 kg · 10 N/kg · 0,2 m = 0,2 J.',
      fw: 'Die potenzielle Energie im Umkehrpunkt ist die gesamte mechanische Energie des reibungsfrei schwingenden Pendels.',
    }),
  () =>
    SE.num({
      f: 'ekin-zwischenstellung',
      q: 'Ein reibungsfrei schwingendes Pendel hat im Umkehrpunkt 0,5 J potenzielle Energie (bezogen auf den tiefsten Punkt). In einer Zwischenstellung beträgt die potenzielle Energie noch 0,2 J. Wie groß ist dort die kinetische Energie? Gib sie in J an.',
      v: 0.3,
      dec: true,
      u: 'J',
      sol: '0,3 J',
      e: 'Die Gesamtenergie bleibt 0,5 J. Also: E_kin = E_gesamt − E_pot = 0,5 J − 0,2 J = 0,3 J.',
      fw: 'Ohne Reibung gilt der Energieerhaltungssatz der Mechanik: E_pot + E_kin = konstant.',
    }),
  () =>
    SE.num({
      f: 'schaukel-nach-drei',
      q: 'Eine Schaukel hat anfangs 80 J Schwingungsenergie. Bei jeder Schwingung gehen 10 J durch Reibung in Wärme über, und niemand schiebt an. Wie viel Schwingungsenergie ist nach 3 Schwingungen noch übrig? Gib sie in J an.',
      v: 50,
      u: 'J',
      e: 'Verlust nach 3 Schwingungen: 3 · 10 J = 30 J. Übrig: 80 J − 30 J = 50 J.',
      fw: 'Die verlorene mechanische Energie steckt nach der Umwandlung als Wärme in Luft und Aufhängung. Sie ist nicht verschwunden, aber nicht mehr nutzbar.',
    }),
  () =>
    SE.num({
      f: 'hoehe-aus-epot',
      q: 'Eine Pendelkugel (Masse 0,2 kg) hat im Umkehrpunkt eine potenzielle Energie von 0,4 J, bezogen auf den tiefsten Punkt. Wie hoch über dem tiefsten Punkt befindet sie sich? Rechne mit g = 10 N/kg und gib die Höhe in cm an.',
      v: 20,
      u: 'cm',
      e: 'Aus E_pot = m · g · h folgt h = E_pot : (m · g) = 0,4 J : (0,2 kg · 10 N/kg) = 0,2 m = 20 cm.',
      fw: 'Mit h = E_pot : (m · g) lässt sich aus der Energie die Höhe des Umkehrpunktes bestimmen.',
    }),
  cdVariant({
    key: SE.dk('draw-amplitude-halbiert'),
    question: 'Die Amplitude einer gedämpften Schwingung beträgt anfangs 8 cm und halbiert sich bei jeder vollen Schwingung. Zeichne den Verlauf der Amplitude (waagerecht: Anzahl der Schwingungen, senkrecht: Amplitude in cm) von 0 bis 4 Schwingungen.',
    xAxis: { min: 0, max: 4, step: 1, label: 'Schwingungen' },
    yAxis: { min: 0, max: 8, step: 1, label: 'Amplitude in cm' },
    target: { type: 'samples', points: cdSamplesFromFunction((n) => 8 * 0.5 ** n, 0, 4, 33) },
    tolerance: { abs: 0.8 },
    features: [
      { type: 'startsAt', y: 8, tol: 0.8 },
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 4 },
    ],
    solution: 'Kurve von 8 cm bei 0 Schwingungen über 4 cm, 2 cm und 1 cm zu etwa 0,5 cm bei 4 Schwingungen, immer flacher fallend.',
    explanation: 'Halbieren in jedem Schritt: 8 cm, 4 cm, 2 cm, 1 cm, 0,5 cm. Die Kurve fällt anfangs steil und wird immer flacher, sie erreicht die Null nie ganz.',
    fw: 'Eine gedämpfte Schwingung verliert in jeder Schwingung einen Teil ihrer Energie. Die Amplitude nimmt dadurch immer weiter ab.',
  }),
  swVariant({
    key: SE.dk('stoppuhr-pendel'),
    question: 'Ein Fadenpendel schwingt für einen Versuch zur Energieumwandlung hin und her. Miss mit der Stoppuhr die Zeit für vier volle Schwingungen.',
    mode: 'measure',
    duration: 6,
    animation: { kind: 'pendulum', periods: 4 },
    solution: '6 s (±0,3 s) für vier Schwingungen',
    explanation: 'Vier volle Schwingungen dauern 6 s, eine Schwingung also 6 s : 4 = 1,5 s. In dieser Zeit durchläuft das Pendel den tiefsten Punkt zweimal, dort ist die kinetische Energie jeweils am größten.',
    fw: 'Bei jeder Schwingung wandelt sich Lageenergie in Bewegungsenergie und zurück. Die Schwingungsdauer misst man genauer, wenn man mehrere Schwingungen auf einmal stoppt.',
  }),
  (rng) =>
    SE.pair(rng, {
      f: 'pair-daempfung-amplitude',
      q: 'Ordne jedem Fall zu, wie sich die Amplitude entwickelt.',
      left: ['Pendeluhr mit Antrieb durch ein Gewicht', 'Schaukel, die man nicht mehr anschiebt', 'Schaukel, die man im richtigen Takt anschiebt'],
      right: ['Die Amplitude bleibt gleich.', 'Die Amplitude nimmt ab.', 'Die Amplitude wächst.'],
      e: 'Das Gewicht gleicht die Reibungsverluste der Uhr aus. Ohne Anschieben verliert die Schaukel Energie durch Reibung. Im Takt angeschoben kommt mehr Energie hinzu, als verloren geht.',
      fw: 'Ob die Amplitude gleich bleibt, abnimmt oder wächst, hängt von der Bilanz aus zugeführter und durch Reibung verlorener Energie ab.',
    }),
  (rng) =>
    SE.pair(rng, {
      f: 'cause-reibung-energiezufuhr',
      q: 'Ordne jeder Ursache die Wirkung auf die Schwingung zu.',
      left: ['Reibung an Luft und Aufhängung', 'Die Schaukel wird im Takt angeschoben.', 'Es wird keine Energie nachgeliefert.'],
      right: ['Mechanische Energie wird in Wärme umgewandelt.', 'Die Schwingung erhält Energie, die Amplitude bleibt oder wächst.', 'Die Schwingung klingt ab.'],
      cause: ['Ursache', 'Wirkung'],
      e: 'Reibung wandelt Schwingungsenergie in Wärme um. Anschieben liefert Energie nach. Fehlt die Energiezufuhr, verliert die Schwingung durch Reibung an Amplitude und klingt ab.',
      fw: 'Energieverluste durch Reibung sind die Ursache der Dämpfung. Energiezufuhr in passendem Takt hält die Schwingung am Laufen.',
    }),
  (rng) =>
    SE.sort(rng, {
      f: 'sort-viertelschwingung',
      q: 'Das Fadenpendel wird am Umkehrpunkt losgelassen und schwingt reibungsfrei. Bringe die Vorgänge in die richtige Reihenfolge.',
      items: [
        'Im höchsten Punkt hat die Kugel nur potenzielle Energie.',
        'Beim Herabschwingen wird potenzielle in kinetische Energie umgewandelt.',
        'Im tiefsten Punkt hat die Kugel nur kinetische Energie und ist am schnellsten.',
        'Beim Hochschwingen wird kinetische wieder in potenzielle Energie umgewandelt.',
      ],
      sol: 'oben, herab, tiefster Punkt, wieder hoch',
      e: 'Die Energie wandelt sich vom höchsten Punkt über den tiefsten Punkt wieder zurück: potenzielle Energie, kinetische Energie, wieder potenzielle Energie.',
      fw: 'Ohne Reibung erreicht das Pendel auf der anderen Seite wieder dieselbe Höhe.',
    }),
  () =>
    SE.cloze({
      f: 'cloze-energieformen',
      q: 'Ergänze die Energieformen beim Fadenpendel.',
      segs: ['Im Umkehrpunkt hat das Fadenpendel die größte ', ' Energie, im tiefsten Punkt die größte ', ' Energie.'],
      acc: [['potenzielle', 'Lageenergie', 'Höhenenergie'], ['kinetische', 'Bewegungsenergie']],
      sol: 'potenzielle; kinetische',
      e: 'Oben ist die Kugel am höchsten und ruht kurz: größte potenzielle Energie. Unten ist sie am schnellsten: größte kinetische Energie.',
      fw: 'Potenzielle Energie (Lageenergie) hängt von der Höhe ab, kinetische Energie (Bewegungsenergie) von der Geschwindigkeit.',
    }),
  () =>
    SE.txt({
      f: 'txt-gedaempft',
      q: 'Wie nennt man eine Schwingung, deren Amplitude durch Reibung immer kleiner wird?',
      acc: ['gedämpfte Schwingung', 'gedämpft', 'gedaempft', 'gedaempfte Schwingung'],
      sol: 'gedämpfte Schwingung',
      e: 'Schwingungen, bei denen Reibung Energie entzieht, heißen gedämpft. Ihre Amplitude nimmt ab.',
      fw: 'Gegenstück: die ungedämpfte Schwingung, bei der Energie nachgeliefert wird oder keine Reibung auftritt.',
    }),
  (rng) =>
    SE.mc(rng, {
      f: 'mc-pendeluhr',
      q: 'Warum läuft eine Pendeluhr jahrelang weiter, ohne dass das Pendel ausschwingt?',
      ok: 'Ein Gewicht oder eine Feder führt ständig Energie nach, die die Reibungsverluste ausgleicht.',
      bad: ['In einem Pendel gibt es keine Reibung.', 'Das Pendel erzeugt bei jeder Schwingung neue Energie.', 'Die Erde schiebt das Pendel an.'],
      e: 'Das Pendel verliert durch Reibung Energie. Das absinkende Gewicht oder die Feder liefert genau so viel nach, dass die Amplitude gleich bleibt.',
      fw: 'Bei der Uhr wird die Schwingung durch Energiezufuhr aufrechterhalten. Energie wird nicht erzeugt, sondern aus der Lageenergie des Gewichts oder der Spannenergie der Feder genommen.',
    }),
)

// ═══ 8. Überlagerung von Bewegungen: Würfe (rs) ═════════════════════════════════
const WU = makeKit('wuerfe-ueberlagerung')

const wuerfeUeberlagerung: Topic['generate'] = withScenarioGroups(
  {
    [WU.dk('fallzeit-5m')]: 'ph:erg:mech:szenario-wu-waagerecht-5m',
    [WU.dk('wurfweite-waagerecht')]: 'ph:erg:mech:szenario-wu-waagerecht-5m',
    [WU.dk('click-aufprall')]: 'ph:erg:mech:szenario-wu-waagerecht-5m',
    [WU.dk('steigzeit-20ms')]: 'ph:erg:mech:szenario-wu-senkrecht-20ms',
    [WU.dk('steighoehe-20ms')]: 'ph:erg:mech:szenario-wu-senkrecht-20ms',
    [WU.dk('draw-parabel-punkte')]: 'ph:erg:mech:szenario-wu-parabel-8m',
    [WU.dk('click-scheitel')]: 'ph:erg:mech:szenario-wu-parabel-8m',
  },
  mixedVariants(
    (rng) =>
      WU.mc(rng, {
        f: 'mc-waagerechter-wurf',
        q: 'Ein Ball rollt von einer Tischkante und fliegt waagerecht davon. Welche Aussage über seine Bewegung stimmt (ohne Luftwiderstand)?',
        ok: 'Waagerecht bewegt er sich gleichförmig, senkrecht fällt er beschleunigt.',
        bad: ['In beiden Richtungen bewegt er sich gleichförmig.', 'In beiden Richtungen bewegt er sich beschleunigt.', 'Er fällt zuerst senkrecht und bewegt sich danach waagerecht.'],
        e: 'Die waagerechte Geschwindigkeit bleibt konstant, weil in dieser Richtung keine Kraft wirkt. Senkrecht wirkt die Gewichtskraft, der Ball fällt wie beim freien Fall. Beide Bewegungen überlagern sich.',
        fw: 'Beim waagerechten Wurf überlagern sich zwei unabhängige Bewegungen: gleichförmig waagerecht und beschleunigt senkrecht.',
      }),
    () =>
      WU.num({
        f: 'fallzeit-5m',
        q: 'Ein Ball verlässt eine 5 m hohe Kante waagerecht. Wie lange fällt er bis zum Boden? Rechne mit g = 10 m/s² (ohne Luftwiderstand) und gib die Zeit in s an. Hinweis: Aus h = ½ · g · t² folgt t = √(2h : g).',
        v: 1,
        u: 's',
        e: 't = √(2 · 5 m : 10 m/s²) = √1 s² = 1 s.',
        fw: 'Die Fallzeit beim waagerechten Wurf ist so groß wie beim freien Fall aus derselben Höhe. Die waagerechte Geschwindigkeit spielt dafür keine Rolle.',
      }),
    () =>
      WU.num({
        f: 'wurfweite-waagerecht',
        q: 'Eine Kugel rollt mit 3 m/s waagerecht von einer 5 m hohen Kante. Sie fällt 1 s lang. Wie weit vom Fuß der Kante landet sie? Gib die Wurfweite in m an.',
        v: 3,
        u: 'm',
        e: 'Waagerecht bewegt sich die Kugel gleichförmig: s = v · t = 3 m/s · 1 s = 3 m.',
        fw: 'Die Wurfweite beim waagerechten Wurf ist Abwurfgeschwindigkeit mal Fallzeit.',
      }),
    () =>
      WU.num({
        f: 'steigzeit-20ms',
        q: 'Ein Ball wird senkrecht nach oben mit 20 m/s geworfen. Wie lange steigt er bis zum höchsten Punkt? Rechne mit g = 10 m/s² (ohne Luftwiderstand) und gib die Zeit in s an.',
        v: 2,
        u: 's',
        e: 'Pro Sekunde nimmt die Geschwindigkeit um 10 m/s ab. Von 20 m/s bis 0 dauert es t = 20 m/s : 10 m/s² = 2 s.',
        fw: 'Beim senkrechten Wurf nach oben wird der Ball von der Erdanziehung abgebremst. Im höchsten Punkt ist seine Geschwindigkeit null.',
      }),
    () =>
      WU.num({
        f: 'steighoehe-20ms',
        q: 'Ein Ball wird senkrecht nach oben mit 20 m/s geworfen und steigt 2 s lang. Seine Geschwindigkeit nimmt dabei gleichmäßig von 20 m/s auf 0 m/s ab. Welche Höhe erreicht er? Gib die Höhe in m an.',
        v: 20,
        u: 'm',
        e: 'Mittlere Geschwindigkeit beim Steigen: (20 m/s + 0 m/s) : 2 = 10 m/s. Höhe = 10 m/s · 2 s = 20 m.',
        fw: 'Weil die Geschwindigkeit gleichmäßig abnimmt, darf man mit dem Mittelwert aus Anfangs- und Endgeschwindigkeit rechnen.',
      }),
    cdVariant({
      key: WU.dk('draw-parabel-punkte'),
      question: 'Ein Ball fliegt eine Wurfbahn mit der Höhe y = x · (8 − x) : 4 (x und y in m). Berechne einige Werte und zeichne die Wurfbahn von x = 0 bis x = 8 m (waagerecht: Weite x in m, senkrecht: Höhe y in m).',
      xAxis: { min: 0, max: 8, step: 1, label: 'Weite x in m' },
      yAxis: { min: 0, max: 5, step: 1, label: 'Höhe y in m' },
      target: { type: 'samples', points: cdSamplesFromFunction((x) => (x * (8 - x)) / 4, 0, 8, 65) },
      tolerance: { abs: 0.45 },
      features: [{ type: 'maximum', x: 4, tol: 1, value: 4, valueTol: 0.6 }],
      solution: 'Symmetrische Parabel durch (0|0), (2|3), (4|4), (6|3) und (8|0) mit dem Scheitel bei (4|4).',
      explanation: 'x = 0: y = 0. x = 2: 2 · 6 : 4 = 3. x = 4: 4 · 4 : 4 = 4. x = 6: 6 · 2 : 4 = 3. x = 8: y = 0. Die Punkte bilden eine symmetrische Parabel mit dem Scheitel bei (4|4).',
      fw: 'Die Wurfbahn beim schrägen Wurf ist eine Parabel. Sie ist symmetrisch zum Scheitelpunkt.',
    }),
    () =>
      WU.click({
        f: 'click-scheitel',
        q: 'Die Wurfbahn eines Balls geht durch die Punkte (0|0), (2|3), (4|4), (6|3) und (8|0). Tippe den Scheitelpunkt, also den höchsten Punkt der Bahn, an.',
        points: [[4, 4]],
        xMax: 8,
        yMax: 6,
        sol: '(4|4)',
        e: 'Der höchste Punkt der Bahn hat den größten y-Wert: (4|4). Dort ist die senkrechte Geschwindigkeit null, der Ball bewegt sich nur waagerecht.',
        fw: 'Im Scheitelpunkt ist der senkrechte Anteil der Geschwindigkeit null. Die waagerechte Geschwindigkeit bleibt unverändert.',
      }),
    () =>
      WU.click({
        f: 'click-aufprall',
        q: 'Ein Ball verlässt eine 5 m hohe Kante (Punkt (0|5)) waagerecht mit 4 m/s. Er fällt 1 s lang. Tippe den Punkt an, an dem er auf dem Boden (y = 0) auftrifft (Angaben in m).',
        points: [[4, 0]],
        xMax: 8,
        yMax: 6,
        sol: '(4|0)',
        e: 'Waagerechter Weg in 1 s: 4 m/s · 1 s = 4 m. Der Ball landet bei x = 4 m auf dem Boden, also im Punkt (4|0).',
        fw: 'Den Aufprallpunkt erhält man aus Fallzeit und waagerechter Geschwindigkeit.',
      }),
    () =>
      WU.ms({
        f: 'ms-ueberlagerung',
        q: 'Welche Aussagen über Überlagerung von Bewegungen sind richtig?',
        ok: [
          'Die waagerechte und die senkrechte Bewegung laufen unabhängig voneinander ab.',
          'Beim schrägen Wurf entsteht ohne Luftwiderstand eine Wurfparabel.',
        ],
        bad: [
          'Je größer die waagerechte Geschwindigkeit, desto später trifft der Ball bei gleicher Abwurfhöhe auf dem Boden auf.',
          'Im Scheitelpunkt der Wurfbahn ist die Geschwindigkeit des Balls null.',
        ],
        e: 'Die Fallzeit hängt nur von der Höhe ab, nicht von der waagerechten Geschwindigkeit. Im Scheitelpunkt ist nur der senkrechte Anteil null, der waagerechte bleibt bestehen.',
        fw: 'Das Prinzip der ungestörten Überlagerung: Bewegungen in verschiedenen Richtungen beeinflussen sich nicht.',
      }),
    (rng) =>
      WU.pair(rng, {
        f: 'pair-wurfarten-bahn',
        q: 'Ordne jeder Bewegung die Bahnform zu.',
        left: ['senkrechter Wurf nach oben', 'freier Fall', 'waagerechter Wurf', 'schräger Wurf'],
        right: ['Gerade nach oben und wieder zurück', 'senkrechte Gerade nach unten', 'halbe Parabel (nach unten gebogen)', 'Parabel mit Scheitelpunkt'],
        e: 'Beim senkrechten Wurf und beim freien Fall gibt es nur eine Bewegungsrichtung. Der waagerechte Wurf ist ein Parabelast, der schräge Wurf eine vollständige Parabel mit höchstem Punkt.',
        fw: 'Je nachdem, ob und wie die Anfangsgeschwindigkeit gerichtet ist, entstehen verschiedene Bahnformen.',
      }),
    (rng) =>
      WU.sort(rng, {
        f: 'sort-wurfwinkel-weite',
        q: 'Ein Ball wird bei gleicher Abwurfgeschwindigkeit und ohne Luftwiderstand vom Boden unter verschiedenen Winkeln abgeworfen. Ordne die Winkel nach der Wurfweite, die kleinste Weite zuerst.',
        items: ['Abwurfwinkel 10°', 'Abwurfwinkel 20°', 'Abwurfwinkel 30°', 'Abwurfwinkel 45°'],
        sol: '10° < 20° < 30° < 45°',
        e: 'Bei gleicher Geschwindigkeit ist die Wurfweite beim Winkel 45° am größten. Zu 10°, 20° und 30° gehören immer größere Weiten.',
        fw: 'Ohne Luftwiderstand fliegt ein Ball vom Boden aus bei 45° am weitesten. Flachere und steilere Winkel führen zu kleineren Weiten.',
      }),
    () =>
      WU.txt({
        f: 'txt-bahnform-schraeg',
        q: 'Welche Form hat die Bahn eines schräg geworfenen Balls ohne Luftwiderstand?',
        acc: ['Parabel', 'Wurfparabel'],
        sol: 'Parabel (Wurfparabel)',
        e: 'Die gleichförmige waagerechte Bewegung und die beschleunigte senkrechte Bewegung ergeben zusammen eine Parabel.',
        fw: 'Mit Luftwiderstand weicht die Bahn leicht von der Parabel ab, etwa beim Federball.',
      }),
    () =>
      WU.num({
        f: 'wasserstrahl-weite',
        q: 'Aus einem waagerecht gehaltenen Schlauch in 1,25 m Höhe spritzt Wasser mit 4 m/s. Die Fallzeit bis zum Boden beträgt 0,5 s. Wie weit vom Schlauchende trifft der Strahl auf den Boden? Gib die Weite in m an.',
        v: 2,
        u: 'm',
        e: 'Waagerecht bewegt sich das Wasser gleichförmig: s = v · t = 4 m/s · 0,5 s = 2 m.',
        fw: 'Ein Wasserstrahl ist ein Beispiel für den waagerechten Wurf: Jedes Wasserteilchen folgt einer Parabelbahn.',
      }),
    (rng) =>
      WU.mc(rng, {
        f: 'mc-gleichzeitig-boden',
        q: 'Eine Kugel A fällt senkrecht aus 1 m Höhe. Gleichzeitig wird eine Kugel B aus gleicher Höhe waagerecht abgeschossen. Wann treffen sie auf dem Boden auf (ohne Luftwiderstand)?',
        ok: 'gleichzeitig',
        bad: ['Kugel A zuerst', 'Kugel B zuerst', 'Das hängt von der Masse der Kugeln ab.'],
        e: 'Die senkrechte Bewegung ist bei beiden Kugeln gleich: freier Fall aus 1 m Höhe. Die waagerechte Bewegung beeinflusst die Fallzeit nicht.',
        fw: 'Dieser Versuch zeigt die Unabhängigkeit der Bewegungsanteile. Er ist eine klassische Demonstration im Unterricht.',
      }),
    (rng) =>
      WU.pair(rng, {
        f: 'cause-wurf-aenderungen',
        q: 'Ein Ball wird waagerecht von einer Kante abgeworfen. Ordne jeder Änderung die Wirkung zu.',
        left: ['Die Abwurfhöhe wird größer.', 'Die waagerechte Geschwindigkeit wird größer.', 'Der Wurf findet auf dem Mond statt (kleineres g).'],
        right: ['Fallzeit und Wurfweite werden größer.', 'Die Fallzeit bleibt gleich, die Wurfweite wird größer.', 'Der Ball fällt länger, die Wurfweite wird größer.'],
        cause: ['Änderung', 'Wirkung'],
        e: 'Aus größerer Höhe dauert der Fall länger. Größere waagerechte Geschwindigkeit ändert die Fallzeit nicht, vergrößert aber die Weite. Auf dem Mond ist g kleiner, der Fall dauert länger, die Weite wächst.',
        fw: 'Fallzeit: t = √(2h : g). Wurfweite: s = v · t.',
      }),
    () =>
      WU.cloze({
        f: 'cloze-waagerechter-wurf',
        q: 'Ergänze die Beschreibung des waagerechten Wurfs.',
        segs: ['Beim waagerechten Wurf bewegt sich der Körper waagerecht ', ' und senkrecht ', '.'],
        acc: [['gleichförmig'], ['beschleunigt']],
        sol: 'gleichförmig; beschleunigt',
        e: 'In waagerechter Richtung wirkt keine Kraft: gleichförmige Bewegung. Senkrecht wirkt die Gewichtskraft: beschleunigte Bewegung, wie beim freien Fall.',
        fw: 'Zusammen ergeben beide Bewegungen eine Parabelbahn.',
      }),
    () =>
      WU.num({
        f: 'weite-aus-flugzeit',
        q: 'Ein Basketball fliegt 1,6 s lang. Sein waagerechter Geschwindigkeitsanteil beträgt 6 m/s. Wie weit fliegt der Ball waagerecht? Gib die Weite in m an.',
        v: 9.6,
        dec: true,
        u: 'm',
        sol: '9,6 m',
        e: 'Waagerecht bewegt sich der Ball gleichförmig: s = v · t = 6 m/s · 1,6 s = 9,6 m.',
        fw: 'Beim schrägen Wurf bestimmt der waagerechte Geschwindigkeitsanteil zusammen mit der Flugzeit die Wurfweite.',
      }),
    () =>
      WU.nl({
        f: 'nl-waagerecht-orte',
        q: 'Ein Ball wird mit 4 m/s waagerecht abgeworfen. Setze seine waagerechten Entfernungen vom Abwurfpunkt nach 0,5 s, nach 1 s und nach 1,5 s auf die Skala.',
        min: 0,
        max: 8,
        step: 2,
        snap: 1,
        items: [
          { id: 'a', label: '0,5 s', value: 2 },
          { id: 'b', label: '1 s', value: 4 },
          { id: 'c', label: '1,5 s', value: 6 },
        ],
        sol: 'nach 0,5 s: 2 m, nach 1 s: 4 m, nach 1,5 s: 6 m',
        e: 'Waagerecht gleichförmig: s = 4 m/s · t. Das ergibt nach 0,5 s: 2 m, nach 1 s: 4 m, nach 1,5 s: 6 m.',
        fw: 'Bei gleichförmiger Bewegung wächst der Weg in gleichen Zeiten um gleiche Beträge.',
      }),
  ),
)

// ═══ 9. Bewegungen mit Anfangsbedingungen und Überlagerung (gym) ═══════════════
const AU = makeKit('anfangsbedingungen-ueberlagerung')

const anfangsbedingungenUeberlagerung: Topic['generate'] = mixedVariants(
  () =>
    AU.num({
      f: 'ort-x0-v0',
      q: 'Ein Körper startet bei x₀ = 20 m und bewegt sich mit der konstanten Geschwindigkeit v = 3 m/s in positive x-Richtung. Wo befindet er sich nach 10 s? Gib x in m an.',
      v: 50,
      u: 'm',
      e: 'x(t) = x₀ + v · t = 20 m + 3 m/s · 10 s = 50 m.',
      fw: 'Die Bewegungsgleichung der gleichförmigen Bewegung lautet x(t) = x₀ + v · t. Der Anfangsort x₀ verschiebt die Gerade im Weg-Zeit-Diagramm nach oben.',
    }),
  () =>
    AU.num({
      f: 'ueberholen-zeit',
      q: 'Läufer A startet bei x = 0 m und läuft mit 5 m/s. Läufer B startet gleichzeitig 60 m weiter vorn und läuft mit 1 m/s in dieselbe Richtung. Nach wie vielen Sekunden holt A den B ein? Gib die Zeit in s an.',
      v: 15,
      u: 's',
      e: 'Orte: x_A = 5 m/s · t und x_B = 60 m + 1 m/s · t. Gleichsetzen: 5t = 60 + t, also 4t = 60 und t = 15 s.',
      fw: 'Zwei Körper treffen sich, wenn ihre Orte zur gleichen Zeit übereinstimmen: x_A(t) = x_B(t). Daraus erhält man die Treffzeit.',
    }),
  () =>
    AU.num({
      f: 'treffen-entgegen-zeit',
      q: 'Zwei Radfahrer fahren aufeinander zu. A startet bei x = 0 m mit 4 m/s in positive Richtung, B startet bei x = 100 m mit 6 m/s in negative Richtung (v_B = −6 m/s). Nach wie vielen Sekunden begegnen sie sich? Gib die Zeit in s an.',
      v: 10,
      u: 's',
      e: 'x_A = 4t und x_B = 100 − 6t. Gleichsetzen: 4t = 100 − 6t, also 10t = 100 und t = 10 s. Treffort: 40 m.',
      fw: 'Bei Bewegungen aufeinander zu hat eine Geschwindigkeit ein negatives Vorzeichen. Der Abstand verringert sich mit der Summe der Beträge.',
    }),
  () =>
    AU.num({
      f: 'gesamtgeschwindigkeit-6-8',
      q: 'Ein Körper hat eine Geschwindigkeitskomponente v_x = 6 m/s und gleichzeitig v_y = 8 m/s. Wie groß ist der Betrag seiner Gesamtgeschwindigkeit? Gib ihn in m/s an.',
      v: 10,
      u: 'm/s',
      e: 'Die Komponenten stehen senkrecht aufeinander: v = √(6² + 8²) m/s = √100 m/s = 10 m/s.',
      fw: 'Bei der Superposition von Bewegungen in x- und y-Richtung ist der Betrag der Gesamtgeschwindigkeit v = √(v_x² + v_y²).',
    }),
  () =>
    AU.num({
      f: 'abtrieb-30m',
      q: 'Ein Boot hält mit 2,5 m/s senkrecht auf das gegenüberliegende Ufer eines 50 m breiten Flusses zu. Der Fluss strömt mit 1,5 m/s parallel zum Ufer. Wie weit wird das Boot flussabwärts abgetrieben, bis es das Ufer erreicht? Gib die Strecke in m an.',
      v: 30,
      u: 'm',
      e: 'Überquerungszeit: t = 50 m : 2,5 m/s = 20 s. In dieser Zeit treibt die Strömung es 1,5 m/s · 20 s = 30 m ab.',
      fw: 'Die Zeit der Überquerung hängt nur von der Quergeschwindigkeit ab. Die Abtrift ergibt sich aus Strömungsgeschwindigkeit mal dieser Zeit.',
    }),
  () =>
    AU.num({
      f: 'wurf-betrag-08s',
      q: 'Ein Ball wird waagerecht mit 6 m/s abgeworfen. Nach 0,8 s hat er zusätzlich eine senkrechte Geschwindigkeit von 8 m/s (g = 10 m/s²). Wie groß ist der Betrag seiner Geschwindigkeit zu diesem Zeitpunkt? Gib ihn in m/s an.',
      v: 10,
      u: 'm/s',
      e: 'v = √(v_x² + v_y²) = √(6² + 8²) m/s = 10 m/s.',
      fw: 'Beim waagerechten Wurf bleibt v_x konstant, v_y = g · t wächst. Der Betrag der Gesamtgeschwindigkeit wächst deshalb ständig.',
    }),
  () =>
    AU.slots({
      f: 'slots-treffbedingung',
      q: 'Baue die Bedingung dafür, dass sich zwei Körper A und B zur Zeit t am selben Ort befinden. Zwei Bausteine brauchst du nicht.',
      items: ['x_A(t)', '=', 'x_B(t)', '<', 'v_A'],
      slots: [0, 1, 2],
      mode: 'strict',
      sol: 'x_A(t) = x_B(t)',
      e: 'Zwei Körper treffen sich, wenn ihre Orte zur gleichen Zeit gleich sind: x_A(t) = x_B(t). Aus dieser Gleichung bestimmt man t.',
      fw: 'Aus der Treffbedingung erhält man bei gleichförmigen Bewegungen eine lineare Gleichung für die Zeit.',
    }),
  cdVariant({
    key: AU.dk('draw-vt-wurf-nach-oben'),
    question: 'Ein Ball wird senkrecht nach oben geworfen, mit 20 m/s beim Abwurf. Rechne mit g = 10 m/s² und ohne Luftwiderstand (nach oben positiv). Zeichne das Geschwindigkeit-Zeit-Diagramm von t = 0 bis t = 4 s.',
    xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' },
    yAxis: { min: -20, max: 20, step: 10, label: 'Geschwindigkeit v in m/s' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 20 - 10 * t, 0, 4, 17) },
    tolerance: { abs: 3 },
    features: [
      { type: 'startsAt', y: 20, tol: 3 },
      { type: 'passesThrough', x: 2, y: 0, tolX: 0.4, tolY: 3 },
    ],
    solution: 'Fallende Gerade von 20 m/s bei 0 s über 0 m/s bei 2 s (Umkehrpunkt) bis −20 m/s bei 4 s.',
    explanation: 'v = 20 m/s − 10 m/s² · t. Nach 2 s ist v = 0: Der Ball ist am höchsten Punkt. Danach wird v negativ, der Ball fällt. Bei 4 s ist v = −20 m/s. Die Steigung der Geraden ist die Beschleunigung −10 m/s².',
    fw: 'Beim senkrechten Wurf nach oben wirkt die ganze Zeit dieselbe Fallbeschleunigung. Im v-t-Diagramm ergibt das eine Gerade mit negativer Steigung, die im Umkehrpunkt die Zeitachse schneidet.',
  }),
  () =>
    AU.draw({
      f: 'draw-start-offset',
      q: 'Ein Körper startet bei x₀ = 2 m und bewegt sich mit v = 1 m/s. Zeichne sein Weg-Zeit-Diagramm (waagerecht t in s, senkrecht x in m) als Strecke von t = 0 bis t = 6 s.',
      xMax: 6,
      yMax: 8,
      segments: [[0, 2, 6, 8]],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Strecke von (0|2) nach (6|8)',
      instr: 'Zeichne die Strecke von t = 0 bis t = 6 s:',
      e: 'Bei t = 0 steht der Körper bei x₀ = 2 m: Punkt (0|2). Nach 6 s ist x = 2 m + 1 m/s · 6 s = 8 m: Punkt (6|8). Beide Punkte verbindet man zu einer Strecke.',
      fw: 'Im Weg-Zeit-Diagramm schneidet die Gerade die x-Achse bei x₀ und hat die Steigung v.',
    }),
  () =>
    AU.draw({
      f: 'draw-treffpunkt-zwei-geraden',
      q: 'Körper A bewegt sich nach x_A = 1 m/s · t. Körper B startet bei 8 m und bewegt sich nach x_B = 8 m − 1 m/s · t. Zeichne beide Weg-Zeit-Linien von t = 0 bis t = 8 s (waagerecht t in s, senkrecht x in m).',
      xMax: 8,
      yMax: 8,
      segments: [[0, 0, 8, 8], [0, 8, 8, 0]],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Strecken (0|0)–(8|8) und (0|8)–(8|0)',
      instr: 'Zeichne die beiden Strecken:',
      e: 'A: (0|0) und (8|8). B: (0|8) und (8|0). Die Linien schneiden sich bei t = 4 s, x = 4 m: Dort treffen sich die Körper.',
      fw: 'Der Schnittpunkt zweier Linien im Weg-Zeit-Diagramm zeigt, wann und wo sich zwei Körper treffen.',
    }),
  () =>
    AU.click({
      f: 'click-treffpunkt',
      q: 'Körper A bewegt sich nach x_A = 2 m/s · t, Körper B nach x_B = 12 m − 1 m/s · t. Tippe im Diagramm (waagerecht t in s, senkrecht x in m) den Punkt an, an dem sich beide treffen.',
      points: [[4, 8]],
      xMax: 8,
      yMax: 12,
      sol: '(4|8)',
      e: 'Gleichsetzen: 2t = 12 − t, also 3t = 12 und t = 4 s. Ort: x = 2 · 4 = 8 m. Treffpunkt: (4|8).',
      fw: 'Die Treffzeit liefert die Gleichung x_A(t) = x_B(t), den Treffort erhält man durch Einsetzen in eine der beiden Gleichungen.',
    }),
  (rng) =>
    AU.mc(rng, {
      f: 'mc-wer-vorn',
      q: 'Läufer A startet bei 0 m und läuft mit 5 m/s. Läufer B startet 20 m weiter vorn und läuft mit 3 m/s. Wer liegt nach 5 s weiter vorn?',
      ok: 'Läufer B (35 m gegen 25 m)',
      bad: ['Läufer A (25 m gegen 20 m)', 'Beide liegen gleichauf.', 'Läufer A (50 m gegen 35 m)'],
      e: 'x_A = 5 m/s · 5 s = 25 m. x_B = 20 m + 3 m/s · 5 s = 35 m. B liegt noch vorn, A holt aber auf und überholt nach 10 s.',
      fw: 'Der Vorsprung (Anfangsort) kann eine höhere Geschwindigkeit des anderen Körpers eine Zeit lang ausgleichen.',
    }),
  () =>
    AU.ms({
      f: 'ms-anfangsort-gerade',
      q: 'Welche Aussagen zu Bewegungsgleichungen mit Anfangsort sind richtig?',
      ok: [
        'x₀ ist der Ort zum Zeitpunkt t = 0.',
        'Bei gleichförmiger Bewegung ist x(t) im Diagramm eine Gerade mit der Steigung v und dem Achsenabschnitt x₀.',
      ],
      bad: [
        'Der Anfangsort x₀ verändert die Geschwindigkeit einer gleichförmigen Bewegung.',
        'Die Bewegungen in x- und y-Richtung beeinflussen sich gegenseitig und müssen gleich schnell sein.',
      ],
      e: 'x₀ und v sind unabhängige Größen. Die Bewegungen in x- und y-Richtung laufen unabhängig voneinander ab.',
      fw: 'Anfangsort und Geschwindigkeit legen die gleichförmige Bewegung vollständig fest.',
    }),
  (rng) =>
    AU.pair(rng, {
      f: 'pair-diagramm-bedeutung',
      q: 'Ordne jede Größe oder Linie im Weg-Zeit-Diagramm ihrer Bedeutung zu.',
      left: ['x₀', 'Steigung der Geraden', 'Schnittpunkt zweier Geraden', 'waagerechte Gerade'],
      right: ['Ort bei t = 0 (Achsenabschnitt)', 'Geschwindigkeit v', 'Treffpunkt der Körper', 'Der Körper ruht.'],
      e: 'Der Achsenabschnitt ist der Anfangsort. Die Steigung ist die Geschwindigkeit. Dort, wo sich zwei Linien schneiden, sind Zeit und Ort gleich: Die Körper treffen sich. Eine waagerechte Linie bedeutet v = 0.',
      fw: 'Ein Weg-Zeit-Diagramm enthält alle Angaben der Bewegungsgleichung: x₀ als Achsenabschnitt, v als Steigung.',
    }),
  () =>
    AU.cloze({
      f: 'cloze-superposition',
      q: 'Ergänze den Satz zur Superposition von Bewegungen.',
      segs: ['Bewegungen in x- und y-Richtung laufen ', ' voneinander ab. Den Betrag der Gesamtgeschwindigkeit erhält man mit dem Satz des ', '.'],
      acc: [['unabhängig', 'getrennt'], ['Pythagoras']],
      sol: 'unabhängig; Pythagoras',
      e: 'Die Bewegungsanteile überlagern sich ungestört. Weil v_x und v_y senkrecht aufeinander stehen, gilt v = √(v_x² + v_y²).',
      fw: 'Das Prinzip der ungestörten Überlagerung wird auch Superpositionsprinzip genannt.',
    }),
  () =>
    AU.nl({
      f: 'nl-orte-x0-minus',
      q: 'Ein Körper startet bei x₀ = −10 m und bewegt sich mit v = 5 m/s in positive x-Richtung. Setze seine Orte nach 1 s, nach 2 s und nach 3 s auf die x-Achse.',
      min: -10,
      max: 10,
      step: 5,
      snap: 1,
      items: [
        { id: 'a', label: '1 s', value: -5 },
        { id: 'b', label: '2 s', value: 0 },
        { id: 'c', label: '3 s', value: 5 },
      ],
      sol: 'nach 1 s: −5 m, nach 2 s: 0 m, nach 3 s: 5 m',
      e: 'x(t) = −10 m + 5 m/s · t. Nach 1 s: −5 m. Nach 2 s: 0 m. Nach 3 s: 5 m.',
      fw: 'Der Körper passiert nach 2 s den Nullpunkt. Danach ist sein Ort positiv.',
    }),
  () =>
    AU.txt({
      f: 'txt-superposition',
      q: 'Wie heißt das Prinzip, nach dem sich Bewegungen in verschiedenen Richtungen ungestört überlagern?',
      acc: ['Superposition', 'Superpositionsprinzip', 'Überlagerungsprinzip', 'ungestörte Überlagerung', 'Prinzip der ungestörten Überlagerung'],
      sol: 'Superposition (ungestörte Überlagerung)',
      e: 'Bewegungen in x- und y-Richtung beeinflussen sich nicht. Man kann sie getrennt berechnen und dann zusammensetzen. Das nennt man Superposition.',
      fw: 'Das Superpositionsprinzip gilt für Bewegungen, Kräfte und viele andere physikalische Größen.',
    }),
)

// ═══ 10. Gleichgewichtsarten (rs) ═══════════════════════════════════════════════
const GA = makeKit('gleichgewichtsarten')

const gleichgewichtsarten: Topic['generate'] = mixedVariants(
  (rng): Task =>
    iconBelongTask({
      question: 'Welche Anordnung zeigt ein stabiles Gleichgewicht?',
      options: shuffleOptions(rng, [
        { id: 'schale', label: 'Kugel in einer Schale', icon: '🥣' },
        { id: 'kuppe', label: 'Kugel auf einer Kuppe', icon: '⛰️' },
        { id: 'ebene', label: 'Kugel auf glatter Tischplatte', icon: '🟫' },
      ]),
      correctId: 'schale',
      solution: 'Kugel in einer Schale',
      explanation: 'Wird die Kugel in der Schale ausgelenkt, steigt ihr Schwerpunkt, und sie rollt von selbst in die tiefste Lage zurück.',
      instruction: 'Tippe die passende Anordnung:',
      fachwissen: { text: 'Stabil ist ein Gleichgewicht, wenn sich der Schwerpunkt bei einer kleinen Auslenkung hebt. Dann wirkt eine rückstellende Kraft.' },
      dedupeKey: GA.dk('icon-stabil'),
    }),
  (rng): Task =>
    iconBelongTask({
      question: 'Welches Beispiel zeigt ein labiles Gleichgewicht?',
      options: shuffleOptions(rng, [
        { id: 'stift', label: 'Bleistift auf der Spitze', icon: '✏️' },
        { id: 'schaukel', label: 'ruhende Schaukel', icon: '🎠' },
        { id: 'ball', label: 'Ball auf ebenem Rasen', icon: '⚽' },
      ]),
      correctId: 'stift',
      solution: 'Bleistift auf der Spitze',
      explanation: 'Schon eine winzige Auslenkung senkt den Schwerpunkt des Stifts. Er fällt um und kehrt nicht zurück: labiles Gleichgewicht.',
      instruction: 'Tippe das passende Beispiel:',
      fachwissen: { text: 'Labil ist ein Gleichgewicht, wenn sich der Schwerpunkt bei kleiner Auslenkung senkt. Der Körper entfernt sich dann von seiner Gleichgewichtslage.' },
      dedupeKey: GA.dk('icon-labil'),
    }),
  (rng) =>
    GA.pair(rng, {
      f: 'pair-beispiele-arten',
      q: 'Ordne jedem Beispiel die Gleichgewichtsart zu.',
      left: ['Kugel in einer Schale', 'Bleistift auf der Spitze', 'Rundholz auf ebenem Boden'],
      right: ['stabil', 'labil', 'indifferent'],
      e: 'In der Schale kehrt die Kugel zurück: stabil. Der Stift kippt weg: labil. Das Rundholz bleibt nach dem Rollen in der neuen Lage liegen: indifferent.',
      fw: 'Es gibt drei Arten des Gleichgewichts: stabil (Rückkehr), labil (Wegkippen), indifferent (bleibt in neuer Lage).',
    }),
  (rng) =>
    GA.mc(rng, {
      f: 'mc-kriterium-schwerpunkt',
      q: 'Wie erkennt man ein stabiles Gleichgewicht am Verhalten des Schwerpunkts?',
      ok: 'Bei kleiner Auslenkung hebt sich der Schwerpunkt.',
      bad: ['Bei kleiner Auslenkung senkt sich der Schwerpunkt.', 'Bei kleiner Auslenkung bleibt der Schwerpunkt in gleicher Höhe.', 'Der Schwerpunkt liegt immer außerhalb des Körpers.'],
      e: 'Steigt der Schwerpunkt bei einer Auslenkung, braucht man Energie dafür. Ohne Anstoß kehrt der Körper in die tiefere, ursprüngliche Lage zurück: stabil.',
      fw: 'Stabil: Schwerpunkt hebt sich. Labil: Schwerpunkt senkt sich. Indifferent: Schwerpunkt bleibt auf gleicher Höhe.',
    }),
  () =>
    GA.ms({
      f: 'ms-standfestigkeit',
      q: 'Welche Aussagen über die Standfestigkeit eines Körpers sind richtig?',
      ok: ['Eine größere Unterstützungsfläche erhöht die Standfestigkeit.', 'Ein tieferer Schwerpunkt erhöht die Standfestigkeit.'],
      bad: ['Ein höher liegender Schwerpunkt erhöht die Standfestigkeit eines Turms.', 'Die Standfestigkeit hängt nur von der Masse, nicht von der Form ab.'],
      e: 'Standfest ist ein Körper, der breit steht und dessen Schwerpunkt tief liegt: Dann muss man ihn weit neigen, bis das Lot den Rand der Standfläche verlässt.',
      fw: 'Autos mit tiefem Schwerpunkt kippen in Kurven schwerer, Lastwagen mit Ladung weit oben leichter.',
    }),
  (rng) =>
    GA.pair(rng, {
      f: 'cause-technik-schwerpunkt',
      q: 'Ordne jeder Veränderung die Wirkung auf die Standsicherheit zu.',
      left: ['Ein Lkw wird mit schwerer Last weit oben beladen.', 'Ein Regal wird mit breiterem Boden gebaut.', 'Ein Kran hebt eine schwere Last weit seitlich.'],
      right: ['Der Schwerpunkt steigt, die Kippgefahr wächst.', 'Die Unterstützungsfläche wächst, es steht sicherer.', 'Der Gesamtschwerpunkt wandert zum Rand der Standfläche, der Kran kann kippen.'],
      cause: ['Veränderung', 'Wirkung'],
      e: 'Je höher der Schwerpunkt und je kleiner die Standfläche, desto leichter kippt ein Körper. Ein weit ausgefahrener Kranarm verlagert den Gesamtschwerpunkt nach außen.',
      fw: 'Ein Körper kippt, sobald das Lot durch den Schwerpunkt außerhalb der Unterstützungsfläche liegt.',
    }),
  (rng) =>
    GA.sort(rng, {
      f: 'sort-kippvorgang',
      q: 'Ein Quader wird an einer Kante langsam angehoben. Bringe die Schritte in die richtige Reihenfolge.',
      items: [
        'Der Quader wird an einer Kante angehoben.',
        'Der Schwerpunkt steigt, bis er senkrecht über der Kippkante liegt.',
        'Das Lot durch den Schwerpunkt liegt außerhalb der Standfläche.',
        'Der Quader kippt um und kommt auf einer anderen Seite zur Ruhe.',
      ],
      sol: 'anheben, Schwerpunkt über der Kante, Lot außerhalb, umkippen',
      e: 'Der Schwerpunkt muss erst über die Kippkante gehoben werden. Danach liegt das Lot außerhalb der Fläche, und der Körper kippt von selbst.',
      fw: 'Die Kippkante ist die Kante, um die sich der Körper dreht. Das Anheben des Schwerpunkts kostet Energie.',
    }),
  () =>
    GA.txt({
      f: 'txt-stabil',
      q: 'Wie nennt man das Gleichgewicht, bei dem ein Körper nach einer kleinen Auslenkung von selbst in seine Ausgangslage zurückkehrt?',
      acc: ['stabil', 'stabiles Gleichgewicht'],
      sol: 'stabiles Gleichgewicht',
      e: 'Kehrt der Körper nach einer kleinen Störung von selbst zurück, ist sein Gleichgewicht stabil.',
      fw: 'Beispiele: Kugel in einer Schale, Stehaufmännchen, Pendel in der Ruhelage.',
    }),
  () =>
    GA.txt({
      f: 'txt-indifferent',
      q: 'Ein Rundholz liegt auf einem ebenen Boden. Nach einem kleinen Anstoß rollt es ein Stück und bleibt in der neuen Lage liegen. Welche Gleichgewichtsart liegt vor?',
      acc: ['indifferent', 'indifferentes Gleichgewicht'],
      sol: 'indifferentes Gleichgewicht',
      e: 'Die Höhe des Schwerpunkts ändert sich beim Rollen nicht. Der Körper bleibt in jeder neuen Lage im Gleichgewicht: indifferent.',
      fw: 'Indifferent: Der Schwerpunkt behält beim Auslenken seine Höhe. Auch eine Kugel auf einer ebenen Platte ist ein Beispiel.',
    }),
  () =>
    GA.cloze({
      f: 'cloze-schwerpunkt-hoehe',
      q: 'Ergänze, wie sich der Schwerpunkt bei Auslenkung verhält.',
      segs: ['Bei labilem Gleichgewicht ', ' sich der Schwerpunkt bei Auslenkung, bei indifferentem Gleichgewicht bleibt er auf ', ' Höhe.'],
      acc: [['senkt'], ['gleicher', 'derselben', 'gleichbleibender']],
      sol: 'senkt; gleicher',
      e: 'Beim labilen Gleichgewicht sinkt der Schwerpunkt, der Körper kippt weiter weg. Beim indifferenten Gleichgewicht ändert sich die Höhe nicht.',
      fw: 'Das Verhalten des Schwerpunkts bei Auslenkung entscheidet über die Gleichgewichtsart.',
    }),
  () =>
    GA.num({
      f: 'unterstuetzungsflaeche-tisch',
      q: 'Ein Tisch steht auf vier Beinen. Die Beine bilden ein Rechteck von 80 cm Länge und 50 cm Breite. Wie groß ist die Unterstützungsfläche zwischen den Beinen? Gib die Fläche in cm² an.',
      v: 4000,
      u: 'cm²',
      e: 'Fläche des Rechtecks: 80 cm · 50 cm = 4 000 cm². Das ist die Fläche, innerhalb der das Lot durch den Schwerpunkt liegen muss, damit der Tisch nicht kippt.',
      fw: 'Die Unterstützungsfläche ist die Fläche, die von den äußersten Auflagepunkten eines Körpers eingeschlossen wird.',
    }),
  () =>
    GA.draw({
      f: 'draw-standflaeche',
      q: 'Ein Tisch hat vier Beine in den Punkten (1|1), (5|1), (5|3) und (1|3) (Draufsicht, 1 Einheit = 10 cm). Zeichne seine Unterstützungsfläche als Rechteck aus vier Strecken.',
      xMax: 6,
      yMax: 4,
      segments: [
        [1, 1, 5, 1],
        [5, 1, 5, 3],
        [5, 3, 1, 3],
        [1, 3, 1, 1],
      ],
      tools: ['select', 'point', 'segment', 'delete'],
      sol: 'Rechteck (1|1)–(5|1)–(5|3)–(1|3)',
      instr: 'Zeichne die vier Strecken des Rechtecks:',
      e: 'Die Unterstützungsfläche wird von den Standpunkten der Beine eingeschlossen. Hier ist es ein Rechteck von 40 cm mal 20 cm.',
      fw: 'Solange das Lot durch den Schwerpunkt innerhalb dieses Rechtecks liegt, kippt der Tisch nicht.',
    }),
  (rng) =>
    GA.pair(rng, {
      f: 'pair-schwerpunkt-verhalten',
      q: 'Ordne jeder Gleichgewichtsart zu, was bei einer kleinen Auslenkung geschieht.',
      left: ['stabil', 'labil', 'indifferent'],
      right: ['Der Schwerpunkt steigt, der Körper kehrt zurück.', 'Der Schwerpunkt sinkt, der Körper kippt weg.', 'Die Schwerpunkthöhe bleibt gleich, der Körper bleibt in der neuen Lage.'],
      e: 'Steigender Schwerpunkt bedeutet Rückkehr, sinkender Schwerpunkt Wegkippen, gleichbleibender Schwerpunkt Verbleiben in der neuen Lage.',
      fw: 'Die Energie des Körpers im Schwerefeld bestimmt die Gleichgewichtsart.',
    }),
  (rng) =>
    GA.sort(rng, {
      f: 'sort-kippsicherheit',
      q: 'Vier gleich schwere Quader mit gleichem Material stehen auf ihrer Fläche. Ordne sie nach der Kippsicherheit, der am leichtesten kippende Quader zuerst.',
      items: [
        'Breite 10 cm, Höhe 40 cm',
        'Breite 20 cm, Höhe 40 cm',
        'Breite 20 cm, Höhe 20 cm',
        'Breite 40 cm, Höhe 20 cm',
      ],
      sol: '10×40 < 20×40 < 20×20 < 40×20',
      e: 'Je breiter und niedriger ein Quader ist, desto stärker muss man ihn neigen, bis das Lot durch den Schwerpunkt die Kante verlässt. Das Verhältnis Breite : Höhe beträgt 0,25 – 0,5 – 1 – 2.',
      fw: 'Ein schmaler, hoher Körper kippt schon bei kleiner Neigung. Ein breiter, niedriger Körper kippt erst bei großer Neigung.',
    }),
)

function shuffleOptions<T>(rng: () => number, list: T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export const MECH_PART2_GENERATORS = {
  ordnungChaos,
  schwingungsenergie,
  wuerfeUeberlagerung,
  anfangsbedingungenUeberlagerung,
  gleichgewichtsarten,
}
