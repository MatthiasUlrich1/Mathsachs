/**
 * Ergaenzungspool Energie, Teil 3: Energiebilanz mit Reibung, Voraussagen, Wasserkraft.
 *  - ph-erg-energie-reibungsarbeit-energiebilanz (rs, auch gym), ph-erg-energie-energie-voraussage (rs),
 *    ph-erg-energie-wasserkraft-wasserrad (hs)
 * Ortsfaktor g = 10 N/kg, in jeder Rechenaufgabe genannt. Wirkungsgrade stehen als "in dieser Aufgabe gegeben".
 */
import { pick } from '../lib/rng'
import { ergKit } from './physikErgEnergieKit'
import type { Topic } from './types'

// ═══ Reibungsarbeit, Energieentwertung, Energiebilanz (Realschule) ════════════
const R = ergKit('reibungsarbeit-energiebilanz')

export const reibungsarbeitBilanz: Topic['generate'] = R.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'kiste',
          q: 'Eine Kiste wird mit gleichbleibender Geschwindigkeit 8 m weit über den Boden gezogen. Die Reibungskraft beträgt dabei 120 N. Wie groß ist die Reibungsarbeit?',
          v: 960,
          e: 'W_R = F_R · s = 120 N · 8 m = 960 J.',
        },
        {
          id: 'bremsen',
          q: 'Ein Auto bremst auf 25 m bis zum Stillstand. Die Reibungskraft der Bremsen beträgt dabei im Mittel 6 000 N. Wie groß ist die Reibungsarbeit?',
          v: 150000,
          e: 'W_R = F_R · s = 6 000 N · 25 m = 150 000 J.',
        },
      ])
      return R.val({
        k: `w-reibung-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Die Reibungsarbeit ist W_R = F_R · s. Sie wird nicht als Bewegungs- oder Lageenergie gespeichert, sondern in Wärme umgewandelt.',
      })
    },
    () =>
      R.val({
        k: 'bremsweg',
        q: 'Ein Pkw (1 000 kg) fährt mit 20 m/s. Seine Bewegungsenergie beträgt 200 000 J. Er bremst mit der gleichbleibenden Bremskraft 5 000 N bis zum Stillstand. Wie lang ist der Bremsweg?',
        v: 40,
        unit: 'm',
        expl: 'Beim Bremsen wird die gesamte Bewegungsenergie in Reibungsarbeit umgewandelt: F_R · s = 200 000 J. Daraus folgt s = 200 000 J : 5 000 N = 40 m.',
        fw: 'Beim Auslaufen oder Bremsen gilt: Anfangs-Bewegungsenergie gleich Reibungskraft mal Weg. Daraus lässt sich der Weg berechnen.',
      }),
    () =>
      R.val({
        k: 'rutsche-bilanz',
        q: 'Ein Kind (30 kg) rutscht von einer 2 m hohen Rutsche. Unten hat es 360 J Bewegungsenergie. Wie groß ist die Reibungsarbeit auf der Rutsche? Rechne mit g = 10 N/kg.',
        v: 240,
        unit: 'J',
        expl: 'Lageenergie oben: 30 kg · 10 N/kg · 2 m = 600 J. Unten sind nur 360 J Bewegungsenergie. Der Rest ist Reibungsarbeit: 600 J − 360 J = 240 J.',
        fw: 'Energiebilanz mit Reibung: E_Anfang = E_Ende + W_R. Aus Anfangs- und Endenergie lässt sich die Reibungsarbeit bestimmen.',
      }),
    () =>
      R.val({
        k: 'wirkungsgrad',
        q: 'Mit einem Flaschenzug wird eine Last angehoben. Die Nutzarbeit beträgt 900 J, die aufgewendete Gesamtarbeit 1 200 J. Wie groß ist der Wirkungsgrad in Prozent?',
        v: 75,
        unit: '%',
        expl: 'η = Nutzarbeit : Gesamtarbeit = 900 J : 1 200 J = 0,75 = 75 %. Die übrigen 300 J gehen als Reibungsarbeit in Wärme über.',
        fw: 'Der Wirkungsgrad ist das Verhältnis von nutzbarer zu aufgewendeter Energie. Er ist wegen der Reibung immer kleiner als 100 %.',
      }),
    () =>
      R.val({
        k: 'gesamt-aus-eta',
        q: 'Eine Seilwinde hat den Wirkungsgrad 60 %. Sie soll die Nutzarbeit 1 200 J verrichten. Welche Arbeit muss man insgesamt aufwenden?',
        v: 2000,
        unit: 'J',
        expl: 'Aus η = W_nutz : W_ges folgt W_ges = W_nutz : η = 1 200 J : 0,60 = 2 000 J.',
        fw: 'Der Wirkungsgrad lässt sich umstellen: Gesamtarbeit gleich Nutzarbeit geteilt durch Wirkungsgrad.',
      }),
    () =>
      R.val({
        k: 'klotz-tempo',
        q: 'Ein Holzklotz (2 kg) rutscht eine 5 m hohe Rampe hinunter. Die Reibungsarbeit beträgt 36 J. Mit welcher Geschwindigkeit kommt er unten an? Rechne mit g = 10 N/kg.',
        v: 8,
        unit: 'm/s',
        expl: 'Lageenergie oben: 2 kg · 10 N/kg · 5 m = 100 J. Abzüglich Reibung bleiben 64 J Bewegungsenergie. Aus ½ · 2 kg · v² = 64 J folgt v² = 64 und v = 8 m/s.',
        fw: 'Zuerst die Energiebilanz aufstellen, dann aus der verbleibenden Bewegungsenergie die Geschwindigkeit bestimmen.',
      }),
    () =>
      R.ms({
        k: 'ms-reibung',
        q: 'Ein Wagen bremst durch Reibung bis zum Stillstand. Welche Aussagen sind richtig?',
        correct: ['Die Bewegungsenergie wird in Wärme umgewandelt.', 'Die Gesamtenergie bleibt erhalten.'],
        wrong: ['Die Energie verschwindet einfach.', 'Die Wärme lässt sich vollständig wieder in Bewegungsenergie zurückverwandeln.'],
        sol: 'Bewegungsenergie wird Wärme; Gesamtenergie bleibt',
        expl: 'Die Energie geht nicht verloren, sie steckt jetzt als Wärme in Bremse, Reifen und Umgebung. Diese Wärme ist praktisch nicht zurückzugewinnen.',
        fw: 'Reibung entwertet Energie: Die Gesamtenergie bleibt gleich, aber ein Teil wird zu Wärme, die sich in der Umgebung verteilt.',
      }),
    (rng) =>
      R.mc(rng, {
        k: 'bremsweg-tempo',
        q: 'Ein Auto fährt doppelt so schnell wie zuvor und bremst mit derselben Bremskraft bis zum Stillstand. Wie ändert sich der Bremsweg?',
        correct: 'Er wird viermal so lang.',
        wrong: ['Er wird doppelt so lang.', 'Er bleibt gleich.', 'Er wird achtmal so lang.'],
        expl: 'Die Bewegungsenergie wächst mit v², also auf das Vierfache. Weil die Reibungsarbeit F · s gleich groß sein muss, wird der Bremsweg viermal so lang.',
        fw: 'Wegen E_kin = ½ · m · v² wirkt sich ein höheres Tempo besonders stark auf den Bremsweg aus.',
      }),
    (rng) =>
      R.mc(rng, {
        k: 'entwertung',
        q: 'Was versteht man unter der Entwertung von Energie?',
        correct: 'Die Energie bleibt erhalten, liegt aber als verteilte Wärme vor und lässt sich kaum noch nutzen.',
        wrong: ['Energie wird bei Reibung vernichtet.', 'Energie wird teurer, wenn man sie umwandelt.', 'Die Energie wird beim Speichern zerstört.'],
        expl: 'Energie wird nicht vernichtet. Nach Reibungsvorgängen ist sie als Wärme in der Umgebung verteilt. Diese Wärme kann keine Maschine mehr sinnvoll nutzen.',
        fw: 'Der Begriff Entwertung beschreibt, dass Energie zwar erhalten bleibt, aber an Nutzbarkeit verliert.',
      }),
    (rng) =>
      R.mc(rng, {
        k: 'eta-grenze',
        q: 'Kann der Wirkungsgrad einer Maschine größer als 100 % sein?',
        correct: 'Nein, denn die nutzbare Energie kann nie größer sein als die zugeführte Energie.',
        wrong: ['Ja, wenn die Maschine sehr gut gebaut ist.', 'Ja, bei Maschinen ohne Reibung.', 'Ja, wenn man sie mit Wärme betreibt.'],
        expl: 'Aus der Energieerhaltung folgt: Nutzenergie plus Verluste ist die zugeführte Energie. Also ist η höchstens 100 %.',
        fw: 'Ein Wirkungsgrad über 100 % würde ein Perpetuum mobile bedeuten, und das gibt es nicht.',
      }),
    () =>
      R.ms({
        k: 'ms-auslaufen',
        q: 'Ein Auto rollt mit ausgeschaltetem Motor auf ebener Strecke aus. Welche Aussagen sind richtig?',
        correct: ['Die Bewegungsenergie wird durch Reibung zu Wärme.', 'Das Auto bleibt stehen, wenn die Reibungsarbeit so groß ist wie seine anfängliche Bewegungsenergie.'],
        wrong: ['Es gibt keine Reibungsarbeit, weil sich die Höhe nicht ändert.', 'Die Bewegungsenergie bleibt beim Rollen immer gleich groß.'],
        sol: 'Bewegungsenergie wird Wärme; Stillstand bei W_R = E_kin',
        expl: 'Auch auf ebener Strecke wirkt Reibung längs des Weges und verrichtet Arbeit. Sie wandelt die Bewegungsenergie schrittweise in Wärme um.',
        fw: 'Reibungsarbeit hängt vom Weg ab, nicht von der Höhe. Auf ebener Strecke wirkt sie ebenfalls.',
      }),
    () =>
      R.slots({
        k: 'formel-bilanz',
        q: 'Baue die Energiebilanz für einen Vorgang mit Reibung. Einen Block brauchst du nicht.',
        chips: ['E_Anfang', '=', 'E_Ende + W_R', 'E_Ende − W_R'],
        correct: [0, 1, 2],
        sol: 'E_Anfang = E_Ende + W_R',
        expl: 'Von der Anfangsenergie kommt am Ende nur ein Teil an. Der Rest ist die Reibungsarbeit, also Wärme.',
        fw: 'Die Bilanz zeigt, dass nichts verloren geht: Anfang gleich Ende plus Wärme durch Reibung.',
      }),
    () =>
      R.bars({
        k: 'balken-reibung-weg',
        q: 'Eine Kiste wird bei gleichbleibender Reibungskraft 50 N nacheinander über 2 m, 4 m, 6 m und 8 m gezogen. Stelle die jeweilige Reibungsarbeit dar.',
        categories: ['2 m', '4 m', '6 m', '8 m'],
        data: [100, 200, 300, 400],
        yMax: 400,
        step: 100,
        yLabel: 'Reibungsarbeit in J',
        sol: '100 J, 200 J, 300 J, 400 J',
        expl: 'W_R = 50 N · s: 100 J bei 2 m, 200 J bei 4 m, 300 J bei 6 m und 400 J bei 8 m. Doppelter Weg bedeutet doppelte Reibungsarbeit.',
        fw: 'Die Reibungsarbeit wächst proportional zum Weg, solange die Reibungskraft gleich bleibt.',
      }),
    () =>
      R.line({
        k: 'ekin-bremsweg',
        q: 'Ein Wagen hat 8 J Bewegungsenergie und kommt durch gleichbleibende Reibung nach 4 m zum Stillstand. Zeichne die Bewegungsenergie über dem Weg s (s in m waagerecht, E_kin in J senkrecht).',
        xMax: 4,
        yMax: 8,
        segs: [[0, 8, 4, 0]],
        sol: 'Strecke von (0|8) nach (4|0)',
        expl: 'Die Reibungskraft ist konstant 2 N, denn 8 J : 4 m = 2 N. Pro Meter gehen 2 J in Wärme über. Der Graph fällt gleichmäßig von 8 J auf 0 J.',
        fw: 'Bei gleichbleibender Reibung nimmt die Bewegungsenergie gleichmäßig mit dem Weg ab. Die Steigung ist die Reibungskraft.',
      }),
    (rng) =>
      R.pairs(rng, {
        k: 'umwandlungen',
        q: 'Welche Umwandlung findet hier statt? Ordne zu.',
        left: ['Fahrradbremse', 'Rutsche mit Reibung', 'Hände aneinander reiben'],
        right: ['Bewegungsenergie wird zu Wärme', 'Lageenergie wird zu Bewegungsenergie und Wärme', 'Muskelenergie wird über Bewegung zu Wärme'],
        expl: 'Beim Bremsen wird die Bewegung abgebaut und es entsteht Wärme. Auf der Rutsche entsteht Bewegung und Wärme. Beim Reiben der Hände wird Muskelarbeit über Reibung zu Wärme.',
        fw: 'Bei Reibungsvorgängen entsteht stets Wärme. Sie ist das Ergebnis der Reibungsarbeit.',
      }),
    (rng) =>
      R.sort(rng, {
        k: 'sort-eta',
        q: 'Ordne die Maschinen nach ihrem Wirkungsgrad, den kleinsten zuerst.',
        items: ['Maschine A: Nutzarbeit 30 J von 100 J', 'Maschine B: Nutzarbeit 60 J von 80 J', 'Maschine C: Nutzarbeit 40 J von 50 J', 'Maschine D: Nutzarbeit 95 J von 100 J'],
        sol: 'A (30 %) < B (75 %) < C (80 %) < D (95 %)',
        expl: 'η = Nutzarbeit : Gesamtarbeit: A 30 %, B 60 : 80 = 75 %, C 40 : 50 = 80 %, D 95 %.',
        fw: 'Zum Vergleich muss man jedes Mal den Quotienten bilden. Eine große Nutzarbeit allein sagt noch nichts über den Wirkungsgrad.',
      }),
    () =>
      R.cloze({
        k: 'cloze-bremsen',
        q: 'Ergänze den Satz zum Bremsen.',
        segments: ['Beim Bremsen wird ', ' in ', ' umgewandelt. Die Reibungsarbeit ist das Produkt aus Reibungskraft und ', '.'],
        accepted: [['Bewegungsenergie', 'kinetische Energie'], ['Wärme', 'Wärmeenergie', 'thermische Energie'], ['Weg', 'Bremsweg']],
        sol: 'Bewegungsenergie; Wärme; Weg',
        expl: 'Die Bremse nimmt dem Fahrzeug die Bewegungsenergie und erzeugt Wärme. Die Reibungsarbeit berechnet man mit W_R = F_R · s.',
        fw: 'Beim Bremsen entsteht in den Bremsbelägen Wärme. Darum werden Bremsen nach längerem Bremsen heiß.',
        placeholders: ['Energieform', 'Energieform', 'Größe'],
      }),
    (rng) =>
      R.pairs(rng, {
        k: 'bremsweg-ursache',
        q: 'Wie ändert sich der Bremsweg bei gleicher Bremskraft? Ordne jeder Änderung die Folge zu.',
        left: ['doppelte Masse, gleiches Tempo', 'doppeltes Tempo, gleiche Masse', 'doppelte Bremskraft, sonst alles gleich'],
        right: ['Der Bremsweg wird doppelt so lang.', 'Der Bremsweg wird viermal so lang.', 'Der Bremsweg wird halb so lang.'],
        expl: 'Es gilt F_R · s = ½ · m · v². Doppelte Masse verdoppelt die Energie, doppeltes Tempo vervierfacht sie, doppelte Bremskraft halbiert den Weg.',
        fw: 'Aus F_R · s = E_kin folgt s = E_kin : F_R. Der Bremsweg wächst mit der Bewegungsenergie und sinkt mit der Bremskraft.',
        cause: ['Änderung', 'Folge'],
      }),
  ],
  { 'bremsweg-tempo': 'bremsweg', 'bremsweg-ursache': 'bremsweg', bremsweg: 'bremsweg', 'cloze-bremsen': 'bremsen', 'w-reibung-bremsen': 'bremsen', entwertung: 'entwertung', 'ms-reibung': 'entwertung' },
)

// ═══ Bewegungsabläufe voraussagen (Realschule) ════════════════════════════════
const V = ergKit('energie-voraussage')

export const energieVoraussage: Topic['generate'] = V.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'achterbahn',
          q: 'Ein Achterbahnwagen startet in Ruhe 45 m über der Talsohle. Die Reibung wird vernachlässigt. Wie schnell ist er in der Talsohle? Rechne mit g = 10 N/kg.',
          v: 30,
          e: 'm · g · h = ½ · m · v² ergibt v = √(2 · g · h) = √(2 · 10 · 45) m/s = √900 m/s = 30 m/s. Das sind 108 km/h.',
        },
        {
          id: 'rodelbahn',
          q: 'Ein Schlitten startet in Ruhe 1,25 m über dem Ende einer glatten Bahn. Die Reibung wird vernachlässigt. Wie schnell ist er am Ende der Bahn? Rechne mit g = 10 N/kg.',
          v: 5,
          e: 'v = √(2 · g · h) = √(2 · 10 · 1,25) m/s = √25 m/s = 5 m/s.',
        },
      ])
      return V.val({
        k: `v-talsohle-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'm/s',
        expl: s.e,
        fw: 'Aus der Gleichung Lageenergie gleich Bewegungsenergie folgt ohne Reibung v = √(2 · g · h). Die Masse kürzt sich heraus.',
      })
    },
    () =>
      V.val({
        k: 'wurf-hoehe',
        q: 'Ein Ball wird mit 15 m/s senkrecht nach oben geworfen. Der Luftwiderstand wird vernachlässigt. Wie hoch steigt er über die Abwurfstelle? Gib die Höhe in m an. Rechne mit g = 10 N/kg.',
        v: 11.25,
        dec: true,
        unit: 'm',
        expl: 'Im höchsten Punkt ist die Bewegungsenergie in Lageenergie umgewandelt: ½ · m · v² = m · g · h. Daraus folgt h = v² : (2 · g) = 225 : 20 m = 11,25 m.',
        fw: 'Beim senkrechten Wurf nach oben wird Bewegungsenergie in Lageenergie umgewandelt. Im Umkehrpunkt ist die Bewegungsenergie null.',
      }),
    () =>
      V.val({
        k: 'pendel-hoehe',
        q: 'Ein Pendelkörper ist am tiefsten Punkt 3 m/s schnell. Reibung wird vernachlässigt. Wie hoch über dem tiefsten Punkt kommt er höchstens? Gib die Höhe in m an. Rechne mit g = 10 N/kg.',
        v: 0.45,
        dec: true,
        unit: 'm',
        expl: 'h = v² : (2 · g) = 9 : 20 m = 0,45 m. Die gesamte Bewegungsenergie wird im Umkehrpunkt zu Lageenergie.',
        fw: 'Beim Pendel gilt dieselbe Gleichung wie beim Wurf: Aus der Geschwindigkeit unten folgt die höchste Höhe.',
      }),
    () =>
      V.val({
        k: 'huegel-tempo',
        q: 'Ein Wagen startet in Ruhe in 20 m Höhe und rollt reibungsfrei über einen Hügel, dessen Spitze 15 m hoch liegt. Wie schnell ist er auf der Hügelspitze? Rechne mit g = 10 N/kg.',
        v: 10,
        unit: 'm/s',
        expl: 'Der Wagen ist 5 m tiefer als der Start. v = √(2 · g · Δh) = √(2 · 10 · 5) m/s = √100 m/s = 10 m/s.',
        fw: 'Entscheidend ist nur der Höhenunterschied zwischen Start und dem betrachteten Punkt, nicht der Verlauf der Bahn.',
      }),
    () =>
      V.val({
        k: 'schanze',
        q: 'Ein Skispringer rutscht in Ruhe startend 20 m tiefer bis zum Schanzentisch. Zur Vereinfachung wird die Reibung vernachlässigt. Wie schnell wäre er dort? Rechne mit g = 10 N/kg.',
        v: 20,
        unit: 'm/s',
        expl: 'v = √(2 · g · h) = √(2 · 10 · 20) m/s = √400 m/s = 20 m/s, das sind 72 km/h. In Wirklichkeit ist das Tempo wegen Reibung und Luftwiderstand kleiner.',
        fw: 'Die Rechnung ohne Reibung liefert einen Höchstwert. Der wirkliche Wert liegt darunter.',
      }),
    () =>
      V.val({
        k: 'bilanz-reibung',
        q: 'Ein Wagen (100 kg) startet in Ruhe in 10 m Höhe. Unten hat er die Geschwindigkeit 12 m/s. Wie viel Energie wurde durch Reibung zu Wärme? Rechne mit g = 10 N/kg.',
        v: 2800,
        unit: 'J',
        expl: 'Lageenergie oben: 100 kg · 10 N/kg · 10 m = 10 000 J. Bewegungsenergie unten: ½ · 100 kg · (12 m/s)² = 7 200 J. Differenz: 10 000 J − 7 200 J = 2 800 J.',
        fw: 'Ist der wirkliche Wert kleiner als die Voraussage ohne Reibung, kann man aus dem Unterschied die Reibungsarbeit bestimmen.',
      }),
    () =>
      V.ms({
        k: 'ms-grenzen',
        q: 'Warum ist der wirkliche Wert oft kleiner als die Voraussage mit dem Energieerhaltungssatz ohne Reibung? Wähle alle Gründe.',
        correct: ['Reibung wandelt einen Teil der Energie in Wärme um.', 'Der Luftwiderstand bremst den Körper ab.'],
        wrong: ['Die Masse des Körpers ist zu groß.', 'Die Erde dreht sich während der Bewegung.'],
        sol: 'Reibung und Luftwiderstand',
        expl: 'Reibung und Luftwiderstand entziehen dem Körper Bewegungsenergie. Die Masse kürzt sich in der Rechnung heraus, und die Erddrehung spielt hier keine Rolle.',
        fw: 'Der Energieerhaltungssatz in der einfachen Form gilt ohne Reibung. Im Alltag liefert er darum obere Grenzwerte.',
      }),
    (rng) =>
      V.mc(rng, {
        k: 'huegel-schaffen',
        q: 'Ein Achterbahnwagen startet in Ruhe in 30 m Höhe und rollt ohne Reibung. Kann er einen 35 m hohen Hügel überqueren?',
        correct: 'Nein, denn seine Energie reicht nur bis zu einer Höhe von 30 m.',
        wrong: ['Ja, denn er wird unterwegs immer schneller.', 'Ja, wenn der Wagen schwer genug ist.', 'Nur, wenn der Hügel sehr breit ist.'],
        expl: 'Die Gesamtenergie reicht höchstens für die Höhe, aus der der Wagen gestartet ist. Ohne zusätzlichen Antrieb kann er nicht höher steigen.',
        fw: 'Ohne Reibung und Antrieb erreicht ein Körper höchstens seine Starthöhe. Mit Reibung bleibt er darunter.',
      }),
    (rng) =>
      V.mc(rng, {
        k: 'plausibel',
        q: 'Ein Ball fällt 2 m tief. Eine Rechnung liefert als Geschwindigkeit am Boden 600 m/s. Was folgt daraus?',
        correct: 'Das Ergebnis ist unplausibel, vermutlich liegt ein Rechenfehler vor.',
        wrong: ['Das Ergebnis ist richtig, schwere Bälle sind schnell.', 'Das Ergebnis ist richtig, weil Fallen immer sehr schnell ist.', 'Man kann das nicht beurteilen.'],
        expl: 'Aus 2 m Fallhöhe ergibt sich etwa √(2 · 10 · 2) m/s = √40 m/s ≈ 6,3 m/s. 600 m/s wäre schneller als der Schall und ist völlig unrealistisch.',
        fw: 'Eine Größenordnungsprüfung ist wichtig: Passt das Ergebnis zur Erfahrung? Dann ist die Rechnung plausibel.',
      }),
    () =>
      V.ms({
        k: 'ms-punkte',
        q: 'Ein Wagen rollt reibungsfrei von A (hoch) über B (tiefster Punkt) nach C (mittlere Höhe). Welche Aussagen sind richtig?',
        correct: ['In B ist die Bewegungsenergie am größten.', 'In C ist die Lageenergie kleiner als in A.'],
        wrong: ['In B ist die Lageenergie am größten.', 'In C ist die Gesamtenergie größer als in A.'],
        sol: 'B: E_kin am größten; C: E_pot kleiner als in A',
        expl: 'In B ist der Wagen am tiefsten und am schnellsten. In C ist er niedriger als in A. Die Gesamtenergie bleibt ohne Reibung überall gleich.',
        fw: 'Ohne Reibung ist die Gesamtenergie an jedem Punkt der Bahn gleich. Nur ihre Aufteilung ändert sich.',
      }),
    (rng) =>
      V.mc(rng, {
        k: 'groessenordnung',
        q: 'Ein Wagen fällt in einer Achterbahn 45 m tief. Welche Geschwindigkeit ist ungefähr plausibel?',
        correct: 'etwa 100 km/h',
        wrong: ['etwa 10 km/h', 'etwa 1 000 km/h', 'etwa 3 km/h'],
        expl: 'Es ergeben sich etwa 30 m/s. Das sind etwa 108 km/h, also rund 100 km/h.',
        fw: 'Zur Größenordnung: 1 m/s sind 3,6 km/h. 30 m/s entsprechen also gut 100 km/h.',
      }),
    () =>
      V.click({
        k: 'diagramm-ekin-hoehe',
        q: 'Ein Körper (1 kg) startet in Ruhe in 5 m Höhe und fällt reibungsfrei (g = 10 N/kg). Im Diagramm ist waagerecht die Höhe h über dem Boden in m und senkrecht seine Bewegungsenergie in Einheiten von 10 J aufgetragen. Der Startpunkt S(5|0) ist eingezeichnet. Tippe den Punkt für h = 2 m an.',
        x: 2,
        y: 3,
        xMax: 6,
        yMax: 6,
        markers: [{ x: 5, y: 0, label: 'S' }],
        expl: 'Gesamtenergie: 1 kg · 10 N/kg · 5 m = 50 J. Bei h = 2 m ist die Lageenergie 20 J, also ist die Bewegungsenergie 30 J, das sind 3 Einheiten von 10 J. Der Punkt ist (2|3).',
        fw: 'Die Bewegungsenergie ist die Differenz aus Gesamtenergie und Lageenergie. Je tiefer der Körper, desto größer ist sie.',
      }),
    () =>
      V.bars({
        k: 'balken-v-hoehe',
        q: 'Vier Kugeln rollen reibungsfrei aus der Ruhe um die Höhen 0,2 m, 0,8 m, 1,8 m und 3,2 m herab (g = 10 N/kg). Stelle die Geschwindigkeit am unteren Ende dar.',
        categories: ['0,2 m', '0,8 m', '1,8 m', '3,2 m'],
        data: [2, 4, 6, 8],
        yMax: 8,
        step: 1,
        yLabel: 'Geschwindigkeit in m/s',
        sol: '2 m/s, 4 m/s, 6 m/s, 8 m/s',
        expl: 'v = √(2 · 10 · h): √4 = 2, √16 = 4, √36 = 6, √64 = 8 (in m/s). Die vierfache Höhe führt nur zur doppelten Geschwindigkeit.',
        fw: 'Die Geschwindigkeit wächst nicht proportional zur Höhe, sondern mit der Wurzel daraus.',
      }),
    (rng) =>
      V.pairs(rng, {
        k: 'grenzen-ursache',
        q: 'Was bewirkt die Reibung? Ordne zu.',
        left: ['Reibung der Wagenräder', 'Luftwiderstand beim Skisprung', 'Reibung am Pendelfaden'],
        right: ['Der Wagen ist langsamer als vorausgesagt.', 'Der Sprung wird kürzer als vorausgesagt.', 'Der Ausschlag wird mit der Zeit kleiner.'],
        expl: 'Reibung entzieht dem Körper Bewegungsenergie. Darum bleiben die Wirklichkeit und die Voraussage ohne Reibung nicht gleich.',
        fw: 'Jede Reibung wandelt mechanische Energie in Wärme um. Deshalb sind Voraussagen ohne Reibung nur Obergrenzen.',
        cause: ['Ursache', 'Wirkung'],
      }),
    (rng) =>
      V.sort(rng, {
        k: 'sort-schritte',
        q: 'Bringe die Schritte einer Voraussage mit der Energiebilanz in die richtige Reihenfolge.',
        items: ['Anfangsenergie berechnen (zum Beispiel Lageenergie oben)', 'Energiebilanz mit dem Endpunkt ansetzen', 'Die gesuchte Größe umstellen und Werte einsetzen', 'Das Ergebnis auf Plausibilität prüfen'],
        sol: 'Anfangsenergie → Bilanz → umstellen und einsetzen → prüfen',
        expl: 'Man beginnt mit dem, was bekannt ist (Anfangsenergie), setzt die Bilanz an, löst nach der gesuchten Größe und prüft zum Schluss, ob das Ergebnis sinnvoll ist.',
        fw: 'Dieser Ablauf eignet sich für viele Aufgaben: Achterbahn, Pendel, Wurf oder Skisprung.',
      }),
    () =>
      V.cloze({
        k: 'cloze-grenzen',
        q: 'Ergänze den Merksatz zur Voraussage.',
        segments: ['Aus der Anfangsenergie kann man ohne Reibung die ', ' am Ende voraussagen. Mit Reibung ist sie ', '. Jedes Ergebnis muss man auf ', ' prüfen.'],
        accepted: [['Geschwindigkeit', 'Endgeschwindigkeit', 'Höhe'], ['kleiner', 'geringer', 'niedriger'], ['Plausibilität', 'Sinn', 'Sinnhaftigkeit']],
        sol: 'Geschwindigkeit; kleiner; Plausibilität',
        expl: 'Reibung entzieht Energie. Darum ist die wirkliche Geschwindigkeit kleiner als vorausgesagt. Am Ende steht immer die Prüfung, ob das Ergebnis sinnvoll ist.',
        fw: 'Eine Voraussage ist nur so gut wie das Modell: Ohne Reibung gibt sie Obergrenzen an.',
        placeholders: ['Größe', 'Wort', 'Wort'],
      }),
    () =>
      V.slots({
        k: 'formel-v',
        q: 'Baue die Formel für die Endgeschwindigkeit nach dem Fall aus der Höhe h (ohne Reibung). Einen Block brauchst du nicht.',
        chips: ['v', '=', '√(2 · g · h)', '2 · g · h'],
        correct: [0, 1, 2],
        sol: 'v = √(2 · g · h)',
        expl: 'Aus m · g · h = ½ · m · v² folgt v² = 2 · g · h und damit v = √(2 · g · h).',
        fw: 'Die Wurzelformel gilt für Fall, Rutschen und Pendeln ohne Reibung.',
      }),
    () =>
      V.numLine({
        k: 'skala-tempo',
        q: 'Trage auf der Skala die Geschwindigkeit am Ende der Bewegung ein: Rutsche mit 1,25 m Höhenunterschied, Hügelabfahrt mit 5 m und Schanze mit 20 m (jeweils aus der Ruhe, ohne Reibung, g = 10 N/kg).',
        min: 0,
        max: 30,
        step: 5,
        snap: 1,
        tol: 1,
        labelEvery: 3,
        items: [
          { id: 'r', label: 'Rutsche', value: 5 },
          { id: 'h', label: 'Hügel', value: 10 },
          { id: 's', label: 'Schanze', value: 20 },
        ],
        sol: 'Rutsche 5 m/s, Hügel 10 m/s, Schanze 20 m/s',
        expl: 'v = √(2 · g · h): √25 = 5 m/s bei 1,25 m, √100 = 10 m/s bei 5 m und √400 = 20 m/s bei 20 m.',
        fw: 'Die Geschwindigkeit wächst mit der Wurzel der Höhe: Viermal so viel Höhe bedeutet doppelt so viel Tempo.',
      }),
  ],
  { 'v-talsohle-achterbahn': 'achterbahn', 'huegel-schaffen': 'achterbahn', groessenordnung: 'achterbahn', 'wurf-hoehe': 'hochwerfen', 'pendel-hoehe': 'hochwerfen', 'ms-grenzen': 'grenzen', 'cloze-grenzen': 'grenzen', 'grenzen-ursache': 'grenzen' },
)

