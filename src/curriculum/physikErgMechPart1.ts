/**
 * Physik-Ergaenzungspool, Gruppe Mechanik, Teil 1: Bewegung, Bezugssysteme, Relativitaet.
 * Themen: durchschnittsgeschwindigkeit, durchschnitt-momentan-gym, relativitaet-bewegung,
 * punktmasse-bezugssystem, bezugssystem-gym. Alle Aufgaben handgeschrieben, eigene Formulierungen,
 * dedupeKey `ph:erg:mech:<slug>:<fakt>`. Stoffwerte (typische Geschwindigkeiten) sind Naeherungen.
 */
import { pick } from '../lib/rng'
import { makeKit, withScenarioGroups } from './physikErgMechKit'
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { swVariant } from './physikErgWidgetKit'

// ═══ 1. Durchschnittsgeschwindigkeit (hs) ═══════════════════════════════════════
const DG = makeKit('durchschnittsgeschwindigkeit')

const durchschnittsgeschwindigkeit: Topic['generate'] = withScenarioGroups(
  {
    [DG.dk('etappe-rad')]: 'ph:erg:mech:szenario-dg-einfach',
    [DG.dk('etappe-wandern')]: 'ph:erg:mech:szenario-dg-einfach',
    [DG.dk('kmh-in-ms')]: 'ph:erg:mech:szenario-dg-umrechnen',
    [DG.dk('ms-in-kmh')]: 'ph:erg:mech:szenario-dg-umrechnen',
  },
  mixedVariants(
    (rng) => {
      const s = pick(rng, [
        {
          id: 'rad',
          q: 'Eine Radfahrerin fährt 30 km weit und braucht dafür 2 Stunden. Wie groß ist ihre Durchschnittsgeschwindigkeit in km/h?',
          v: 15,
          e: 'Durchschnittsgeschwindigkeit = Gesamtweg : Gesamtzeit = 30 km : 2 h = 15 km/h.',
        },
        {
          id: 'wandern',
          q: 'Eine Wandergruppe legt 12 km in 3 Stunden zurück. Wie groß ist ihre Durchschnittsgeschwindigkeit in km/h?',
          v: 4,
          e: 'Durchschnittsgeschwindigkeit = Gesamtweg : Gesamtzeit = 12 km : 3 h = 4 km/h.',
        },
      ])
      return DG.num({
        f: `etappe-${s.id}`,
        q: s.q,
        v: s.v,
        u: 'km/h',
        e: s.e,
        fw: 'Die Durchschnittsgeschwindigkeit sagt, wie schnell ein Körper im Mittel unterwegs war. Man teilt den ganzen Weg durch die ganze Zeit: v = s : t.',
      })
    },
    swVariant({
      key: DG.dk('stoppuhr-wagen'),
      question: 'Ein Spielzeugauto fährt eine 12 m lange Strecke zwischen Start und Ziel. Miss mit der Stoppuhr, wie lange es dafür braucht.',
      mode: 'measure',
      duration: 6,
      animation: { kind: 'move', distanceLabel: 's = 12 m' },
      solution: '6 s (±0,3 s)',
      explanation: 'Das Auto braucht 6 s für die 12 m. Die Durchschnittsgeschwindigkeit ist v = s : t = 12 m : 6 s = 2 m/s.',
      fw: 'Für die Durchschnittsgeschwindigkeit braucht man den Gesamtweg und die Gesamtzeit. Die Zeit misst man mit der Stoppuhr von der Startmarke bis zur Zielmarke.',
    }),
    swVariant({
      key: DG.dk('stoppuhr-100m'),
      question: 'Eine Läuferin ist die 100 m im Wettkampf gelaufen. Die Stoppuhr wurde im Ziel angehalten. Welche Zeit hat sie gebraucht?',
      mode: 'read',
      resolution: 0.2,
      value: 12.5,
      solution: '12,5 s',
      explanation: 'Der Zeiger steht genau zwischen den Strichen für 12,4 s und 12,6 s, also bei 12,5 s. Damit ist die Durchschnittsgeschwindigkeit 100 m : 12,5 s = 8 m/s.',
      fw: 'Eine Stoppuhr zeigt die Zeit mit dem Sekundenzeiger an. Zwischen zwei Strichen kann man auf halbe Teilstriche schätzen.',
    }),
    () =>
      DG.num({
        f: 'pause-gesamt',
        q: 'Auf einer Radtour fährt Jonas 24 km. Er ist 1,5 Stunden unterwegs und macht dazu 30 Minuten Pause. Wie groß ist seine Durchschnittsgeschwindigkeit über die ganze Tour in km/h?',
        v: 12,
        u: 'km/h',
        e: 'Die Pause zählt zur Gesamtzeit: 1,5 h + 0,5 h = 2 h. Durchschnittsgeschwindigkeit = 24 km : 2 h = 12 km/h.',
        fw: 'Bei der Durchschnittsgeschwindigkeit über eine ganze Fahrt zählen auch Pausen und Stillstand zur Zeit. Darum ist sie kleiner als die Geschwindigkeit beim reinen Fahren.',
      }),
    () =>
      DG.num({
        f: 'hin-rueck',
        q: 'Ein Auto fährt 60 km zur Oma. Das dauert 1 Stunde. Zurück braucht es für dieselben 60 km wegen eines Staus 2 Stunden. Wie groß ist die Durchschnittsgeschwindigkeit für Hin- und Rückfahrt zusammen in km/h?',
        v: 40,
        u: 'km/h',
        e: 'Gesamtweg: 60 km + 60 km = 120 km. Gesamtzeit: 1 h + 2 h = 3 h. Durchschnittsgeschwindigkeit = 120 km : 3 h = 40 km/h. Das ist nicht der Mittelwert von 60 km/h und 30 km/h (45 km/h).',
        fw: 'Man darf die Teilgeschwindigkeiten nicht einfach mitteln, wenn die Teilstrecken unterschiedlich lang dauern. Richtig ist immer: Gesamtweg durch Gesamtzeit.',
      }),
    (rng) => {
      const s = pick(rng, [
        { id: 'kmh-in-ms', q: 'Ein Auto fährt 72 km/h. Gib die Geschwindigkeit in m/s an.', v: 20, u: 'm/s', e: '1 m/s sind 3,6 km/h. Also: 72 : 3,6 = 20 m/s.' },
        { id: 'ms-in-kmh', q: 'Ein Radfahrer fährt 15 m/s. Gib die Geschwindigkeit in km/h an.', v: 54, u: 'km/h', e: '1 m/s sind 3,6 km/h. Also: 15 · 3,6 = 54 km/h.' },
      ])
      return DG.num({
        f: s.id,
        q: s.q,
        v: s.v,
        u: s.u,
        e: s.e,
        fw: 'Zum Umrechnen: von m/s nach km/h mal 3,6, von km/h nach m/s durch 3,6 teilen. Der Faktor kommt von 1 km = 1000 m und 1 h = 3600 s.',
      })
    },
    () =>
      DG.num({
        f: 'weg-aus-v',
        q: 'Ein Zug fährt 2,5 Stunden lang mit der Durchschnittsgeschwindigkeit 80 km/h. Wie weit kommt er in dieser Zeit? Gib den Weg in km an.',
        v: 200,
        u: 'km',
        e: 'Weg = Durchschnittsgeschwindigkeit · Zeit = 80 km/h · 2,5 h = 200 km.',
        fw: 'Aus v = s : t folgt s = v · t. Mit der Durchschnittsgeschwindigkeit kann man also den Weg einer ungleichförmigen Fahrt berechnen.',
      }),
    () =>
      DG.ms({
        f: 'aussagen-pruefen',
        q: 'Welche Aussagen über die Durchschnittsgeschwindigkeit sind richtig?',
        ok: [
          'Man rechnet sie aus dem Gesamtweg und der Gesamtzeit.',
          'Pausen zählen zur Gesamtzeit und machen die Durchschnittsgeschwindigkeit kleiner.',
        ],
        bad: [
          'Sie ist immer so groß wie die größte Teilgeschwindigkeit der Fahrt.',
          'Bei einer Pause ist sie während der ganzen Fahrt gleich null.',
        ],
        e: 'Richtig ist: Durchschnittsgeschwindigkeit = Gesamtweg : Gesamtzeit, inklusive Pausen. Sie liegt zwischen der kleinsten und der größten Teilgeschwindigkeit und ist nicht null, solange man insgesamt vorankommt.',
        fw: 'Eine Fahrt mit Beschleunigen, Bremsen und Halten ist ungleichförmig. Die Durchschnittsgeschwindigkeit ersetzt sie gedanklich durch eine gleichförmige Fahrt mit demselben Weg in derselben Zeit.',
      }),
    (rng) =>
      DG.mc(rng, {
        f: 'mc-zwei-stunden',
        q: 'Ein Auto fährt eine Stunde lang mit 100 km/h und danach eine Stunde lang mit 60 km/h. Wie groß ist seine Durchschnittsgeschwindigkeit?',
        ok: '80 km/h',
        bad: ['160 km/h', '100 km/h', '60 km/h'],
        e: 'In 2 Stunden legt das Auto 100 km + 60 km = 160 km zurück. Durchschnittsgeschwindigkeit = 160 km : 2 h = 80 km/h.',
        fw: 'Fährt man gleich lange Zeitabschnitte, liegt die Durchschnittsgeschwindigkeit genau in der Mitte der beiden Teilgeschwindigkeiten. Die Summe der Geschwindigkeiten (160 km/h) ist keine Geschwindigkeit der Fahrt.',
      }),
    () =>
      DG.txt({
        f: 'txt-ungleichfoermig',
        q: 'Ein Zug rollt in den Bahnhof und wird dabei immer langsamer. Ist diese Bewegung gleichförmig oder ungleichförmig?',
        acc: ['ungleichförmig', 'ungleichfoermig', 'ungleichmäßig', 'ungleichmaessig'],
        sol: 'ungleichförmig',
        e: 'Die Geschwindigkeit des Zuges ändert sich beim Bremsen ständig. Bei einer gleichförmigen Bewegung wäre sie dagegen konstant.',
        fw: 'Gleichförmig heißt: Die Geschwindigkeit bleibt gleich. Beim Anfahren, Bremsen und in Kurven ist die Bewegung ungleichförmig.',
      }),
    () =>
      DG.draw({
        f: 'draw-wanderer-diagramm',
        q: 'Eine Wanderin geht in der 1. Stunde 4 km weit. In der 2. Stunde macht sie Pause. In der 3. Stunde geht sie weitere 4 km. Zeichne ihren Weg in das Weg-Zeit-Diagramm (waagerecht: Zeit in h, senkrecht: Weg in km). Verbinde die Punkte (0|0), (1|4), (2|4) und (3|8) mit Strecken.',
        xMax: 4,
        yMax: 8,
        segments: [
          [0, 0, 1, 4],
          [1, 4, 2, 4],
          [2, 4, 3, 8],
        ],
        sol: 'Strecken (0|0)–(1|4), (1|4)–(2|4), (2|4)–(3|8)',
        instr: 'Zeichne die drei Strecken des Weg-Zeit-Diagramms:',
        e: 'In der 1. Stunde steigt der Weg von 0 km auf 4 km. In der Pause bleibt er bei 4 km, die Linie verläuft waagerecht. In der 3. Stunde steigt er auf 8 km. Durchschnittsgeschwindigkeit: 8 km : 3 h, etwa 2,7 km/h.',
        fw: 'Im Weg-Zeit-Diagramm bedeutet eine steile Linie schnelle Bewegung, eine waagerechte Linie Stillstand. Das ganze Diagramm zusammen ergibt die Durchschnittsgeschwindigkeit.',
      }),
    () =>
      DG.click({
        f: 'click-pause-punkte',
        q: 'Eine Radfahrerin fährt in der 1. Stunde 15 km weit. In der 2. Stunde macht sie Pause. Tippe im Weg-Zeit-Diagramm (Zeit in h, Weg in km) die Punkte, die zum Ende der 1. Stunde und zum Ende der 2. Stunde gehören.',
        points: [
          [1, 15],
          [2, 15],
        ],
        xMax: 4,
        yMax: 20,
        sol: '(1|15) und (2|15)',
        e: 'Nach 1 h hat sie 15 km zurückgelegt: Punkt (1|15). Während der Pause ändert sich ihr Weg nicht, also liegt der Punkt nach 2 h bei (2|15), auf gleicher Höhe.',
        fw: 'Im Weg-Zeit-Diagramm gehört zu jedem Zeitpunkt der bis dahin zurückgelegte Weg. Steht der Körper, bleibt der Weg gleich.',
      }),
    (rng) =>
      DG.sort(rng, {
        f: 'sort-fahrten',
        q: 'Ordne die vier Fahrten nach ihrer Durchschnittsgeschwindigkeit. Die langsamste Fahrt steht zuerst.',
        items: [
          'Fußgänger: 6 km in 2 Stunden',
          'Radfahrerin: 30 km in 2 Stunden',
          'Pkw: 150 km in 2 Stunden',
          'Schnellzug: 300 km in 2 Stunden',
        ],
        sol: '3 km/h < 15 km/h < 75 km/h < 150 km/h',
        e: 'Bei gleicher Zeit gilt: Je größer der Weg, desto größer die Durchschnittsgeschwindigkeit. Fußgänger 6 km : 2 h = 3 km/h, Rad 15 km/h, Pkw 75 km/h, Schnellzug 150 km/h.',
        fw: 'Haben zwei Fahrten die gleiche Dauer, ist die schneller, die den größeren Weg schafft. Bei gleichem Weg ist die schneller, die weniger Zeit braucht.',
      }),
    (rng) =>
      DG.pair(rng, {
        f: 'pair-typische-v',
        q: 'Ordne jedem Verkehrsmittel eine typische Durchschnittsgeschwindigkeit zu (ungefähre Werte).',
        left: ['Fußgänger', 'Radfahrerin im Alltag', 'Pkw auf der Landstraße', 'Schnellzug (ICE)'],
        right: ['etwa 5 km/h', 'etwa 18 km/h', 'etwa 80 km/h', 'etwa 250 km/h'],
        e: 'Zu Fuß schafft man etwa 5 km/h, mit dem Rad im Alltag um 18 km/h, ein Pkw auf der Landstraße um 80 km/h und ein Schnellzug auf Hochgeschwindigkeitsstrecken etwa 250 km/h.',
        fw: 'Solche Richtwerte helfen, Ergebnisse auf Plausibilität zu prüfen: Eine Radfahrerin mit 180 km/h wäre ein Rechenfehler.',
      }),
    () =>
      DG.cloze({
        f: 'cloze-definition',
        q: 'Ergänze die Merkregel zur Durchschnittsgeschwindigkeit.',
        segs: ['Die Durchschnittsgeschwindigkeit berechnet man, indem man den ', ' durch die ', ' teilt.'],
        acc: [['Gesamtweg', 'ganzen Weg', 'Weg'], ['Gesamtzeit', 'ganze Zeit', 'Zeit']],
        sol: 'Gesamtweg; Gesamtzeit',
        e: 'v = s : t. Dabei ist s der ganze zurückgelegte Weg und t die ganze benötigte Zeit, einschließlich der Pausen.',
        fw: 'Die Größe v = s : t heißt bei konstanter Geschwindigkeit einfach Geschwindigkeit, bei wechselnder Geschwindigkeit Durchschnittsgeschwindigkeit.',
      }),
    (rng) =>
      DG.pair(rng, {
        f: 'cause-fahrt-aenderungen',
        q: 'Eine Radfahrerin fährt immer dieselbe Strecke. Wie ändert sich ihre Durchschnittsgeschwindigkeit?',
        left: ['Sie macht unterwegs eine zusätzliche Pause.', 'Sie fährt die ganze Strecke mit Rückenwind.', 'Sie braucht genau so lange wie immer.'],
        right: ['Sie wird kleiner.', 'Sie wird größer.', 'Sie bleibt gleich.'],
        cause: ['Was geschieht?', 'Wirkung'],
        instr: 'Ordne jeder Veränderung die Wirkung zu.',
        e: 'Bei gleichem Weg gilt: Mehr Zeit bedeutet kleineres v, weniger Zeit größeres v, gleiche Zeit gleiches v. Die Pause verlängert die Gesamtzeit, der Rückenwind verkürzt sie.',
        fw: 'Bei festem Weg ist die Durchschnittsgeschwindigkeit umgekehrt zur Fahrzeit: halbe Zeit bedeutet doppeltes v.',
      }),
    () =>
      DG.nl({
        f: 'nl-fahrten-auf-skala',
        q: 'Drei Fahrten: Fahrt A: 40 km in 2 h. Fahrt B: 90 km in 3 h. Fahrt C: 15 km in 1,5 h. Setze jede Fahrt auf die Skala der Durchschnittsgeschwindigkeit (in km/h).',
        min: 0,
        max: 40,
        step: 10,
        snap: 5,
        items: [
          { id: 'a', label: 'A', value: 20 },
          { id: 'b', label: 'B', value: 30 },
          { id: 'c', label: 'C', value: 10 },
        ],
        sol: 'A: 20 km/h, B: 30 km/h, C: 10 km/h',
        e: 'A: 40 km : 2 h = 20 km/h. B: 90 km : 3 h = 30 km/h. C: 15 km : 1,5 h = 10 km/h.',
        fw: 'Jede Fahrt hat ihre eigene Durchschnittsgeschwindigkeit. Auf der Skala kann man sie direkt vergleichen.',
      }),
  ),
)

