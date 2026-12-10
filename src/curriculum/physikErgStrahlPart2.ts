/**
 * Physik-Ergaenzungspool, Gruppe Strahlung, Teil 2:
 *   - ph-erg-strahl-zerfallsgleichungen          (Niveau rs)
 *   - ph-erg-strahl-strahlenwirkung-risiken      (Niveau hs, mitnutzbar fuer rs)
 *   - ph-erg-strahl-kernumwandlung-anwendungen   (Niveau hs, mitnutzbar fuer rs)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:strahl:<slug>:<fakt>`.
 * Dosis- und Halbwertszeitwerte sind gerundete Naeherungen und stehen als "in dieser Aufgabe gegeben"
 * im Text, wo sie gebraucht werden.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, bar, ce, cloze, mc, ms, pm, slots, srt, val, withScenarioGroups } from './physikErgStrahlKit'

// ─── ph-erg-strahl-zerfallsgleichungen ─────────────────────────────────────────

const z = K('zerfall')

const zerfall: Topic['generate'] = mixedVariants(
  val({
    key: z('alpha-ra-massenzahl'),
    q: 'Radium-226 (Ordnungszahl 88) zerfällt durch Alphazerfall in Radon. Welche Massenzahl hat der Tochterkern Radon?',
    value: 222,
    unit: '',
    kind: 'integer',
    why: 'Beim Alphazerfall verliert der Kern 4 Nukleonen: Die Massenzahl sinkt um 4. 226 − 4 = 222.',
    fw: 'Ein Alphateilchen ist ein Heliumkern ⁴₂He mit 2 Protonen und 2 Neutronen. Er nimmt Massenzahl 4 und Ordnungszahl 2 mit.',
  }),
  val({
    key: z('alpha-ra-ordnungszahl'),
    q: 'Radium-226 hat die Ordnungszahl 88 und zerfällt durch Alphazerfall. Welche Ordnungszahl hat der Tochterkern?',
    value: 86,
    unit: '',
    kind: 'integer',
    why: 'Das Alphateilchen nimmt 2 Protonen mit. Die Ordnungszahl sinkt um 2: 88 − 2 = 86 (das ist Radon).',
    fw: 'Beim Alphazerfall gilt: Massenzahl A − 4, Ordnungszahl Z − 2.',
  }),
  val({
    key: z('alpha-am-massenzahl'),
    q: 'Americium-241 (Ordnungszahl 95) strahlt Alphateilchen aus, zum Beispiel in manchen Rauchmeldern. Wie groß ist die Massenzahl des entstehenden Tochterkerns?',
    value: 237,
    unit: '',
    kind: 'integer',
    why: '241 − 4 = 237. Der Tochterkern hat die Massenzahl 237 und die Ordnungszahl 95 − 2 = 93 (Neptunium).',
    fw: 'Der Tochterkern ist ein anderes Element als der Mutterkern, weil sich die Protonenzahl ändert.',
  }),
  val({
    key: z('beta-c14-ordnungszahl'),
    q: 'Kohlenstoff-14 (Ordnungszahl 6) zerfällt durch Betazerfall. Welche Ordnungszahl hat der Tochterkern?',
    value: 7,
    unit: '',
    kind: 'integer',
    why: 'Beim Betazerfall wandelt sich ein Neutron in ein Proton um. Die Ordnungszahl steigt um 1: 6 + 1 = 7 (Stickstoff). Die Massenzahl bleibt 14.',
    fw: 'Beim Betazerfall bleibt die Massenzahl gleich, die Ordnungszahl steigt um 1. Dabei wird ein Elektron ausgesandt.',
  }),
  val({
    key: z('reihe-massenzahl'),
    q: 'Uran-238 (Ordnungszahl 92) durchläuft folgende Umwandlungen: Alpha, Beta, Beta, Alpha. Welche Massenzahl hat der Kern am Ende?',
    value: 230,
    unit: '',
    kind: 'integer',
    why: 'Nur die beiden Alphazerfälle verringern die Massenzahl, je um 4. Die Betazerfälle ändern sie nicht. 238 − 4 − 4 = 230.',
    fw: 'In einer Zerfallsreihe folgen mehrere Umwandlungen aufeinander, bis ein stabiler Kern entsteht.',
  }),
  val({
    key: z('reihe-ordnungszahl'),
    q: 'Uran-238 (Ordnungszahl 92) durchläuft folgende Umwandlungen: Alpha, Beta, Beta, Alpha. Welche Ordnungszahl hat der Kern am Ende?',
    value: 90,
    unit: '',
    kind: 'integer',
    why: 'Alpha: −2, Beta: +1, Beta: +1, Alpha: −2. Insgesamt 92 − 2 + 1 + 1 − 2 = 90 (das ist Thorium).',
    fw: 'Bei jedem Zerfall wird die Ordnungszahl neu berechnet: Alpha −2, Beta +1, Gamma ±0.',
  }),
  val({
    key: z('alpha-rn-massenzahl'),
    q: 'Radon-222 (Ordnungszahl 86) zerfällt durch Alphazerfall. Welche Massenzahl hat der Tochterkern?',
    value: 218,
    unit: '',
    kind: 'integer',
    why: '222 − 4 = 218. Der Tochterkern ist Polonium-218 mit der Ordnungszahl 84.',
    fw: 'Radon ist ein radioaktives Edelgas und entsteht in der Zerfallsreihe von Uran und Radium.',
  }),
  slots({
    key: z('gleichung-uran'),
    q: 'Uran-238 zerfällt durch Alphazerfall: ²³⁸₉₂U → ? + ?. Ziehe die passenden Teile in die Gleichung.',
    items: ['²³⁴₉₀Th', '²³⁴₉₂Th', '⁴₂He', '⁰₋₁e', '²³⁸₉₃Np'],
    correctSlots: [0, 2],
    slotLabels: ['Tochterkern', 'ausgesandtes Teilchen'],
    solution: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He',
    why: 'Beim Alphazerfall wird ein Heliumkern ⁴₂He ausgesandt. Die Massenzahl sinkt von 238 auf 234, die Ordnungszahl von 92 auf 90. Der Tochterkern ist Thorium ²³⁴₉₀Th. Probe: 234 + 4 = 238 und 90 + 2 = 92.',
    fw: 'In einer Zerfallsgleichung müssen links und rechts die Summe der Massenzahlen und die Summe der Ordnungszahlen gleich sein.',
  }),
  slots({
    key: z('gleichung-c14'),
    q: 'Kohlenstoff-14 zerfällt durch Betazerfall: ¹⁴₆C → ? + ?. Ziehe die passenden Teile in die Gleichung.',
    items: ['¹⁴₇N', '¹⁴₅B', '⁰₋₁e', '⁴₂He', '¹⁰₄Be'],
    correctSlots: [0, 2],
    slotLabels: ['Tochterkern', 'ausgesandtes Teilchen'],
    solution: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e',
    why: 'Beim Betazerfall (β⁻) bleibt die Massenzahl 14, die Ordnungszahl steigt von 6 auf 7. Es entsteht Stickstoff ¹⁴₇N und ein Elektron ⁰₋₁e. Probe: 14 = 14 + 0 und 6 = 7 + (−1).',
    fw: 'Das ausgesandte Elektron stammt aus dem Kern: Ein Neutron wandelt sich in ein Proton und ein Elektron um.',
  }),
  slots({
    key: z('gleichung-radon'),
    q: 'Radon-222 zerfällt durch Alphazerfall: ²²²₈₆Rn → ? + ?. Ziehe die passenden Teile in die Gleichung.',
    items: ['²¹⁸₈₄Po', '²¹⁸₈₆Rn', '⁴₂He', '⁰₋₁e', '²²²₈₇Fr'],
    correctSlots: [0, 2],
    slotLabels: ['Tochterkern', 'ausgesandtes Teilchen'],
    solution: '²²²₈₆Rn → ²¹⁸₈₄Po + ⁴₂He',
    why: 'Alphazerfall: Massenzahl 222 − 4 = 218, Ordnungszahl 86 − 2 = 84. Der Tochterkern ist Polonium ²¹⁸₈₄Po, ausgesandt wird ⁴₂He.',
    fw: 'Die Elementsymbole ergeben sich aus der Ordnungszahl: 84 ist Polonium, 86 ist Radon.',
  }),
  slots({
    key: z('gleichung-kobalt'),
    q: 'Kobalt-60 zerfällt durch Betazerfall in einen angeregten Nickelkern. ⁶⁰₂₇Co → ? + ?. Ziehe die passenden Teile in die Gleichung.',
    items: ['⁶⁰₂₈Ni', '⁶⁰₂₆Fe', '⁰₋₁e', '⁴₂He', '⁵⁶₂₅Mn'],
    correctSlots: [0, 2],
    slotLabels: ['Tochterkern', 'ausgesandtes Teilchen'],
    solution: '⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e (anschließend Gammastrahlung)',
    why: 'Beim Betazerfall bleibt die Massenzahl 60, die Ordnungszahl steigt von 27 auf 28. Es entsteht Nickel ⁶⁰₂₈Ni. Der Kern ist danach angeregt und gibt die überschüssige Energie als Gammastrahlung ab.',
    fw: 'Gammastrahlung entsteht oft nach einem Alpha- oder Betazerfall, wenn der Tochterkern noch überschüssige Energie hat.',
  }),
  mc({
    key: z('alpha-aenderung'),
    q: 'Ein Kern sendet beim Alphazerfall ein Alphateilchen aus. Wie verändern sich Massenzahl A und Ordnungszahl Z des Kerns?',
    right: 'A sinkt um 4 und Z sinkt um 2.',
    wrong: ['A sinkt um 2 und Z sinkt um 4.', 'A bleibt gleich und Z steigt um 1.', 'A sinkt um 1 und Z bleibt gleich.'],
    why: 'Das Alphateilchen ist ein Heliumkern aus 2 Protonen und 2 Neutronen. Er hat die Massenzahl 4 und die Ordnungszahl 2. Beides fehlt dem Tochterkern.',
    fw: 'Alphazerfall: ᴬ_Z X → ᴬ⁻⁴_(Z−2) Y + ⁴₂He.',
  }),
  mc({
    key: z('beta-massenzahl-gleich'),
    q: 'Warum bleibt beim Betazerfall die Massenzahl des Kerns gleich?',
    right: 'Ein Neutron wird in ein Proton umgewandelt. Die Gesamtzahl der Teilchen im Kern ändert sich nicht.',
    wrong: [
      'Das ausgesandte Elektron hat dieselbe Masse wie ein Proton.',
      'Beim Betazerfall verlässt gar kein Teilchen den Kern.',
      'Ein Proton wird in ein Neutron umgewandelt, deshalb bleibt alles gleich.',
    ],
    why: 'Neutronen und Protonen zählen beide zur Massenzahl. Wandelt sich ein Neutron in ein Proton um, bleibt die Summe gleich. Die Ordnungszahl (nur Protonen) steigt dagegen um 1.',
    fw: 'Beim Betazerfall (β⁻) entsteht aus einem Neutron ein Proton. Zusätzlich wird ein Elektron ausgesandt.',
  }),
  ms({
    key: z('gamma-aussagen'),
    q: 'Welche Aussagen über Gammastrahlung stimmen?',
    right: [
      'Gammastrahlung ist energiereiche elektromagnetische Strahlung, keine Teilchenstrahlung.',
      'Beim Aussenden von Gammastrahlung bleiben Massenzahl und Ordnungszahl gleich.',
      'Gammastrahlung tritt oft nach einem Alpha- oder Betazerfall auf.',
    ],
    wrong: [
      'Beim Gammazerfall sinkt die Massenzahl um 4.',
      'Beim Gammazerfall steigt die Ordnungszahl um 1.',
    ],
    why: 'Gammastrahlung besteht aus Photonen. Ein angeregter Kern gibt damit nur Energie ab, ohne Teilchen zu verlieren. Massenzahl und Ordnungszahl ändern sich daher nicht.',
    fw: 'Gammastrahlung ändert den Kern nicht, sie führt nur zu einem energieärmeren Zustand desselben Kerns.',
  }),
  pm({
    key: z('zerfallsarten-aenderung'),
    q: 'Ordne jeder Zerfallsart die Änderung von Massenzahl A und Ordnungszahl Z zu.',
    leftTitle: 'Zerfallsart',
    rightTitle: 'Änderung',
    pairs: [
      ['Alphazerfall', 'A − 4, Z − 2'],
      ['Betazerfall (β⁻)', 'A gleich, Z + 1'],
      ['Gammazerfall', 'A gleich, Z gleich'],
    ],
    why: 'Alpha nimmt 4 Nukleonen mit, davon 2 Protonen. Beta wandelt ein Neutron in ein Proton. Gamma ist nur eine Energieabgabe.',
    fw: 'Diese drei Regeln genügen, um viele Zerfallsgleichungen zu ergänzen.',
  }),
  pm({
    key: z('zerfallsarten-teilchen'),
    q: 'Welche Strahlung wird bei welcher Zerfallsart ausgesandt? Ordne zu.',
    leftTitle: 'Zerfallsart',
    rightTitle: 'ausgesandt',
    pairs: [
      ['Alphazerfall', 'Heliumkern ⁴₂He'],
      ['Betazerfall (β⁻)', 'Elektron aus dem Kern'],
      ['Gammazerfall', 'energiereiches Photon'],
    ],
    why: 'Alphastrahlung besteht aus Heliumkernen, Betastrahlung (β⁻) aus Elektronen und Gammastrahlung aus Photonen, also elektromagnetischer Strahlung.',
    fw: 'Alpha- und Betastrahlung sind Teilchenstrahlung, Gammastrahlung ist elektromagnetische Strahlung.',
  }),
  cloze({
    key: z('luecke-beta'),
    q: 'Ergänze die Sätze über den Betazerfall.',
    segments: [
      'Beim Betazerfall wandelt sich im Kern ein ',
      ' in ein Proton um. Dabei wird ein ',
      ' ausgesandt.',
    ],
    accepted: [['Neutron'], ['Elektron']],
    solution: 'Neutron; Elektron',
    why: 'Aus einem Neutron entsteht ein Proton und ein Elektron. Das Elektron verlässt den Kern als Betastrahlung. Die Ordnungszahl wächst um 1.',
    fw: 'Das Elektron der Betastrahlung kommt aus dem Kern, nicht aus der Atomhülle.',
  }),
  srt({
    key: z('reihe-ausschnitt'),
    q: 'Ein Ausschnitt der Uran-Radium-Reihe: Der Kern ²³⁸₉₂U zerfällt zuerst durch Alphazerfall, dann zweimal durch Betazerfall und danach wieder durch Alphazerfall. Bringe die Kerne in die Reihenfolge der Umwandlung (Anfang zuerst).',
    inOrder: ['²³⁸₉₂U', '²³⁴₉₀Th', '²³⁴₉₁Pa', '²³⁴₉₂U', '²³⁰₉₀Th'],
    why: 'U-238 → (α) Th-234 → (β) Pa-234 → (β) U-234 → (α) Th-230. Bei α: A − 4 und Z − 2, bei β: Z + 1.',
    fw: 'Eine Zerfallsreihe endet erst bei einem stabilen Kern. Die Uran-Radium-Reihe endet bei Blei-206.',
  }),
  ce({
    key: z('ursache-aenderung'),
    q: 'Ordne jedem Vorgang im Kern die Folge für die Zahlen im Nuklidsymbol zu.',
    leftTitle: 'Vorgang im Kern',
    rightTitle: 'Folge',
    pairs: [
      ['Ein Heliumkern verlässt den Kern.', 'Massenzahl sinkt um 4, Ordnungszahl um 2.'],
      ['Ein Neutron wandelt sich in ein Proton um.', 'Ordnungszahl steigt um 1, Massenzahl bleibt.'],
      ['Ein angeregter Kern gibt Energie als Photon ab.', 'Der Kern bleibt derselbe, nur seine Energie sinkt.'],
    ],
    why: 'Wer den Vorgang im Kern kennt, kann die Zahlen im Symbol des Tochterkerns ableiten.',
    fw: 'Die Zerfallsarten unterscheiden sich darin, welche Teilchen den Kern verlassen oder umgewandelt werden.',
  }),
)

const zerfallGroups: Record<string, string> = {
  [z('alpha-ra-massenzahl')]: z('szenario-radium'),
  [z('alpha-ra-ordnungszahl')]: z('szenario-radium'),
  [z('alpha-rn-massenzahl')]: z('szenario-radon'),
  [z('gleichung-radon')]: z('szenario-radon'),
  [z('reihe-massenzahl')]: z('szenario-reihe-zahlen'),
  [z('reihe-ordnungszahl')]: z('szenario-reihe-zahlen'),
  [z('beta-c14-ordnungszahl')]: z('szenario-c14'),
  [z('gleichung-c14')]: z('szenario-c14'),
  [z('luecke-beta')]: z('szenario-beta-regel'),
  [z('beta-massenzahl-gleich')]: z('szenario-beta-regel'),
}

// ─── ph-erg-strahl-strahlenwirkung-risiken ─────────────────────────────────────

const w = K('wirkung')

const wirkung: Topic['generate'] = mixedVariants(
  pm({
    key: w('abschirmung'),
    q: 'Ordne jeder Strahlungsart zu, womit man sie abschirmen kann.',
    leftTitle: 'Strahlung',
    rightTitle: 'Abschirmung',
    pairs: [
      ['Alphastrahlung', 'ein Blatt Papier'],
      ['Betastrahlung', 'ein Aluminiumblech von einigen Millimetern'],
      ['Gammastrahlung', 'eine dicke Bleiplatte oder Beton'],
    ],
    why: 'Alphateilchen sind groß und werden schon von Papier gestoppt. Betastrahlung dringt weiter ein und wird von dünnem Metall abgeschirmt. Gammastrahlung durchdringt vieles und wird nur durch dicke, dichte Schichten stark geschwächt.',
    fw: 'Je größer die Reichweite einer Strahlung, desto besser durchdringt sie Stoffe. Alpha hat die kleinste Reichweite, Gamma die größte.',
  }),
  srt({
    key: w('reichweite-luft'),
    q: 'Ordne die Strahlungsarten nach ihrer Reichweite in Luft (kleinste Reichweite zuerst).',
    inOrder: ['Alphastrahlung', 'Betastrahlung', 'Gammastrahlung'],
    why: 'Alphastrahlung kommt in Luft nur wenige Zentimeter weit. Betastrahlung erreicht einige Meter. Gammastrahlung wird in Luft kaum geschwächt und reicht sehr weit.',
    fw: 'Der Schutz vor Strahlung hängt von ihrer Art ab. Gegen Alphastrahlung reicht schon ein kleiner Abstand.',
  }),
  mc({
    key: w('ionisation-begriff'),
    q: 'Was bedeutet Ionisation durch Strahlung?',
    right: 'Aus neutralen Atomen werden Elektronen herausgelöst, es entstehen geladene Teilchen (Ionen).',
    wrong: [
      'Die Atomkerne werden erwärmt und beginnen zu schmelzen.',
      'Ein Atom nimmt ein Proton auf und wird zu einem anderen Element.',
      'Die Strahlung wird in der Luft vollständig aufgesaugt.',
    ],
    why: 'Energiereiche Strahlung kann Elektronen aus der Atomhülle lösen. Zurück bleibt ein positiv geladenes Ion. In Körperzellen kann das Moleküle schädigen.',
    fw: 'Ionisierende Strahlung hat genug Energie, um Atome zu ionisieren. Dazu zählen Alpha-, Beta-, Gamma-, Röntgen- und UV-C-Strahlung.',
  }),
  ms({
    key: w('ionisierend-auswahl'),
    q: 'Welche Strahlungsarten sind ionisierend?',
    right: ['Alphastrahlung', 'Röntgenstrahlung', 'Gammastrahlung'],
    wrong: ['Radiowellen', 'sichtbares Licht', 'Mikrowellen'],
    why: 'Alpha-, Röntgen- und Gammastrahlung haben genug Energie, um Elektronen aus Atomen herauszulösen. Radiowellen, sichtbares Licht und Mikrowellen sind dazu zu energiearm.',
    fw: 'Nichtionisierende Strahlung kann Stoffe erwärmen, aber keine Atome ionisieren.',
  }),
  pm({
    key: w('strahlung-wirkung'),
    q: 'Ordne jeder Strahlung ihre typische Wirkung zu.',
    leftTitle: 'Strahlung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Mikrowellen im Herd', 'Wassermoleküle im Essen werden erwärmt.'],
      ['Infrarotstrahlung einer Heizlampe', 'Man spürt Wärme auf der Haut.'],
      ['UV-Strahlung der Sonne', 'Sonnenbrand und Hautschäden bei zu viel Sonne.'],
      ['Röntgenstrahlung', 'Zellschäden bei hoher Dosis, Bilder von Knochen bei kleiner Dosis.'],
    ],
    why: 'Mikrowellen und Infrarot wirken vor allem thermisch, sie erwärmen. UV- und Röntgenstrahlung sind energiereicher und können Zellen direkt schädigen.',
    fw: 'Die Wirkung einer Strahlung hängt von ihrer Energie ab. Thermische Wirkung und biologische Schäden sind verschiedene Folgen.',
  }),
  ce({
    key: w('schutzmassnahmen'),
    q: 'Ordne jeder Schutzmaßnahme ihre Wirkung zu.',
    leftTitle: 'Maßnahme',
    rightTitle: 'Wirkung',
    pairs: [
      ['größerer Abstand zur Quelle', 'Die Strahlung wird schwächer.'],
      ['Bleischürze beim Röntgen', 'Strahlung wird abgeschirmt.'],
      ['kürzere Aufenthaltsdauer', 'Die aufgenommene Dosis wird kleiner.'],
      ['Sonnencreme und Kleidung', 'Weniger UV-Strahlung erreicht die Haut.'],
    ],
    why: 'Strahlenschutz beruht auf Abstand, Abschirmung und kurzer Aufenthaltsdauer. Gegen UV helfen Sonnencreme und Kleidung als Abschirmung.',
    fw: 'Merkregel: Abstand halten, abschirmen, kurz bleiben.',
  }),
  bar({
    key: w('dosis-balken'),
    q: 'Stelle die Strahlendosis der drei Untersuchungen oder Ereignisse als Balkendiagramm dar.',
    categories: ['Zahnröntgen', 'Brustkorb', 'Flug'],
    data: [10, 20, 40],
    yMax: 50,
    step: 10,
    yLabel: 'Dosis in µSv',
    visual: 'Ereignis | Dosis (in dieser Aufgabe gegeben)\nZahnröntgen | 10 µSv\nRöntgen des Brustkorbs | 20 µSv\nFlug Frankfurt–New York | 40 µSv',
    solution: 'Zahnröntgen 10 µSv, Brustkorb 20 µSv, Flug 40 µSv',
    why: 'Die Höhen entsprechen den Werten der Tabelle: 10, 20 und 40 µSv. Der Flug bringt wegen der Höhenstrahlung die größte Dosis, obwohl man keine Untersuchung hat.',
    fw: 'Die Dosis wird in Sievert (Sv) angegeben. Weil Alltagsdosen klein sind, nimmt man Millisievert (mSv) oder Mikrosievert (µSv).',
  }),
  srt({
    key: w('dosis-sortieren'),
    q: 'Ordne die Strahlendosen nach ihrer Größe (kleinste zuerst). Die Werte sind gerundet und in dieser Aufgabe gegeben.',
    inOrder: [
      'Zahnröntgen (0,01 mSv)',
      'Flug Frankfurt–New York (0,04 mSv)',
      'natürliche Strahlung in Deutschland pro Jahr (2 mSv)',
      'CT des Bauchraums (10 mSv)',
    ],
    why: '0,01 mSv < 0,04 mSv < 2 mSv < 10 mSv. Eine CT-Untersuchung bringt viel mehr Dosis als eine einfache Röntgenaufnahme.',
    fw: 'Dosiswerte kann man nur vergleichen, wenn sie in derselben Einheit stehen. Hier sind alle Werte in Millisievert angegeben.',
  }),
  mc({
    key: w('handy-nichtionisierend'),
    q: 'Warum zählt die Strahlung eines Handys zur nichtionisierenden Strahlung?',
    right: 'Ihre Energie reicht nicht aus, um Elektronen aus Atomen herauszulösen. Sie kann Gewebe nur leicht erwärmen.',
    wrong: [
      'Sie besteht aus Alphateilchen, die schon von der Haut gestoppt werden.',
      'Sie ist so energiereich, dass sie Atomkerne spaltet.',
      'Sie ist in Wirklichkeit gar keine Strahlung.',
    ],
    why: 'Handys senden elektromagnetische Wellen im Bereich der Radiowellen und Mikrowellen. Diese Strahlung ist energiearm. Sie kann das Gewebe erwärmen, aber keine Atome ionisieren.',
    fw: 'Nichtionisierende Strahlung wirkt vor allem thermisch. Grenzwerte begrenzen die Erwärmung des Gewebes.',
  }),
  mc({
    key: w('nutzen-risiko'),
    q: 'Eine Person hat sich beim Sport schwer am Fuß verletzt. Der Arzt verordnet ein Röntgenbild. Wie lässt sich das mit Nutzen und Risiko begründen?',
    right: 'Das Bild zeigt, ob ein Knochen gebrochen ist. Der Nutzen für die Behandlung ist groß und die Strahlendosis ist klein.',
    wrong: [
      'Röntgenstrahlung ist völlig ungefährlich, deshalb kann man jede Untersuchung beliebig oft machen.',
      'Strahlung ist immer schädlich, deshalb darf man nie ein Röntgenbild machen.',
      'Röntgenbilder werden nur gemacht, damit die Praxis Geld verdient.',
    ],
    why: 'Bei Röntgenaufnahmen wägt man ab: Hat man einen konkreten Verdacht, überwiegt der Nutzen die kleine Dosis. Unnötige Aufnahmen vermeidet man.',
    fw: 'Strahlung kann schaden, aber auch helfen. Entscheidend sind Dosis, Zweck und die Frage, ob es eine strahlungsfreie Alternative gibt.',
  }),
  val({
    key: w('abstand-vierfach'),
    q: 'Eine Strahlungsquelle erzeugt in 1 m Abstand eine Dosisleistung von 80 µSv pro Stunde. Verdoppelt man den Abstand, sinkt sie in dieser Aufgabe auf ein Viertel. Wie groß ist die Dosisleistung in 2 m Abstand?',
    value: 20,
    unit: 'µSv/h',
    kind: 'integer',
    why: 'Ein Viertel von 80 µSv/h sind 80 : 4 = 20 µSv/h. Schon doppelter Abstand schützt also deutlich.',
    fw: 'Die Strahlung einer kleinen Quelle verteilt sich im Raum. Mit größerem Abstand trifft deshalb weniger Strahlung auf dieselbe Fläche.',
  }),
  val({
    key: w('dosis-zeit'),
    q: 'Bei einer Arbeit ist man einer Dosisleistung von 5 µSv pro Stunde ausgesetzt. Die Arbeit dauert 4 Stunden. Welche Dosis nimmt man insgesamt auf?',
    value: 20,
    unit: 'µSv',
    kind: 'integer',
    why: 'Dosis = Dosisleistung · Zeit = 5 µSv/h · 4 h = 20 µSv.',
    fw: 'Je länger man sich im Strahlungsfeld aufhält, desto größer wird die Dosis.',
  }),
  val({
    key: w('jahresdosis'),
    q: 'In dieser Aufgabe beträgt die natürliche Strahlenbelastung eines Menschen 2 mSv pro Jahr. Wie hoch ist sie in 10 Jahren?',
    value: 20,
    unit: 'mSv',
    kind: 'integer',
    why: '2 mSv pro Jahr · 10 Jahre = 20 mSv.',
    fw: 'Jeder Mensch ist ständig natürlicher Strahlung ausgesetzt, zum Beispiel durch Radon, Gestein und kosmische Strahlung.',
  }),
  cloze({
    key: w('luecke-alpha-papier'),
    q: 'Ergänze den Satz über Alphastrahlung.',
    segments: ['Alphastrahlung ionisiert sehr stark, wird aber schon von einem Blatt ', ' abgeschirmt.'],
    accepted: [['Papier']],
    solution: 'Papier',
    why: 'Alphateilchen geben ihre Energie auf kurzer Strecke ab und werden von Papier gestoppt. Sehr gefährlich wird Alphastrahlung deshalb nur, wenn der Strahler eingeatmet oder verschluckt wird.',
    fw: 'Alphastrahlung hat die stärkste Ionisation und die kleinste Reichweite der drei Strahlungsarten.',
  }),
  ms({
    key: w('uv-schutz'),
    q: 'Welche Maßnahmen schützen vor zu viel UV-Strahlung?',
    right: ['Sonnencreme mit hohem Lichtschutzfaktor', 'Aufenthalt zur Mittagszeit im Schatten', 'Kleidung und Kopfbedeckung'],
    wrong: ['Möglichst oft ins Solarium gehen', 'Sich ohne Schutz in der Mittagssonne bräunen lassen'],
    why: 'Sonnencreme, Schatten und Kleidung schirmen UV-Strahlung ab oder verringern die Dauer der Bestrahlung. Ein Solarium setzt die Haut zusätzlich UV-Strahlung aus und erhöht das Hautkrebsrisiko.',
    fw: 'UV-Strahlung kann Sonnenbrand und langfristig Hautkrebs verursachen. Die Haut vergisst Schäden nicht.',
  }),
  srt({
    key: w('spektrum-energie'),
    q: 'Ordne die Strahlungsarten nach ihrer Energie (kleinste Energie zuerst).',
    inOrder: ['Radiowellen', 'Mikrowellen', 'Infrarotstrahlung', 'sichtbares Licht', 'UV-Strahlung', 'Röntgenstrahlung'],
    why: 'Im Spektrum der elektromagnetischen Strahlung nimmt die Energie von den Radiowellen über Mikrowellen, Infrarot und Licht bis zur UV- und Röntgenstrahlung zu. Erst UV und Röntgenstrahlung sind energiereich genug, um Atome zu ionisieren.',
    fw: 'Je energiereicher eine Strahlung ist, desto eher kann sie Zellen schädigen. Radiowellen und Mikrowellen wirken vor allem durch Erwärmung.',
  }),
  ce({
    key: w('dosis-folgen'),
    q: 'Ordne jeder Strahlenbelastung die mögliche Folge zu.',
    leftTitle: 'Belastung',
    rightTitle: 'Folge',
    pairs: [
      ['sehr kleine Dosis, einmalig', 'Meist kein erkennbarer Schaden, der Körper repariert Zellschäden.'],
      ['sehr hohe Dosis in kurzer Zeit', 'Strahlenkrankheit mit Übelkeit und schweren Schäden an Organen.'],
      ['über viele Jahre erhöhte Dosis', 'Das Risiko für Krebs kann steigen.'],
    ],
    why: 'Die Folgen hängen von der Dosis und der Zeit ab. Kleine Dosen können oft vom Körper ausgeglichen werden. Hohe Dosen in kurzer Zeit überfordern die Reparatur der Zellen. Dauerhaft erhöhte Dosen steigern das Spätschadensrisiko.',
    fw: 'Ein Schutz vor unnötiger Strahlung ist sinnvoll, auch wenn kleine Dosen meist ungefährlich sind.',
  }),
  ms({
    key: w('natuerliche-quellen'),
    q: 'Welche Quellen gehören zur natürlichen Strahlenbelastung?',
    right: ['Radon aus dem Boden', 'kosmische Strahlung aus dem Weltall', 'Strahlung aus Gestein und Erde'],
    wrong: ['Röntgenaufnahme beim Arzt', 'Strahlentherapie bei Krebs'],
    why: 'Radon, kosmische Strahlung und Gestein gibt es überall in der Natur. Röntgenaufnahmen und Strahlentherapie gehören zur zivilisatorischen Strahlenbelastung, die der Mensch selbst erzeugt.',
    fw: 'Die natürliche Strahlenbelastung beträgt in Deutschland im Mittel etwa 2 mSv pro Jahr und hängt vom Wohnort ab.',
  }),
)

const wirkungGroups: Record<string, string> = {
  [w('abschirmung')]: w('szenario-reichweite'),
  [w('reichweite-luft')]: w('szenario-reichweite'),
  [w('luecke-alpha-papier')]: w('szenario-reichweite'),
  [w('ionisation-begriff')]: w('szenario-ionisation'),
  [w('ionisierend-auswahl')]: w('szenario-ionisation'),
  [w('dosis-balken')]: w('szenario-dosis'),
  [w('dosis-sortieren')]: w('szenario-dosis'),
}

// ─── ph-erg-strahl-kernumwandlung-anwendungen ──────────────────────────────────

const k = K('anwendung')

const anwendung: Topic['generate'] = mixedVariants(
  pm({
    key: k('verfahren-zuordnen'),
    q: 'Strahlung und Radionuklide werden vielfältig genutzt. Ordne jedem Verfahren die passende Beschreibung zu.',
    leftTitle: 'Verfahren',
    rightTitle: 'Beschreibung',
    pairs: [
      ['PET-Untersuchung', 'Ein radioaktiv markierter Zucker macht Stoffwechsel im Körper sichtbar.'],
      ['Strahlentherapie', 'Energiereiche Strahlung zerstört gezielt Tumorzellen.'],
      ['Dickenmessung bei Folien', 'Die Schwächung der Strahlung zeigt, wie dick das Material ist.'],
      ['Prüfung von Schweißnähten', 'Gammastrahlung durchleuchtet das Metall und zeigt Risse.'],
    ],
    why: 'Bei der PET sendet das Nuklid Strahlung aus, die Detektoren außerhalb des Körpers messen. Strahlentherapie zerstört Krebszellen. Bei Dicke und Nähten nutzt man, dass Strahlung je nach Material und Dicke unterschiedlich stark abgeschwächt wird.',
    fw: 'Radioaktive Strahlung dient in Medizin und Technik als Werkzeug. Entscheidend ist, die Strahlenart und die Menge passend zu wählen.',
  }),
  mc({
    key: k('beschleuniger'),
    q: 'Wozu verwendet man Teilchenbeschleuniger in der Kernphysik?',
    right: 'Sie bringen geladene Teilchen auf sehr hohe Geschwindigkeit, damit diese Kerne treffen und umwandeln oder neue Teilchen erzeugen.',
    wrong: [
      'Sie kühlen Atomkerne bis kurz vor den absoluten Nullpunkt ab.',
      'Sie messen die Masse von Atomen mit einer Waage.',
      'Sie schirmen radioaktive Strahlung ab.',
    ],
    why: 'In Beschleunigern werden Teilchen mit elektrischen und magnetischen Feldern schneller gemacht und auf Ziele oder aufeinander gelenkt. Dabei können Kerne umgewandelt und neue Teilchen oder Elemente erzeugt werden.',
    fw: 'Bekannte Teilchenbeschleuniger stehen zum Beispiel bei CERN in der Schweiz und bei GSI in Darmstadt.',
  }),
  ms({
    key: k('kernumwandlung-aussagen'),
    q: 'Welche Aussagen über künstliche Kernumwandlungen stimmen?',
    right: [
      'Kerne werden mit Teilchen beschossen und dabei in andere Kerne umgewandelt.',
      'Neutronen eignen sich gut zum Beschuss, weil sie ungeladen sind und vom Kern nicht abgestoßen werden.',
      'Auf diese Weise wurden Elemente erzeugt, die in der Natur kaum vorkommen.',
    ],
    wrong: [
      'Dazu genügt es, ein Material stark zu erhitzen.',
      'Beim Beschuss ändert sich nur die Zahl der Elektronen.',
    ],
    why: 'Eine Kernumwandlung verändert die Protonen- oder Neutronenzahl im Kern. Dafür braucht man Teilchen, die den Kern erreichen. Neutronen sind ungeladen und kommen leichter hinein als Protonen.',
    fw: 'Künstliche Kernumwandlungen sind die Grundlage für die Herstellung vieler Radionuklide in Medizin und Forschung.',
  }),
  srt({
    key: k('pet-ablauf'),
    q: 'Bringe den Ablauf einer PET-Untersuchung in die richtige Reihenfolge (Anfang zuerst).',
    inOrder: [
      'Dem Patienten wird ein radioaktiv markierter Zucker gespritzt.',
      'Der Zucker verteilt sich und sammelt sich dort, wo der Stoffwechsel hoch ist.',
      'Die Strahlung der zerfallenden Kerne wird von Detektoren außerhalb des Körpers gemessen.',
      'Ein Computer erstellt ein Bild der Stoffwechselaktivität.',
    ],
    why: 'Zuerst muss der Tracer in den Körper gelangen. Dann sammelt er sich je nach Stoffwechsel in bestimmtem Gewebe. Erst danach können Detektoren seine Strahlung messen, und am Ende entsteht das Bild.',
    fw: 'PET steht für Positronen-Emissions-Tomographie. Der Tracer hat eine kurze Halbwertszeit, deshalb ist die Strahlenbelastung für den Patienten begrenzt.',
  }),
  ce({
    key: k('eigenschaft-anwendung'),
    q: 'Ordne jeder Eigenschaft der Strahlung eine passende Anwendung zu.',
    leftTitle: 'Eigenschaft',
    rightTitle: 'Anwendung',
    pairs: [
      ['Gammastrahlung durchdringt Metall.', 'Prüfen von Schweißnähten'],
      ['Dickes Material schwächt Strahlung stärker.', 'Dickenmessung von Papier und Folien'],
      ['Strahlung zerstört Zellen.', 'Behandlung von Tumoren'],
      ['Ein Tracer hat eine kurze Halbwertszeit.', 'geringe Strahlenbelastung bei der Diagnose'],
    ],
    why: 'Aus der Eigenschaft der Strahlung folgt die Anwendung: Durchdringung für das Durchleuchten, Schwächung für die Dickenmessung, Zellschädigung für die Therapie, kurze Halbwertszeit für schonende Diagnose.',
    fw: 'Die Eigenschaften der Strahlung entscheiden, wofür man sie nutzen kann.',
  }),
  val({
    key: k('technetium-diagnose'),
    q: 'Für eine Untersuchung wird ein Tracer mit einer Halbwertszeit von 6 Stunden gespritzt, anfangs mit 400 Einheiten Aktivität. Wie viele Einheiten sind nach 12 Stunden noch vorhanden?',
    value: 100,
    unit: 'Einheiten',
    kind: 'integer',
    why: '12 Stunden sind 2 Halbwertszeiten. 400 → 200 → 100. Es bleiben 100 Einheiten.',
    fw: 'Medizinische Tracer werden so gewählt, dass ihre Aktivität nach wenigen Stunden stark abgenommen hat.',
  }),
  val({
    key: k('beschleunigerring'),
    q: 'In einem Beschleunigerring mit 30 km Umfang laufen Teilchen mit fast Lichtgeschwindigkeit. In dieser Aufgabe rechnest du mit 300 000 km/s. Wie oft läuft ein Teilchen in einer Sekunde um den Ring?',
    value: 10000,
    unit: 'Umläufe',
    kind: 'integer',
    why: 'Anzahl der Umläufe = Strecke : Umfang = 300 000 km : 30 km = 10 000. Das Teilchen schafft 10 000 Umläufe pro Sekunde.',
    fw: 'In großen Beschleunigern kreisen Teilchenpakete viele tausend Mal pro Sekunde und werden dabei immer wieder beschleunigt.',
  }),
  mc({
    key: k('cern'),
    q: 'Am Forschungszentrum CERN werden Teilchen auf hohe Energie beschleunigt und zusammengestoßen. Was will man damit untersuchen?',
    right: 'Aus welchen Bausteinen die Materie besteht und wie sie zusammenwirken.',
    wrong: [
      'Wie schnell sich Schall in Stahl ausbreitet.',
      'Wie viel Wärme beim Kochen von Wasser verbraucht wird.',
      'Welche Farben Sterne am Nachthimmel haben.',
    ],
    why: 'Bei Zusammenstößen mit sehr hoher Energie entstehen neue Teilchen. Aus ihren Eigenschaften schließen Forschende auf die Grundbausteine der Materie und ihre Kräfte.',
    fw: 'CERN liegt bei Genf. Dort steht der Large Hadron Collider, einer der größten Teilchenbeschleuniger der Welt.',
  }),
  cloze({
    key: k('luecke-dicke'),
    q: 'Ergänze den Satz zur Dickenmessung.',
    segments: ['Je dicker die Papierbahn ist, desto ', ' Strahlung kommt beim Detektor hinter dem Papier an.'],
    accepted: [['weniger', 'schwächere', 'geringere', 'weniger starke']],
    solution: 'weniger',
    why: 'Dickeres Material schwächt die Strahlung stärker. Der Detektor misst hinter dem Papier deshalb weniger. Aus der Messung wird die Dicke bestimmt.',
    fw: 'Mit radioaktiven Strahlern lässt sich die Dicke von Papier, Folien und Blechen laufend überwachen, ohne das Material zu berühren.',
  }),
  pm({
    key: k('elementnamen'),
    q: 'Viele künstlich erzeugte Elemente tragen Namen nach Orten. Ordne jedem Element den Namensgeber zu.',
    leftTitle: 'Element',
    rightTitle: 'Namensgeber',
    pairs: [
      ['Darmstadtium', 'die Stadt Darmstadt, wo das Element erzeugt wurde'],
      ['Hassium', 'das Bundesland Hessen'],
      ['Dubnium', 'die russische Stadt Dubna mit einem Kernforschungsinstitut'],
      ['Europium', 'der Kontinent Europa'],
    ],
    why: 'Die Namen erinnern an Orte der Entdeckung oder Forschung. Darmstadtium und Hassium wurden bei der GSI in Hessen erzeugt, Dubnium am Institut in Dubna.',
    fw: 'Schwere Elemente entstehen im Labor, wenn man leichtere Kerne in Beschleunigern aufeinander schießt und sie verschmelzen.',
  }),
  mc({
    key: k('bewertung'),
    q: 'Radioaktive Stoffe helfen in der Medizin, bergen aber auch Risiken. Wie sollte man damit umgehen?',
    right: 'Nutzen und Risiko abwägen, Dosis möglichst klein halten und Strahlenschutz einhalten.',
    wrong: [
      'Radioaktive Stoffe grundsätzlich verbieten, auch in der Medizin.',
      'Auf Strahlenschutz verzichten, weil die Dosen immer ungefährlich sind.',
      'Nur die Vorteile betrachten und Risiken ignorieren.',
    ],
    why: 'Gesellschaftlich bewertet man neue Technik, indem man Nutzen und Risiko gegeneinander abwägt. Strahlenschutz und kleine Dosen verringern die Gefahr.',
    fw: 'In Deutschland regeln Gesetze und Grenzwerte den Umgang mit radioaktiven Stoffen und die Strahlenbelastung.',
  }),
  srt({
    key: k('forschung-zeitleiste'),
    q: 'Bringe die Entdeckungen der Kernphysik in die Reihenfolge ihres Zeitpunkts (frühestes zuerst).',
    inOrder: [
      'Röntgen entdeckt eine neue, durchdringende Strahlung.',
      'Becquerel beobachtet die Strahlung von Uransalzen.',
      'Rutherford wandelt erstmals künstlich einen Kern um.',
      'Hahn und Straßmann entdecken die Kernspaltung.',
    ],
    why: 'Röntgen 1895, Becquerel 1896, Rutherford 1919 und Hahn und Straßmann 1938.',
    fw: 'Die Kernphysik entwickelte sich innerhalb weniger Jahrzehnte von der Entdeckung der Strahlung zur gezielten Umwandlung von Kernen.',
  }),
  pm({
    key: k('beschusssteilchen'),
    q: 'Zum Beschuss von Kernen werden verschiedene Teilchen genutzt. Ordne jedem Teilchen die passende Eigenschaft zu.',
    leftTitle: 'Teilchen',
    rightTitle: 'Eigenschaft',
    pairs: [
      ['Neutron', 'ungeladen, wird vom Kern nicht abgestoßen'],
      ['Proton', 'positiv geladen, muss stark beschleunigt werden'],
      ['Alphateilchen', 'Heliumkern, zweifach positiv geladen'],
    ],
    why: 'Der Kern ist positiv geladen und stößt positive Teilchen ab. Protonen und Alphateilchen brauchen deshalb viel Energie, Neutronen nicht.',
    fw: 'Die Ladung der Beschussteilchen entscheidet, wie stark man sie beschleunigen muss.',
  }),
  ms({
    key: k('technik-beispiele'),
    q: 'Welche Beispiele zeigen eine technische Nutzung radioaktiver Strahlung?',
    right: [
      'Ionisationsrauchmelder mit einem schwachen Alphastrahler',
      'Dickenmessung von Folien mit Betastrahlung',
      'Füllstandsmessung in Behältern mit Gammastrahlung',
    ],
    wrong: ['Wecker mit Leuchtziffern aus Batterien', 'Laserpointer'],
    why: 'In Rauchmeldern ionisiert Alphastrahlung die Luft. Rauch verändert den Strom und löst Alarm aus. Dicke und Füllstand lassen sich messen, weil Material Strahlung unterschiedlich stark abschwächt.',
    fw: 'Die Strahler in technischen Geräten sind in der Regel gekapselt und schwach, damit man sicher mit ihnen umgehen kann.',
  }),
  val({
    key: k('therapie-gesamtdosis'),
    q: 'Eine Strahlentherapie wird in Sitzungen aufgeteilt. In dieser Aufgabe erhält der Patient 2 Gray pro Sitzung, an 5 Tagen pro Woche, 6 Wochen lang. Wie groß ist die Gesamtdosis?',
    value: 60,
    unit: 'Gy',
    kind: 'integer',
    why: 'Sitzungen: 5 · 6 = 30. Gesamtdosis: 30 · 2 Gy = 60 Gy. Die Aufteilung schont das gesunde Gewebe, weil es sich zwischen den Sitzungen erholen kann.',
    fw: 'Bei der Strahlentherapie wird die Dosis auf viele Sitzungen verteilt und genau auf den Tumor gerichtet. Das gesunde Gewebe soll geschont werden.',
  }),
  pm({
    key: k('forschungsorte'),
    q: 'Teilchenbeschleuniger stehen an bekannten Forschungsorten. Ordne jedem Institut seinen Standort zu.',
    leftTitle: 'Forschungsinstitut',
    rightTitle: 'Standort',
    pairs: [
      ['CERN', 'bei Genf in der Schweiz'],
      ['GSI (Helmholtzzentrum)', 'Darmstadt'],
      ['DESY', 'Hamburg'],
    ],
    why: 'CERN liegt an der Grenze von Schweiz und Frankreich bei Genf. Die GSI in Darmstadt erzeugte mehrere neue schwere Elemente. DESY in Hamburg betreibt Teilchenbeschleuniger für die Forschung.',
    fw: 'Große Beschleuniger werden von vielen Ländern gemeinsam betrieben, weil sie sehr teuer sind.',
  }),
)

const anwendungGroups: Record<string, string> = {
  [k('beschleuniger')]: k('szenario-beschleuniger'),
  [k('cern')]: k('szenario-beschleuniger'),
}

export const STRAHL_ZERFALL: Topic['generate'] = withScenarioGroups(zerfallGroups, zerfall)
export const STRAHL_WIRKUNG: Topic['generate'] = withScenarioGroups(wirkungGroups, wirkung)
export const STRAHL_ANWENDUNG: Topic['generate'] = withScenarioGroups(anwendungGroups, anwendung)