// ═══ Wasserkraft: Wasserräder und Turbinen (Hauptschule) ═══════════════════════
const W = ergKit('wasserkraft-wasserrad')

export const wasserkraftWasserrad: Topic['generate'] = W.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'stausee',
          q: 'Aus einem Stausee fallen 1 000 kg Wasser 20 m tief durch ein Rohr. Wie groß ist die Lageenergie dieser Wassermenge gegenüber dem unteren Ende? Rechne mit g = 10 N/kg.',
          v: 200000,
          e: 'E = m · g · h = 1 000 kg · 10 N/kg · 20 m = 200 000 J = 200 kJ.',
        },
        {
          id: 'muehlbach',
          q: 'Auf ein Wasserrad fallen 500 kg Wasser aus 8 m Höhe herab. Wie groß ist die Lageenergie dieser Wassermenge gegenüber dem Auslauf? Rechne mit g = 10 N/kg.',
          v: 40000,
          e: 'E = m · g · h = 500 kg · 10 N/kg · 8 m = 40 000 J = 40 kJ.',
        },
      ])
      return W.val({
        k: `energie-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Wasser in der Höhe besitzt Lageenergie E = m · g · h. Beim Herabfallen wird sie in Bewegungsenergie umgewandelt und kann ein Rad oder eine Turbine antreiben.',
      })
    },
    () =>
      W.val({
        k: 'wasserleistung',
        q: 'Durch das Fallrohr eines kleinen Kraftwerks strömen pro Sekunde 300 kg Wasser. Die Fallhöhe beträgt 10 m. Wie groß ist die Leistung des herabfallenden Wassers in W? Rechne mit g = 10 N/kg.',
        v: 30000,
        unit: 'W',
        expl: 'In einer Sekunde wird die Lageenergie E = 300 kg · 10 N/kg · 10 m = 30 000 J frei. Leistung: P = 30 000 J : 1 s = 30 000 W = 30 kW.',
        fw: 'Die Leistung des Wassers ist die Energie pro Sekunde: P = m · g · h pro Sekunde. Bei mehr Wasser oder größerer Fallhöhe steigt sie.',
      }),
    () =>
      W.val({
        k: 'eta-wasserrad',
        q: 'Ein Wasserrad bekommt vom Wasser 1 000 J Energie angeboten und gibt davon 700 J als mechanische Energie ab (Werte in dieser Aufgabe gegeben). Wie groß ist sein Wirkungsgrad in Prozent?',
        v: 70,
        unit: '%',
        expl: 'η = 700 J : 1 000 J = 0,70 = 70 %. Die restlichen 300 J gehen vor allem als Reibung und Spritzwasser verloren.',
        fw: 'Der Wirkungsgrad vergleicht die abgegebene nutzbare Energie mit der angebotenen Energie des Wassers.',
      }),
    () =>
      W.val({
        k: 'turbine-leistung',
        q: 'Das Wasser eines Kraftwerks liefert die Leistung 400 kW. Die Turbine hat den Wirkungsgrad 90 % (in dieser Aufgabe gegeben). Wie viel Leistung gibt sie ab? Gib die Leistung in kW an.',
        v: 360,
        unit: 'kW',
        expl: 'P_ab = η · P_zu = 0,90 · 400 kW = 360 kW.',
        fw: 'Moderne Wasserturbinen haben einen sehr hohen Wirkungsgrad. Der Wirkungsgrad wird mit der zugeführten Leistung multipliziert.',
      }),
    () =>
      W.val({
        k: 'jahresenergie',
        q: 'Ein kleines Wasserkraftwerk liefert die Leistung 50 kW und läuft 8 Stunden. Wie viel elektrische Energie erzeugt es in dieser Zeit? Gib die Energie in kWh an.',
        v: 400,
        unit: 'kWh',
        expl: 'Energie = Leistung · Zeit = 50 kW · 8 h = 400 kWh.',
        fw: 'Die Kilowattstunde ist die Energie, die eine Leistung von 1 kW in einer Stunde liefert. 1 kWh sind 3,6 Millionen Joule.',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'oberschlaechtig',
        q: 'Wie wird das Wasser beim oberschlächtigen Wasserrad genutzt?',
        correct: 'Das Wasser fällt oben auf das Rad, füllt die Zellen und treibt es durch sein Gewicht an.',
        wrong: ['Das Wasser strömt unten gegen die Schaufeln.', 'Das Wasser trifft in Höhe der Radachse ein.', 'Das Wasser wird von einer Pumpe nach oben gedrückt.'],
        expl: 'Beim oberschlächtigen Rad kommt das Wasser von oben. Es nutzt die Fallhöhe. Diese Bauart hat den höchsten Wirkungsgrad der Wasserräder.',
        fw: 'Man unterscheidet Wasserräder danach, wo das Wasser auf das Rad trifft: oberschlächtig (oben), mittelschlächtig (Mitte), unterschlächtig (unten).',
      }),
    () =>
      W.ms({
        k: 'ms-wasserrad',
        q: 'Welche Aussagen über Wasserräder sind richtig?',
        correct: ['Das oberschlächtige Rad nutzt vor allem die Fallhöhe des Wassers.', 'Das unterschlächtige Rad nutzt vor allem die Strömung des Wassers.'],
        wrong: ['Das unterschlächtige Rad hat den höchsten Wirkungsgrad aller Wasserräder.', 'Wasserräder funktionieren nur im Winter bei Eis.'],
        sol: 'Oberschlächtig: Fallhöhe; unterschlächtig: Strömung',
        expl: 'Oben aufgebrachtes Wasser nutzt die Höhe, das von unten angeströmte Rad nutzt die Strömung. Der Wirkungsgrad ist beim oberschlächtigen Rad am größten.',
        fw: 'Die Bauart eines Wasserrades richtet sich nach dem Gewässer: viel Gefälle, wenig Wasser (oberschlächtig) oder wenig Gefälle, viel Wasser (unterschlächtig).',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'turbine-gebirge',
        q: 'In einem Gebirge steht sehr viel Fallhöhe, aber nur wenig Wasser zur Verfügung. Welche Turbine eignet sich dafür am besten?',
        correct: 'Pelton-Turbine',
        wrong: ['Kaplan-Turbine', 'Windturbine', 'Dampfturbine'],
        expl: 'Die Pelton-Turbine wird von Wasserstrahlen angetrieben und eignet sich für große Fallhöhen bei kleinem Durchfluss. Die Kaplan-Turbine passt zu kleiner Fallhöhe und viel Wasser.',
        fw: 'Turbinen werden nach Fallhöhe und Wassermenge gewählt: Pelton für große Höhen, Francis für mittlere, Kaplan für kleine Höhen mit viel Wasser.',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'generator',
        q: 'Welche Aufgabe hat der Generator in einem Wasserkraftwerk?',
        correct: 'Er wandelt die Bewegungsenergie der Turbine in elektrische Energie um.',
        wrong: ['Er pumpt Wasser in den Stausee.', 'Er speichert das Wasser.', 'Er erwärmt das Wasser.'],
        expl: 'Die Turbine dreht den Generator. Dieser erzeugt dabei elektrische Spannung und damit elektrische Energie.',
        fw: 'Ein Generator wandelt Drehbewegung in elektrische Energie um. Er arbeitet umgekehrt wie ein Elektromotor.',
      }),
    () =>
      W.ms({
        k: 'ms-umwelt',
        q: 'Welche Aussagen über Wasserkraft sind richtig?',
        correct: ['Wasserkraftwerke stoßen im Betrieb kein Kohlenstoffdioxid aus.', 'Der Wasserkreislauf wird von der Sonne angetrieben.'],
        wrong: ['Wasserkraft liefert unabhängig vom Wetter immer gleich viel Energie.', 'Staustufen verändern den Fluss und seine Tierwelt nicht.'],
        sol: 'Kein CO₂ im Betrieb; Sonne treibt den Wasserkreislauf',
        expl: 'Die Sonne verdunstet Wasser, das als Regen wieder in die Höhe kommt. Wetter und Jahreszeit schwanken, und Staustufen verändern den Fluss.',
        fw: 'Wasserkraft gehört zu den erneuerbaren Energien. Sie hat aber Auswirkungen auf Flüsse und die Tiere darin.',
      }),
    (rng) =>
      W.sort(rng, {
        k: 'kette-kraftwerk',
        q: 'Bringe die Energieumwandlungen im Wasserkraftwerk in die richtige Reihenfolge, der Anfang zuerst.',
        items: ['Wasser steht hoch im Stausee (Lageenergie)', 'Wasser fällt durch das Rohr (Bewegungsenergie)', 'Die Turbine dreht sich', 'Der Generator erzeugt Strom'],
        sol: 'Stausee → Fallrohr → Turbine → Generator',
        expl: 'Aus Lageenergie wird beim Fallen Bewegungsenergie. Sie treibt die Turbine an, und der Generator macht daraus elektrische Energie.',
        fw: 'Die Energiekette im Wasserkraftwerk: Lageenergie, Bewegungsenergie des Wassers, Bewegungsenergie der Turbine, elektrische Energie.',
      }),
    (rng) =>
      W.pairs(rng, {
        k: 'radarten',
        q: 'Ordne jeder Bauart des Wasserrades ihre Besonderheit zu.',
        left: ['oberschlächtiges Wasserrad', 'mittelschlächtiges Wasserrad', 'unterschlächtiges Wasserrad'],
        right: ['Wasser fällt von oben in die Zellen.', 'Wasser trifft etwa in Höhe der Radachse ein.', 'Wasser strömt unten gegen die Schaufeln.'],
        expl: 'Der Name sagt, wo das Wasser auf das Rad trifft: oben, in der Mitte oder unten.',
        fw: 'Je höher das Wasser auf das Rad trifft, desto mehr Fallhöhe wird genutzt.',
      }),
    (rng) =>
      W.pairs(rng, {
        k: 'turbinen',
        q: 'Welche Turbine passt zu welchen Bedingungen? Ordne zu.',
        left: ['Pelton-Turbine', 'Francis-Turbine', 'Kaplan-Turbine'],
        right: ['sehr große Fallhöhe, wenig Wasser', 'mittlere Fallhöhe und mittlere Wassermenge', 'kleine Fallhöhe, sehr viel Wasser'],
        expl: 'Pelton wird für Hochgebirgskraftwerke benutzt, Francis für Mittelgebirge und Flüsse mit mittlerem Gefälle, Kaplan für Flusskraftwerke mit geringem Gefälle.',
        fw: 'Die Wahl der Turbine richtet sich nach Fallhöhe und Durchfluss des Wassers.',
      }),
    () =>
      W.slots({
        k: 'formel-lageenergie',
        q: 'Baue die Formel für die Lageenergie des herabfallenden Wassers. Einen Block brauchst du nicht.',
        chips: ['E_Lage', '=', 'm · g · h', 'm · g'],
        correct: [0, 1, 2],
        sol: 'E_Lage = m · g · h',
        expl: 'Lageenergie ist Masse mal Ortsfaktor mal Höhe.',
        fw: 'Je mehr Wasser und je größer die Fallhöhe, desto mehr Energie lässt sich nutzen.',
      }),
    () =>
      W.bars({
        k: 'balken-eta',
        q: 'Drei Wasserräder bekommen je 500 J Energie vom Wasser und geben 150 J, 350 J und 400 J mechanische Energie ab (Werte in dieser Aufgabe gegeben). Stelle den Wirkungsgrad der drei Räder dar.',
        categories: ['Rad A', 'Rad B', 'Rad C'],
        data: [30, 70, 80],
        yMax: 100,
        step: 10,
        yLabel: 'Wirkungsgrad in %',
        sol: 'A: 30 %, B: 70 %, C: 80 %',
        expl: 'η = abgegebene Energie : angebotene Energie: 150 : 500 = 30 %, 350 : 500 = 70 %, 400 : 500 = 80 %.',
        fw: 'Je kleiner die Verluste durch Reibung und Spritzwasser, desto größer der Wirkungsgrad.',
      }),
    () =>
      W.cloze({
        k: 'cloze-kette',
        q: 'Ergänze die Energiekette im Wasserkraftwerk.',
        segments: ['Das Wasser im Stausee hat ', 'energie. Beim Fallen wird daraus ', 'energie. Die Turbine treibt den Generator an, der ', ' Energie erzeugt.'],
        accepted: [['Lage', 'potenzielle'], ['Bewegungs', 'kinetische'], ['elektrische', 'elektrischer']],
        sol: 'Lage; Bewegungs; elektrische',
        expl: 'Oben steckt Lageenergie im Wasser. Beim Fallen wird daraus Bewegungsenergie. Der Generator macht daraus elektrische Energie.',
        fw: 'Jede Stufe der Energiekette wandelt eine Energieform in die nächste um. Dabei entsteht immer auch etwas Wärme.',
        placeholders: ['Wort', 'Wort', 'Wort'],
      }),
    (rng) =>
      W.classify(rng, {
        k: 'fallhoehe-stroemung',
        q: 'Nutzt die Anlage vor allem die Fallhöhe oder die Strömung des Wassers? Ordne zu.',
        slotLabels: ['nutzt vor allem die Fallhöhe', 'nutzt vor allem die Strömung'],
        itemLabels: ['Unterschlächtiges Wasserrad', 'Oberschlächtiges Wasserrad', 'Pelton-Turbine im Gebirge', 'Schwimmende Schiffsmühle im Fluss'],
        correctSlots: [1, 0, 0, 1],
        sol: 'Oberschlächtiges Rad und Pelton-Turbine: Fallhöhe. Unterschlächtiges Rad und Schiffsmühle: Strömung.',
        expl: 'Oben aufgebrachtes Wasser und Wasserstrahlen aus großer Höhe nutzen die Fallhöhe. Unterschlächtige Räder und Schiffsmühlen werden von fließendem Wasser getrieben.',
        fw: 'Fallhöhe und Strömung sind zwei Wege, die Energie des Wassers zu nutzen. Die Fallhöhe liefert in der Regel mehr Energie.',
      }),
  ],
  { 'ms-wasserrad': 'radarten', radarten: 'radarten', oberschlaechtig: 'radarten', 'turbine-gebirge': 'turbinen', turbinen: 'turbinen', 'kette-kraftwerk': 'kette', 'cloze-kette': 'kette', generator: 'kette' },
)