// ═══ 2. Durchschnitts- und Momentangeschwindigkeit (gym) ═══════════════════════
const DM = makeKit('durchschnitt-momentan-gym')

const durchschnittMomentanGym: Topic['generate'] = mixedVariants(
  () =>
    DM.num({
      f: 'etappen-rad',
      q: 'Bei einer Radtour legt Mia in der 1. Etappe 12 km in 0,5 Stunden und in der 2. Etappe 18 km in 1 Stunde zurück. Wie groß ist ihre Durchschnittsgeschwindigkeit auf der ganzen Tour in km/h?',
      v: 20,
      u: 'km/h',
      e: 'Gesamtweg: 12 km + 18 km = 30 km. Gesamtzeit: 0,5 h + 1 h = 1,5 h. Durchschnittsgeschwindigkeit: 30 km : 1,5 h = 20 km/h.',
      fw: 'Bei Fahrten in Etappen addiert man zuerst alle Wege und alle Zeiten. Erst danach teilt man: v = s_gesamt : t_gesamt.',
    }),
  () =>
    DM.num({
      f: 'mittelwert-falle',
      q: 'Ein Auto fährt 60 km mit 120 km/h und danach weitere 60 km mit 60 km/h. Wie groß ist die Durchschnittsgeschwindigkeit der gesamten Fahrt in km/h?',
      v: 80,
      u: 'km/h',
      e: 'Zeit auf dem 1. Abschnitt: 60 km : 120 km/h = 0,5 h. Zeit auf dem 2. Abschnitt: 60 km : 60 km/h = 1 h. Gesamt: 120 km in 1,5 h, also 80 km/h. Der Mittelwert 90 km/h wäre falsch, weil das Auto auf dem langsamen Abschnitt länger unterwegs ist.',
      fw: 'Die Durchschnittsgeschwindigkeit ist nur dann der Mittelwert der Teilgeschwindigkeiten, wenn die Teilabschnitte gleich lange dauern. Bei gleichen Wegen ist sie kleiner als dieser Mittelwert.',
    }),
  () =>
    DM.num({
      f: 'sprint-100m',
      q: 'Ein Sprinter braucht für 100 m genau 12,5 s. Wie groß ist seine Durchschnittsgeschwindigkeit in m/s?',
      v: 8,
      u: 'm/s',
      e: 'v = s : t = 100 m : 12,5 s = 8 m/s. Beim Start ist er langsamer, im Ziel schneller als 8 m/s.',
      fw: 'Beim Sprint wächst die Momentangeschwindigkeit anfangs stark an. Aus Start- und Zielzeit erhält man nur den Durchschnitt über die gesamte Strecke.',
    }),
  () =>
    DM.num({
      f: 'steigung-abschnitt',
      q: 'Im Weg-Zeit-Diagramm eines Rollers steigt der Weg zwischen t = 2 s und t = 6 s von 4 m auf 20 m. Wie groß ist die Geschwindigkeit des Rollers in diesem Abschnitt in m/s?',
      v: 4,
      u: 'm/s',
      e: 'Weg in diesem Abschnitt: 20 m − 4 m = 16 m. Dauer: 6 s − 2 s = 4 s. Geschwindigkeit: 16 m : 4 s = 4 m/s.',
      fw: 'Die Steigung einer Linie im Weg-Zeit-Diagramm ist die Geschwindigkeit: Wegänderung durch Zeitänderung. Je steiler die Linie, desto schneller die Bewegung.',
    }),
  () =>
    DM.num({
      f: 'etappen-drei',
      q: 'Ein Radler fährt 10 km mit 20 km/h, danach 20 km mit 40 km/h und zuletzt 10 km mit 40 km/h. Wie groß ist seine Durchschnittsgeschwindigkeit auf den 40 km in km/h?',
      v: 32,
      u: 'km/h',
      e: 'Zeiten: 10 km : 20 km/h = 0,5 h; 20 km : 40 km/h = 0,5 h; 10 km : 40 km/h = 0,25 h. Gesamtzeit 1,25 h. Durchschnitt: 40 km : 1,25 h = 32 km/h.',
      fw: 'Bei ungleichen Abschnitten berechnet man jede Teilzeit aus t = s : v. Danach gilt wieder: Gesamtweg durch Gesamtzeit.',
    }),
  () =>
    DM.num({
      f: 'messreihe-20m',
      q: 'Lena misst die Zeit für eine 20 m lange Strecke dreimal: 4,1 s, 3,9 s und 4,0 s. Mit dem Mittelwert der Zeiten berechnet sie die Geschwindigkeit. Wie groß ist sie in m/s?',
      v: 5,
      u: 'm/s',
      e: 'Mittelwert der Zeiten: (4,1 s + 3,9 s + 4,0 s) : 3 = 4,0 s. Geschwindigkeit: 20 m : 4,0 s = 5 m/s.',
      fw: 'Mehrere Messungen verringern den Einfluss zufälliger Fehler beim Stoppen. Man mittelt die Zeiten und rechnet erst dann mit v = s : t.',
    }),
  () =>
    DM.ms({
      f: 'ms-momentan-durchschnitt',
      q: 'Welche Aussagen über Momentan- und Durchschnittsgeschwindigkeit sind richtig?',
      ok: [
        'Der Tacho eines Autos zeigt die Momentangeschwindigkeit.',
        'In einem Stau kann die Durchschnittsgeschwindigkeit deutlich kleiner sein als die Höchstgeschwindigkeit auf freier Strecke.',
      ],
      bad: [
        'Die Durchschnittsgeschwindigkeit ist immer größer als jede Momentangeschwindigkeit der Fahrt.',
        'Bei einer gleichförmigen Bewegung ändert sich die Momentangeschwindigkeit ständig.',
      ],
      e: 'Der Tacho gibt die Geschwindigkeit in genau diesem Augenblick an. Die Durchschnittsgeschwindigkeit liegt zwischen den Momentanwerten. Bei gleichförmiger Bewegung bleibt die Momentangeschwindigkeit konstant.',
      fw: 'Die Momentangeschwindigkeit ist die Geschwindigkeit zu einem bestimmten Zeitpunkt, die Durchschnittsgeschwindigkeit gehört zu einem ganzen Zeitabschnitt.',
    }),
  (rng) =>
    DM.mc(rng, {
      f: 'mc-warum-kleiner',
      q: 'Ein Auto fährt lange mit 120 km/h auf der Autobahn. Trotzdem beträgt seine Durchschnittsgeschwindigkeit für die ganze Reise nur 90 km/h. Wie lässt sich das erklären?',
      ok: 'Es gab langsame Abschnitte oder Pausen, die die Gesamtzeit verlängert haben.',
      bad: [
        'Der Tacho hat die ganze Zeit falsch angezeigt.',
        'Die Durchschnittsgeschwindigkeit ist immer genau drei Viertel der Höchstgeschwindigkeit.',
        'Man muss die Durchschnittsgeschwindigkeit mit 1,33 malnehmen.',
      ],
      e: 'Die Durchschnittsgeschwindigkeit ist Gesamtweg durch Gesamtzeit. Stau, Baustellen, Tankstopps oder Ortsdurchfahrten vergrößern die Gesamtzeit, ohne viel Weg zu bringen. Dadurch sinkt der Durchschnitt unter 120 km/h.',
      fw: 'Der Tacho misst die Momentangeschwindigkeit. Für die Reisezeitplanung braucht man dagegen die Durchschnittsgeschwindigkeit der ganzen Strecke.',
    }),
  (rng) =>
    DM.pair(rng, {
      f: 'pair-geschwindigkeitsarten',
      q: 'Ordne jede Angabe der passenden Aussage zu.',
      left: ['Anzeige des Tachos', 'Gesamtstrecke geteilt durch Gesamtzeit', 'steile Stelle im Weg-Zeit-Diagramm'],
      right: ['Geschwindigkeit in genau diesem Augenblick', 'Durchschnittsgeschwindigkeit', 'dort ist die Geschwindigkeit hoch'],
      e: 'Der Tacho zeigt den Augenblickswert. Gesamtweg durch Gesamtzeit ergibt den Durchschnitt. Eine steile Stelle im Weg-Zeit-Diagramm bedeutet viel Weg in kurzer Zeit, also hohe Geschwindigkeit.',
      fw: 'Momentangeschwindigkeit: Augenblickswert (Tacho, Radarfalle). Durchschnittsgeschwindigkeit: Mittelwert über einen Zeitabschnitt.',
    }),
  () =>
    DM.txt({
      f: 'txt-tacho',
      q: 'Wie heißt die Geschwindigkeit, die der Tacho eines Autos in jedem Augenblick anzeigt?',
      acc: ['Momentangeschwindigkeit', 'Augenblicksgeschwindigkeit', 'Momentane Geschwindigkeit'],
      sol: 'Momentangeschwindigkeit',
      e: 'Der Tacho zeigt die Geschwindigkeit zum jeweiligen Zeitpunkt an. Das ist die Momentangeschwindigkeit.',
      fw: 'Wird der Zeitabschnitt, über den man mittelt, immer kürzer, nähert sich die Durchschnittsgeschwindigkeit der Momentangeschwindigkeit.',
    }),
  () =>
    DM.draw({
      f: 'draw-roller-etappen',
      q: 'Ein Kind fährt mit dem Tretroller: In den ersten 2 s mit gleichbleibend 2 m/s, danach steht es 3 s lang, in der letzten Sekunde rollt es 6 m weiter. Zeichne das Weg-Zeit-Diagramm (waagerecht: Zeit in s, senkrecht: Weg in m) mit den Strecken (0|0)–(2|4), (2|4)–(5|4) und (5|4)–(6|10).',
      xMax: 6,
      yMax: 10,
      segments: [
        [0, 0, 2, 4],
        [2, 4, 5, 4],
        [5, 4, 6, 10],
      ],
      sol: 'Strecken (0|0)–(2|4), (2|4)–(5|4), (5|4)–(6|10)',
      e: 'Erste 2 s: 2 m/s · 2 s = 4 m. Stillstand von 2 s bis 5 s: Weg bleibt 4 m. Letzte Sekunde: 6 m, also Endpunkt (6|10). Die letzte Linie ist am steilsten, dort ist die Geschwindigkeit mit 6 m/s am größten. Durchschnitt über alles: 10 m : 6 s, etwa 1,7 m/s.',
      fw: 'Im Weg-Zeit-Diagramm gehört jeder Abschnitt zu einer eigenen Momentangeschwindigkeit, die der Steigung der Linie entspricht.',
    }),
  () =>
    DM.click({
      f: 'click-4s-3ms',
      q: 'Ein Körper bewegt sich vom Start (Weg 0 m) aus gleichförmig mit 3 m/s. Tippe im Weg-Zeit-Diagramm (Zeit in s, Weg in m) den Punkt an, an dem er sich zur Zeit t = 4 s befindet.',
      points: [[4, 12]],
      xMax: 6,
      yMax: 14,
      sol: '(4|12)',
      e: 'Weg = Geschwindigkeit · Zeit = 3 m/s · 4 s = 12 m. Der gesuchte Punkt ist (4|12).',
      fw: 'Bei gleichförmiger Bewegung liegen alle Punkte des Weg-Zeit-Diagramms auf einer Ursprungsgeraden; ihre Steigung ist die Geschwindigkeit.',
    }),
  (rng) =>
    DM.sort(rng, {
      f: 'sort-fahrten-etappen',
      q: 'Ordne die vier Bewegungen nach ihrer Durchschnittsgeschwindigkeit. Die kleinste steht zuerst.',
      items: [
        'Radler: 200 m in 100 s',
        'Läufer: 400 m in 100 s',
        'Roller: 300 m in 50 s',
        'Auto: 1 000 m in 50 s',
      ],
      sol: '2 m/s < 4 m/s < 6 m/s < 20 m/s',
      e: 'Radler: 200 m : 100 s = 2 m/s. Läufer: 400 m : 100 s = 4 m/s. Roller: 300 m : 50 s = 6 m/s. Auto: 1 000 m : 50 s = 20 m/s.',
      fw: 'Um Fahrten mit verschiedenen Wegen und Zeiten zu vergleichen, rechnet man jede auf eine Geschwindigkeit um.',
    }),
  () =>
    DM.slots({
      f: 'slots-durchschnitt',
      q: 'Baue die Formel für die Durchschnittsgeschwindigkeit. Einen Baustein brauchst du nicht.',
      items: ['v', '=', 's_ges', '/', 't_ges', '· t_ges'],
      slots: [0, 1, 2, 3, 4],
      mode: 'strict',
      sol: 'v = s_ges / t_ges',
      e: 'Durchschnittsgeschwindigkeit = Gesamtweg geteilt durch Gesamtzeit: v = s_ges / t_ges.',
      fw: 'Die Formel gilt für jede Fahrt, auch wenn die Geschwindigkeit zwischendurch wechselt. s_ges und t_ges umfassen alle Abschnitte.',
    }),
  () =>
    DM.nl({
      f: 'nl-etappen-skala',
      q: 'Eine Fahrt hat drei Etappen: Etappe 1: 10 km in 0,5 h. Etappe 2: 30 km in 1 h. Etappe 3: 10 km in 1 h. Setze die Durchschnittsgeschwindigkeit jeder Etappe auf die Skala (in km/h).',
      min: 0,
      max: 40,
      step: 10,
      snap: 5,
      items: [
        { id: 'e1', label: 'Et. 1', value: 20 },
        { id: 'e2', label: 'Et. 2', value: 30 },
        { id: 'e3', label: 'Et. 3', value: 10 },
      ],
      sol: 'Etappe 1: 20 km/h, Etappe 2: 30 km/h, Etappe 3: 10 km/h',
      e: 'Etappe 1: 10 km : 0,5 h = 20 km/h. Etappe 2: 30 km : 1 h = 30 km/h. Etappe 3: 10 km : 1 h = 10 km/h.',
      fw: 'Jeder Abschnitt einer ungleichförmigen Fahrt hat eigene Durchschnittsgeschwindigkeit; die der Gesamtfahrt liegt dazwischen.',
    }),
)

