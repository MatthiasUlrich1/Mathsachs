/**
 * Ergaenzungspool Energie, Teil 4 (B-Themen): Kraftwerke und Windenergie.
 *  - ph-erg-energie-kraftwerke-energieumwandlung (hs), ph-erg-energie-windenergie-windmuehle (hs)
 * Wirkungsgrade und Anlagendaten stehen als "in dieser Aufgabe gegeben"; keine Marktdaten.
 */
import { pick } from '../lib/rng'
import { ergKit } from './physikErgEnergieKit'
import type { Topic } from './types'

// ═══ Kraftwerke und Energieumwandlungen (Hauptschule) ═════════════════════════
const K = ergKit('kraftwerke-energieumwandlung')

export const kraftwerkeEnergieumwandlung: Topic['generate'] = K.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'kohle',
          q: 'Ein Kohlekraftwerk setzt 1 000 MJ Energie aus Kohle ein und gibt 400 MJ als elektrische Energie ab (Werte in dieser Aufgabe gegeben). Wie groß ist sein Wirkungsgrad in Prozent?',
          v: 40,
          e: 'η = 400 MJ : 1 000 MJ = 0,40 = 40 %. Der Rest (600 MJ) geht als Abwärme an die Umgebung.',
        },
        {
          id: 'gas',
          q: 'Ein Gaskraftwerk setzt 500 MJ Energie aus Erdgas ein und gibt 300 MJ als elektrische Energie ab (Werte in dieser Aufgabe gegeben). Wie groß ist sein Wirkungsgrad in Prozent?',
          v: 60,
          e: 'η = 300 MJ : 500 MJ = 0,60 = 60 %. Der Rest (200 MJ) geht als Abwärme an die Umgebung.',
        },
      ])
      return K.val({
        k: `eta-${s.id}`,
        q: s.q,
        v: s.v,
        unit: '%',
        expl: s.e,
        fw: 'Der Wirkungsgrad eines Kraftwerks ist das Verhältnis von abgegebener elektrischer Energie zur eingesetzten Energie. Er ist immer kleiner als 100 %, weil Abwärme entsteht.',
      })
    },
    () =>
      K.val({
        k: 'abwaerme',
        q: 'Ein Kraftwerk erhält 1 000 MJ Energie aus dem Brennstoff. 38 % davon werden elektrische Energie (in dieser Aufgabe gegeben). Wie viel Abwärme entsteht in MJ?',
        v: 620,
        unit: 'MJ',
        expl: 'Elektrische Energie: 0,38 · 1 000 MJ = 380 MJ. Abwärme: 1 000 MJ − 380 MJ = 620 MJ.',
        fw: 'Eingesetzte Energie = elektrische Energie + Abwärme. Die Abwärme ist der Teil, der nicht in Strom umgewandelt wird.',
      }),
    () =>
      K.val({
        k: 'kwk',
        q: 'Ein Heizkraftwerk setzt 1 000 kWh Energie aus Brennstoff ein. Es liefert 350 kWh Strom und 500 kWh nutzbare Wärme für Wohnungen. Wie viel Prozent der eingesetzten Energie werden insgesamt genutzt?',
        v: 85,
        unit: '%',
        expl: 'Genutzt werden 350 kWh + 500 kWh = 850 kWh. Das sind 850 : 1 000 = 0,85 = 85 %.',
        fw: 'Bei der Kraft-Wärme-Kopplung wird die Abwärme zum Heizen genutzt. Dadurch wird der Brennstoff besser ausgenutzt.',
      }),
    () =>
      K.val({
        k: 'kraftwerk-energie',
        q: 'Ein Kraftwerk gibt die Leistung 500 MW ab und läuft 2 Stunden. Wie viel elektrische Energie liefert es in dieser Zeit? Gib die Energie in MWh an.',
        v: 1000,
        unit: 'MWh',
        expl: 'Energie = Leistung · Zeit = 500 MW · 2 h = 1 000 MWh.',
        fw: 'Große Energiemengen in der Energieversorgung gibt man in MWh oder GWh an. 1 MWh sind 1 000 kWh.',
      }),
    () =>
      K.val({
        k: 'haushalte',
        q: 'Ein Kraftwerk liefert an einem Tag 48 000 kWh elektrische Energie. Ein Haushalt braucht an einem Tag im Mittel 8 kWh. Für wie viele Haushalte reicht die Energie an diesem Tag?',
        v: 6000,
        unit: 'Haushalte',
        expl: '48 000 kWh : 8 kWh pro Haushalt = 6 000 Haushalte.',
        fw: 'Um die Leistung eines Kraftwerks anschaulich zu machen, vergleicht man seine Energie mit dem Bedarf von Haushalten.',
      }),
    (rng) =>
      K.mc(rng, {
        k: 'spitzenlast',
        q: 'Welches Kraftwerk lässt sich sehr schnell hochfahren und eignet sich deshalb zur Deckung von Verbrauchsspitzen?',
        correct: 'Pumpspeicherkraftwerk',
        wrong: ['Braunkohlekraftwerk', 'Laufwasserkraftwerk', 'Photovoltaik-Freiflächenanlage'],
        expl: 'Ein Pumpspeicherkraftwerk lässt Wasser aus einem oberen Becken in wenigen Minuten durch Turbinen strömen. Kohlekraftwerke brauchen Stunden zum Anfahren.',
        fw: 'Spitzenlastkraftwerke werden nur kurzzeitig bei hohem Verbrauch zugeschaltet. Sie müssen darum schnell reagieren können.',
      }),
    (rng) =>
      K.mc(rng, {
        k: 'turbine-aufgabe',
        q: 'Welche Aufgabe hat die Turbine in einem Dampfkraftwerk?',
        correct: 'Der Dampf versetzt sie in Drehung, und sie treibt den Generator an.',
        wrong: ['Sie erzeugt den Dampf aus Wasser.', 'Sie erzeugt aus Kohle die Wärme.', 'Sie transportiert den Strom zu den Haushalten.'],
        expl: 'Im Kessel entsteht heißer Dampf. Er strömt durch die Turbine und lässt sie rotieren. Die Turbine ist mit dem Generator verbunden.',
        fw: 'Die Turbine wandelt die Energie des strömenden Dampfes in Bewegungsenergie um. Der Generator macht daraus elektrische Energie.',
      }),
    () =>
      K.ms({
        k: 'ms-erneuerbar',
        q: 'Welche Kraftwerke nutzen erneuerbare Energiequellen?',
        correct: ['Windkraftanlage', 'Solarkraftwerk', 'Laufwasserkraftwerk'],
        wrong: ['Steinkohlekraftwerk', 'Erdgaskraftwerk'],
        sol: 'Wind, Sonne, Wasser',
        expl: 'Wind, Sonnenlicht und fließendes Wasser stehen immer wieder zur Verfügung. Kohle und Erdgas sind fossile Brennstoffe und werden verbraucht.',
        fw: 'Erneuerbare Energiequellen erneuern sich ständig: Sonne, Wind, Wasser, Biomasse und Erdwärme.',
      }),
    (rng) =>
      K.mc(rng, {
        k: 'kwk-vorteil',
        q: 'Was ist der Vorteil der Kraft-Wärme-Kopplung?',
        correct: 'Die Abwärme wird zum Heizen genutzt, so wird der Brennstoff besser ausgenutzt.',
        wrong: ['Das Kraftwerk braucht keinen Brennstoff mehr.', 'Der Strom wird billiger, weil er langsamer fließt.', 'Es entsteht überhaupt keine Wärme mehr.'],
        expl: 'Normalerweise geht die Abwärme ungenutzt in die Umgebung. Beim Heizkraftwerk wird sie als Fernwärme verteilt.',
        fw: 'Kraft-Wärme-Kopplung (KWK) liefert gleichzeitig Strom und Wärme. Dadurch ist der Gesamtnutzungsgrad deutlich höher.',
      }),
    () =>
      K.ms({
        k: 'ms-vergleich',
        q: 'Welche Aussagen vergleichen Kraftwerke richtig?',
        correct: ['Wind- und Solaranlagen liefern nur Strom, wenn der Wind weht oder die Sonne scheint.', 'Beim Verbrennen von Kohle entsteht Kohlenstoffdioxid.'],
        wrong: ['Solarzellen liefern nachts den meisten Strom.', 'Ein Windrad liefert bei völliger Windstille die höchste Leistung.'],
        sol: 'Wetterabhängigkeit; CO₂ bei Kohle',
        expl: 'Wind und Sonne sind nicht immer verfügbar, darum braucht man Speicher oder andere Kraftwerke. Kohle enthält Kohlenstoff, der beim Verbrennen zu CO₂ wird.',
        fw: 'Kraftwerke unterscheiden sich in Umweltwirkung, Kosten und Verfügbarkeit. Es gibt keine Anlage, die in allen Punkten die beste ist.',
      }),
    (rng) =>
      K.sort(rng, {
        k: 'kette-dampfkraftwerk',
        q: 'Bringe die Energieumwandlungen im Kohlekraftwerk in die richtige Reihenfolge, der Anfang zuerst.',
        items: ['Chemische Energie in der Kohle', 'Wärme erzeugt im Kessel heißen Dampf', 'Der Dampf treibt die Turbine an (Bewegungsenergie)', 'Der Generator erzeugt elektrische Energie'],
        sol: 'Kohle → Kessel → Turbine → Generator',
        expl: 'Beim Verbrennen wird chemische Energie zu Wärme. Der Dampf dreht die Turbine, und der Generator macht daraus Strom.',
        fw: 'In Dampfkraftwerken (Kohle, Gas, Kernenergie) ist der Weg ähnlich: Wärme, Dampf, Turbine, Generator.',
      }),
    (rng) =>
      K.pairs(rng, {
        k: 'energiequellen',
        q: 'Welche Energiequelle nutzt das Kraftwerk? Ordne zu.',
        left: ['Kohlekraftwerk', 'Wasserkraftwerk', 'Windkraftanlage', 'Photovoltaikanlage'],
        right: ['Verbrennen von Kohle', 'fallendes oder fließendes Wasser', 'strömende Luft', 'Sonnenlicht'],
        expl: 'Jedes Kraftwerk nutzt einen bestimmten Energieträger. Bei Kohle ist es die chemische Energie, bei Wasser die Lage- oder Bewegungsenergie, bei Wind die Bewegungsenergie der Luft und bei der Solaranlage das Licht.',
        fw: 'Der Energieträger bestimmt, wie das Kraftwerk gebaut ist und wie es sich auf die Umwelt auswirkt.',
      }),
    (rng) =>
      K.pairs(rng, {
        k: 'bauteile',
        q: 'Welche Aufgabe haben die Bauteile in der Stromversorgung? Ordne zu.',
        left: ['Dampfkessel', 'Turbine', 'Generator', 'Transformator'],
        right: ['erzeugt heißen Dampf', 'wird vom Dampf gedreht', 'wandelt Drehbewegung in Strom um', 'erhöht die Spannung für die Fernleitung'],
        expl: 'Der Kessel erzeugt den Dampf, die Turbine dreht sich, der Generator liefert die Spannung. Der Transformator verringert die Verluste bei der Fernleitung, indem er die Spannung erhöht.',
        fw: 'Zwischen Kraftwerk und Haushalt stehen mehrere Bauteile. Jedes hat eine feste Aufgabe in der Energiekette.',
      }),
    () =>
      K.bars({
        k: 'balken-abwaerme',
        q: 'Drei Kraftwerke bekommen je 100 MJ Energie aus dem Brennstoff. Sie liefern 35 MJ, 45 MJ und 60 MJ elektrische Energie. Stelle die entstehende Abwärme dar.',
        categories: ['Kraftwerk A', 'Kraftwerk B', 'Kraftwerk C'],
        data: [65, 55, 40],
        yMax: 70,
        step: 5,
        yLabel: 'Abwärme in MJ',
        sol: 'A: 65 MJ, B: 55 MJ, C: 40 MJ',
        expl: 'Abwärme = eingesetzte Energie − elektrische Energie: 100 − 35 = 65 MJ, 100 − 45 = 55 MJ und 100 − 60 = 40 MJ.',
        fw: 'Je besser der Wirkungsgrad eines Kraftwerks, desto weniger Abwärme entsteht.',
      }),
    () =>
      K.cloze({
        k: 'cloze-kette',
        q: 'Ergänze die Energiekette im Kohlekraftwerk.',
        segments: ['Die ', ' Energie der Kohle wird beim Verbrennen zu ', '. Der Dampf treibt die Turbine an, der Generator erzeugt ', ' Energie.'],
        accepted: [['chemische', 'chemischen'], ['Wärme', 'Wärmeenergie'], ['elektrische', 'elektrischer']],
        sol: 'chemische; Wärme; elektrische',
        expl: 'In der Kohle ist chemische Energie gespeichert. Beim Verbrennen entsteht Wärme. Der Generator macht daraus elektrische Energie.',
        fw: 'Wärme ist in Kraftwerken der Zwischenschritt: Sie erzeugt Dampf, der die Turbine antreibt.',
        placeholders: ['Energieform', 'Energieform', 'Energieform'],
      }),
    () =>
      K.slots({
        k: 'formel-eta',
        q: 'Baue die Formel für den Wirkungsgrad eines Kraftwerks. Einen Block brauchst du nicht.',
        chips: ['η', '=', 'E_nutz : E_zu', 'E_zu : E_nutz'],
        correct: [0, 1, 2],
        sol: 'η = E_nutz : E_zu',
        expl: 'Der Wirkungsgrad ist der nutzbare Teil der Energie im Vergleich zur zugeführten Energie.',
        fw: 'Der Wirkungsgrad ist ein Quotient aus nutzbarer und zugeführter Energie. Er ist kleiner oder gleich 1.',
      }),
    (rng) =>
      K.classify(rng, {
        k: 'last',
        q: 'Wird das Kraftwerk für die Grundlast oder für Spitzenlast eingesetzt? Ordne zu.',
        slotLabels: ['Grundlast: läuft fast rund um die Uhr', 'Spitzenlast: wird kurz bei Bedarf zugeschaltet'],
        itemLabels: ['Laufwasserkraftwerk', 'Pumpspeicherkraftwerk', 'Braunkohlekraftwerk', 'Gasturbinenkraftwerk'],
        correctSlots: [0, 1, 0, 1],
        sol: 'Grundlast: Laufwasser, Braunkohle. Spitzenlast: Pumpspeicher, Gasturbine.',
        expl: 'Laufwasser- und Braunkohlekraftwerke liefern gleichmäßig Strom. Pumpspeicher- und Gasturbinenkraftwerke lassen sich schnell zuschalten und decken kurze Verbrauchsspitzen.',
        fw: 'Der Stromverbrauch schwankt im Tagesverlauf. Die ständig benötigte Leistung heißt Grundlast, die zusätzlichen kurzen Spitzen heißen Spitzenlast.',
      }),
  ],
  { 'eta-kohle': 'eta', 'eta-gas': 'eta', 'formel-eta': 'eta', 'kette-dampfkraftwerk': 'kette-kohle', 'cloze-kette': 'kette-kohle', spitzenlast: 'last', last: 'last', abwaerme: 'abwaerme', 'balken-abwaerme': 'abwaerme' },
)

