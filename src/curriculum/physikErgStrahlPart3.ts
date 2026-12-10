/**
 * Physik-Ergaenzungspool, Gruppe Strahlung, Teil 3:
 *   - ph-erg-strahl-natuerliche-radioaktivitaet   (Niveau hs, mitnutzbar fuer rs; B-Thema)
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:strahl:natuerliche-radioaktivitaet:<fakt>`.
 * Dosiswerte (mSv pro Jahr) sind gerundete Naeherungen und stehen als "in dieser Aufgabe gegeben" im Text.
 * Zaehlrohr-Messwerte sind Beispielwerte der Aufgabe.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, bar, cloze, mc, ms, pm, srt, val, withScenarioGroups } from './physikErgStrahlKit'

const n = K('natuerliche-radioaktivitaet')

const natuerlich: Topic['generate'] = mixedVariants(
  // ─── Rechnen (6) ──────────────────────────────────────────────────────────
  val({
    key: n('summe-jahresdosis'),
    q: 'Die natürliche Strahlenbelastung eines Menschen in einem Jahr setzt sich zusammen (Werte in dieser Aufgabe gegeben): Radon 1,1 mSv, Gestein und Boden 0,4 mSv, kosmische Strahlung 0,3 mSv, Nahrung und Getränke 0,3 mSv. Wie groß ist die Dosis insgesamt?',
    value: 2.1,
    unit: 'mSv',
    kind: 'decimal',
    why: 'Alle Beiträge werden addiert: 1,1 + 0,4 + 0,3 + 0,3 = 2,1 mSv pro Jahr.',
    fw: 'Die natürliche Strahlenbelastung hat mehrere Quellen. In Deutschland liegt sie im Mittel bei etwa 2 mSv pro Jahr.',
  }),
  val({
    key: n('zehn-jahre'),
    q: 'In dieser Aufgabe beträgt die natürliche Strahlendosis einer Person 2,1 mSv pro Jahr. Wie groß ist sie in 10 Jahren?',
    value: 21,
    unit: 'mSv',
    kind: 'integer',
    why: '10 · 2,1 mSv = 21 mSv. Die Dosis wächst mit der Zeit, in der man der Strahlung ausgesetzt ist.',
    fw: 'Die Gesamtdosis ergibt sich aus Dosisleistung mal Zeit. Mehr Zeit im Strahlungsfeld bedeutet mehr Dosis.',
  }),
  val({
    key: n('zaehlrate'),
    q: 'Ein Zählrohr registriert in 60 Sekunden 120 Impulse. Wie viele Impulse pro Sekunde sind das?',
    value: 2,
    unit: 'Impulse pro Sekunde',
    kind: 'integer',
    why: 'Die Zählrate ist die Zahl der Impulse geteilt durch die Messzeit: 120 : 60 = 2 Impulse pro Sekunde.',
    fw: 'Das Zählrohr wandelt jedes einfallende Strahlungsteilchen in einen kurzen elektrischen Impuls um. Ein Zähler registriert diese Impulse.',
  }),
  val({
    key: n('nullrate'),
    q: 'Ohne Strahler in der Nähe misst ein Zählrohr 5 Minuten lang und zählt dabei 150 Impulse. Wie groß ist die Nullrate in Impulsen pro Minute?',
    value: 30,
    unit: 'Impulse pro Minute',
    kind: 'integer',
    why: '150 Impulse : 5 Minuten = 30 Impulse pro Minute. Das ist die Nullrate, die von der natürlichen Umgebungsstrahlung kommt.',
    fw: 'Auch ohne Strahler zeigt ein Zählrohr Impulse an. Sie stammen von der natürlichen Strahlung der Umgebung (Nullrate).',
  }),
  val({
    key: n('netto-zaehlrate'),
    q: 'Ein Zählrohr misst mit einer Gesteinsprobe 210 Impulse pro Minute. Die Nullrate beträgt 30 Impulse pro Minute. Wie viele Impulse pro Minute kommen von der Probe selbst?',
    value: 180,
    unit: 'Impulse pro Minute',
    kind: 'integer',
    why: 'Die Nullrate muss abgezogen werden: 210 − 30 = 180 Impulse pro Minute.',
    fw: 'Wer eine Probe untersucht, zieht die Nullrate von der gemessenen Zählrate ab. Dann bleibt nur der Anteil der Probe übrig.',
  }),
  val({
    key: n('dosis-aufenthalt'),
    q: 'In einem Raum beträgt die Dosisleistung 4 µSv pro Stunde (in dieser Aufgabe gegeben). Wie groß ist die Dosis nach 3 Stunden Aufenthalt?',
    value: 12,
    unit: 'µSv',
    kind: 'integer',
    why: '3 h · 4 µSv pro Stunde = 12 µSv. Kürzerer Aufenthalt bedeutet kleinere Dosis.',
    fw: 'Schutz durch Zeit: Je kürzer man sich im Strahlungsfeld aufhält, desto kleiner ist die aufgenommene Dosis.',
  }),

  // ─── Auswahl (5) ──────────────────────────────────────────────────────────
  mc({
    key: n('radon-quelle'),
    q: 'Welche natürliche Quelle trägt in Deutschland im Mittel am meisten zur Strahlenbelastung bei?',
    right: 'Radon, ein radioaktives Gas aus dem Boden',
    wrong: ['Das Handy', 'Der Fernseher', 'Das Kernkraftwerk in der Nähe'],
    why: 'Radon entsteht im Boden aus Zerfallsreihen von Uran und Radium. Das Gas gelangt in Häuser und wird eingeatmet. Es macht etwa die Hälfte der natürlichen Dosis aus.',
    fw: 'Radon ist ein radioaktives Edelgas. Es ist farblos und geruchlos und lässt sich nur mit Messgeräten feststellen.',
  }),
  mc({
    key: n('radon-keller'),
    q: 'Warum soll man Kellerräume in Gegenden mit viel Radon regelmäßig lüften?',
    right: 'Radon steigt aus dem Boden auf und sammelt sich in Räumen. Frische Luft verdünnt es.',
    wrong: [
      'Lüften macht Radon ungefährlich, weil es dann verschwindet.',
      'Radon entsteht nur, wenn das Fenster zu ist.',
      'Frische Luft schirmt Radon wie eine Bleiwand ab.',
    ],
    why: 'Radon dringt durch Boden und Mauerwerk ins Haus. Beim Lüften wird die radonhaltige Luft durch frische Luft ersetzt, die Konzentration sinkt.',
    fw: 'Radon sammelt sich besonders in tiefen Räumen an, weil es aus dem Boden kommt. Lüften senkt die Belastung.',
  }),
  mc({
    key: n('null-rate-bedeutung'),
    q: 'Ein Zählrohr zeigt auch dann Impulse an, wenn kein Strahler in der Nähe ist. Woran liegt das?',
    right: 'Es registriert die natürliche Strahlung der Umgebung (Nullrate).',
    wrong: ['Das Zählrohr ist kaputt.', 'Es misst die Wärme des Raumes.', 'Der Zähler erfindet zufällige Werte.'],
    why: 'In der Umgebung gibt es immer natürliche Strahlung aus Gestein, Luft und dem Weltraum. Das Zählrohr registriert sie. Die Zahl der Impulse ohne Strahler heißt Nullrate.',
    fw: 'Die Nullrate muss man bei jeder Messung mit einer Probe berücksichtigen.',
  }),
  ms({
    key: n('natuerliche-quellen'),
    q: 'Welche der folgenden Dinge sind natürliche Strahlenquellen?',
    right: [
      'Radon in der Luft',
      'Kosmische Strahlung aus dem Weltall',
      'Kalium-40 in Nahrungsmitteln',
      'Radioaktive Stoffe im Gestein',
    ],
    wrong: ['Röntgengerät beim Zahnarzt', 'Mobilfunkmast'],
    why: 'Radon, Höhenstrahlung, Kalium-40 in Lebensmitteln und Stoffe im Gestein sind natürlich. Röntgengeräte sind künstliche Quellen. Ein Mobilfunkmast sendet keine ionisierende Strahlung.',
    fw: 'Natürliche Strahlung gab es schon immer. Jeder Mensch nimmt sie ständig auf.',
  }),
  ms({
    key: n('halbwertszeit-aussagen'),
    q: 'Welche Aussagen über die Halbwertszeit eines radioaktiven Stoffes stimmen?',
    right: [
      'Nach einer Halbwertszeit ist die Hälfte der Kerne zerfallen.',
      'Nach zwei Halbwertszeiten ist noch ein Viertel übrig.',
      'Die Halbwertszeit hängt nicht davon ab, wie viel von dem Stoff vorhanden ist.',
    ],
    wrong: [
      'Nach zwei Halbwertszeiten ist alles zerfallen.',
      'Durch Erhitzen kann man die Halbwertszeit verkürzen.',
    ],
    why: 'Bei jeder Halbwertszeit halbiert sich die Zahl der unzerfallenen Kerne: erst die Hälfte, dann ein Viertel, dann ein Achtel. Sie ist eine Eigenschaft des Stoffes und lässt sich nicht beeinflussen.',
    fw: 'Die Halbwertszeit ist für jeden radioaktiven Stoff typisch. Sie reicht von Bruchteilen einer Sekunde bis zu Milliarden Jahren.',
  }),

  // ─── Zuordnen (3) ─────────────────────────────────────────────────────────
  pm({
    key: n('quellen-beispiele'),
    q: 'Ordne jeder natürlichen Strahlenquelle das passende Beispiel zu.',
    leftTitle: 'Quelle',
    rightTitle: 'Beispiel',
    pairs: [
      ['Kosmische Strahlung', 'stärker auf einem hohen Berg und im Flugzeug'],
      ['Terrestrische Strahlung', 'radioaktive Stoffe im Granitgestein'],
      ['Strahlung aus der Nahrung', 'Kalium-40 in Nüssen und Bananen'],
      ['Radon', 'Gas, das aus dem Boden in den Keller strömt'],
    ],
    why: 'Kosmische Strahlung kommt aus dem Weltraum und wird in der Höhe weniger abgeschirmt. Terrestrische Strahlung kommt aus Gestein und Boden. Kalium-40 steckt in vielen Lebensmitteln. Radon ist ein Gas aus dem Boden.',
    fw: 'Alle vier Quellen zusammen ergeben die natürliche Strahlenbelastung von etwa 2 mSv pro Jahr.',
  }),
  pm({
    key: n('abschirmung'),
    q: 'Welcher Stoff schirmt welche Strahlung weitgehend ab? Ordne zu.',
    leftTitle: 'Strahlung',
    rightTitle: 'Abschirmung',
    pairs: [
      ['Alphastrahlung', 'ein Blatt Papier'],
      ['Betastrahlung', 'ein Aluminiumblech'],
      ['Gammastrahlung', 'eine dicke Bleiwand'],
    ],
    why: 'Alphateilchen sind groß und werden schon von Papier gestoppt. Betateilchen durchdringen Papier, aber Aluminiumblech hält sie auf. Gammastrahlung wird nur durch dicke Blei- oder Betonwände stark geschwächt.',
    fw: 'Je größer die Durchdringungsfähigkeit, desto dicker oder dichter muss die Abschirmung sein.',
  }),
  pm({
    key: n('messgeraete'),
    q: 'Ordne jedem Messgerät seine Aufgabe zu.',
    leftTitle: 'Gerät',
    rightTitle: 'Aufgabe',
    pairs: [
      ['Geiger-Müller-Zählrohr', 'zählt einfallende Strahlungsteilchen als Impulse'],
      ['Nebelkammer', 'macht die Bahnen von Teilchen als Nebelspur sichtbar'],
      ['Dosimeter', 'zeigt die aufgenommene Strahlendosis einer Person an'],
    ],
    why: 'Das Zählrohr gibt für jedes Teilchen einen Impuls. In der Nebelkammer bilden sich kleine Tröpfchen entlang der Teilchenbahn. Ein Dosimeter wird am Körper getragen und zeigt die Dosis an.',
    fw: 'Menschen können Strahlung nicht sehen, hören oder fühlen. Deshalb braucht man Messgeräte.',
  }),

  // ─── Sortieren (3) ────────────────────────────────────────────────────────
  srt({
    key: n('durchdringung'),
    q: 'Bringe die Strahlungsarten in die Reihenfolge ihrer Durchdringungsfähigkeit, von der schwächsten zur stärksten.',
    inOrder: ['Alphastrahlung', 'Betastrahlung', 'Gammastrahlung'],
    why: 'Alphastrahlung stoppt schon Papier, Betastrahlung stoppt ein dünnes Blech, Gammastrahlung durchdringt Stoffe am besten.',
    fw: 'Merke: Alphateilchen haben die kleinste Reichweite, Gammastrahlung die größte.',
  }),
  srt({
    key: n('dosisvergleich'),
    q: 'Bringe die Strahlendosen vom kleinsten zum größten Wert. Alle Angaben sind in dieser Aufgabe gegeben: Flug Frankfurt–New York 0,04 mSv, natürliche Strahlung in einem Jahr 2,1 mSv, Röntgenaufnahme des Brustkorbs 0,1 mSv, Zahnröntgen 0,01 mSv.',
    inOrder: ['Zahnröntgen (0,01 mSv)', 'Flug Frankfurt–New York (0,04 mSv)', 'Röntgen Brustkorb (0,1 mSv)', 'natürliche Strahlung in einem Jahr (2,1 mSv)'],
    why: 'Sortiert nach den Zahlen: 0,01 < 0,04 < 0,1 < 2,1. Die natürliche Strahlung in einem ganzen Jahr ist größer als die einzelne Untersuchung oder der Flug.',
    fw: 'Zum Vergleich von Dosiswerten hilft es, alle Werte in derselben Einheit (hier mSv) zu betrachten.',
  }),
  srt({
    key: n('messablauf'),
    q: 'Du willst untersuchen, wie stark eine Gesteinsprobe strahlt. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    inOrder: [
      'Zählrohr aufbauen und ohne Probe messen (Nullrate)',
      'Probe in die Nähe des Zählrohrs legen',
      'Impulse in der gleichen Zeit zählen',
      'Nullrate von der gemessenen Zählrate abziehen',
    ],
    why: 'Zuerst braucht man den Vergleichswert ohne Probe. Dann misst man mit Probe über die gleiche Zeit und zieht zum Schluss die Nullrate ab.',
    fw: 'Messungen sind nur vergleichbar, wenn die Messzeit gleich lang ist.',
  }),

  // ─── Lückentext (2) ───────────────────────────────────────────────────────
  cloze({
    key: n('luecke-radon'),
    q: 'Ergänze die Sätze über Radon.',
    segments: ['Radon ist ein ', ' Gas. Es steigt aus dem ', ' auf und kann sich in Kellern sammeln.'],
    accepted: [['radioaktives', 'radioaktiv'], ['Boden', 'Erdboden', 'Untergrund']],
    solution: 'radioaktives; Boden',
    why: 'Radon entsteht beim Zerfall von Uran und Radium im Boden. Es ist ein radioaktives Edelgas und kann sich in tiefen Räumen sammeln.',
    fw: 'Lüften verringert die Radonkonzentration in Räumen.',
  }),
  cloze({
    key: n('luecke-schutz'),
    q: 'Drei Regeln helfen beim Schutz vor Strahlung. Ergänze.',
    segments: ['Man hält ', ' zur Quelle, bleibt nur ', ' in der Nähe und nutzt eine geeignete ', '.'],
    accepted: [['Abstand'], ['kurz', 'kurze Zeit'], ['Abschirmung']],
    solution: 'Abstand; kurz; Abschirmung',
    why: 'Mit Abstand, kurzer Aufenthaltszeit und Abschirmung wird die aufgenommene Dosis kleiner.',
    fw: 'Die drei Schutzregeln lauten: Abstand halten, Zeit begrenzen und abschirmen.',
  }),

  // ─── Diagramm (1) ─────────────────────────────────────────────────────────
  bar({
    key: n('anteile-balken'),
    q: 'Stelle die Anteile der natürlichen Strahlenquellen an der Jahresdosis als Balkendiagramm dar.',
    categories: ['Radon', 'Gestein', 'Weltraum', 'Nahrung'],
    data: [50, 20, 15, 15],
    yMax: 50,
    step: 5,
    yLabel: 'Anteil in %',
    visual: 'Quelle | Anteil an der Jahresdosis (in dieser Aufgabe gegeben)\nRadon | 50 %\nGestein und Boden | 20 %\nWeltraum (kosmisch) | 15 %\nNahrung (Kalium-40) | 15 %',
    solution: 'Radon 50 %, Gestein 20 %, Weltraum 15 %, Nahrung 15 %',
    why: 'Die Höhen der Balken entsprechen den Prozentwerten der Tabelle. Zusammen ergeben sie 100 %. Radon liefert den größten Anteil.',
    fw: 'Ein Balkendiagramm macht Größenunterschiede auf einen Blick sichtbar.',
  }),
)

const natuerlichGroups: Record<string, string> = {
  [n('radon-quelle')]: n('szenario-radon'),
  [n('luecke-radon')]: n('szenario-radon'),
  [n('summe-jahresdosis')]: n('szenario-jahresdosis'),
  [n('zehn-jahre')]: n('szenario-jahresdosis'),
  [n('anteile-balken')]: n('szenario-jahresdosis'),
  [n('nullrate')]: n('szenario-nullrate'),
  [n('netto-zaehlrate')]: n('szenario-nullrate'),
}

export const STRAHL_NATUERLICH: Topic['generate'] = withScenarioGroups(natuerlichGroups, natuerlich)