// ═══ 3. Relativität von Bewegungen und Größenordnungen (hs) ═════════════════════
const RB = makeKit('relativitaet-bewegung')

const relativitaetBewegung: Topic['generate'] = withScenarioGroups(
  {
    [RB.dk('fluss-abwaerts')]: 'ph:erg:mech:szenario-rb-fluss',
    [RB.dk('fluss-aufwaerts')]: 'ph:erg:mech:szenario-rb-fluss',
  },
  mixedVariants(
    (rng) =>
      RB.mc(rng, {
        f: 'mc-fahrgast-ruhe',
        q: 'Ein Fahrgast sitzt ruhig im fahrenden Zug. Zu welchem Körper ruht er?',
        ok: 'zu seinem Sitz im Zug',
        bad: ['zum Bahnsteig im Bahnhof', 'zu den Bäumen am Gleis', 'zum Boden unter den Schienen'],
        e: 'Der Fahrgast ändert seinen Abstand zum Sitz nicht, er ruht also zum Zug. Zu Bahnsteig, Bäumen und Boden ändert er seinen Ort, er bewegt sich dort mit der Geschwindigkeit des Zuges.',
        fw: 'Ob ein Körper ruht oder sich bewegt, hängt vom Bezugskörper ab. Ruhe und Bewegung sind relativ.',
      }),
    (rng) =>
      RB.pair(rng, {
        f: 'pair-bezugskoerper',
        q: 'Ordne jeder Situation den Körper zu, zu dem der genannte Körper ruht.',
        left: ['Fahrgast im Zug', 'Baum am Gleis', 'Mond bei der Kreisbahn um die Erde (Erde als Bezug)', 'Wasserflasche im Rucksack einer Wanderin'],
        right: ['zum Zugabteil', 'zum Erdboden', 'bewegt sich um die Erde', 'zum Rucksack'],
        e: 'Der Fahrgast ruht zum Zugabteil, der Baum zum Erdboden, die Flasche zum Rucksack. Der Mond ruht nicht zur Erde, sondern bewegt sich auf einer Kreisbahn um sie.',
        fw: 'Zu einem Bezugskörper ruht ein Körper, wenn sich der Abstand zu ihm nicht ändert.',
      }),
    () =>
      RB.num({
        f: 'zug-fahrgast-gleich',
        q: 'Ein Zug fährt mit 100 km/h. Ein Fahrgast geht im Zug mit 5 km/h in Fahrtrichtung nach vorn. Wie schnell bewegt er sich relativ zum Bahnsteig? Gib die Geschwindigkeit in km/h an.',
        v: 105,
        u: 'km/h',
        e: 'Beide Bewegungen zeigen in dieselbe Richtung. Man addiert: 100 km/h + 5 km/h = 105 km/h.',
        fw: 'Bei gleicher Richtung addieren sich Geschwindigkeiten, bei entgegengesetzter Richtung subtrahiert man sie.',
      }),
    (rng) => {
      const s = pick(rng, [
        { id: 'fluss-abwaerts', q: 'Ein Boot fährt mit 12 km/h relativ zum Wasser flussabwärts. Der Fluss strömt mit 3 km/h. Wie schnell ist das Boot relativ zum Ufer?', v: 15, e: 'Boot und Strömung zeigen in dieselbe Richtung: 12 km/h + 3 km/h = 15 km/h.' },
        { id: 'fluss-aufwaerts', q: 'Ein Boot fährt mit 12 km/h relativ zum Wasser flussaufwärts. Der Fluss strömt mit 3 km/h. Wie schnell ist das Boot relativ zum Ufer?', v: 9, e: 'Die Strömung wirkt gegen die Fahrtrichtung: 12 km/h − 3 km/h = 9 km/h.' },
      ])
      return RB.num({
        f: s.id,
        q: s.q,
        v: s.v,
        u: 'km/h',
        e: s.e,
        fw: 'Das Ufer ist der Bezugskörper für die Fahrt des Bootes. Die Strömung trägt das Boot mit oder bremst es.',
      })
    },
    () =>
      RB.num({
        f: 'entgegen-80-70',
        q: 'Zwei Autos fahren auf einer geraden Straße aufeinander zu: eines mit 80 km/h, das andere mit 70 km/h. Mit welcher Geschwindigkeit verringert sich ihr Abstand? Gib die Geschwindigkeit in km/h an.',
        v: 150,
        u: 'km/h',
        e: 'Bei entgegengesetzter Richtung nähern sie sich mit der Summe der Beträge: 80 km/h + 70 km/h = 150 km/h.',
        fw: 'Der Abstand zweier Körper ändert sich mit der Relativgeschwindigkeit. Bei Gegenverkehr addieren sich die Beträge der Geschwindigkeiten.',
      }),
    () =>
      RB.num({
        f: 'ueberholen',
        q: 'Ein Pkw fährt mit 90 km/h und überholt einen Lkw, der mit 70 km/h in dieselbe Richtung fährt. Mit welcher Geschwindigkeit bewegt sich der Pkw relativ zum Lkw? Gib die Geschwindigkeit in km/h an.',
        v: 20,
        u: 'km/h',
        e: 'Gleiche Richtung: Man bildet die Differenz: 90 km/h − 70 km/h = 20 km/h.',
        fw: 'Beim Überholen ist die Relativgeschwindigkeit die Differenz der Geschwindigkeiten. Für den Lkw-Fahrer rollt der Pkw nur langsam vorbei.',
      }),
    () =>
      RB.num({
        f: 'flug-um-erde',
        q: 'Der Erdumfang beträgt etwa 40 000 km. Ein Flugzeug fliegt gleichbleibend mit 800 km/h. Wie viele Stunden braucht es für einmal um die Erde? Gib die Zeit in Stunden an.',
        v: 50,
        u: 'h',
        e: 'Zeit = Weg : Geschwindigkeit = 40 000 km : 800 km/h = 50 h.',
        fw: 'Die Größenordnung des Erdumfangs (rund 40 000 km) ist ein gut merkbarer Vergleichswert für große Entfernungen.',
      }),
    (rng) =>
      RB.sort(rng, {
        f: 'sort-groessenordnung-entfernung',
        q: 'Ordne die Entfernungen nach ihrer Größe. Die kleinste steht zuerst.',
        items: [
          'Länge eines Fußballfelds (etwa 100 m)',
          'Entfernung Berlin–München (etwa 500 km)',
          'Umfang der Erde (etwa 40 000 km)',
          'Entfernung Erde–Mond (etwa 384 000 km)',
          'Entfernung Erde–Sonne (etwa 150 Millionen km)',
        ],
        sol: '100 m < 500 km < 40 000 km < 384 000 km < 150 Millionen km',
        e: 'Das Fußballfeld misst 100 m, die Strecke Berlin–München etwa 500 km. Der Erdumfang ist rund 40 000 km, der Mond ist etwa 384 000 km entfernt, die Sonne 150 Millionen km.',
        fw: 'Entfernungen im Weltall liegen um viele Zehnerpotenzen über denen im Alltag. Ein Gefühl für Größenordnungen hilft beim Einordnen von Ergebnissen.',
      }),
    (rng) =>
      RB.sort(rng, {
        f: 'sort-groessenordnung-geschwindigkeit',
        q: 'Ordne die Bewegungen nach ihrer typischen Geschwindigkeit. Die langsamste steht zuerst.',
        items: [
          'Weinbergschnecke (etwa 0,05 km/h)',
          'Fußgänger (etwa 5 km/h)',
          'Radfahrerin (etwa 20 km/h)',
          'Pkw auf der Autobahn (etwa 120 km/h)',
          'Passagierflugzeug (etwa 900 km/h)',
        ],
        sol: 'Schnecke < Fußgänger < Fahrrad < Pkw < Flugzeug',
        e: 'Die Werte wachsen von 0,05 km/h über 5 km/h und 20 km/h bis 120 km/h und 900 km/h. Die Angaben sind typische Näherungswerte.',
        fw: 'Typische Geschwindigkeiten (Näherungswerte): Schnecke einige Zentimeter pro Sekunde, Fußgänger 1,4 m/s, Pkw bis etwa 35 m/s, Flugzeug etwa 250 m/s.',
      }),
    () =>
      RB.ms({
        f: 'ms-relativitaet-aussagen',
        q: 'Welche Aussagen zur Relativität von Ruhe und Bewegung sind richtig?',
        ok: [
          'Ob ein Körper ruht oder sich bewegt, hängt vom gewählten Bezugskörper ab.',
          'Ein Fahrgast im Zug ruht zum Zug und bewegt sich zum Bahnsteig.',
        ],
        bad: [
          'Ein Körper ruht oder bewegt sich unabhängig davon, von wo man ihn beobachtet.',
          'Die Erde ruht für alle Beobachter im Weltall.',
        ],
        e: 'Ruhe und Bewegung sind relativ. Selbst die Erde ruht nur für Körper an ihrer Oberfläche, von der Sonne aus gesehen bewegt sie sich.',
        fw: 'Vor jeder Aussage über eine Bewegung muss man den Bezugskörper nennen: bewegt relativ wozu?',
      }),
    (rng) =>
      RB.pair(rng, {
        f: 'cause-beobachter',
        q: 'Ein Zug fährt an einem Bahnsteig vorbei. Ordne dem Beobachter zu, was er sieht.',
        left: ['Eine Person steht auf dem Bahnsteig.', 'Eine Person sitzt im fahrenden Zug und schaut hinaus.', 'Eine Person sitzt im Zug und schaut zum Mitreisenden.'],
        right: ['Der Zug bewegt sich an ihr vorbei.', 'Der Bahnsteig zieht rückwärts vorbei.', 'Der Mitreisende ruht.'],
        cause: ['Beobachter', 'Beobachtung'],
        instr: 'Ordne jedem Beobachter seine Beobachtung zu.',
        e: 'Wer am Bahnsteig steht, sieht den Zug fahren. Wer im Zug sitzt, sieht den Bahnsteig rückwärts vorbeiziehen. Zum Mitreisenden ändert sich der Abstand nicht, er ruht.',
        fw: 'Jeder Beobachter beschreibt die Bewegung aus der Sicht seines Bezugskörpers. Alle Beschreibungen sind gleichberechtigt.',
      }),
    () =>
      RB.txt({
        f: 'txt-bezugskoerper',
        q: 'Wie nennt man den Körper, von dem aus man eine Bewegung beschreibt?',
        acc: ['Bezugskörper', 'Bezugssystem', 'Bezugskoerper'],
        sol: 'Bezugskörper',
        e: 'Der Körper, auf den man Ruhe oder Bewegung bezieht, heißt Bezugskörper.',
        fw: 'Beispiele: der Bahnsteig, die Straße, das Zugabteil oder die Sonne. Ohne Bezugskörper ist eine Bewegungsangabe unvollständig.',
      }),
    (rng) =>
      RB.mc(rng, {
        f: 'mc-paralleler-zug',
        q: 'Neben deinem Zug fährt ein zweiter Zug auf dem Nachbargleis genau gleich schnell in dieselbe Richtung. Es sieht so aus, als würde dein Zug stehen. Warum?',
        ok: 'Beide Züge haben dieselbe Geschwindigkeit, zueinander ruhen sie.',
        bad: ['Dein Zug steht in Wirklichkeit still.', 'Der andere Zug fährt mit doppelter Geschwindigkeit.', 'Die Erde bewegt sich in diesem Moment nicht.'],
        e: 'Der Abstand zwischen den Zügen ändert sich nicht. Bezogen auf den Nachbarzug ruhst du, bezogen auf den Bahnsteig fährst du.',
        fw: 'Haben zwei Körper dieselbe Geschwindigkeit in dieselbe Richtung, ruhen sie zueinander. Das erklärt das Gefühl, im Nachbarzug anzuhalten.',
      }),
    () =>
      RB.nl({
        f: 'nl-zug-person',
        q: 'Ein Zug fährt mit 60 km/h. Eine Person im Zug geht mit 6 km/h nach vorn, eine zweite mit 6 km/h nach hinten. Setze auf die Skala, wie schnell sich die Person (vorwärts, rückwärts) und der Zug selbst relativ zum Bahnsteig bewegen.',
        min: 50,
        max: 70,
        step: 5,
        snap: 1,
        items: [
          { id: 'z', label: 'Zug', value: 60 },
          { id: 'v', label: 'vorw.', value: 66 },
          { id: 'r', label: 'rückw.', value: 54 },
        ],
        sol: 'Zug: 60 km/h, vorwärts: 66 km/h, rückwärts: 54 km/h',
        e: 'Nach vorn: 60 km/h + 6 km/h = 66 km/h. Nach hinten: 60 km/h − 6 km/h = 54 km/h. Der Zug allein bleibt bei 60 km/h.',
        fw: 'Bezugskörper ist der Bahnsteig. Die Geschwindigkeit der Person setzt sich aus der des Zuges und ihrer eigenen zusammen.',
      }),
    (rng) =>
      RB.pair(rng, {
        f: 'pair-geschwindigkeiten-werte',
        q: 'Ordne jeder Bewegung ihre ungefähre Geschwindigkeit zu.',
        left: ['Weinbergschnecke', 'Fußgänger', 'Pkw auf der Autobahn', 'Schall in Luft'],
        right: ['etwa 1 cm/s', 'etwa 5 km/h', 'etwa 120 km/h', 'etwa 340 m/s'],
        e: 'Die Schnecke kriecht etwa 1 cm/s, ein Fußgänger geht etwa 5 km/h, ein Pkw fährt auf der Autobahn etwa 120 km/h, und Schall breitet sich in Luft mit etwa 340 m/s aus.',
        fw: 'Typische Richtwerte (Näherungen) ordnen eigene Rechenergebnisse in die Wirklichkeit ein.',
      }),
  ),
)