// ═══ Windenergie: Windmühlen und Windkraftanlagen (Hauptschule) ═══════════════
const W = ergKit('windenergie-windmuehle')

export const windenergieWindmuehle: Topic['generate'] = W.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'doppelt',
          q: 'Eine Windkraftanlage liefert bei 5 m/s Windgeschwindigkeit 40 kW. Für diese Aufgabe gilt: Die Leistung wächst mit der dritten Potenz der Windgeschwindigkeit. Wie groß ist die Leistung bei 10 m/s?',
          v: 320,
          e: 'Doppelte Windgeschwindigkeit bedeutet 2³ = 8-fache Leistung: 8 · 40 kW = 320 kW.',
        },
        {
          id: 'halb',
          q: 'Eine Windkraftanlage liefert bei 8 m/s Windgeschwindigkeit 64 kW. Für diese Aufgabe gilt: Die Leistung wächst mit der dritten Potenz der Windgeschwindigkeit. Wie groß ist die Leistung bei 4 m/s?',
          v: 8,
          e: 'Halbe Windgeschwindigkeit bedeutet (½)³ = ⅛ der Leistung: 64 kW : 8 = 8 kW.',
        },
      ])
      return W.val({
        k: `v-hoch-3-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'kW',
        expl: s.e,
        fw: 'Die Leistung des Windes steigt mit der dritten Potenz der Geschwindigkeit: Doppelte Geschwindigkeit liefert die achtfache Leistung. Darum lohnen sich windreiche Standorte besonders.',
      })
    },
    () =>
      W.val({
        k: 'jahresertrag',
        q: 'Eine Windkraftanlage mit der Nennleistung 2 000 kW arbeitet im Jahr so, als würde sie 2 500 Stunden mit voller Leistung laufen. Wie viel Energie liefert sie im Jahr? Gib die Energie in kWh an.',
        v: 5000000,
        unit: 'kWh',
        expl: 'Energie = Leistung · Zeit = 2 000 kW · 2 500 h = 5 000 000 kWh.',
        fw: 'Eine Windkraftanlage läuft nicht ständig mit voller Leistung. Man rechnet deshalb mit Volllaststunden.',
      }),
    () =>
      W.val({
        k: 'haushalte',
        q: 'Ein Windpark liefert im Jahr 6 000 000 kWh. Ein Haushalt braucht im Jahr durchschnittlich 3 000 kWh. Wie viele Haushalte können damit rechnerisch versorgt werden?',
        v: 2000,
        unit: 'Haushalte',
        expl: '6 000 000 kWh : 3 000 kWh pro Haushalt = 2 000 Haushalte.',
        fw: 'Der Vergleich mit Haushalten macht den Jahresertrag anschaulich. Er gilt aber nur rechnerisch, denn der Wind weht nicht immer gleichmäßig.',
      }),
    () =>
      W.val({
        k: 'eta-rotor',
        q: 'Der Wind bietet dem Rotor einer Anlage die Leistung 500 kW an. Die Anlage gibt davon 200 kW als elektrische Leistung ab (Werte in dieser Aufgabe gegeben). Wie groß ist ihr Wirkungsgrad in Prozent?',
        v: 40,
        unit: '%',
        expl: 'η = 200 kW : 500 kW = 0,40 = 40 %.',
        fw: 'Ein Teil der Windenergie bleibt ungenutzt, ein weiterer Teil geht in Getriebe und Generator als Wärme verloren.',
      }),
    () =>
      W.val({
        k: 'volllast-energie',
        q: 'Eine Windkraftanlage mit 1,5 MW Leistung läuft 6 Stunden lang mit voller Leistung. Wie viel Energie liefert sie? Gib die Energie in MWh an.',
        v: 9,
        unit: 'MWh',
        expl: 'Energie = Leistung · Zeit = 1,5 MW · 6 h = 9 MWh.',
        fw: 'Das Produkt aus Leistung und Zeit ergibt Energie. Bei Leistung in MW und Zeit in h erhält man MWh.',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'bockmuehle',
        q: 'Bei welcher historischen Windmühle dreht sich das ganze Gehäuse samt Flügeln auf einem Bock in den Wind?',
        correct: 'Bockwindmühle',
        wrong: ['Holländerwindmühle', 'Turbinenmühle', 'Schiffsmühle'],
        expl: 'Die Bockwindmühle ist die ältere Bauart. Bei der Holländermühle dreht sich nur die Kappe mit den Flügeln in den Wind.',
        fw: 'Windmühlen gibt es seit dem Mittelalter. Zuerst baute man Bockwindmühlen, später kamen Holländermühlen dazu.',
      }),
    () =>
      W.ms({
        k: 'ms-teile',
        q: 'Welche Bauteile gehören zu einer modernen Windkraftanlage?',
        correct: ['Rotorblätter', 'Generator', 'Turm'],
        wrong: ['Dampfkessel', 'Brennstofftank'],
        sol: 'Rotorblätter, Generator, Turm',
        expl: 'Die Rotorblätter fangen den Wind ein, der Generator erzeugt Strom, und der Turm trägt den Rotor in windreiche Höhe. Einen Kessel oder Tank braucht eine Windanlage nicht.',
        fw: 'Windkraftanlagen brauchen keinen Brennstoff, weil der Wind die Energie liefert.',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'v-verdoppelt',
        q: 'Die Windgeschwindigkeit verdoppelt sich. Wie ändert sich die verfügbare Leistung des Windes ungefähr?',
        correct: 'Sie wird auf das Achtfache größer.',
        wrong: ['Sie verdoppelt sich.', 'Sie vervierfacht sich.', 'Sie bleibt gleich.'],
        expl: 'Die Leistung des Windes ist proportional zu v³. Bei doppelter Geschwindigkeit wirkt der Faktor 2³ = 8.',
        fw: 'Weil die Leistung mit der dritten Potenz der Geschwindigkeit wächst, wirken sich kleine Unterschiede des Windes stark aus.',
      }),
    (rng) =>
      W.mc(rng, {
        k: 'standort',
        q: 'Warum stehen Windkraftanlagen oft an der Küste oder auf Hügeln?',
        correct: 'Dort weht der Wind stärker und gleichmäßiger.',
        wrong: ['Dort ist der Boden billiger.', 'Dort gibt es weniger Regen.', 'Dort braucht man keinen Generator.'],
        expl: 'Weil die Leistung stark von der Windgeschwindigkeit abhängt, lohnt sich der Standort mit dem besten Wind.',
        fw: 'Bei der Standortwahl spielen auch Naturschutz, Abstand zu Häusern und Anschluss ans Stromnetz eine Rolle.',
      }),
    () =>
      W.ms({
        k: 'ms-umwelt',
        q: 'Welche Aussagen zur Windenergie sind richtig?',
        correct: ['Im Betrieb entstehen keine Abgase.', 'Bei Windstille liefert die Anlage keinen Strom.'],
        wrong: ['Windräder liefern bei jedem Wetter gleich viel Strom.', 'Windkraft verbraucht beim Betrieb Kohle.'],
        sol: 'Keine Abgase; bei Flaute kein Strom',
        expl: 'Der Wind ist kostenlos, Abgase entstehen nicht. Dafür hängt die Leistung vom Wetter ab, bei Flaute steht die Anlage still.',
        fw: 'Windenergie ist erneuerbar, aber nicht jederzeit verfügbar. Deshalb braucht man Speicher oder andere Kraftwerke als Ergänzung.',
      }),
    (rng) =>
      W.sort(rng, {
        k: 'kette-wind',
        q: 'Bringe die Energieumwandlungen bei der Windkraftanlage in die richtige Reihenfolge, der Anfang zuerst.',
        items: ['Der Wind strömt (Bewegungsenergie der Luft)', 'Der Rotor dreht sich', 'Das Getriebe erhöht die Drehzahl', 'Der Generator erzeugt elektrische Energie'],
        sol: 'Wind → Rotor → Getriebe → Generator',
        expl: 'Der Wind setzt den Rotor in Bewegung. Das Getriebe sorgt für die passende Drehzahl, und der Generator liefert den Strom.',
        fw: 'Die Energiekette der Windkraftanlage ist kurz: Bewegungsenergie der Luft, Drehbewegung, elektrische Energie.',
      }),
    (rng) =>
      W.pairs(rng, {
        k: 'bauteile',
        q: 'Welche Aufgabe hat das Bauteil in der Windkraftanlage? Ordne zu.',
        left: ['Rotorblätter', 'Getriebe', 'Generator', 'Turm'],
        right: ['nehmen Energie aus dem Wind auf', 'erhöht die Drehzahl für den Generator', 'erzeugt elektrische Energie', 'bringt den Rotor in windreichere Höhe'],
        expl: 'Jedes Bauteil erfüllt einen Schritt der Energiekette. In großer Höhe weht der Wind kräftiger und gleichmäßiger.',
        fw: 'Manche Anlagen kommen ohne Getriebe aus. Dann sitzt ein besonders großer, langsam drehender Generator direkt am Rotor.',
      }),
    () =>
      W.bars({
        k: 'balken-leistung',
        q: 'Eine Anlage liefert bei 2 m/s Windgeschwindigkeit die Leistung 1 kW. Für diese Aufgabe gilt: Die Leistung wächst mit der dritten Potenz der Windgeschwindigkeit. Stelle die Leistung bei Windstille, bei 2 m/s und bei 4 m/s dar.',
        categories: ['Windstille', '2 m/s', '4 m/s'],
        data: [0, 1, 8],
        yMax: 10,
        step: 1,
        yLabel: 'Leistung in kW',
        sol: '0 kW, 1 kW, 8 kW',
        expl: 'Bei Windstille ist die Leistung null. Bei 4 m/s ist die Geschwindigkeit doppelt so groß wie bei 2 m/s: 2³ = 8-fache Leistung, also 8 kW.',
        fw: 'Die Leistung wächst viel schneller als die Windgeschwindigkeit. Zur doppelten Geschwindigkeit gehört die 8-fache Leistung.',
      }),
    () =>
      W.cloze({
        k: 'cloze-kette',
        q: 'Ergänze die Energiekette der Windkraftanlage.',
        segments: ['Die Bewegungsenergie der ', ' treibt den ', ' an. Der Generator wandelt sie in ', ' Energie um.'],
        accepted: [['Luft', 'Windes', 'Wind'], ['Rotor', 'Rotorblätter'], ['elektrische', 'elektrischer']],
        sol: 'Luft; Rotor; elektrische',
        expl: 'Der Wind ist bewegte Luft. Sie dreht den Rotor, und der Generator erzeugt aus der Drehbewegung elektrische Energie.',
        fw: 'Windenergie ist letztlich Sonnenenergie: Die Sonne erwärmt die Luft unterschiedlich und erzeugt so Wind.',
        placeholders: ['Wort', 'Wort', 'Wort'],
      }),
    (rng) =>
      W.classify(rng, {
        k: 'muehlenarten',
        q: 'Zu welcher historischen Windmühle passt die Beschreibung? Ordne zu.',
        slotLabels: ['Bockwindmühle', 'Holländerwindmühle'],
        itemLabels: ['Das ganze Gehäuse dreht sich auf einem Bock in den Wind.', 'Nur die Kappe mit den Flügeln dreht sich in den Wind.', 'Ältere Bauart aus dem Mittelalter.', 'Spätere Bauart mit drehbarer Kappe.'],
        correctSlots: [0, 1, 0, 1],
        sol: 'Bockwindmühle: ganzes Gehäuse dreht sich, ältere Bauart. Holländerwindmühle: nur die Kappe dreht sich, spätere Bauart.',
        expl: 'Die Bockwindmühle gibt es seit dem Mittelalter. Die Holländermühle entstand später und ist wegen der drehbaren Kappe leichter in den Wind zu stellen.',
        fw: 'Beide Mühlenarten nutzen die Bewegungsenergie des Windes, um Getreide zu mahlen oder Wasser zu schöpfen.',
      }),
    () =>
      W.slots({
        k: 'formel-ertrag',
        q: 'Baue die Formel für die Energie, die eine Anlage in der Zeit t liefert. Einen Block brauchst du nicht.',
        chips: ['E', '=', 'P · t', 'P : t'],
        correct: [0, 1, 2],
        sol: 'E = P · t',
        expl: 'Energie ist Leistung mal Zeit.',
        fw: 'Aus der Leistung und der Betriebszeit erhält man die Energie, also den Ertrag der Anlage.',
      }),
  ],
  { 'v-hoch-3-doppelt': 'v3', 'v-hoch-3-halb': 'v3', 'v-verdoppelt': 'v3', 'balken-leistung': 'v3', 'kette-wind': 'kette', 'cloze-kette': 'kette', bockmuehle: 'muehle', muehlenarten: 'muehle', 'jahresertrag': 'ertrag', 'haushalte': 'ertrag' },
)
