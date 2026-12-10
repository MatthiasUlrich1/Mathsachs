/**
 * Ergaenzungspool Energie, Teil 2: Energieformen und Energieerhaltung.
 *  - ph-erg-energie-energieerhaltung-prinzip (hs), ph-erg-energie-epot-ekin (hs),
 *    ph-erg-energie-hubarbeit-energie-gym (gym)
 * Ortsfaktor g = 10 N/kg, in jeder Rechenaufgabe genannt; Reibung nur, wenn ausdruecklich gegeben.
 */
import { pick } from '../lib/rng'
import { ergKit } from './physikErgEnergieKit'
import { swVariant } from './physikErgWidgetKit'
import type { Topic } from './types'

// ═══ Prinzip der Erhaltung der Energie (Hauptschule) ══════════════════════════
const P = ergKit('energieerhaltung-prinzip')

export const energieerhaltungPrinzip: Topic['generate'] = P.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'ball',
          q: 'Ein Ball mit der Masse 0,5 kg fällt aus 2 m Höhe. Die Reibung wird vernachlässigt. Wie groß ist seine Bewegungsenergie kurz vor dem Aufprall? Rechne mit g = 10 N/kg.',
          v: 10,
          e: 'Oben hat der Ball die Lageenergie E = 0,5 kg · 10 N/kg · 2 m = 10 J. Ohne Reibung wird sie vollständig zu Bewegungsenergie: 10 J.',
        },
        {
          id: 'stein',
          q: 'Ein Stein mit der Masse 2 kg fällt aus 5 m Höhe. Die Reibung wird vernachlässigt. Wie groß ist seine Bewegungsenergie kurz vor dem Aufprall? Rechne mit g = 10 N/kg.',
          v: 100,
          e: 'Oben hat der Stein die Lageenergie E = 2 kg · 10 N/kg · 5 m = 100 J. Ohne Reibung wird sie vollständig zu Bewegungsenergie: 100 J.',
        },
      ])
      return P.val({
        k: `fall-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Beim freien Fall wird Lageenergie in Bewegungsenergie umgewandelt. Ohne Reibung bleibt die Summe beider Energien gleich.',
      })
    },
    () =>
      P.val({
        k: 'skater-waerme',
        q: 'Ein Skater hat oben auf der Rampe 600 J Lageenergie. Unten hat er 450 J Bewegungsenergie. Wie viel Energie wurde durch Reibung zu Wärme?',
        v: 150,
        unit: 'J',
        expl: 'Gesamtenergie vorher: 600 J. Bewegungsenergie unten: 450 J. Der Rest wurde zu Wärme: 600 J − 450 J = 150 J.',
        fw: 'Die Energie bleibt insgesamt erhalten. Was nicht als Bewegungsenergie ankommt, wird durch Reibung zu Wärme.',
      }),
    () =>
      P.val({
        k: 'gluehlampe',
        q: 'Eine Glühlampe nimmt 100 J elektrische Energie auf und gibt davon nur 5 J als Licht ab. Wie viel Energie wird zu Wärme?',
        v: 95,
        unit: 'J',
        expl: 'Die aufgenommene Energie verteilt sich auf Licht und Wärme: 100 J − 5 J = 95 J werden zu Wärme.',
        fw: 'Energie geht nicht verloren, sie wird umgewandelt. Bei der Glühlampe wird der größte Teil zu Wärme, die niemand nutzen will.',
      }),
    () =>
      P.val({
        k: 'prozent-nutzbar',
        q: 'Ein Motor nimmt 500 J Energie auf und gibt 400 J als Bewegungsenergie ab. Wie viel Prozent der aufgenommenen Energie werden nutzbar?',
        v: 80,
        unit: '%',
        expl: '400 J von 500 J sind 400 : 500 = 0,8, also 80 %. Die übrigen 20 % (100 J) werden zu Wärme.',
        fw: 'Der nutzbare Anteil der Energie ist der Quotient aus Nutzenergie und aufgenommener Energie. Der Rest bleibt als Wärme zurück.',
      }),
    () =>
      P.val({
        k: 'wagen-mitte',
        q: 'Ein Wagen steht oben auf einer Bahn und hat dort 40 J Lageenergie. In der Mitte der Bahn hat er noch 15 J Lageenergie. Die Reibung wird vernachlässigt. Wie groß ist seine Bewegungsenergie in der Mitte?',
        v: 25,
        unit: 'J',
        expl: 'Die Summe bleibt 40 J. Bewegungsenergie = 40 J − 15 J = 25 J.',
        fw: 'Ohne Reibung gilt: Lageenergie plus Bewegungsenergie bleibt auf der ganzen Bahn gleich.',
      }),
    (rng) =>
      P.mc(rng, {
        k: 'satz',
        q: 'Welche Aussage beschreibt die Erhaltung der Energie richtig?',
        correct: 'Energie geht nicht verloren und entsteht nicht neu. Sie wird nur umgewandelt oder übertragen.',
        wrong: ['Energie wird beim Gebrauch verbraucht.', 'Energie kann aus dem Nichts entstehen, wenn man sich anstrengt.', 'Bei Reibung verschwindet Energie.'],
        expl: 'In einem abgeschlossenen System bleibt die Gesamtenergie gleich. Reibung wandelt Bewegungsenergie in Wärme um, die Energie ist also nicht weg.',
        fw: 'Die Energieerhaltung gilt für alle Vorgänge in Natur und Technik. Im Alltag sagt man oft „Energie verbrauchen“, meint aber „Energie in nicht mehr nutzbare Wärme umwandeln“.',
      }),
    (rng) =>
      P.mc(rng, {
        k: 'perpetuum',
        q: 'Warum kann es kein Perpetuum mobile geben, also eine Maschine, die ohne Energiezufuhr dauerhaft Arbeit verrichtet?',
        correct: 'Energie entsteht nicht aus dem Nichts, und durch Reibung wird immer ein Teil zu Wärme.',
        wrong: ['Weil Maschinen nie schnell genug laufen.', 'Weil Energie bei jeder Umwandlung doppelt so groß wird.', 'Weil man kein Material ohne Reibung herstellen darf.'],
        expl: 'Eine Maschine müsste ständig Energie abgeben, ohne dass welche zugeführt wird. Das widerspricht der Energieerhaltung. Dazu kommt, dass Reibung Energie zu Wärme entwertet.',
        fw: 'Alle Versuche, ein Perpetuum mobile zu bauen, sind gescheitert. Der Grund ist das Prinzip der Energieerhaltung.',
      }),
    () =>
      P.ms({
        k: 'ms-halfpipe',
        q: 'Ein Skateboarder fährt in einer Halfpipe hin und her. Welche Aussagen sind richtig?',
        correct: ['Am oberen Rand hat er viel Lageenergie.', 'Unten in der Mitte hat er viel Bewegungsenergie.'],
        wrong: ['Unten in der Mitte hat er keine Energie mehr.', 'Beim Rollen entsteht ständig neue Energie.'],
        sol: 'Oben Lageenergie, unten Bewegungsenergie',
        expl: 'Beim Hinunterfahren wird Lageenergie zu Bewegungsenergie, beim Hinauffahren umgekehrt. Energie entsteht dabei nicht neu und verschwindet nicht.',
        fw: 'Lageenergie und Bewegungsenergie wandeln sich bei einer Pendelbewegung ständig ineinander um.',
      }),
    () =>
      P.ms({
        k: 'ms-entwertung',
        q: 'Welche Aussagen zur Entwertung von Energie sind richtig?',
        correct: ['Durch Reibung wird mechanische Energie zu Wärme.', 'Die Wärme verteilt sich in der Umgebung und lässt sich kaum zurückgewinnen.'],
        wrong: ['Reibungswärme ist verschwundene Energie.', 'Durch Reibung wird die Gesamtenergie kleiner.'],
        sol: 'Reibung macht Wärme; Wärme ist kaum zurückzugewinnen',
        expl: 'Die Gesamtenergie bleibt gleich. Nur der Teil, den man nutzen kann, wird kleiner. Man spricht von Entwertung der Energie.',
        fw: 'Wärme, die sich in der Umgebung verteilt, ist für Maschinen kaum noch nutzbar. Darum gilt die Energie als entwertet.',
      }),
    (rng) =>
      P.mc(rng, {
        k: 'bogen',
        q: 'Ein Bogen ist gespannt, der Pfeil ist noch nicht abgeschossen. Welche Energieform steckt im gespannten Bogen?',
        correct: 'Spannenergie',
        wrong: ['Bewegungsenergie', 'Lichtenergie', 'Wärmeenergie'],
        expl: 'Der verformte Bogen speichert Energie als Spannenergie. Beim Loslassen wird sie zu Bewegungsenergie des Pfeils.',
        fw: 'Verformte, elastische Körper speichern Spannenergie. Beispiele sind Feder, Gummiband und Bogen.',
      }),
    (rng) =>
      P.sort(rng, {
        k: 'kette-fahrrad',
        q: 'Bringe die Energieumwandlungen beim Radfahren in die richtige Reihenfolge, der Anfang zuerst.',
        items: ['Chemische Energie in der Nahrung', 'Die Muskeln treiben die Pedale an', 'Das Fahrrad rollt (Bewegungsenergie)', 'Reibung erwärmt Reifen und Luft'],
        sol: 'Nahrung → Muskeln → Fahrrad rollt → Wärme',
        expl: 'Die Energie aus dem Essen treibt die Muskeln an, die das Rad in Bewegung setzen. Am Ende entsteht durch Reibung Wärme.',
        fw: 'Energieumwandlungsketten zeigen, wie Energie von einer Form in die nächste übergeht. Am Ende steht fast immer Wärme.',
      }),
    (rng) =>
      P.pairs(rng, {
        k: 'geraete',
        q: 'Welche Umwandlung findet statt? Ordne zu.',
        left: ['Elektromotor', 'Solarzelle', 'Fahrradbremse', 'Glühlampe'],
        right: ['elektrische Energie wird zu Bewegungsenergie', 'Lichtenergie wird zu elektrischer Energie', 'Bewegungsenergie wird zu Wärme', 'elektrische Energie wird zu Licht und Wärme'],
        expl: 'Der Motor treibt etwas an. Die Solarzelle macht aus Licht Strom. Die Bremse erzeugt durch Reibung Wärme. Die Glühlampe leuchtet und wird dabei heiß.',
        fw: 'Geräte wandeln eine Energieform in andere um. Fast immer entsteht dabei auch Wärme.',
      }),
    (rng) =>
      P.pairs(rng, {
        k: 'form-zuordnen',
        q: 'Welche Energieform steckt jeweils in dem Gegenstand? Ordne zu.',
        left: ['Wasser im Stausee', 'Auto auf der Autobahn', 'Gespannte Feder', 'Heißer Tee'],
        right: ['Lageenergie', 'Bewegungsenergie', 'Spannenergie', 'Wärmeenergie'],
        expl: 'Wasser oben hat Lageenergie. Ein fahrendes Auto hat Bewegungsenergie. Eine gespannte Feder speichert Spannenergie. Heißer Tee enthält Wärmeenergie.',
        fw: 'Es gibt verschiedene Energieformen: Lage-, Bewegungs-, Spann- und Wärmeenergie sind die wichtigsten in der Mechanik.',
      }),
    (rng) =>
      P.classify(rng, {
        k: 'nutzbar',
        q: 'Ist die Energie noch gut nutzbar oder schon zu Wärme entwertet? Ordne zu.',
        slotLabels: ['gut nutzbar gespeichert', 'zu Wärme entwertet'],
        itemLabels: ['Wasser im Stausee', 'Gespannte Feder', 'Erwärmte Bremsscheibe nach dem Anhalten', 'Warme Luft hinter dem Kühlschrank', 'Hochgehobener Hammer', 'Reibungswärme an der Rutsche'],
        correctSlots: [0, 0, 1, 1, 0, 1],
        sol: 'Stausee, Feder, Hammer: nutzbar. Bremsscheibe, Kühlschrank-Luft, Rutsche: entwertet.',
        expl: 'Lage- und Spannenergie lassen sich gut nutzen. Die Wärme in Bremsscheibe, Luft und Rutsche verteilt sich in der Umgebung und ist kaum noch zu gebrauchen.',
        fw: 'Nutzbare Energie ist in Körpern mit Lage oder Spannung gespeichert. Verteilte Wärme bei niedriger Temperatur ist nicht mehr nutzbar.',
      }),
    () =>
      P.bars({
        k: 'balken-fall',
        q: 'Ein Ball hat oben 20 J Lageenergie und fällt ohne Reibung. Stelle seine Bewegungsenergie dar: oben, bei ¾ der Höhe, bei ½ der Höhe und unten.',
        categories: ['oben', '¾ Höhe', '½ Höhe', 'unten'],
        data: [0, 5, 10, 20],
        yMax: 20,
        step: 5,
        yLabel: 'Bewegungsenergie in J',
        sol: '0 J, 5 J, 10 J, 20 J',
        expl: 'Bei ¾ der Höhe sind noch 15 J Lageenergie da, also 5 J Bewegungsenergie. Bei ½ der Höhe sind es 10 J, unten alle 20 J.',
        fw: 'Ohne Reibung ist die Summe aus Lage- und Bewegungsenergie immer 20 J. Was an Lageenergie fehlt, ist als Bewegungsenergie da.',
      }),
    () =>
      P.cloze({
        k: 'cloze-fall',
        q: 'Ergänze den Satz zum Fallen mit Reibung.',
        segments: ['Beim Fallen wird ', ' in ', ' umgewandelt. Die Reibung erzeugt ', '.'],
        accepted: [['Lageenergie', 'potenzielle Energie', 'Höhenenergie'], ['Bewegungsenergie', 'kinetische Energie'], ['Wärme', 'Wärmeenergie', 'thermische Energie']],
        sol: 'Lageenergie; Bewegungsenergie; Wärme',
        expl: 'Der fallende Körper verliert an Höhe (Lageenergie) und wird schneller (Bewegungsenergie). Reibung mit der Luft erwärmt Körper und Umgebung.',
        fw: 'Beim Fallen wird Lageenergie zu Bewegungsenergie. Reibung wandelt einen Teil in Wärme um.',
        placeholders: ['Energieform', 'Energieform', 'Energieform'],
      }),
    () =>
      P.slots({
        k: 'formel-bilanz',
        q: 'Baue die Energiebilanz für eine Rutsche mit Reibung. Einen Block brauchst du nicht.',
        chips: ['E_oben', '=', 'E_unten + Wärme', 'E_unten − Wärme'],
        correct: [0, 1, 2],
        sol: 'E_oben = E_unten + Wärme',
        expl: 'Die Energie oben verteilt sich unten auf Bewegungsenergie und Wärme. Beides zusammen ergibt die Anfangsenergie.',
        fw: 'Energiebilanz: Anfangsenergie gleich Endenergie plus Wärme durch Reibung.',
      }),
  ],
  { satz: 'satz', perpetuum: 'satz', 'ms-entwertung': 'entwertung', nutzbar: 'entwertung', 'fall-ball': 'fall', 'fall-stein': 'fall', 'balken-fall': 'fall', 'cloze-fall': 'fall' },
)

// ═══ Potenzielle und kinetische Energie (Hauptschule) ═════════════════════════
const E = ergKit('epot-ekin')

export const epotEkin: Topic['generate'] = E.build(
  [
    swVariant({
      key: E.dk('stoppuhr-fallzeit'),
      question: 'Eine Stahlkugel mit der Masse 1 kg wird aus 20 m Höhe losgelassen und fällt frei. Miss mit der Stoppuhr, wie lange sie bis zum Boden braucht.',
      mode: 'measure',
      duration: 2,
      animation: { kind: 'fall', distanceLabel: 'h = 20 m' },
      solution: '2 s (±0,3 s)',
      explanation: 'Die Kugel braucht 2 s. Mit g = 10 m/s² erreicht sie dabei 10 m/s² · 2 s = 20 m/s. Ihre Lageenergie oben, 1 kg · 10 N/kg · 20 m = 200 J, ist unten vollständig in Bewegungsenergie umgewandelt.',
      fw: 'Beim freien Fall wandelt sich Lageenergie in Bewegungsenergie um. Die Fallzeit lässt sich mit der Stoppuhr messen, aus ihr folgt die Endgeschwindigkeit.',
    }),
    (rng) => {
      const s = pick(rng, [
        {
          id: 'ziegel',
          q: 'Ein Ziegel mit der Masse 2 kg liegt auf einem Gerüst in 6 m Höhe. Wie groß ist seine Lageenergie gegenüber dem Boden? Rechne mit g = 10 N/kg.',
          v: 120,
          e: 'E_pot = m · g · h = 2 kg · 10 N/kg · 6 m = 120 J.',
        },
        {
          id: 'flasche',
          q: 'Eine Wasserflasche mit der Masse 1,5 kg steht auf einem Regalbrett in 2 m Höhe. Wie groß ist ihre Lageenergie gegenüber dem Boden? Rechne mit g = 10 N/kg.',
          v: 30,
          e: 'E_pot = m · g · h = 1,5 kg · 10 N/kg · 2 m = 30 J.',
        },
      ])
      return E.val({
        k: `epot-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Die Lageenergie eines gehobenen Körpers ist E_pot = m · g · h. Sie hängt von der Masse, vom Ortsfaktor g und von der Höhe über dem gewählten Nullniveau ab.',
      })
    },
    () =>
      E.val({
        k: 'epot-hoehe',
        q: 'Ein Körper der Masse 4 kg hat gegenüber dem Boden die Lageenergie 200 J. In welcher Höhe befindet er sich? Rechne mit g = 10 N/kg.',
        v: 5,
        unit: 'm',
        expl: 'Aus E = m · g · h folgt h = E : (m · g) = 200 J : (4 kg · 10 N/kg) = 200 : 40 = 5 m.',
        fw: 'Die Formel E_pot = m · g · h lässt sich nach der Höhe umstellen: h = E_pot : (m · g).',
      }),
    (rng) => {
      const s = pick(rng, [
        {
          id: 'rad',
          q: 'Ein Radfahrer (Radfahrer und Rad zusammen 80 kg) fährt mit 5 m/s. Wie groß ist seine Bewegungsenergie?',
          v: 1000,
          e: 'E_kin = ½ · m · v² = ½ · 80 kg · (5 m/s)² = 40 · 25 J = 1 000 J.',
        },
        {
          id: 'ball',
          q: 'Ein Ball (Masse 0,4 kg) fliegt mit 10 m/s. Wie groß ist seine Bewegungsenergie?',
          v: 20,
          e: 'E_kin = ½ · m · v² = ½ · 0,4 kg · (10 m/s)² = 0,2 · 100 J = 20 J.',
        },
      ])
      return E.val({
        k: `ekin-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Die Bewegungsenergie ist E_kin = ½ · m · v². Man rechnet die Geschwindigkeit zuerst zum Quadrat und multipliziert dann mit der halben Masse.',
      })
    },
    () =>
      E.val({
        k: 'ekin-verdoppelung',
        q: 'Ein Auto fährt mit 10 m/s und hat dabei 50 000 J Bewegungsenergie. Wie groß ist seine Bewegungsenergie bei 20 m/s?',
        v: 200000,
        unit: 'J',
        expl: 'Die Geschwindigkeit steht im Quadrat in der Formel. Doppelte Geschwindigkeit bedeutet 2² = 4-fache Energie: 4 · 50 000 J = 200 000 J.',
        fw: 'Die Bewegungsenergie wächst mit dem Quadrat der Geschwindigkeit. Darum sind schnelle Unfälle so viel gefährlicher.',
      }),
    () =>
      E.val({
        k: 'fall-tempo',
        q: 'Ein Stein mit der Masse 1 kg fällt reibungsfrei aus 5 m Höhe. Unten wird die ganze Lageenergie zu Bewegungsenergie. Mit welcher Geschwindigkeit trifft er auf? Rechne mit g = 10 N/kg.',
        v: 10,
        unit: 'm/s',
        expl: 'Oben: E_pot = 1 kg · 10 N/kg · 5 m = 50 J. Unten: ½ · 1 kg · v² = 50 J, also v² = 100 und v = 10 m/s.',
        fw: 'Beim Fall wird Lageenergie in Bewegungsenergie umgewandelt. Setzt man beide gleich, kann man die Geschwindigkeit bestimmen.',
      }),
    (rng) =>
      E.mc(rng, {
        k: 'v-verdoppelt',
        q: 'Die Geschwindigkeit eines Körpers verdoppelt sich. Was geschieht mit seiner Bewegungsenergie?',
        correct: 'Sie wird viermal so groß.',
        wrong: ['Sie wird doppelt so groß.', 'Sie bleibt gleich.', 'Sie wird achtmal so groß.'],
        expl: 'Weil v in der Formel E_kin = ½ · m · v² im Quadrat steht, wirkt sich eine verdoppelte Geschwindigkeit vierfach aus.',
        fw: 'Je schneller ein Körper ist, desto stärker wächst seine Bewegungsenergie, nämlich mit dem Quadrat des Tempos.',
      }),
    () =>
      E.ms({
        k: 'ms-epot',
        q: 'Welche Aussagen über die Lageenergie sind richtig?',
        correct: ['Sie wächst, wenn man den Körper höher hebt.', 'Sie wächst, wenn man einen schwereren Körper in dieselbe Höhe hebt.'],
        wrong: ['Sie hängt nur von der Geschwindigkeit des Körpers ab.', 'Ein ruhender Körper kann nie Lageenergie haben.'],
        sol: 'Mehr Höhe und mehr Masse bedeuten mehr Lageenergie',
        expl: 'E_pot = m · g · h: Höhe und Masse stehen im Produkt. Auch ein ruhender Körper in der Höhe hat Lageenergie.',
        fw: 'Lageenergie steckt in jedem Körper, der höher liegt als das Nullniveau, auch wenn er ruht.',
      }),
    () =>
      E.ms({
        k: 'ms-ekin',
        q: 'Welche Aussagen über die Bewegungsenergie sind richtig?',
        correct: ['Bei gleichem Tempo hat ein schwererer Körper mehr Bewegungsenergie.', 'Ein ruhender Körper hat keine Bewegungsenergie.'],
        wrong: ['Die Bewegungsenergie hängt nur von der Masse ab.', 'Ein schneller Körper hat immer mehr Bewegungsenergie als ein langsamer.'],
        sol: 'Mehr Masse bedeutet mehr E_kin; Ruhe bedeutet E_kin = 0',
        expl: 'Bei E_kin = ½ · m · v² zählen Masse und Geschwindigkeit. Ein leichter Körper kann trotz hohen Tempos weniger Energie haben als ein sehr schwerer langsamer Körper.',
        fw: 'Beide Größen, Masse und Geschwindigkeit, bestimmen die Bewegungsenergie. Ruhende Körper haben keine.',
      }),
    (rng) =>
      E.mc(rng, {
        k: 'formel-epot',
        q: 'Welche Formel gehört zur Lageenergie?',
        correct: 'E_pot = m · g · h',
        wrong: ['E_pot = ½ · m · v²', 'E_pot = F : s', 'E_pot = m + g + h'],
        expl: 'Lageenergie = Masse mal Ortsfaktor mal Höhe. Die Formel ½ · m · v² gehört zur Bewegungsenergie.',
        fw: 'Zu jeder Energieform gehört eine eigene Formel. Bei der Lageenergie stehen Masse, Ortsfaktor und Höhe im Produkt.',
      }),
    (rng) =>
      E.mc(rng, {
        k: 'apfel',
        q: 'Ein Apfel fällt vom Baum. Welche Umwandlung findet beim Fallen statt?',
        correct: 'Lageenergie wird in Bewegungsenergie umgewandelt.',
        wrong: ['Bewegungsenergie wird in Lageenergie umgewandelt.', 'Spannenergie wird in Lageenergie umgewandelt.', 'Es findet keine Umwandlung statt.'],
        expl: 'Der Apfel verliert an Höhe und wird dabei schneller. Seine Lageenergie nimmt ab, seine Bewegungsenergie nimmt zu.',
        fw: 'Beim Fallen und Rollen bergab wird Lageenergie in Bewegungsenergie umgewandelt. Beim Hochwerfen ist es umgekehrt.',
      }),
    () =>
      E.slots({
        k: 'formel-ekin',
        q: 'Baue die Formel für die Bewegungsenergie. Einen Block brauchst du nicht.',
        chips: ['E_kin', '=', '½ · m · v²', 'm · g · h'],
        correct: [0, 1, 2],
        sol: 'E_kin = ½ · m · v²',
        expl: 'Die Bewegungsenergie ist die halbe Masse mal das Quadrat der Geschwindigkeit.',
        fw: 'Die Formel m · g · h gehört zur Lageenergie. Bei der Bewegungsenergie kommt die Geschwindigkeit ins Spiel.',
      }),
    (rng) =>
      E.pairs(rng, {
        k: 'beispiele-form',
        q: 'Welche Energieform steht im Vordergrund? Ordne zu.',
        left: ['Dachziegel auf dem Hausdach', 'Rollender Zug', 'Zusammengedrückter Expander'],
        right: ['Lageenergie', 'Bewegungsenergie', 'Spannenergie'],
        expl: 'Der Ziegel ist hoch oben (Lage), der Zug bewegt sich, der Expander ist verformt (Spannung).',
        fw: 'Lage-, Bewegungs- und Spannenergie sind mechanische Energieformen. Sie lassen sich ineinander umwandeln.',
      }),
    (rng) =>
      E.sort(rng, {
        k: 'sort-ekin',
        q: 'Ordne die bewegten Körper nach ihrer Bewegungsenergie, die kleinste zuerst.',
        items: ['Ball: 0,5 kg mit 4 m/s', 'Fahrrad mit Fahrer: 80 kg mit 3 m/s', 'Läufer: 70 kg mit 5 m/s', 'Pkw: 1 000 kg mit 10 m/s'],
        sol: '4 J < 360 J < 875 J < 50 000 J',
        expl: 'E_kin = ½ · m · v²: Ball 4 J, Fahrrad 360 J, Läufer 875 J, Pkw 50 000 J.',
        fw: 'Zum Vergleichen berechnet man jede Bewegungsenergie einzeln. Der Pkw hat wegen Masse und Tempo die größte.',
      }),
    (rng) =>
      E.sort(rng, {
        k: 'sort-epot',
        q: 'Ordne die Körper nach ihrer Lageenergie (Nullniveau ist der Boden), die kleinste zuerst.',
        items: ['1 kg in 2 m Höhe', '5 kg in 1 m Höhe', '2 kg in 5 m Höhe', '10 kg in 3 m Höhe'],
        sol: '20 J < 50 J < 100 J < 300 J',
        expl: 'E_pot = m · g · h mit g = 10 N/kg: 20 J, 50 J, 100 J und 300 J.',
        fw: 'Masse und Höhe wirken gleichberechtigt: Ein schwerer Körper in kleiner Höhe kann mehr Lageenergie haben als ein leichter in großer Höhe.',
      }),
    () =>
      E.bars({
        k: 'balken-epot',
        q: 'Ein Körper der Masse 2 kg wird auf die Höhen 1 m, 2 m, 3 m und 4 m gehoben. Stelle seine Lageenergie dar (g = 10 N/kg).',
        categories: ['1 m', '2 m', '3 m', '4 m'],
        data: [20, 40, 60, 80],
        yMax: 80,
        step: 20,
        yLabel: 'Lageenergie in J',
        sol: '20 J, 40 J, 60 J, 80 J',
        expl: 'E_pot = 2 kg · 10 N/kg · h = 20 J pro Meter. Die doppelte Höhe bedeutet die doppelte Lageenergie.',
        fw: 'Bei gleicher Masse wächst die Lageenergie gleichmäßig mit der Höhe, denn sie ist proportional zu h.',
      }),
    () =>
      E.cloze({
        k: 'cloze-formen',
        q: 'Ergänze die Sätze zu Lage- und Bewegungsenergie.',
        segments: ['Ein hochgehobener Körper besitzt ', 'energie. Sie wächst mit der Masse und mit der ', '. Ein bewegter Körper besitzt ', 'energie.'],
        accepted: [['Lage', 'potenzielle'], ['Höhe'], ['Bewegungs', 'kinetische']],
        sol: 'Lage; Höhe; Bewegungs',
        expl: 'Lageenergie hängt von Masse und Höhe ab. Bewegungsenergie hat jeder Körper, der sich bewegt.',
        fw: 'Der Name sagt die Ursache: Die Lageenergie kommt von der Lage (Höhe) des Körpers, die Bewegungsenergie von seiner Bewegung.',
        placeholders: ['Wort', 'Wort', 'Wort'],
      }),
    () =>
      E.click({
        k: 'diagramm-epot',
        q: 'Ein Körper der Masse 2 kg wird gehoben (g = 10 N/kg). Im Diagramm ist waagerecht die Höhe h in m und senkrecht die Lageenergie in J aufgetragen. Der Punkt P(1|20) ist eingezeichnet. Tippe den Punkt für h = 3 m an.',
        x: 3,
        y: 60,
        xMax: 4,
        yMax: 80,
        markers: [{ x: 1, y: 20, label: 'P' }],
        expl: 'Bei 3 m ist die Lageenergie dreimal so groß wie bei 1 m: 3 · 20 J = 60 J. Probe: 2 kg · 10 N/kg · 3 m = 60 J.',
        fw: 'Lageenergie und Höhe sind proportional. Im Diagramm liegen alle Punkte auf einer Geraden durch den Ursprung.',
      }),
  ],
  { 'v-verdoppelt': 'v-verdopplung', 'ekin-verdoppelung': 'v-verdopplung', 'balken-epot': 'epot-prop', 'diagramm-epot': 'epot-prop', 'apfel': 'umwandlung', 'fall-tempo': 'umwandlung' },
)

// ═══ Hubarbeit, Energie, Energieerhaltung (Gymnasium Jg. 9) ═══════════════════
const G = ergKit('hubarbeit-energie-gym')

export const hubarbeitEnergieGym: Topic['generate'] = G.build(
  [
    (rng) => {
      const s = pick(rng, [
        { id: 'a', d: 200, s: 0.1, sTxt: '0,10 m', v: 1, e: 'E = ½ · 200 N/m · (0,10 m)² = 100 · 0,01 J = 1 J.' },
        { id: 'b', d: 400, s: 0.05, sTxt: '0,05 m', v: 0.5, e: 'E = ½ · 400 N/m · (0,05 m)² = 200 · 0,0025 J = 0,5 J.' },
      ])
      return G.val({
        k: `spannenergie-${s.id}`,
        q: `Eine Feder hat die Federkonstante D = ${s.d} N/m (in dieser Aufgabe gegeben). Sie wird um ${s.sTxt} gespannt. Wie viel Spannenergie ist in ihr gespeichert? Gib die Energie in J an.`,
        v: s.v,
        dec: true,
        unit: 'J',
        expl: s.e,
        fw: 'Eine Feder mit der Federkonstante D speichert beim Spannen um s die Energie E = ½ · D · s². Das ist die Fläche unter der Geraden im F-s-Diagramm.',
      })
    },
    (rng) => {
      const s = pick(rng, [
        { id: 'a', h: 5, v: 10, q: 'Eine Kugel rutscht reibungsfrei aus der Ruhe 5 m tief herab.', e: 'Aus m · g · h = ½ · m · v² folgt v = √(2 · g · h) = √(2 · 10 · 5) m/s = √100 m/s = 10 m/s.' },
        { id: 'b', h: 20, v: 20, q: 'Ein Wagen rollt reibungsfrei aus der Ruhe auf einer Achterbahn 20 m tief herab.', e: 'Aus m · g · h = ½ · m · v² folgt v = √(2 · g · h) = √(2 · 10 · 20) m/s = √400 m/s = 20 m/s.' },
      ])
      return G.val({
        k: `v-tief-${s.id}`,
        q: `${s.q} Wie groß ist die Geschwindigkeit am tiefsten Punkt? Rechne mit g = 10 N/kg.`,
        v: s.v,
        unit: 'm/s',
        expl: s.e,
        fw: 'Ohne Reibung wird die gesamte Lageenergie m · g · h zu Bewegungsenergie ½ · m · v². Die Masse kürzt sich heraus: v = √(2 · g · h).',
      })
    },
    () =>
      G.val({
        k: 'pendel-tief',
        q: 'Ein Fadenpendel wird um 0,20 m über seinen tiefsten Punkt angehoben und losgelassen. Reibung wird vernachlässigt. Wie schnell ist der Pendelkörper am tiefsten Punkt? Rechne mit g = 10 N/kg.',
        v: 2,
        unit: 'm/s',
        expl: 'm · g · h = ½ · m · v² ergibt v = √(2 · g · h) = √(2 · 10 · 0,20) m/s = √4 m/s = 2 m/s.',
        fw: 'Beim Pendel wandeln sich Lage- und Bewegungsenergie ständig ineinander um. Am tiefsten Punkt ist die gesamte Lageenergie in Bewegungsenergie umgesetzt.',
      }),
    () =>
      G.val({
        k: 'wurf-hoehe',
        q: 'Ein Ball wird mit 12 m/s senkrecht nach oben geworfen. Der Luftwiderstand wird vernachlässigt. Wie hoch steigt er über die Abwurfstelle? Gib die Höhe in m an. Rechne mit g = 10 N/kg.',
        v: 7.2,
        dec: true,
        unit: 'm',
        expl: 'Im höchsten Punkt ist alle Bewegungsenergie zu Lageenergie geworden: ½ · m · v² = m · g · h. Daraus folgt h = v² : (2 · g) = 144 : 20 m = 7,2 m.',
        fw: 'Beim Hochwerfen wird Bewegungsenergie in Lageenergie umgewandelt. Am Umkehrpunkt ist die Bewegungsenergie null.',
      }),
    () =>
      G.val({
        k: 'beschleunigungsarbeit',
        q: 'Ein Auto der Masse 1 000 kg wird auf ebener Strecke aus dem Stand auf 20 m/s beschleunigt. Reibung wird nicht berücksichtigt. Wie groß ist die dazu nötige Beschleunigungsarbeit in kJ?',
        v: 200,
        unit: 'kJ',
        expl: 'Die Arbeit ist gleich der Bewegungsenergie am Ende: W = ½ · 1 000 kg · (20 m/s)² = 500 · 400 J = 200 000 J = 200 kJ.',
        fw: 'Beschleunigungsarbeit wird als Bewegungsenergie gespeichert: W = ΔE_kin. Aus dem Stand ist ΔE_kin gleich dem Endwert.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'ee-gueltig',
        q: 'Wann gilt E_pot + E_kin = konstant für einen Körper?',
        correct: 'Wenn Reibung und Luftwiderstand vernachlässigt werden.',
        wrong: ['Immer, auch mit Reibung.', 'Nur, wenn der Körper ruht.', 'Nur, wenn die Masse 1 kg beträgt.'],
        expl: 'Reibung wandelt mechanische Energie in Wärme um. Dann ist die Summe aus Lage- und Bewegungsenergie nicht mehr konstant.',
        fw: 'Der Energieerhaltungssatz der Mechanik gilt in dieser einfachen Form für Systeme ohne Reibung. Insgesamt bleibt die Energie auch mit Reibung erhalten, wenn man die Wärme mitzählt.',
      }),
    () =>
      G.ms({
        k: 'ms-pendel',
        q: 'Ein Fadenpendel schwingt ohne Reibung. Welche Aussagen sind richtig?',
        correct: ['Am tiefsten Punkt ist die Bewegungsenergie am größten.', 'Im Umkehrpunkt ist die Lageenergie am größten.'],
        wrong: ['Im Umkehrpunkt ist die Bewegungsenergie am größten.', 'Die Summe aus Lage- und Bewegungsenergie nimmt ständig ab.'],
        sol: 'Tiefster Punkt: E_kin maximal; Umkehrpunkt: E_pot maximal',
        expl: 'Im Umkehrpunkt steht das Pendel kurz still, dort ist E_kin = 0. Am tiefsten Punkt ist es am schnellsten. Die Summe bleibt gleich.',
        fw: 'Beim ungedämpften Pendel bleibt die mechanische Gesamtenergie gleich, die Anteile wandeln sich ineinander um.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'masse-egal',
        q: 'Zwei Kugeln (1 kg und 3 kg) rollen reibungsfrei aus gleicher Höhe eine Bahn hinunter. Wie verhalten sich die Geschwindigkeiten am tiefsten Punkt?',
        correct: 'Beide sind gleich groß.',
        wrong: ['Die schwerere Kugel ist dreimal so schnell.', 'Die leichtere Kugel ist dreimal so schnell.', 'Die schwerere Kugel ist √3-mal so schnell.'],
        expl: 'Aus m · g · h = ½ · m · v² kürzt sich die Masse heraus: v = √(2 · g · h) hängt nur von der Höhe ab.',
        fw: 'Im Schwerefeld hängt die Endgeschwindigkeit beim Fall oder Rutschen ohne Reibung nicht von der Masse ab.',
      }),
    () =>
      G.ms({
        k: 'ms-achterbahn',
        q: 'Ein Achterbahnwagen startet in Ruhe am höchsten Punkt. Die Reibung ist vernachlässigbar. Welche Aussagen sind richtig?',
        correct: ['Ein später folgender Hügel darf nicht höher sein als der Startpunkt.', 'Im tiefsten Talpunkt ist die Geschwindigkeit am größten.'],
        wrong: ['Ein schwerer Wagen kann auch einen höheren Hügel erreichen.', 'Im Tal ist die Lageenergie am größten.'],
        sol: 'Hügel nicht höher als der Start; im Tal am schnellsten',
        expl: 'Die Gesamtenergie reicht höchstens bis zur Starthöhe. Im Tal ist die Lageenergie am kleinsten und die Bewegungsenergie am größten.',
        fw: 'Die Startenergie bestimmt, wie hoch der Wagen später kommen kann. Die Masse ändert daran nichts.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'feder-doppelt',
        q: 'Eine Feder wird doppelt so weit gespannt wie vorher. Wie ändert sich die gespeicherte Spannenergie?',
        correct: 'Sie wird viermal so groß.',
        wrong: ['Sie wird doppelt so groß.', 'Sie bleibt gleich.', 'Sie wird achtmal so groß.'],
        expl: 'Weil E = ½ · D · s² gilt, wirkt sich eine doppelte Spannstrecke auf die Energie mit dem Faktor 2² = 4 aus.',
        fw: 'Die Spannenergie wächst mit dem Quadrat der Dehnung, weil auch die Kraft mit der Dehnung zunimmt.',
      }),
    () =>
      G.slots({
        k: 'formel-ee',
        q: 'Baue die Gleichung, mit der man beim Fall aus der Höhe h die Geschwindigkeit v am Boden bestimmt (ohne Reibung). Einen Block brauchst du nicht.',
        chips: ['m · g · h', '=', '½ · m · v²', 'm · v²'],
        correct: [0, 1, 2],
        sol: 'm · g · h = ½ · m · v²',
        expl: 'Die Lageenergie oben ist gleich der Bewegungsenergie unten.',
        mode: 'endsSwap',
        fw: 'Der Energieerhaltungssatz wird als Gleichung geschrieben: Energie vorher gleich Energie nachher.',
      }),
    (rng) =>
      G.pairs(rng, {
        k: 'pendel-stellung',
        q: 'Beim reibungsfreien Pendel: Welche Energie ist an welcher Stelle vorhanden? Ordne zu.',
        left: ['Umkehrpunkt (höchster Punkt)', 'tiefster Punkt', 'auf halbem Weg dazwischen'],
        right: ['nur Lageenergie', 'nur Bewegungsenergie', 'Lage- und Bewegungsenergie'],
        expl: 'Oben steht das Pendel kurz still (nur Lage). Unten ist alle Lageenergie umgewandelt (nur Bewegung). Dazwischen gibt es beides.',
        fw: 'Die Gesamtenergie bleibt konstant, ihre Verteilung auf Lage- und Bewegungsenergie wechselt.',
      }),
    () =>
      G.line({
        k: 'diagramm-epot-weg',
        q: 'Ein Ball (0,5 kg) fällt reibungsfrei 4 m tief (g = 10 N/kg). Zeichne die Lageenergie über der Fallstrecke s: Bei s = 0 m (oben) beträgt sie 20 J, bei s = 4 m (unten) 0 J. Waagerecht ist s in m, senkrecht E_pot in J aufgetragen.',
        xMax: 4,
        yMax: 20,
        segs: [[0, 20, 4, 0]],
        sol: 'Strecke von (0|20) nach (4|0)',
        expl: 'E_pot = m · g · (4 m − s) nimmt gleichmäßig ab: Pro Meter Fall sinkt sie um 0,5 kg · 10 N/kg · 1 m = 5 J. Der Graph ist eine fallende Gerade von (0|20) nach (4|0).',
        fw: 'Im Energie-Weg-Diagramm zeigt die fallende Gerade der Lageenergie, wie sie beim Fallen gleichmäßig abnimmt.',
      }),
    () =>
      G.click({
        k: 'diagramm-ekin',
        q: 'Ein Ball (0,5 kg) fällt reibungsfrei aus 4 m Höhe (g = 10 N/kg). Im Diagramm ist die Fallstrecke s in m waagerecht und die Bewegungsenergie in J senkrecht aufgetragen. Der Punkt A(1|5) ist eingezeichnet. Tippe den Punkt für s = 3 m an.',
        x: 3,
        y: 15,
        xMax: 4,
        yMax: 20,
        markers: [{ x: 1, y: 5, label: 'A' }],
        expl: 'E_kin = m · g · s = 0,5 kg · 10 N/kg · 3 m = 15 J. Probe: Dreimal so weit gefallen, dreimal so viel Bewegungsenergie wie bei A.',
        fw: 'Beim freien Fall nimmt die Bewegungsenergie gleichmäßig mit der Fallstrecke zu, denn sie ist gleich der verlorenen Lageenergie.',
      }),
    () =>
      G.bars({
        k: 'balken-ekin-fall',
        q: 'Ein Körper (2 kg) fällt reibungsfrei aus 5 m Höhe (g = 10 N/kg). Stelle seine Bewegungsenergie dar, wenn er sich noch 5 m, 3 m, 2 m und 0 m über dem Boden befindet.',
        categories: ['5 m', '3 m', '2 m', '0 m'],
        data: [0, 40, 60, 100],
        yMax: 100,
        step: 20,
        yLabel: 'E_kin in J',
        sol: '0 J, 40 J, 60 J, 100 J',
        expl: 'Gesamtenergie: 2 kg · 10 N/kg · 5 m = 100 J. Bei Höhe h ist E_pot = 20 N · h, also E_kin = 100 J − 20 J/m · h: bei 3 m 40 J, bei 2 m 60 J.',
        fw: 'Die mechanische Gesamtenergie bleibt 100 J. Die Bewegungsenergie ist die Differenz zwischen Gesamtenergie und Lageenergie.',
      }),
    () =>
      G.cloze({
        k: 'cloze-ee',
        q: 'Ergänze den Energieerhaltungssatz der Mechanik.',
        segments: ['Ohne Reibung ist die Summe aus Lage- und Bewegungsenergie ', '. Im Umkehrpunkt ist die Bewegungsenergie ', '. Am tiefsten Punkt ist die Lageenergie ', ' (bezogen auf diesen Punkt).'],
        accepted: [['konstant', 'gleich', 'unveränderlich'], ['null', '0', 'Null'], ['null', '0', 'Null']],
        sol: 'konstant; null; null',
        expl: 'Die Summe bleibt gleich. Am Umkehrpunkt steht der Körper kurz still, am tiefsten Punkt gibt es (bezogen auf diesen Punkt) keine Lageenergie.',
        fw: 'Das Nullniveau der Lageenergie darf man frei wählen. Sinnvoll ist oft der tiefste Punkt der Bewegung.',
        placeholders: ['Wort', 'Wert', 'Wert'],
      }),
    (rng) =>
      G.sort(rng, {
        k: 'sort-v-tief',
        q: 'Vier Kugeln rutschen reibungsfrei aus der Ruhe eine Bahn hinab. Ordne nach der Geschwindigkeit am tiefsten Punkt, die kleinste zuerst.',
        items: ['Kugel 4 kg aus 0,8 m Höhe', 'Kugel 10 kg aus 1,8 m Höhe', 'Kugel 2 kg aus 3,2 m Höhe', 'Kugel 1 kg aus 5 m Höhe'],
        sol: '4 m/s < 6 m/s < 8 m/s < 10 m/s',
        expl: 'v = √(2 · g · h) hängt nicht von der Masse ab: √16 = 4 m/s, √36 = 6 m/s, √64 = 8 m/s, √100 = 10 m/s.',
        fw: 'Die Masse kürzt sich beim Energieansatz heraus. Entscheidend ist allein die Fallhöhe.',
      }),
  ],
  { 'masse-egal': 'masse-egal', 'sort-v-tief': 'masse-egal', 'ee-gueltig': 'ee-gueltig', 'cloze-ee': 'ee-gueltig', 'diagramm-ekin': 'fall-diagramm', 'balken-ekin-fall': 'fall-diagramm', 'diagramm-epot-weg': 'fall-diagramm' },
)