// ═══ 4. Modell Punktmasse und Bezugssystem (hs) ═════════════════════════════════
const PB = makeKit('punktmasse-bezugssystem')

const punktmasseBezugssystem: Topic['generate'] = withScenarioGroups(
  {
    [PB.dk('verschiebung-vor')]: 'ph:erg:mech:szenario-pb-verschiebung',
    [PB.dk('verschiebung-zurueck')]: 'ph:erg:mech:szenario-pb-verschiebung',
    [PB.dk('hin-zurueck-weg')]: 'ph:erg:mech:szenario-pb-hin-zurueck',
    [PB.dk('hin-zurueck-verschiebung')]: 'ph:erg:mech:szenario-pb-hin-zurueck',
  },
  mixedVariants(
    () =>
      PB.ms({
        f: 'ms-modell-sinnvoll',
        q: 'Bei welchen Beschreibungen ist das Modell „Punktmasse“ sinnvoll?',
        ok: [
          'Ein Auto fährt 200 km auf der Autobahn und man fragt nach der Fahrzeit.',
          'Ein Satellit umkreist die Erde und man fragt nach seiner Bahn.',
        ],
        bad: [
          'Eine Eiskunstläuferin dreht eine Pirouette und man fragt nach ihrer Drehung.',
          'Eine Tür schwingt in ihren Angeln und man fragt nach dem Drehwinkel.',
        ],
        e: 'Das Punktmassenmodell passt, wenn die Größe des Körpers gegenüber dem Weg keine Rolle spielt. Bei Drehungen kommt es dagegen auf die Ausdehnung und die Form des Körpers an.',
        fw: 'Eine Punktmasse ist ein Modell: Der Körper wird auf einen Punkt mit seiner Masse reduziert. Größe, Form und Drehung bleiben unberücksichtigt.',
      }),
    (rng) =>
      PB.mc(rng, {
        f: 'mc-warum-auto-punkt',
        q: 'Warum darf man ein Auto auf einer 200 km langen Fahrt als Punkt behandeln?',
        ok: 'Seine Länge ist im Vergleich zur Strecke sehr klein.',
        bad: ['Es hat auf der Fahrt keine Masse.', 'Es dreht sich nie.', 'Alle Autos sind gleich lang.'],
        e: 'Ein Auto ist nur wenige Meter lang, die Strecke 200 000 m. Der Unterschied zwischen Vorder- und Hinterachse spielt für die Fahrzeit keine Rolle.',
        fw: 'Das Modell darf man verwenden, wenn die Abmessungen des Körpers viel kleiner sind als die betrachteten Strecken.',
      }),
    (rng) =>
      PB.pair(rng, {
        f: 'pair-begriffe-ort-weg',
        q: 'Ordne jedem Begriff die passende Beschreibung zu.',
        left: ['Ort', 'Weg', 'Verschiebung', 'Bezugssystem'],
        right: [
          'Lage auf der Achse, vom Nullpunkt aus gemessen',
          'Länge der tatsächlich zurückgelegten Strecke',
          'Endort minus Startort, mit Vorzeichen',
          'Festlegung von Nullpunkt und Richtung der Achse',
        ],
        e: 'Der Ort gibt an, wo der Körper auf der Achse ist. Der Weg ist die gefahrene Strecke. Die Verschiebung ist die Ortsänderung, und das Bezugssystem legt Nullpunkt und Richtung fest.',
        fw: 'Zur Beschreibung einer geradlinigen Bewegung wählt man eine Achse, einen Nullpunkt und eine positive Richtung.',
      }),
    () =>
      PB.nl({
        f: 'nl-orte-bahnhof',
        q: 'Auf einer geraden Straße ist der Bahnhof der Nullpunkt, nach Osten zählt positiv. Die Bäckerei liegt 3 km östlich, der Park 2 km westlich und das Schwimmbad 5 km östlich vom Bahnhof. Setze die Orte auf die Achse.',
        min: -4,
        max: 6,
        step: 1,
        snap: 1,
        items: [
          { id: 'b', label: 'Bäcker', value: 3 },
          { id: 'p', label: 'Park', value: -2 },
          { id: 's', label: 'Bad', value: 5 },
        ],
        sol: 'Bäckerei: +3 km, Park: −2 km, Schwimmbad: +5 km',
        e: 'Östlich vom Bahnhof ist positiv, also Bäckerei +3 km und Schwimmbad +5 km. Der Park liegt im Westen, also bei −2 km.',
        fw: 'Der Ort ist eine Zahl mit Vorzeichen. Das Vorzeichen zeigt, auf welcher Seite des Nullpunkts der Körper liegt.',
      }),
    (rng) => {
      const s = pick(rng, [
        { id: 'verschiebung-vor', q: 'Ein Fahrrad startet am Ort x = 2 km und endet am Ort x = 7 km. Wie groß ist die Verschiebung? Gib sie in km an (mit Vorzeichen).', v: 5, e: 'Verschiebung = Endort − Startort = 7 km − 2 km = +5 km. Das Fahrrad hat sich in die positive Richtung verschoben.' },
        { id: 'verschiebung-zurueck', q: 'Ein Wanderer startet am Ort x = 6 km und endet am Ort x = 1 km. Wie groß ist die Verschiebung? Gib sie in km an (mit Vorzeichen).', v: -5, e: 'Verschiebung = Endort − Startort = 1 km − 6 km = −5 km. Das Minuszeichen zeigt: Er ist entgegen der positiven Richtung gegangen.' },
      ])
      return PB.num({
        f: s.id,
        q: s.q,
        v: s.v,
        u: 'km',
        e: s.e,
        fw: 'Die Verschiebung ist Endort minus Startort. Sie kann negativ sein, der Weg dagegen nie.',
        sol: `${s.v > 0 ? '+' : '−'}${Math.abs(s.v)} km`,
      })
    },
    (rng) => {
      const s = pick(rng, [
        { id: 'hin-zurueck-weg', q: 'Eine Läuferin läuft 3 km von zu Hause bis zum See und dieselbe Strecke zurück. Wie lang ist der Weg, den sie insgesamt gelaufen ist? Gib ihn in km an.', v: 6, e: 'Der Weg zählt jede gelaufene Strecke: 3 km + 3 km = 6 km.' },
        { id: 'hin-zurueck-verschiebung', q: 'Eine Läuferin läuft 3 km von zu Hause bis zum See und dieselbe Strecke zurück nach Hause. Wie groß ist ihre Verschiebung vom Start bis zum Ziel? Gib sie in km an.', v: 0, e: 'Start- und Endort sind gleich: Endort − Startort = 0 km. Obwohl sie 6 km gelaufen ist, hat sie sich nicht verschoben.' },
      ])
      return PB.num({
        f: s.id,
        q: s.q,
        v: s.v,
        u: 'km',
        e: s.e,
        fw: 'Weg und Verschiebung sind verschiedene Größen: Der Weg misst die gelaufene Strecke, die Verschiebung nur die Ortsänderung zwischen Start und Ziel.',
      })
    },
    () =>
      PB.num({
        f: 'ort-nach-fahrt',
        q: 'Auf einer Achse ist der Schulhof der Nullpunkt. Eine Radfahrerin startet bei x = −2 km (westlich vom Schulhof) und fährt 5 km in die positive Richtung. Bei welchem Ort x befindet sie sich dann? Gib x in km an.',
        v: 3,
        u: 'km',
        e: 'Neuer Ort = Startort + Verschiebung = −2 km + 5 km = +3 km. Sie ist dann 3 km östlich vom Schulhof.',
        fw: 'Den Ort nach einer Bewegung erhält man, indem man die Verschiebung zum Startort addiert.',
      }),
    () =>
      PB.click({
        f: 'click-ball-nullpunkt',
        q: 'Ein Ball wird im Nullpunkt abgeworfen. Er trifft in einer Entfernung von 3 m (waagerecht) und in einer Höhe von 2 m (senkrecht) die Wand. Tippe im Koordinatensystem den Auftreffpunkt an (Angaben in m).',
        points: [[3, 2]],
        xMax: 6,
        yMax: 5,
        sol: '(3|2)',
        e: 'Der Ort wird mit zwei Zahlen angegeben: erst die waagerechte, dann die senkrechte Entfernung vom Nullpunkt. Also (3|2).',
        fw: 'Im Bezugssystem legt man einen Nullpunkt und Achsen fest. Jeder Ort wird dann durch Koordinaten angegeben.',
      }),
    () =>
      PB.txt({
        f: 'txt-punktmasse',
        q: 'Wie heißt das vereinfachte Modell, bei dem ein Körper nur als ein Punkt mit seiner Masse betrachtet wird?',
        acc: ['Punktmasse', 'Massepunkt', 'Massenpunkt'],
        sol: 'Punktmasse',
        e: 'Man reduziert den Körper auf einen Punkt, in dem seine ganze Masse liegt. Dieses Modell heißt Punktmasse.',
        fw: 'Modelle vereinfachen die Wirklichkeit so, dass sich bestimmte Fragen leicht beantworten lassen. Jedes Modell hat Grenzen.',
      }),
    (rng) =>
      PB.mc(rng, {
        f: 'mc-achse-wahl',
        q: 'Ein Zug fährt auf gerader Strecke von Halle nach Leipzig. Welche Festlegung des Bezugssystems macht die Beschreibung der Fahrt am einfachsten?',
        ok: 'Nullpunkt am Startbahnhof, Achse in Fahrtrichtung',
        bad: ['Nullpunkt irgendwo abseits, Achse schräg zur Strecke', 'Nullpunkt am Zielbahnhof, Achse quer zur Strecke', 'Nullpunkt in der Zugmitte, Achse nach oben'],
        e: 'Mit dem Startbahnhof als Nullpunkt und der Achse in Fahrtrichtung wächst der Ort während der Fahrt gleichmäßig von 0 an. Quer oder schief liegende Achsen machen die Rechnung unnötig umständlich.',
        fw: 'Das Bezugssystem darf man frei wählen. Es ist geschickt, wenn Nullpunkt und Achse zur Bewegung passen.',
      }),
    () =>
      PB.ms({
        f: 'ms-grenzen-modell',
        q: 'Welche Aussagen beschreiben Grenzen des Modells „Punktmasse“?',
        ok: [
          'Eine Drehung des Körpers kann man damit nicht beschreiben.',
          'Form und Ausdehnung des Körpers bleiben im Modell unberücksichtigt.',
        ],
        bad: [
          'Die Masse des Körpers geht im Modell verloren.',
          'Das Modell gilt nur für Körper mit weniger als 1 kg Masse.',
        ],
        e: 'Die Masse bleibt im Modell erhalten, sie wird im Punkt gedacht. Verloren gehen Form, Ausdehnung und Drehung. Eine Massegrenze gibt es nicht.',
        fw: 'Modelle haben einen Gültigkeitsbereich. Für die Fahrt eines Autos reicht die Punktmasse, für die Drehung seiner Räder nicht.',
      }),
    (rng) =>
      PB.pair(rng, {
        f: 'cause-system-sicht',
        q: 'Ein Zug fährt am Bahnsteig vorbei. Ordne jedem Bezugssystem zu, was für den Mitreisenden gilt.',
        left: ['Bezugssystem Zugabteil', 'Bezugssystem Bahnsteig', 'Bezugssystem Mitreisender (er schaut aus dem Fenster)'],
        right: ['Sein Ort ändert sich nicht, er ruht.', 'Sein Ort ändert sich, er bewegt sich.', 'Der Bahnsteig bewegt sich rückwärts.'],
        cause: ['Bezugssystem', 'Beschreibung'],
        instr: 'Ordne jedem Bezugssystem die passende Beschreibung zu.',
        e: 'Im Abteil ruht der Mitreisende. Im System Bahnsteig verändert er seinen Ort mit der Zuggeschwindigkeit. Aus der Sicht des Mitreisenden bewegt sich der Bahnsteig rückwärts.',
        fw: 'Dieselbe Bewegung sieht in verschiedenen Bezugssystemen unterschiedlich aus. Die Physik wählt das System, das die Beschreibung am einfachsten macht.',
      }),
    () =>
      PB.draw({
        f: 'draw-wurfbahn-punkte',
        q: 'Ein Ball wird im Nullpunkt (0|0) abgeworfen. Nach 1 s ist er bei (3|3), nach 2 s bei (6|0), wo er auf den Boden trifft. Setze die drei Punkte (0|0), (3|3) und (6|0) im Koordinatensystem (Angaben in m).',
        xMax: 7,
        yMax: 4,
        points: [
          [0, 0],
          [3, 3],
          [6, 0],
        ],
        tools: ['select', 'point', 'delete'],
        sol: 'Punkte (0|0), (3|3), (6|0)',
        instr: 'Setze die drei Punkte:',
        e: 'Jeder Ort wird mit seinen Koordinaten (x|y) gesetzt. Die Punkte liegen auf einer Bahn, die erst steigt und dann wieder fällt. Der Ball wird dabei als Punktmasse betrachtet.',
        fw: 'Die Bahn einer Punktmasse besteht aus den Orten zu aufeinanderfolgenden Zeiten. Im Koordinatensystem kann man sie punktweise eintragen.',
      }),
    (rng) =>
      PB.mc(rng, {
        f: 'mc-nicht-geeignet',
        q: 'Bei welcher Frage reicht das Modell „Punktmasse“ nicht aus?',
        ok: 'Wie dreht sich ein Autorad beim Abbiegen?',
        bad: ['Wie lange braucht ein Auto von Halle nach Leipzig?', 'Wie weit fährt ein Auto in 2 Stunden mit 90 km/h?', 'Wo befindet sich ein Auto nach 30 Minuten Fahrt?'],
        e: 'Die Drehung eines Rades hängt von seiner Form und Ausdehnung ab, die das Modell ausblendet. Bei Fahrzeit, Weg und Ort genügt ein Punkt.',
        fw: 'Fragen zu Ort, Weg und Zeit lassen sich mit einer Punktmasse beantworten. Fragen zu Drehung, Verformung oder Standfestigkeit brauchen die Ausdehnung.',
      }),
  ),
)

// ═══ 5. Punktmasse, Bezugssystem und Relativität (gym, Jg. 9) ═══════════════════
const BG = makeKit('bezugssystem-gym')

const bezugssystemGym: Topic['generate'] = withScenarioGroups(
  {
    [BG.dk('fluss-abwaerts-boot')]: 'ph:erg:mech:szenario-bg-fluss-laengs',
    [BG.dk('fluss-aufwaerts-boot')]: 'ph:erg:mech:szenario-bg-fluss-laengs',
    [BG.dk('fluss-quer-betrag')]: 'ph:erg:mech:szenario-bg-fluss-quer',
    [BG.dk('fluss-quer-zeit')]: 'ph:erg:mech:szenario-bg-fluss-quer',
    [BG.dk('draw-bahn-fluss')]: 'ph:erg:mech:szenario-bg-fluss-bahn',
    [BG.dk('click-boot-3s')]: 'ph:erg:mech:szenario-bg-fluss-bahn',
  },
  mixedVariants(
    (rng) => {
      const s = pick(rng, [
        { id: 'fluss-abwaerts-boot', q: 'Ein Boot fährt mit 5 m/s relativ zum Wasser flussabwärts. Die Strömung hat 2 m/s. Wie groß ist die Geschwindigkeit des Bootes relativ zum Ufer?', v: 7, e: 'Boot und Strömung haben dieselbe Richtung: 5 m/s + 2 m/s = 7 m/s.' },
        { id: 'fluss-aufwaerts-boot', q: 'Ein Boot fährt mit 5 m/s relativ zum Wasser flussaufwärts. Die Strömung hat 2 m/s. Wie groß ist die Geschwindigkeit des Bootes relativ zum Ufer?', v: 3, e: 'Die Strömung wirkt entgegen: 5 m/s − 2 m/s = 3 m/s relativ zum Ufer, in Richtung flussaufwärts.' },
      ])
      return BG.num({
        f: s.id,
        q: s.q,
        v: s.v,
        u: 'm/s',
        e: s.e,
        fw: 'Geschwindigkeiten hängen vom Bezugssystem ab: v relativ zum Ufer = v relativ zum Wasser + v des Wassers relativ zum Ufer (vorzeichenrichtig).',
      })
    },
    () =>
      BG.num({
        f: 'fluss-quer-betrag',
        q: 'Ein Boot hält mit 3 m/s senkrecht auf das gegenüberliegende Ufer zu. Gleichzeitig strömt der Fluss mit 4 m/s parallel zum Ufer. Wie groß ist der Betrag der Geschwindigkeit des Bootes relativ zum Ufer? Gib ihn in m/s an.',
        v: 5,
        u: 'm/s',
        e: 'Die beiden Geschwindigkeiten stehen senkrecht aufeinander. Betrag nach Pythagoras: √(3² + 4²) m/s = √25 m/s = 5 m/s.',
        fw: 'Stehen zwei Geschwindigkeiten senkrecht zueinander, ergibt sich der Betrag der Gesamtgeschwindigkeit mit dem Satz des Pythagoras. Die Bewegungen in x- und y-Richtung überlagern sich ungestört.',
      }),
    () =>
      BG.num({
        f: 'fluss-quer-zeit',
        q: 'Ein Fluss ist 60 m breit. Ein Boot hält mit 3 m/s senkrecht zum Ufer auf das andere Ufer zu, die Strömung beträgt 4 m/s. Wie lange dauert die Überquerung? Gib die Zeit in s an.',
        v: 20,
        u: 's',
        e: 'Nur der Anteil quer zum Ufer bringt das Boot hinüber: t = 60 m : 3 m/s = 20 s. Die Strömung ändert diese Zeit nicht.',
        fw: 'Die Querbewegung und die Strömung sind unabhängig voneinander. Die Zeit der Überquerung hängt nur von der Breite und der Quergeschwindigkeit ab.',
      }),
    (rng) =>
      BG.mc(rng, {
        f: 'mc-boot-abtrieb',
        q: 'Ein Schwimmer hält beim Queren eines Flusses genau auf einen Punkt am anderen Ufer zu und kommt weiter flussabwärts an. Wie lässt sich das erklären?',
        ok: 'Relativ zum Ufer überlagert sich seine Bewegung mit der Strömung.',
        bad: ['Die Strömung bremst seine Querbewegung ab.', 'Im Fluss gilt das Gesetz „Bewegungen addieren sich nicht“.', 'Das Wasser zieht ihn nach unten.'],
        e: 'Relativ zum Wasser schwimmt er geradeaus, das Wasser selbst bewegt sich aber relativ zum Ufer. Beide Anteile überlagern sich, die Bahn zum Ufer ist schräg.',
        fw: 'Die Quergeschwindigkeit bleibt unverändert, die Strömung kommt als zweiter Anteil hinzu. Das gilt allgemein beim Wechsel zwischen Bezugssystemen.',
      }),
    () =>
      BG.draw({
        f: 'draw-bahn-fluss',
        q: 'Ein Boot startet im Ursprung (0|0) und fährt mit 2 m/s senkrecht zum Ufer (nach oben). Die Strömung treibt es mit 1 m/s nach rechts. Zeichne seine Bahn im Bezugssystem des Ufers für die ersten 4 s als Strecke vom Start zum Ort nach 4 s (1 Einheit = 1 m).',
        xMax: 6,
        yMax: 8,
        segments: [[0, 0, 4, 8]],
        tools: ['select', 'point', 'segment', 'delete'],
        sol: 'Strecke von (0|0) nach (4|8)',
        instr: 'Zeichne die Strecke der Bahn:',
        e: 'Nach 4 s: nach oben 2 m/s · 4 s = 8 m, nach rechts 1 m/s · 4 s = 4 m. Der Ort ist (4|8). Die Bahn ist wegen der gleichförmigen Anteile eine Gerade vom Start dorthin.',
        fw: 'Bei zwei gleichförmigen Bewegungen in x- und y-Richtung ist die Bahn im Ufersystem eine Gerade. Ihr Steigungsverhältnis folgt aus den beiden Geschwindigkeiten.',
      }),
    () =>
      BG.click({
        f: 'click-boot-3s',
        q: 'Das Boot aus dem Beispiel (2 m/s senkrecht zum Ufer nach oben, Strömung 1 m/s nach rechts) startet bei (0|0). Tippe an, wo es nach 3 s im Bezugssystem des Ufers ist (1 Einheit = 1 m).',
        points: [[3, 6]],
        xMax: 6,
        yMax: 8,
        sol: '(3|6)',
        e: 'Nach 3 s: x = 1 m/s · 3 s = 3 m, y = 2 m/s · 3 s = 6 m. Das Boot ist bei (3|6).',
        fw: 'Der Ort einer überlagerten Bewegung ergibt sich aus den Koordinaten x(t) = v_x · t und y(t) = v_y · t.',
      }),
    () =>
      BG.num({
        f: 'ort-nach-t',
        q: 'In einem Bezugssystem am Gleis startet ein Zug am Ort x₀ = 40 m und fährt mit konstant 2 m/s in positive x-Richtung. An welchem Ort befindet er sich nach 15 s? Gib x in m an.',
        v: 70,
        u: 'm',
        e: 'Bewegungsgleichung: x(t) = x₀ + v · t = 40 m + 2 m/s · 15 s = 70 m.',
        fw: 'Die Bewegungsgleichung x(t) = x₀ + v · t beschreibt die gleichförmige Bewegung im gewählten Bezugssystem. x₀ ist der Ort zur Zeit t = 0.',
      }),
    () =>
      BG.num({
        f: 'zuege-entgegen',
        q: 'Zwei Züge fahren auf parallelen Gleisen aufeinander zu: Zug A mit 25 m/s, Zug B mit 30 m/s. Mit welcher Geschwindigkeit bewegt sich Zug B relativ zu Zug A? Gib den Betrag in m/s an.',
        v: 55,
        u: 'm/s',
        e: 'Im Bezugssystem von Zug A ruht A. Zug B nähert sich mit der Summe der Beträge: 25 m/s + 30 m/s = 55 m/s.',
        fw: 'Wechselt man das Bezugssystem von der Erde in einen Zug, subtrahiert man dessen Geschwindigkeit (vorzeichenrichtig). Bei Gegenverkehr summieren sich die Beträge.',
      }),
    () =>
      BG.ms({
        f: 'ms-relativitaet',
        q: 'Welche Aussagen über Bezugssysteme und Bewegungen sind richtig?',
        ok: [
          'Die Bahnkurve eines Körpers hängt vom Bezugssystem ab.',
          'Ein im Zug ruhender Fahrgast hat im Bezugssystem „Gleis“ die Geschwindigkeit des Zuges.',
        ],
        bad: [
          'Geschwindigkeiten sind in allen Bezugssystemen gleich groß.',
          'Beim Wechsel des Bezugssystems ändert sich die Masse des Körpers.',
        ],
        e: 'Bahnkurve und Geschwindigkeit sind relativ zum Bezugssystem. Die Masse hängt im Alltag nicht vom Bezugssystem ab.',
        fw: 'Welche Größen vom Bezugssystem abhängen, ist ein zentraler Punkt der Mechanik: Ort, Geschwindigkeit und Bahnform ja, die Masse nein.',
      }),
    (rng) =>
      BG.mc(rng, {
        f: 'mc-ball-im-zug',
        q: 'Im gleichförmig fahrenden Zug lässt ein Fahrgast einen Ball fallen. Wie sieht die Bahn des Balls für einen Beobachter am Bahnsteig aus?',
        ok: 'eine nach vorn gekrümmte Kurve (Wurfparabel)',
        bad: ['eine senkrechte Gerade nach unten', 'eine waagerechte Gerade', 'eine Kurve entgegen der Fahrtrichtung'],
        e: 'Der Ball behält die Zuggeschwindigkeit in Fahrtrichtung bei und fällt gleichzeitig nach unten. Am Bahnsteig sieht man die Überlagerung beider Bewegungen: eine Parabel nach vorn.',
        fw: 'Im Zug sieht der Fahrgast nur die Fallbewegung. Der Beobachter am Bahnsteig sieht zusätzlich die Zugbewegung. Die Bahnform ist relativ.',
      }),
    (rng) =>
      BG.pair(rng, {
        f: 'pair-system-bahn',
        q: 'Ein Fahrgast lässt im gleichförmig fahrenden Zug einen Ball fallen. Ordne jeder Sicht die passende Beschreibung zu.',
        left: ['Ball im Bezugssystem Zug', 'derselbe Ball im Bezugssystem Bahnsteig', 'sitzender Fahrgast im Bezugssystem Zug', 'sitzender Fahrgast im Bezugssystem Bahnsteig'],
        right: ['senkrecht nach unten', 'gekrümmte Bahn (Parabel)', 'Geschwindigkeit 0', 'Geschwindigkeit des Zuges'],
        e: 'Im Zug fällt der Ball senkrecht, am Bahnsteig kommt die Zugbewegung dazu: Parabel. Der Fahrgast ruht im Zug, hat aber relativ zum Bahnsteig die Geschwindigkeit des Zuges.',
        fw: 'Derselbe Vorgang wird in verschiedenen Bezugssystemen unterschiedlich beschrieben, ohne dass sich der Vorgang selbst ändert.',
      }),
    () =>
      BG.cloze({
        f: 'cloze-addition-v',
        q: 'Ergänze die Regel zum Wechsel des Bezugssystems bei Bewegungen längs einer Geraden.',
        segs: ['Bei gleicher Richtung ', ' sich die Geschwindigkeiten, bei entgegengesetzter Richtung bildet man ihre ', '.'],
        acc: [['addieren', 'summieren', 'addiert'], ['Differenz', 'Unterschied']],
        sol: 'addieren; Differenz',
        e: 'Boot 5 m/s + Strömung 2 m/s in gleicher Richtung = 7 m/s. Boot 5 m/s gegen Strömung 2 m/s: Differenz 3 m/s.',
        fw: 'Dies gilt für Bewegungen längs einer Geraden. Stehen die Geschwindigkeiten senkrecht zueinander, rechnet man mit dem Satz des Pythagoras.',
      }),
    () =>
      BG.slots({
        f: 'slots-bewegungsgleichung',
        q: 'Baue die Bewegungsgleichung der gleichförmigen Bewegung mit Anfangsort. Einen Baustein brauchst du nicht.',
        items: ['x(t)', '=', 'x₀', '+', 'v · t', '− v · t'],
        slots: [0, 1, 2, 3, 4],
        mode: 'strict',
        sol: 'x(t) = x₀ + v · t',
        e: 'Der Ort zur Zeit t ist der Anfangsort x₀ plus der in dieser Zeit zurückgelegte Weg v · t.',
        fw: 'x₀ ist der Ort bei t = 0. Für Bewegungen entgegen der positiven Richtung ist v negativ.',
      }),
    () =>
      BG.nl({
        f: 'nl-orte-zug-x0',
        q: 'Ein Zug startet bei x₀ = 20 m und fährt mit v = 5 m/s in positive x-Richtung. Setze seine Orte nach 1 s, nach 3 s und nach 4 s auf die x-Achse.',
        min: 0,
        max: 50,
        step: 10,
        snap: 5,
        items: [
          { id: 't1', label: '1 s', value: 25 },
          { id: 't3', label: '3 s', value: 35 },
          { id: 't4', label: '4 s', value: 40 },
        ],
        sol: 'nach 1 s: 25 m, nach 3 s: 35 m, nach 4 s: 40 m',
        e: 'x(1 s) = 20 m + 5 m/s · 1 s = 25 m. x(3 s) = 20 m + 15 m = 35 m. x(4 s) = 20 m + 20 m = 40 m.',
        fw: 'Der Ort wächst bei gleichförmiger Bewegung in gleichen Zeiten um gleiche Beträge.',
      }),
    () =>
      BG.draw({
        f: 'draw-ball-im-zug',
        q: 'Im Bezugssystem des Zuges fällt ein Ball aus 6 m Höhe senkrecht nach unten und ruht seitlich. Zeichne seine Bahn als Strecke vom Startpunkt (2|6) zum Boden (2|0) (1 Einheit = 1 m).',
        xMax: 5,
        yMax: 6,
        segments: [[2, 6, 2, 0]],
        tools: ['select', 'point', 'segment', 'delete'],
        sol: 'senkrechte Strecke von (2|6) nach (2|0)',
        instr: 'Zeichne die Bahn im Bezugssystem des Zuges:',
        e: 'Im System des Zuges hat der Ball keine waagerechte Geschwindigkeit. Seine Bahn ist eine senkrechte Strecke von der Starthöhe bis zum Boden.',
        fw: 'Im Bezugssystem des Zuges bewegt sich der Ball nur nach unten. Im Bezugssystem des Bahnsteigs kommt die Zugbewegung hinzu.',
      }),
  ),
)

export const MECH_PART1_GENERATORS = {
  durchschnittsgeschwindigkeit,
  durchschnittMomentanGym,
  relativitaetBewegung,
  punktmasseBezugssystem,
  bezugssystemGym,
}
