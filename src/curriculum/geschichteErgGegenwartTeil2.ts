/** Gruppe `gegenwart`, Teil 2: Geschichte als Konstrukt und Qualifikationsphase (Altes Reich, Gründerkrise, USA). */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { bars, cause, classify, ergTopic, example, match, mc, multi, quote, scheme, sort, source, timeline, write } from './geschichteErgGegenwartHelpers'

// ---------------------------------------------------------------------------
// Geschichte als Konstrukt (Realschule Klasse 10)
// ---------------------------------------------------------------------------
const KONSTRUKT = ergTopic('konstrukt', [
  [
    'begriffe',
    'Geschichtsbewusstsein',
    'Was geschehen ist, ist vorbei. Heute erfahren wir davon nur durch Spuren und durch Erzählungen, die Menschen daraus bilden.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Vergangenheit', 'Alles, was wirklich geschehen ist'],
        ['Geschichte', 'Bild vom Geschehenen, das Menschen aus Spuren zusammensetzen'],
        ['Quelle', 'Überlieferung aus der untersuchten Zeit'],
        ['Darstellung', 'Buch, Film oder Vortrag, später über eine Zeit gemacht'],
      ],
      'Eine Vorhersage darüber, was morgen passieren wird',
      'Die Vergangenheit lässt sich nicht zurückholen. Geschichte entsteht durch Auswahl und Deutung von Spuren.',
    ),
  ],
  [
    'auswahl',
    'Überlieferung (Geschichte)',
    'Von früheren Zeiten ist nur ein Teil erhalten. Manches wurde zerstört, manches nie aufgeschrieben.',
    mc(
      'Warum weiß man über das Leben mächtiger Menschen oft mehr als über das von armen Menschen?',
      'Mächtige hinterließen häufiger Schriftstücke und Bauwerke',
      [
        'Arme Menschen erlebten damals kaum etwas Wichtiges',
        'Die Forschung interessiert sich bis heute nicht für Arme',
        'Arme Menschen wollten, dass alle Spuren vernichtet werden',
      ],
      'Die Überlieferung ist ungleich. Forschende suchen deshalb auch nach anderen Spuren, etwa Gerichtsakten oder Funden.',
    ),
  ],
  [
    'quellenarten',
    'Quelle (Geschichtswissenschaft)',
    'Man unterscheidet Spuren, die ohne Absicht zur Unterrichtung der Nachwelt entstanden, von Zeugnissen, die etwas berichten sollen. Diese Unterscheidung hilft bei der Quellenkritik.',
    classify(
      'Überrest oder Tradition? Ordne zu.',
      ['Überrest', 'Tradition (will berichten)'],
      [
        ['Ein zerbrochener Krug im Boden', 0],
        ['Lebenserinnerungen, für die Enkel geschrieben', 1],
        ['Eine Einkaufsliste auf einem Zettel', 0],
        ['Eine Chronik einer Stadt', 1],
        ['Ein Werkzeug aus einer Werkstatt', 0],
        ['Ein Denkmal mit Inschrift zum Ruhm eines Herrschers', 1],
      ],
      'Überreste entstanden nebenbei, Traditionsquellen wollen etwas mitteilen und deshalb auch wirken.',
    ),
  ],
  [
    'mauer',
    'Berliner Mauer',
    'Am 13. August 1961 begann die DDR, die Grenze nach West-Berlin abzuriegeln. Die SED-Führung sprach von einem „antifaschistischen Schutzwall“.',
    quote(
      'Was verrät die Bezeichnung der SED über ihre Absicht?',
      '„antifaschistischer Schutzwall“',
      'offizielle Bezeichnung in der DDR für die Berliner Mauer',
      'Die Grenze sollte als Schutz vor Feinden erscheinen',
      [
        'Die Grenze sollte Reisen in den Westen erleichtern',
        'Die Grenze sollte als eine neue Straße beschrieben werden',
        'Die Grenze sollte als gemeinsames Werk beider Staaten gelten',
      ],
      'Der Name stellte die Grenze als Abwehr dar. Tatsächlich sollte sie die Fluchtbewegung in den Westen stoppen.',
    ),
    'mauer',
  ],
  [
    'begriffe-perspektive',
    'Zwangsvereinigung von SPD und KPD zur SED',
    'Im April 1946 schlossen sich in der sowjetischen Besatzungszone SPD und KPD zur SED zusammen. Ob und wie weit das erzwungen war, wird mit verschiedenen Wörtern beschrieben.',
    mc(
      'Was zeigt der Streit um die Wörter „Vereinigung“ und „Zwangsvereinigung“ im Jahr 1946?',
      'Wortwahl enthält bereits eine Deutung des Geschehens',
      [
        'Ein anderes Wort ändert, was 1946 wirklich geschah',
        'Beide Wörter meinen verschiedene Ereignisse im Jahr 1946',
        'Historiker dürfen solche Wörter nicht verwenden',
      ],
      'Die SED sprach von einem freiwilligen Zusammenschluss. Viele Historiker betonen den Druck der Besatzungsmacht, andere weisen auch auf Zustimmung in Teilen der SPD hin.',
    ),
    'zwang',
  ],
  [
    'wortpaare',
    'Berliner Mauer',
    'Gleiche Vorgänge können unterschiedlich benannt werden. Wörter lenken, was Lesende denken und fühlen.',
    match(
      'Ordne jeder Bezeichnung die Sicht zu, aus der sie stammt.',
      [
        ['„Antifaschistischer Schutzwall“', 'Rechtfertigung der SED-Führung'],
        ['„Schandmauer“', 'Scharfe Kritik im Westen'],
        ['„Freiwilliger Zusammenschluss“', 'Offizielle SED-Darstellung von 1946'],
        ['„Zwangsvereinigung“', 'Betonung des Drucks auf die SPD'],
      ],
      'Neutrale Angabe aus einem Fahrplan',
      'Wer Quellen liest, sollte solche Wörter erkennen und prüfen.',
    ),
    ['mauer', 'zwang'],
  ],
  [
    'fakten-deutung',
    'Tatsache',
    'In Darstellungen stehen belegbare Angaben und Deutungen nebeneinander. Wer beides trennt, kann besser urteilen.',
    source({
      mode: 'text',
      question: 'Markiere, was hier belegbare Angabe und was Deutung ist.',
      source: example('Abschnitt eines erfundenen Geschichtsbuchs', 2023),
      categories: ['belegbare Angabe', 'Deutung'],
      segments: [
        { text: 'Die Mauer wurde im August 1961 errichtet.', category: 'belegbare Angabe' },
        { text: 'Damit zeigte das System seine wahre Schwäche.', category: 'Deutung' },
        { text: 'Die Kapitelüberschrift steht oben auf der Seite.' },
        { text: 'Die Grenze nach West-Berlin wurde danach mit Posten bewacht.', category: 'belegbare Angabe' },
        { text: 'Für die Menschen war es die dunkelste Zeit des Jahrhunderts.', category: 'Deutung' },
      ],
      solution: 'Angaben: Bau 1961, bewachte Grenze. Deutungen: Schwäche des Systems, dunkelste Zeit.',
      explanation: 'Belegbare Angaben kann man prüfen. Deutungen sind Bewertungen und brauchen Begründungen.',
    }),
  ],
  [
    'perspektiven',
    'Perspektive (Geschichtswissenschaft)',
    'Menschen erleben dasselbe Ereignis verschieden. Alter, Wohnort, Überzeugung und Folgen für das eigene Leben spielen eine Rolle.',
    multi(
      'Welche Gründe erklären, warum zwei Zeitzeugen dasselbe Ereignis verschieden schildern?',
      ['Sie standen an verschiedenen Orten', 'Die Folgen trafen sie unterschiedlich', 'Erinnerung verändert sich mit den Jahren'],
      ['Ein Ereignis passiert für jeden in einem anderen Jahr', 'Quellen dürfen von Menschen nicht genutzt werden', 'Was zuerst gesagt wird, ist automatisch richtig'],
      'Unterschiede sind normal. Sie sind ein Grund zum Vergleichen, nicht zum Verwerfen aller Berichte.',
    ),
  ],
  [
    'grenzen',
    'Geschichtswissenschaft',
    'Manche Fragen lassen sich nicht sicher beantworten. Dann nennt gute Forschung, was bekannt ist, und was offen bleibt.',
    mc(
      'Was sollte eine Forscherin tun, wenn die Quellen eine Frage nicht sicher beantworten?',
      'Offen sagen, was belegt ist und was Vermutung bleibt',
      [
        'Die Lücke mit einer erfundenen Antwort schließen',
        'Die Frage verschweigen und als gelöst darstellen',
        'Nur die Quelle nehmen, die am schönsten klingt',
      ],
      'Das Eingeständnis von Grenzen ist Teil wissenschaftlicher Arbeit und kein Fehler.',
    ),
  ],
  [
    'rekonstruktion',
    'Historische Methode',
    'Bei der Arbeit an einer historischen Frage folgt ein Schritt auf den anderen. Am Ende steht eine begründete Erzählung.',
    sort(
      'Ordne die Arbeitsschritte sinnvoll.',
      [
        'Eine Frage an die Vergangenheit stellen',
        'Quellen suchen und sammeln',
        'Quellen kritisch prüfen',
        'Befunde deuten und vergleichen',
        'Eine begründete Darstellung schreiben',
      ],
      'Ohne Frage sammelt man wahllos, ohne Prüfung baut man auf unsicherem Boden.',
    ),
  ],
  [
    'neue-erkenntnis',
    'Historische Methode',
    'Geschichtsbilder können sich ändern. Neue Quellen oder Methoden führen zu neuen Antworten.',
    cause(
      'Verbinde jeden Anlass mit seiner Folge für das Geschichtsbild.',
      [
        ['Ein Archiv wird geöffnet', 'Forschende können bisher geheime Akten auswerten'],
        ['Archäologen machen neue Funde', 'Bisherige Annahmen müssen geprüft werden'],
        ['Neue Fragen nach dem Alltag entstehen', 'Frauen und Arbeiter rücken stärker ins Blickfeld'],
        ['Ein Dokument erweist sich als Fälschung', 'Darauf gestützte Aussagen verlieren ihre Grundlage'],
      ],
      'Geschichte ist nie endgültig abgeschlossen, bleibt aber an Belege gebunden.',
    ),
  ],
  [
    'willkuer',
    'Geschichtswissenschaft',
    'Dass Geschichte gestaltet ist, heißt nicht, dass jede Erzählung gleich gut ist. Es gibt Regeln für die Prüfung.',
    classify(
      'Wissenschaftlich gestützt oder bloße Behauptung? Ordne zu.',
      ['Wissenschaftlich gestützt', 'Bloße Behauptung'],
      [
        ['Die Autorin nennt Quellen mit Fundstelle', 0],
        ['„Jeder weiß doch, dass es so war.“', 1],
        ['Gegenargumente werden geprüft', 0],
        ['Ein Video wiederholt den Satz immer lauter', 1],
        ['Offene Fragen werden benannt', 0],
        ['Belege werden als „geheim“ bezeichnet und nie gezeigt', 1],
      ],
      'Nachprüfbarkeit macht den Unterschied. Deutungen dürfen verschieden sein, müssen aber zu den Belegen passen.',
    ),
  ],
  [
    'zweck',
    'Geschichtspolitik',
    'Erzählungen über die Vergangenheit verfolgen oft Ziele: erklären, erinnern, rechtfertigen oder Zusammenhalt stiften. Wer sie liest, sollte nach dem Ziel fragen.',
    classify(
      'Wozu wird Geschichte hier eher benutzt? Ordne zu.',
      ['Aufklären', 'Werben oder rechtfertigen'],
      [
        ['Eine Ausstellung zeigt Akten und lässt selbst urteilen', 0],
        ['Ein Plakat zeigt nur die Siege eines Herrschers', 1],
        ['Ein Buch nennt Widersprüche zwischen Quellen', 0],
        ['Eine Rede stellt die eigene Partei als Befreierin dar', 1],
        ['Ein Film erklärt am Ende, was erfunden wurde', 0],
        ['Ein Text verschweigt alle Verluste eines Feldzugs', 1],
      ],
      'Entscheidend ist, ob Gegenstimmen Platz haben und Belege offenliegen.',
    ),
  ],
  [
    'etappen',
    'Deutsche Teilung',
    'Zwischen dem Kriegsende und der Einheit liegen Ereignisse, deren Benennung bis heute umstritten sein kann. Die Daten selbst sind gut belegt und lassen sich nachprüfen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der deutschen Teilung auf den Zeitstrahl.',
      axis: { min: 1940, max: 2000, tickStep: 10 },
      events: [
        { label: 'SPD und KPD werden zur SED', year: 1946, tolerance: 3 },
        { label: 'Bau der Berliner Mauer', year: 1961, tolerance: 3 },
        { label: 'Öffnung der Mauer', year: 1989, tolerance: 0 },
        { label: 'Deutsche Einheit', year: 1990, tolerance: 0 },
      ],
      solution: '1946, 1961, 1989, 1990',
      explanation: 'Die Reihenfolge der Ereignisse ist belegt. Wie man sie bewertet, hängt von der Perspektive ab.',
    }),
  ],
  [
    'konstrukt-wort',
    'Konstruktivismus',
    'Forschende setzen aus Spuren ein Bild zusammen. Dieses Bild ist von Menschen gemacht.',
    write(
      'Ergänze den Fachbegriff: Weil Menschen die Vergangenheit aus Spuren zusammensetzen, nennt man Geschichte ein ___ der Vergangenheit.',
      ['Konstrukt', 'Konstruktion'],
      'Geschichte ist ein Konstrukt: gestaltet aus Quellen, Fragen und Deutungen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Das Alte Reich um 1800 (Qualifikationsphase)
// ---------------------------------------------------------------------------
const ALTES_REICH = ergTopic('altes-reich-1800', [
  [
    'schema',
    'Heiliges Römisches Reich',
    'Um 1800 bestand das Heilige Römische Reich aus vielen weitgehend selbstständigen Gebieten. An der Spitze stand ein gewählter Kaiser, daneben gab es gemeinsame Organe.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Verfassung des Alten Reiches',
        year: 'um 1800',
        boxes: [
          { id: 'kaiser', label: 'Kaiser', row: 0, col: 1 },
          { id: 'kurfuersten', label: 'Kurfürsten', row: 1, col: 0 },
          { id: 'reichstag', label: 'Reichstag', row: 1, col: 2 },
          { id: 'staende', label: 'Reichsstände', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'kurfuersten', to: 'kaiser', kind: 'waehlt' },
          { from: 'staende', to: 'reichstag', kind: 'bildet' },
        ],
      },
      question: 'Setze die Organe des Alten Reiches in das vereinfachte Schema ein.',
      solution: 'Die Kurfürsten wählen den Kaiser; die Reichsstände bilden den Reichstag.',
      explanation: 'Der Kaiser wurde von den Kurfürsten gewählt. Im Reichstag saßen die Reichsstände, auch die Kurfürsten. Ein Reichsschluss kam erst zustande, wenn der Kaiser dem Gutachten des Reichstags zustimmte.',
    }),
  ],
  [
    'organe',
    'Reichskammergericht',
    'Neben Kaiser und Reichstag gab es oberste Gerichte und regionale Zusammenschlüsse. Ihre Zuständigkeiten überschnitten sich teilweise.',
    match(
      'Ordne jeder Einrichtung des Alten Reiches ihren Sitz oder ihre Aufgabe zu.',
      [
        ['Immerwährender Reichstag', 'Gesandtenkongress in Regensburg'],
        ['Reichskammergericht', 'Oberstes Gericht in Wetzlar'],
        ['Reichshofrat', 'Kaiserliches Gericht in Wien'],
        ['Reichskreise', 'Regionale Gliederung für Ordnung und Verteidigung'],
      ],
      'Vom Volk gewähltes Parlament in Frankfurt am Main',
      'Das Reich war kein Nationalstaat. Seine Institutionen regelten Streit und Zusammenarbeit zwischen den Ständen.',
    ),
  ],
  [
    'flicken',
    'Heiliges Römisches Reich',
    'Die Landkarte des Reiches zeigte große Staaten wie Preußen und Bayern neben winzigen Herrschaften, geistlichen Gebieten und Städten. Jede dieser Herrschaften hatte eigene Rechte und Pflichten im Reich.',
    classify(
      'Zu welcher Gruppe gehörte die Herrschaft um 1800? Ordne zu.',
      ['Geistliches Territorium', 'Weltliches Territorium', 'Reichsstadt'],
      [
        ['Erzstift Köln', 0],
        ['Herzogtum Württemberg', 1],
        ['Nürnberg', 2],
        ['Fürstbistum Würzburg', 0],
        ['Landgrafschaft Hessen-Kassel', 1],
        ['Lübeck', 2],
      ],
      'Geistliche Fürsten regierten zugleich als Landesherren. Reichsstädte unterstanden unmittelbar Kaiser und Reich.',
    ),
  ],
  [
    'saekular',
    'Säkularisation',
    'Nach dem Frieden von Lunéville 1801 mussten deutsche Fürsten für linksrheinische Verluste entschädigt werden. Dafür griff man in den Besitz von Kirchen und kleinen Herrschaften ein.',
    mc(
      'Was bedeutete die Säkularisation von 1803 im Alten Reich?',
      'Geistliche Herrschaften gingen an weltliche Fürsten über',
      [
        'Die Kirchen erhielten die weltlichen Fürstentümer',
        'Jeder Bürger musste aus der Kirche austreten',
        'Die Reichsstädte wurden selbstständige Königreiche',
      ],
      'Fürstbistümer und Klöster verloren ihre Herrschaft und oft auch ihr Vermögen.',
    ),
    'rdh',
  ],
  [
    'mediat',
    'Mediatisierung',
    'Kleine Herrschaften hatten im Reich eine eigene Stimme. Ihre Selbstständigkeit wurde Stück für Stück aufgehoben.',
    write(
      'Wie heißt der Vorgang, bei dem kleine reichsunmittelbare Herrschaften einem größeren Fürsten unterstellt wurden?',
      ['Mediatisierung', 'die Mediatisierung'],
      'Die Mediatisierung machte aus reichsunmittelbaren Herren Untertanen eines Landesfürsten.',
    ),
    'rdh',
  ],
  [
    'rdh-beschluss',
    'Reichsdeputationshauptschluss',
    'Im Februar 1803 beschloss eine Deputation des Reichstags in Regensburg die Neuordnung. Sie entschädigte Fürsten, die Gebiete links des Rheins verloren hatten.',
    multi(
      'Welche Folgen hatte der Reichsdeputationshauptschluss von 1803?',
      ['Fast alle Reichsstädte verloren ihre Selbstständigkeit', 'Die meisten geistlichen Fürstentümer wurden aufgehoben', 'Mittelstaaten wie Baden und Württemberg gewannen Gebiete'],
      ['Die Kurwürde wurde im Reich vollständig abgeschafft', 'Frankreich gab das linke Rheinufer an das Reich zurück', 'Ein gesamtdeutsches Parlament wurde erstmals gewählt'],
      'Von 51 Reichsstädten blieben sechs. Zugleich entstanden neue Kurwürden, unter anderem für Baden und Württemberg.',
    ),
    'rdh',
  ],
  [
    'etappen',
    'Reichsdeputationshauptschluss',
    'Zwischen dem Krieg gegen Frankreich und dem Ende des Reiches folgten mehrere Schritte dicht aufeinander. Dabei änderte sich die Landkarte Mitteleuropas grundlegend.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte zum Ende des Alten Reiches auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1800-07-01', max: '1807-06-30', step: 'month' },
      events: [
        { label: 'Frieden von Lunéville', date: '1801-02-01', tolerance: 3 },
        { label: 'Reichsdeputationshauptschluss', date: '1803-02-01', tolerance: 4 },
        { label: 'Gründung des Rheinbunds', date: '1806-07-01', tolerance: 0 },
        { label: 'Franz II. legt die Krone nieder', date: '1806-08-01', tolerance: 0 },
      ],
      solution: 'Februar 1801, Februar 1803, Juli 1806, August 1806',
      explanation: 'Erst die Friedensbedingungen, dann die Neuordnung, schließlich der Rheinbund und das Ende der Kaiserkrone.',
    }),
  ],
  [
    'kette',
    'Französische Revolutionskriege',
    'Der Umbruch hatte äußere und innere Ursachen. Französische Siege veränderten die Machtverhältnisse, deutsche Fürsten nutzten die Chance.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Frankreich sichert sich das linke Rheinufer', 'Deutsche Fürsten verlangen Entschädigung'],
        ['Geistliche Fürstentümer werden aufgehoben', 'Die katholischen Reichsstände verlieren Gewicht'],
        ['Süddeutsche Staaten verbünden sich mit Napoleon', 'Sie treten aus dem Reichsverband aus'],
        ['Franz II. legt 1806 die Kaiserkrone nieder', 'Das Heilige Römische Reich endet'],
      ],
      'Das Ende des Reiches kam nicht durch ein einzelnes Ereignis, sondern durch eine Kette von Entscheidungen.',
    ),
  ],
  [
    'verwaltung',
    'Maximilian von Montgelas',
    'Die vergrößerten Staaten mussten neue Gebiete mit unterschiedlichem Recht zusammenfügen. In Bayern wirkte dafür der Minister Montgelas.',
    mc(
      'Welches Ziel verfolgte der Verwaltungsumbau in den Rheinbundstaaten vor allem?',
      'Ein einheitlicher Staat mit Fachministerien und Beamten',
      [
        'Die Wiederherstellung aller alten geistlichen Gebiete',
        'Die vollständige Selbstständigkeit jedes Dorfes',
        'Die Rückkehr zu einer rein ständischen Verwaltung',
      ],
      'Fachministerien, klare Instanzen und ein Berufsbeamtentum sollten die neuen Gebiete zusammenbinden.',
    ),
  ],
  [
    'preussen',
    'Preußische Reformen',
    'Nach der Niederlage von 1806 gegen Napoleon reformierte Preußen Staat und Gesellschaft. Stein und Hardenberg prägten diese Politik.',
    match(
      'Ordne jeder preußischen Reform ihren Inhalt zu.',
      [
        ['Oktoberedikt 1807', 'Aufhebung der Erbuntertänigkeit der Bauern'],
        ['Städteordnung 1808', 'Selbstverwaltung der Städte durch Bürger'],
        ['Gewerbefreiheit 1810', 'Freie Ausübung von Berufen ohne Zunftzwang'],
        ['Universität Berlin 1810', 'Bildungsreform: Forschung und Lehre verbunden'],
      ],
      'Wiedereinführung der Leibeigenschaft auf dem Land',
      'Die Reformen lösten Teile der Ständeordnung auf, ohne die Monarchie infrage zu stellen.',
    ),
  ],
  [
    'staende',
    'Ständeordnung',
    'Im alten Reich bestimmte die Geburt den Rechtsstatus der meisten Menschen. Die Umbrüche um 1800 griffen diese Ordnung an.',
    classify(
      'Eher ständische Ordnung oder Überwindung der Stände? Ordne zu.',
      ['Ständische Ordnung', 'Abbau ständischer Schranken'],
      [
        ['Adlige haben Vorrechte vor Gericht und bei Ämtern', 0],
        ['Bauern dürfen ihren Beruf und Wohnort wählen', 1],
        ['Zünfte bestimmen, wer ein Handwerk ausüben darf', 0],
        ['Bürger wählen Vertreter für die Stadtverwaltung', 1],
        ['Die Geburt legt fest, welche Rechte man hat', 0],
        ['Auch Nichtadlige können Güter erwerben', 1],
      ],
      'Die Reformen beseitigten Schranken schrittweise; viele Ungleichheiten blieben bestehen.',
    ),
  ],
  [
    'deutung',
    'Reichsgeschichte',
    'Ob das Alte Reich um 1800 veraltet war oder noch Schutz und Recht bot, wird in der Forschung unterschiedlich beurteilt. Dabei spielt eine Rolle, welche Maßstäbe man anlegt.',
    source({
      mode: 'text',
      question: 'Zwei Einschätzungen zum Alten Reich: Markiere Argumente für Schwäche und für Leistungen.',
      source: example('Gegenüberstellung zweier Forschungsstandpunkte', 2024),
      categories: ['Schwäche', 'Leistung'],
      segments: [
        { text: 'Gemeinsame Beschlüsse kamen nur langsam zustande.', category: 'Schwäche' },
        { text: 'Gerichte schützten kleine Stände vor größeren Nachbarn.', category: 'Leistung' },
        { text: 'Der Reichstag tagte in Regensburg.' },
        { text: 'Gegen Frankreichs Heere blieb die Verteidigung uneinheitlich.', category: 'Schwäche' },
        { text: 'Streit ließ sich oft vor Gericht statt mit Waffen austragen.', category: 'Leistung' },
      ],
      solution: 'Schwäche: langsame Beschlüsse, uneinheitliche Verteidigung. Leistung: Rechtsschutz, friedliche Streitbeilegung.',
      explanation: 'Ein Urteil hängt davon ab, ob man Macht nach außen oder Rechtsfrieden im Inneren stärker gewichtet.',
    }),
  ],
  [
    'abdankung',
    'Franz II. (HRR)',
    'Napoleon stellte 1806 ein Ultimatum. Der Habsburger Franz II. war seit 1804 zugleich Kaiser von Österreich.',
    sort(
      'Ordne die Ereignisse chronologisch (ältestes zuerst).',
      [
        'Franz II. wird zum Kaiser des Reiches gewählt',
        'Frankreich erhält im Frieden das linke Rheinufer',
        'Reichstag billigt die Entschädigungen',
        'Franz nimmt den Titel Kaiser von Österreich an',
        'Mehrere Fürsten gründen den Rheinbund',
        'Franz II. erklärt das Ende seines Amtes',
      ],
      'Wahl 1792, Lunéville 1801, Reichsschluss 1803, österreichischer Titel 1804, Rheinbund und Niederlegung 1806.',
    ),
  ],
  [
    'lage',
    'Heiliges Römisches Reich',
    'Juristen stritten schon im 18. Jahrhundert darüber, wie man die Verfassung des Reiches beschreiben sollte. Es passte in keine einfache Staatsform.',
    mc(
      'Welche Beschreibung passt zur rechtlichen Lage des Reiches um 1800?',
      'Ein Verband vieler Herrschaften mit Kaiser und Reichstag',
      [
        'Ein zentraler Nationalstaat mit gewähltem Parlament',
        'Eine Republik mit einheitlichem Recht für alle Bürger',
        'Ein Bund gleich großer Staaten ohne gemeinsame Organe',
      ],
      'Die Reichsstände hatten weitreichende Rechte, der Kaiser war an ihre Mitwirkung gebunden.',
    ),
  ],
  [
    'akteur',
    'Karl Theodor von Dalberg',
    'Karl Theodor von Dalberg war Erzbischof von Mainz. Als solcher war er zugleich Erzkanzler des Reiches und einer der Kurfürsten.',
    mc(
      'Welche Sonderstellung behielt Karl Theodor von Dalberg 1803?',
      'Er blieb als einziger geistlicher Kurfürst Landesherr',
      [
        'Er wurde neuer Kaiser anstelle von Franz II.',
        'Er führte als König das französische Heer an',
        'Er erhielt alle Reichsstädte als sein Eigentum',
      ],
      'Köln und Trier verloren ihre Herrschaft, Dalberg erhielt unter anderem das Fürstentum Regensburg. Daneben bestanden nur noch die Gebiete zweier Ritterorden fort.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Hochkonjunktur und Gründerkrise (Qualifikationsphase)
// ---------------------------------------------------------------------------
const GRUENDERKRISE = ergTopic('gruenderkrise', [
  [
    'boom-ursachen',
    'Gründerzeit',
    'Nach 1871 erlebte das junge Kaiserreich eine stürmische Wirtschaftsentwicklung. Zahlreiche Unternehmen wurden als Aktiengesellschaften neu gegründet.',
    multi(
      'Welche Faktoren heizten die Hochkonjunktur nach 1871 an?',
      ['Französische Kriegsentschädigung in Milliardenhöhe', 'Erleichterte Gründung von Aktiengesellschaften seit 1870', 'Optimismus nach der Reichsgründung'],
      ['Ein Verbot von Aktien und Krediten', 'Rückgang des Eisenbahnbaus auf null', 'Die Auflösung des Zollvereins'],
      'Zusammen mit Spekulation und Kredit entstanden Überkapazitäten.',
    ),
    'boom',
  ],
  [
    'krach-verlauf',
    'Gründerkrach',
    'Im Jahr 1873 brachen an mehreren Börsen die Kurse ein. Die Krise breitete sich von einem Finanzplatz zum nächsten aus.',
    sort(
      'Ordne die Stationen der Krise 1873 chronologisch.',
      [
        'Der Börsenkrach trifft Wien',
        'Ein großes Bankhaus in New York bricht zusammen',
        'Die Krise erreicht die Börse in Berlin',
        'Überhitzte Firmen entlassen Arbeiter und gehen ein',
      ],
      'Wien im Mai, New York im September, Berlin im Oktober 1873; die Folgen für Betriebe zogen sich über Jahre.',
    ),
    'krach',
  ],
  [
    'mechanismus',
    'Spekulationsblase',
    'Spekulationsblasen entstehen, wenn viele auf steigende Kurse setzen. Sie platzen, wenn die Erwartungen kippen.',
    cause(
      'Verbinde jeden Schritt mit seiner Folge.',
      [
        ['Anleger erwarten weiter steigende Kurse', 'Sie kaufen Aktien auf Kredit'],
        ['Fabriken produzieren weit über den Bedarf', 'Die Preise fallen und Gewinne schrumpfen'],
        ['Große Firmen werden zahlungsunfähig', 'Banken verlieren Geld und vergeben weniger Kredit'],
        ['Betriebe schränken die Produktion ein', 'Löhne sinken und Arbeitsplätze gehen verloren'],
      ],
      'So verstärken sich Finanzkrise und Wirtschaftskrise gegenseitig.',
    ),
  ],
  [
    'jahre',
    'Gründerkrise',
    'Die Entwicklung nach der Reichsgründung umfasst Aufschwung, Einbruch und eine lange Phase gedämpften Wachstums. Gesetze der Zeit zeigen, wie der Staat darauf reagierte.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1860, max: 1900, tickStep: 10 },
      events: [
        { label: 'Aktiennovelle: keine Konzession', year: 1870, tolerance: 0 },
        { label: 'Börsenkrach', year: 1873, tolerance: 1 },
        { label: 'Schutzzollgesetz', year: 1879, tolerance: 2 },
        { label: 'Sozialversicherung beginnt', year: 1883, tolerance: 2 },
      ],
      solution: '1870, 1873, 1879, 1883',
      explanation: 'Gesetz von 1870, Krach 1873, Wende zum Schutzzoll 1879, ab 1883 Sozialversicherungen.',
    }),
    'krach',
  ],
  [
    'begriffe',
    'Konjunktur',
    'Die Wirtschaft entwickelt sich in Wellen. Für ihre Phasen gibt es Fachbegriffe. Sie helfen, die Entwicklung der 1870er-Jahre genau zu beschreiben.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Hochkonjunktur', 'Starkes Wachstum mit hoher Nachfrage'],
        ['Krise', 'Plötzlicher Einbruch von Kursen und Produktion'],
        ['Deflation', 'Anhaltender Rückgang der Preise'],
        ['Kartell', 'Absprachen von Firmen über Preise oder Mengen'],
      ],
      'Staatliches Verbot jeder Form von Handel',
      'Kartelle waren eine Antwort der Unternehmen auf sinkende Preise.',
    ),
  ],
  [
    'folgen-politik',
    'Schutzzollpolitik',
    'Nach dem Krach verlor der wirtschaftliche Liberalismus an Ansehen. Interessenverbände forderten Schutz vor ausländischer Konkurrenz.',
    mc(
      'Welche Wende vollzog Bismarck 1879 in der Wirtschaftspolitik?',
      'Er führte Schutzzölle für Industrie und Landwirtschaft ein',
      [
        'Er schaffte alle Zölle ab und öffnete die Märkte ganz',
        'Er verstaatlichte sämtliche Banken und Fabriken',
        'Er verbot Aktiengesellschaften und Börsen dauerhaft',
      ],
      'Die Zollwende wurde von Schwerindustrie und Agrariern getragen.',
    ),
  ],
  [
    'gewinner',
    'Gründerkrise',
    'Die Folgen trafen nicht alle gleich. Kleine Anleger verloren häufig Ersparnisse, manche Großunternehmen überstanden die Krise und wuchsen.',
    classify(
      'Kurzfristige Krisenfolge oder längerfristige Anpassung? Ordne zu.',
      ['Kurzfristige Folge', 'Längerfristige Anpassung'],
      [
        ['Banken und Firmen brechen zusammen', 0],
        ['Unternehmen schließen sich zu Kartellen zusammen', 1],
        ['Arbeiter werden entlassen', 0],
        ['Verbände und Gewerkschaften gewinnen an Gewicht', 1],
        ['Anleger verlieren plötzlich Vermögen', 0],
        ['Zölle werden als Schutz eingeführt', 1],
      ],
      'Die Krise wirkte als Auslöser für eine stärker organisierte Wirtschaft.',
    ),
  ],
  [
    'suendenboecke',
    'Gründerkrach',
    'Nach dem Krach suchten manche Menschen Schuldige. Antisemitische Verschwörungserzählungen wurden in dieser Zeit verbreitet.',
    mc(
      'Wie ist zu erklären, dass nach 1873 Juden fälschlich für die Krise verantwortlich gemacht wurden?',
      'Sündenböcke ersetzten die Suche nach den wirklichen Ursachen',
      [
        'Die wirklichen Ursachen waren sofort allen Menschen bekannt',
        'Nach dem Börsenkrach hatte kaum jemand Geld verloren',
        'Über die Krise durfte öffentlich nicht gesprochen werden',
      ],
      'Die Ursachen lagen in Spekulation, Kredit und Überkapazitäten. Antisemitismus lenkte davon ab und bereitete Hass den Boden.',
    ),
  ],
  [
    'debatte',
    'Große Depression (1873–1896)',
    'Der Zeitraum ab 1873 wurde lange „Große Depression“ genannt. Heute streitet die Forschung darüber, ob der Begriff passt.',
    quote(
      'Welche Position vertritt diese Darstellung zum Begriff „Große Depression“?',
      '„Die Preise fielen, doch die Produktion wuchs über die Jahre weiter. Von einem Stillstand kann man nicht sprechen.“',
      'erfundener Beispieltext zur Forschungsdebatte',
      'Sie hält den Begriff für überzogen, weil es weiter Wachstum gab',
      [
        'Sie hält den Begriff für richtig, weil die Produktion völlig ruhte',
        'Sie meint, es habe nach 1873 überhaupt keine Krise gegeben',
        'Sie sieht nur steigende Preise als Kennzeichen dieser Jahre',
      ],
      'Viele Wirtschaftshistoriker sprechen eher von verlangsamtem Wachstum mit Preisverfall.',
    ),
    'debatte',
  ],
  [
    'quelle',
    'Gründerzeit',
    'Zeitgenössische Stimmen geben den Stimmungsumschwung wieder. Sie zeigen Erwartungen, aber keine Gesamtbilanz.',
    source({
      mode: 'text',
      question: 'Briefausschnitt eines Anlegers: Markiere Euphorie und Ernüchterung.',
      source: example('Brief eines Kaufmanns an seine Schwester', 1874),
      categories: ['Euphorie', 'Ernüchterung'],
      segments: [
        { text: 'Jeder schien über Nacht reich werden zu können.', category: 'Euphorie' },
        { text: 'Jetzt sind meine Papiere kaum noch das Porto wert.', category: 'Ernüchterung' },
        { text: 'Grüße auch an die Tante.' },
        { text: 'Überall entstanden neue Gesellschaften mit glänzenden Versprechen.', category: 'Euphorie' },
        { text: 'Der Laden nebenan hat im Frühjahr geschlossen.', category: 'Ernüchterung' },
      ],
      solution: 'Euphorie: schneller Reichtum, neue Gesellschaften. Ernüchterung: wertlose Papiere, Ladenschließung.',
      explanation: 'Der Brief zeigt den Umschlag der Erwartungen. Er ist eine Stimme, kein Gesamtbild.',
    }),
  ],
  [
    'kriegsentschaedigung',
    'Reparationen (Deutsch-Französischer Krieg)',
    'Frankreich musste nach dem Krieg von 1870/71 Geld an das Reich zahlen. Ein Teil floss in Schuldentilgung und Kapitalmarkt.',
    mc(
      'Welche Wirkung hatte die französische Zahlung für die Konjunktur?',
      'Zusätzliches Geld am Kapitalmarkt befeuerte die Spekulation',
      [
        'Das Geld wurde sofort vollständig an England weitergereicht',
        'Das Geld führte zum Verbot neuer Fabriken im Reich',
        'Die Zahlung blieb ohne jeden Einfluss auf die Märkte',
      ],
      'Die Zahlungen waren ein Treiber unter mehreren; wie stark sie wirkten, wird diskutiert.',
    ),
    'boom',
  ],
  [
    'sektoren',
    'Gründerkrise',
    'Eisenbahnbau und Schwerindustrie waren Motoren des Aufschwungs. Sie litten deshalb auch stark unter dem Abschwung.',
    classify(
      'Gehörte das zum Aufschwung vor 1873 oder zum Abschwung danach?',
      ['Aufschwung', 'Abschwung'],
      [
        ['Neue Bahnstrecken und Gesellschaften entstehen', 0],
        ['Hochöfen werden stillgelegt', 1],
        ['Aktienkurse steigen schnell', 0],
        ['Preise für Roheisen verfallen', 1],
        ['Banken vergeben großzügig Kredit', 0],
        ['Gläubiger fordern Geld zurück, Firmen gehen bankrott', 1],
      ],
      'Der Aufschwung trug den Keim des Einbruchs in sich, weil Kapazitäten zu schnell wuchsen.',
    ),
  ],
  [
    'vergleich-krisen',
    'Gründerkrach',
    'Die Krise von 1873 begann nicht nur in Deutschland. Sie erfasste mehrere Länder.',
    write(
      'In welcher Hauptstadt begann der Börsenkrach vom Mai 1873, der dann auch Berlin erfasste?',
      ['Wien', 'in Wien'],
      'Am 9. Mai 1873 brach die Wiener Börse ein, im September folgte New York, im Oktober Berlin.',
    ),
    'krach',
  ],
  [
    'kartell-grund',
    'Kartell',
    'In der Zeit fallender Preise suchten Unternehmen nach Wegen, ihre Gewinne zu sichern. Auch Arbeiter und Staat reagierten auf die Krise.',
    cause(
      'Verbinde Problem und Antwort.',
      [
        ['Preise sinken durch scharfen Wettbewerb', 'Firmen treffen Preisabsprachen'],
        ['Billige Einfuhren drängen auf den Markt', 'Verbände fordern Zölle'],
        ['Arbeitslosigkeit und Unsicherheit wachsen', 'Arbeiter organisieren sich stärker'],
        ['Vertrauen in freie Märkte schwindet', 'Der Staat greift stärker ein'],
      ],
      'Die Krise veränderte das Verhältnis von Staat, Verbänden und Markt.',
    ),
  ],
  [
    'urteil',
    'Konjunkturzyklus',
    'Historische Krisen werden oft mit heutigen verglichen. Dabei sind Gemeinsamkeiten und Unterschiede zu beachten.',
    classify(
      'Gehört das zu einem sorgfältigen Vergleich zweier Finanzkrisen oder nicht?',
      ['Sorgfältiger Vergleich', 'Fehlschluss'],
      [
        ['Gemeinsame Muster wie Kredit und Euphorie prüfen', 0],
        ['Annehmen, dass sich alles eins zu eins wiederholt', 1],
        ['Unterschiede bei Geld und Staat nennen', 0],
        ['Aus der Ähnlichkeit sofort eine sichere Prognose ableiten', 1],
      ],
      'Vergleiche erklären Muster, ersetzen aber keine Analyse der jeweiligen Bedingungen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// USA: Industrialisierung nach dem Bürgerkrieg (Qualifikationsphase)
// ---------------------------------------------------------------------------
const USA_INDUSTRIE = ergTopic('usa-industrialisierung', [
  [
    'belt',
    'Manufacturing Belt',
    'Im Nordosten der USA und rund um die Großen Seen entstand ein dichtes Band von Industriestädten. Kohle, Erz und Wasserwege lagen dort günstig.',
    write(
      'Wie nennt man den großen Industriegürtel im Nordosten der USA um die Großen Seen?',
      ['Manufacturing Belt', 'Rust Belt', 'der Manufacturing Belt'],
      'Der Manufacturing Belt wurde später wegen des Niedergangs vieler Werke auch Rust Belt genannt.',
    ),
  ],
  [
    'standorte',
    'Manufacturing Belt',
    'Mehrere Städte prägten das Industriegebiet, jede mit eigenem Schwerpunkt. Sie lagen verkehrsgünstig an Seen, Flüssen oder Bahnknoten.',
    match(
      'Ordne jeder Stadt ihren typischen Industriezweig zu.',
      [
        ['Pittsburgh', 'Stahlproduktion'],
        ['Detroit', 'Automobilbau'],
        ['Chicago', 'Schlachthöfe und Fleischverarbeitung'],
        ['Cleveland', 'Ölraffinerien von Standard Oil'],
      ],
      'Baumwollplantagen als Hauptarbeitgeber',
      'Die Städte wuchsen durch Bahnanschluss, Rohstoffe und Arbeitskräfte aus aller Welt.',
    ),
  ],
  [
    'sektoren',
    'Führungssektor',
    'Führungssektoren sind Branchen, die besonders schnell wachsen und andere mitziehen. Ihr Wachstum wirkt in viele andere Bereiche hinein.',
    multi(
      'Welche Branchen galten in den USA nach 1865 als wichtige Führungssektoren?',
      ['Eisenbahnbau', 'Eisen und Stahl', 'Automobilindustrie um 1910'],
      ['Handweberei in Heimarbeit', 'Segelschiffbau', 'Postkutschenbau'],
      'Eisenbahn und Stahl zogen weitere Branchen mit, später das Automobil.',
    ),
  ],
  [
    'rueckkopplung',
    'Eisenbahn',
    'Eine neue Branche löst Nachfrage in anderen aus (Rückwärtskopplung) und ermöglicht neue Geschäfte (Vorwärtskopplung). Beides lässt sich am Bahnbau gut beobachten.',
    classify(
      'Rückwärts- oder Vorwärtskopplung des Eisenbahnbaus? Ordne zu.',
      ['Rückwärtskopplung (Nachfrage)', 'Vorwärtskopplung (neue Möglichkeiten)'],
      [
        ['Mehr Stahl wird für Schienen gebraucht', 0],
        ['Farmer verkaufen Getreide in weit entfernte Städte', 1],
        ['Kohleförderung für Lokomotiven steigt', 0],
        ['Versandhäuser beliefern Kunden auf dem Land', 1],
        ['Holz für Schwellen und Waggons wird nachgefragt', 0],
        ['Ein nationaler Binnenmarkt entsteht', 1],
      ],
      'Kopplungen erklären, warum ein einzelner Sektor eine ganze Wirtschaft antreiben kann.',
    ),
    'bahn',
  ],
  [
    'bahn',
    'Transkontinentale Eisenbahn',
    'Am 10. Mai 1869 wurde in Utah der letzte Nagel der ersten Eisenbahn quer über den Kontinent eingeschlagen. Die Strecke verband den Osten mit der Pazifikküste.',
    mc(
      'Wer leistete beim Bau der ersten transkontinentalen Eisenbahn einen großen Teil der harten Arbeit?',
      'Eingewanderte aus China und Irland sowie Veteranen',
      [
        'Ausschließlich Beamte der Bundesregierung in Washington',
        'Vor allem Ingenieure, die eigens aus Russland kamen',
        'Freiwillige Studenten der Universitäten im Osten',
      ],
      'Die Central Pacific beschäftigte vor allem chinesische Arbeiter, die Union Pacific unter anderem Iren und entlassene Soldaten.',
    ),
    'bahn',
  ],
  [
    'etappen',
    'Gilded Age',
    'Zwischen dem Bürgerkrieg und dem Ersten Weltkrieg wandelten sich die USA zu einer führenden Industrienation. Gesetze, Technik und Unternehmer prägten diesen Wandel.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zur Entwicklung der USA auf den Zeitstrahl.',
      axis: { min: 1860, max: 1920, tickStep: 10 },
      events: [
        { label: 'Heimstättengesetz (Homestead)', year: 1862, tolerance: 2 },
        { label: 'Transkontinentalbahn fertig', year: 1869, tolerance: 2 },
        { label: 'Antitrustgesetz (Sherman)', year: 1890, tolerance: 3 },
        { label: 'Ford führt das Fließband ein', year: 1913, tolerance: 3 },
      ],
      solution: '1862, 1869, 1890, 1913',
      explanation: 'Landvergabe und Bahnbau erschlossen den Westen, das Antitrustgesetz reagierte auf Großkonzerne, das Fließband steigerte die Massenfertigung.',
    }),
  ],
  [
    'sueden',
    'Reconstruction',
    'Nach dem Ende des Bürgerkriegs 1865 sollte der besiegte Süden wieder in die Union eingegliedert werden. Die Sklaverei war abgeschafft.',
    cause(
      'Verbinde jede Entwicklung mit ihrer Folge für den Süden.',
      [
        ['Die Sklaverei wird abgeschafft', 'Plantagenbesitzer verlieren ihre unfreien Arbeitskräfte'],
        ['Befreite erhalten kaum eigenes Land', 'Viele arbeiten als Pächter in Abhängigkeit'],
        ['Die Bundestruppen ziehen 1877 ab', 'Weiße Eliten sichern ihre Vorherrschaft wieder'],
        ['Gesetze trennen Schwarze und Weiße', 'Rassentrennung prägt den Alltag im Süden'],
      ],
      'Die politische Wiedereingliederung gelang, die Gleichberechtigung der Schwarzen wurde jedoch massiv verhindert.',
    ),
  ],
  [
    'einwanderung',
    'Ellis Island',
    'Millionen Menschen wanderten vor allem aus Europa ein. Viele arbeiteten in Fabriken, Bergwerken und auf Baustellen. Nicht alle Gruppen waren willkommen.',
    match(
      'Ordne jedem Eintrag zur Einwanderung in die USA die passende Erklärung zu.',
      [
        ['Ellis Island', 'Kontrollstation für Ankommende im Hafen von New York'],
        ['Chinese Exclusion Act 1882', 'Sperre für chinesische Arbeiter'],
        ['Deutsche und Iren', 'Große Einwanderergruppen im 19. Jahrhundert'],
        ['Süd- und Osteuropa', 'Herkunft vieler Ankommender um 1900'],
      ],
      'Verbot jeder Einwanderung aus allen Ländern seit 1865',
      'Einwanderung lieferte Arbeitskräfte, war aber auch von Ausgrenzung und Rassismus geprägt.',
    ),
  ],
  [
    'integration',
    'Einwanderung in die Vereinigten Staaten',
    'Die Integration der Neuankömmlinge gelang unterschiedlich. Nachbarschaften, Schulen und Arbeitsplätze spielten eine Rolle.',
    source({
      mode: 'text',
      question: 'Markiere Faktoren, die die Integration förderten oder erschwerten.',
      source: example('Erinnerung eines Arbeiters an seine Ankunft in Chicago', 1905),
      categories: ['förderte', 'erschwerte'],
      segments: [
        { text: 'Die Schule lehrte meine Kinder Englisch.', category: 'förderte' },
        { text: 'Viele Vermieter wollten keine Fremden.', category: 'erschwerte' },
        { text: 'Die Überfahrt dauerte zehn Tage.' },
        { text: 'Der Verein aus unserer Heimat half beim Start.', category: 'förderte' },
        { text: 'Ohne Sprachkenntnisse bekam ich nur die schwerste Arbeit.', category: 'erschwerte' },
      ],
      solution: 'Förderte: Schule, Verein. Erschwerte: Ablehnung, fehlende Sprachkenntnisse.',
      explanation: 'Integration hing von Aufnahme und eigenen Netzwerken ab.',
    }),
  ],
  [
    'westen',
    'Frontier',
    'Nach der Volkszählung von 1890 galt die Siedlungsgrenze im Westen als geschlossen. Für die indigenen Völker bedeutete die Erschließung Vertreibung und Gewalt.',
    classify(
      'Sicht der Siedler und des Staates oder Erfahrung der indigenen Völker? Ordne zu.',
      ['Sicht vieler Siedler und des Staates', 'Erfahrung indigener Völker'],
      [
        ['Freies Land soll bebaut werden', 0],
        ['Vertreibung von angestammtem Land', 1],
        ['Fortschritt durch Eisenbahn und Farmen', 0],
        ['Zwang in Reservate und Verlust der Lebensweise', 1],
        ['Neue Städte und Märkte im Westen', 0],
        ['Gewalt wie beim Massaker am Wounded Knee 1890', 1],
      ],
      'Die Erschließung des Westens ist ohne das Leid der Ureinwohner nicht zu verstehen.',
    ),
    'westen',
  ],
  [
    'manifest',
    'Manifest Destiny',
    'Der Publizist John L. O’Sullivan prägte 1845 ein Schlagwort, das die Ausdehnung der USA nach Westen rechtfertigte.',
    quote(
      'Was behauptet O’Sullivan mit diesem Satz, der 1845 erschien?',
      '„our manifest destiny to overspread the continent“ (etwa: „unsere offenkundige Bestimmung, uns über den Kontinent auszubreiten“)',
      'John L. O’Sullivan zugeschrieben, „Annexation“, Democratic Review, 1845 (Auszug, eigene Übersetzung)',
      'Die Ausdehnung sei durch höhere Bestimmung gerechtfertigt',
      [
        'Die Ausdehnung sei gegen alle Gesetze strengstens verboten',
        'Der Kontinent solle unbewohnt und ungenutzt bleiben',
        'Die USA sollten sich auf die Ostküste beschränken',
      ],
      'Die Idee diente als Rechtfertigung für Gebietserwerb, Krieg und Vertreibung.',
    ),
  ],
  [
    'konzerne',
    'Trust (Wirtschaft)',
    'Große Unternehmer bauten Konzerne auf, die ganze Branchen beherrschten. Der Staat begann, sie zu begrenzen.',
    match(
      'Ordne jedem Namen den passenden Eintrag zu.',
      [
        ['John D. Rockefeller', 'Standard Oil, Ölgeschäft'],
        ['Andrew Carnegie', 'Stahlkonzern in Pittsburgh'],
        ['Henry Ford', 'Fließbandfertigung von Autos'],
        ['Sherman Act 1890', 'Gesetz gegen wettbewerbswidrige Absprachen'],
      ],
      'Gründer der Deutschen Bank in Berlin',
      'Macht der Konzerne und staatliche Gegenmaßnahmen gehören zusammen.',
    ),
  ],
  [
    'landvergabe',
    'Homestead Act',
    'Der Kongress beschloss 1862 ein Gesetz, das Siedlern günstig Land im Westen anbot. Voraussetzung war, das Land zu bewirtschaften.',
    mc(
      'Was bot der Homestead Act von 1862 den Siedlern?',
      'Land fast kostenlos, wenn sie es mehrere Jahre bewirtschaften',
      [
        'Eine staatliche Rente für alle Arbeiter in den Städten',
        'Fabrikanteile für jede Familie, die nach Osten zog',
        'Das Verbot, im Westen Ackerbau zu betreiben',
      ],
      'Damit wurde die Besiedlung beschleunigt, oft auf Land, das Ureinwohnern genommen worden war.',
    ),
    'westen',
  ],
  [
    'binnenmarkt',
    'Wirtschaftsgeschichte der Vereinigten Staaten',
    'Die USA verfügten über große Flächen, viele Rohstoffe und ein rasch wachsendes Volk. Zölle schützten heimische Industrien.',
    multi(
      'Welche Faktoren begünstigten die Industrialisierung der USA?',
      ['Reiche Vorkommen an Kohle, Erz und Öl', 'Ein großer Binnenmarkt durch Bahnnetze', 'Zuwanderung von Arbeitskräften'],
      ['Ein Verbot aller Patente auf Erfindungen', 'Keine Verbindung zwischen Osten und Westen', 'Ein völliger Verzicht auf Schutzzölle'],
      'Rohstoffe, Markt und Arbeitskräfte wirkten zusammen.',
    ),
  ],
  [
    'vergleich-zeit',
    'Gilded Age',
    'Die Jahrzehnte nach 1870 heißen auch „Vergoldetes Zeitalter“. Reichtum und Armut lagen eng nebeneinander.',
    sort(
      'Ordne die Vorgänge chronologisch (ältestes zuerst).',
      [
        'Ende des Amerikanischen Bürgerkriegs',
        'Vollendung der ersten Transkontinentalbahn',
        'Chinese Exclusion Act',
        'Sherman-Antitrustgesetz',
        'Ford führt das Fließband ein',
      ],
      '1865, 1869, 1882, 1890, 1913.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Industrialisierung: USA und Deutschland im Vergleich (Qualifikationsphase)
// ---------------------------------------------------------------------------
const VERGLEICH = ergTopic('usa-deutschland', [
  [
    'kriterien',
    'Vergleich',
    'Ein Vergleich braucht gemeinsame Gesichtspunkte. Sonst stehen zwei Erzählungen nur nebeneinander.',
    match(
      'Ordne jedem Vergleichskriterium die passende Leitfrage zu.',
      [
        ['Markt', 'Wie groß ist das Gebiet, in dem Waren frei gehandelt werden?'],
        ['Kapital', 'Woher kommt das Geld für neue Fabriken?'],
        ['Arbeitskräfte', 'Wer arbeitet in den Fabriken, woher kommt er?'],
        ['Rolle des Staates', 'Welche Gesetze, Zölle oder Förderungen gibt es?'],
      ],
      'Welches der beiden Länder ist uns heute sympathischer?',
      'Gleiche Fragen an beide Länder machen Gemeinsamkeiten und Unterschiede sichtbar.',
    ),
  ],
  [
    'sektoren',
    'Industrialisierung in Deutschland',
    'Beide Länder bauten zuerst Bahnen und Schwerindustrie aus. Später kamen neue Leitbranchen hinzu.',
    classify(
      'Eher typisch für die USA oder für Deutschland zwischen 1890 und 1914? Ordne zu.',
      ['USA', 'Deutschland'],
      [
        ['Massenfertigung von Autos am Fließband', 0],
        ['Weltweit führende chemische Industrie (Farbstoffe)', 1],
        ['Großschlachthöfe in Chicago', 0],
        ['Elektrokonzerne wie Siemens und AEG', 1],
        ['Standard Oil beherrscht das Ölgeschäft', 0],
        ['Universalbanken finanzieren die Industrie', 1],
      ],
      'Die Profile unterschieden sich, auch wenn beide Länder starke Schwerindustrien hatten.',
    ),
    'universalbanken',
  ],
  [
    'bevoelkerung',
    'Einwohnerentwicklung von Deutschland',
    'Das Bevölkerungswachstum liefert Arbeitskräfte und Nachfrage. Die USA wuchsen auch durch Einwanderung besonders schnell.',
    bars({
      question:
        'Zeichne die Einwohnerzahlen (in Millionen, auf 5 Millionen gerundet): USA 1870 etwa 40, USA 1900 etwa 75, Deutschland 1871 etwa 40, Deutschland 1900 etwa 55.',
      categories: ['USA 1870', 'USA 1900', 'D 1871', 'D 1900'],
      data: [40, 75, 40, 55],
      yMax: 80,
      step: 5,
      yLabel: 'Millionen Einwohner',
      solution: 'USA: etwa 40 → 75 Millionen; Deutschland: etwa 40 → 55 Millionen',
      explanation: 'Die US-Bevölkerung verdoppelte sich fast, die deutsche wuchs langsamer, aber ebenfalls stark.',
    }),
  ],
  [
    'gemeinsam',
    'Industrialisierung',
    'Trotz Unterschieden gab es ähnliche Entwicklungen auf beiden Seiten des Atlantiks. Sie zeigen, dass Industrialisierung bestimmte Muster hat.',
    multi(
      'Was hatten die Industrialisierung in den USA und in Deutschland gemeinsam?',
      ['Eisenbahnbau als Antrieb', 'Starke Verstädterung', 'Entstehung von Großunternehmen'],
      ['Verzicht auf jede Form von Aktien', 'Rückgang der Bevölkerung', 'Abschaffung der Lohnarbeit'],
      'Bahnen, Städte und Konzerne prägten beide Länder.',
    ),
  ],
  [
    'binnenmarkt',
    'Deutscher Zollverein',
    'Ein großer Markt ohne Zollschranken erleichtert die Massenproduktion. In Deutschland entstand er schrittweise.',
    mc(
      'Welcher Schritt schuf in Deutschland schon vor 1871 einen gemeinsamen Markt ohne Binnenzölle in vielen Staaten?',
      'Die Gründung des Deutschen Zollvereins 1834',
      [
        'Die Gründung des Deutschen Bundes 1815',
        'Die Einführung der Mark als Reichswährung 1873',
        'Der Beschluss zum Schutzzoll im Jahr 1879',
      ],
      'Der Zollverein beseitigte Zölle zwischen seinen Mitgliedern; in den USA bestand der Binnenmarkt schon durch die Union.',
    ),
  ],
  [
    'banken',
    'Universalbank',
    'Um 1900 finanzierten in Deutschland große Banken wie die Deutsche Bank Industrieunternehmen. Sie führten Einlagen- und Wertpapiergeschäfte.',
    write(
      'Wie nennt man Banken, die wie in Deutschland zugleich Kredit-, Einlagen- und Wertpapiergeschäfte betreiben?',
      ['Universalbanken', 'Universalbank', 'die Universalbanken'],
      'Universalbanken vereinen verschiedene Bankgeschäfte unter einem Dach.',
    ),
    'universalbanken',
  ],
  [
    'gerschenkron',
    'Alexander Gerschenkron',
    'Der Wirtschaftshistoriker Alexander Gerschenkron beschäftigte sich mit Ländern, die später als England industrialisierten. Er fragte, wie Nachzügler ohne die gleichen Voraussetzungen wie England aufholen konnten.',
    quote(
      'Welche These fasst dieser Gedanke zusammen?',
      '„Je weiter ein Land zurückliegt, desto mehr müssen Banken oder der Staat die fehlenden Voraussetzungen ersetzen.“',
      'sinngemäße Zusammenfassung zur These Gerschenkrons, nicht wörtlich',
      'Nachzügler können Rückstände durch besondere Institutionen ausgleichen',
      [
        'Alle Länder durchlaufen genau dieselben Schritte in gleichem Tempo',
        'Rückstand macht jede Industrialisierung für immer unmöglich',
        'Nur Länder mit Kolonien können Industrien aufbauen',
      ],
      'Die These erklärt Unterschiede im Weg der Nachzügler; sie wird in der Forschung auch kritisch diskutiert.',
    ),
  ],
  [
    'chandler',
    'Alfred D. Chandler',
    'Der Historiker Alfred Chandler verglich 1990 große Unternehmen in den USA, Großbritannien und Deutschland. Er untersuchte dafür die jeweils größten Firmen über mehrere Jahrzehnte.',
    mc(
      'Wie beschrieb Chandler die Unterschiede zwischen US-amerikanischen und deutschen Großunternehmen?',
      'USA eher wettbewerbsorientiert, Deutschland eher kooperativ',
      [
        'USA ohne Manager, Deutschland nur von Familien geführt',
        'USA ganz staatlich, Deutschland vollständig privat',
        'Beide Länder genau gleich, ohne jeden Unterschied',
      ],
      'Chandler sprach von wettbewerbsorientiertem beziehungsweise kooperativem Managerkapitalismus; in Deutschland spielten Kartelle und Absprachen eine größere Rolle.',
    ),
  ],
  [
    'kartell-trust',
    'Kartell',
    'Beide Länder kannten Zusammenschlüsse von Unternehmen. Rechtlich wurden sie unterschiedlich behandelt.',
    classify(
      'Eher USA oder eher Deutschland? Ordne zu.',
      ['USA', 'Deutschland'],
      [
        ['Kartellverträge gelten vor Gericht als zulässig', 1],
        ['Ein Gesetz richtet sich 1890 gegen Trusts', 0],
        ['Kohlesyndikat regelt Absatz und Preise', 1],
        ['Standard Oil wird 1911 zerschlagen', 0],
      ],
      'In Deutschland galten Kartellabsprachen als rechtmäßig, in den USA bekämpfte man Monopole zunehmend.',
    ),
  ],
  [
    'voraussetzungen',
    'Industrialisierung',
    'Unterschiedliche Ausgangsbedingungen führten zu unterschiedlichen Schwerpunkten. Forschende nutzen sie, um Schwerpunkte beider Länder zu erklären.',
    cause(
      'Verbinde jede Ausgangsbedingung mit ihrer typischen Folge.',
      [
        ['In den USA sind Arbeitskräfte vergleichsweise knapp', 'Maschinen ersetzen früh Handarbeit'],
        ['Deutschland hat starke Technische Hochschulen', 'Forschungsnahe Industrien wie Chemie wachsen'],
        ['Die USA verfügen über riesige Flächen', 'Bahnnetze verbinden weit entfernte Märkte'],
        ['In Deutschland fehlt Kapital bei vielen Gründungen', 'Banken übernehmen eine tragende Rolle'],
      ],
      'Solche Zusammenhänge sind Erklärungsangebote, keine zwingenden Gesetze.',
    ),
  ],
  [
    'etappen',
    'Industrialisierung',
    'Ein Zeitvergleich zeigt, dass beide Länder in kurzer Zeit starke Industrienationen wurden. Die Ausgangslage war in beiden Ländern dennoch sehr verschieden.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus beiden Ländern auf den Zeitstrahl.',
      axis: { min: 1830, max: 1920, tickStep: 20 },
      events: [
        { label: 'Deutscher Zollverein', year: 1834, tolerance: 3 },
        { label: 'Transkontinentalbahn in den USA', year: 1869, tolerance: 1 },
        { label: 'Deutsche Reichsgründung', year: 1871, tolerance: 1 },
        { label: 'Ford: Fließbandfertigung', year: 1913, tolerance: 4 },
      ],
      solution: '1834, 1869, 1871, 1913',
      explanation: 'Der Zollverein kam früh, die US-Bahn fast gleichzeitig mit der Reichsgründung, das Fließband vor dem Ersten Weltkrieg.',
    }),
  ],
  [
    'staat',
    'Schutzzollpolitik',
    'Der Staat griff in beiden Ländern in die Wirtschaft ein, aber nicht auf dieselbe Weise. Zölle, Gesetze und Landvergabe waren dabei Mittel mit unterschiedlichem Gewicht.',
    classify(
      'Gehört die Maßnahme zu den USA oder zu Deutschland?',
      ['USA', 'Deutschland'],
      [
        ['Landvergabe an Siedler und Bahnen im Westen', 0],
        ['Schutzzölle unter Bismarck 1879', 1],
        ['Zölle zum Schutz der jungen Industrie im Norden', 0],
        ['Pflichtversicherung für Arbeiter gegen Krankheit', 1],
      ],
      'Die Sozialversicherung war eine deutsche Besonderheit dieser Jahre.',
    ),
  ],
  [
    'deutung',
    'Industrialisierung',
    'Forschende erklären den Erfolg beider Länder unterschiedlich. Manche betonen Märkte, andere Institutionen oder Bildung.',
    source({
      mode: 'text',
      question: 'Markiere, welche Sätze den Erfolg mit dem Markt und welche mit Institutionen erklären.',
      source: example('Gegenüberstellung von Erklärungsansätzen', 2024),
      categories: ['Markt', 'Institutionen'],
      segments: [
        { text: 'Eine riesige Nachfrage lohnte die Massenfertigung.', category: 'Markt' },
        { text: 'Universitäten und Fachschulen lieferten geschulte Fachleute.', category: 'Institutionen' },
        { text: 'Das Buch hat 300 Seiten.' },
        { text: 'Weite Absatzgebiete senkten die Stückkosten.', category: 'Markt' },
        { text: 'Gesetze und Banken schufen verlässliche Rahmenbedingungen.', category: 'Institutionen' },
      ],
      solution: 'Markt: Nachfrage, Absatzgebiete. Institutionen: Bildung, Gesetze und Banken.',
      explanation: 'Viele Forschende verbinden beide Ansätze, statt nur einen gelten zu lassen.',
    }),
  ],
  [
    'sonderweg',
    'Deutscher Sonderweg',
    'Als „deutschen Sonderweg“ bezeichnet man die These, Deutschland habe sich anders entwickelt als westliche Länder. Historikerinnen und Historiker streiten seit Langem darüber.',
    mc(
      'Was ist bei einem Vergleich beider Industrialisierungen methodisch zu beachten?',
      'Keines der Länder ist automatisch der Maßstab für das andere',
      [
        'Das ältere Industrieland muss immer als das bessere gelten',
        'Nur die Zahlen zu Stahl dürfen verglichen werden',
        'Unterschiede sind grundsätzlich als Fehler zu werten',
      ],
      'Vergleichen heißt Gemeinsamkeiten und Unterschiede begründen, nicht Ranglisten aufstellen.',
    ),
  ],
  [
    'fazit',
    'Industrialisierung',
    'Um 1900 gehörten beide Länder zu den führenden Industrienationen der Welt. Der Weg dorthin war verschieden.',
    sort(
      'Ordne die Schritte eines historischen Vergleichs sinnvoll.',
      [
        'Vergleichsfrage und Zeitraum festlegen',
        'Gemeinsame Kriterien bestimmen',
        'Beide Fälle nach den Kriterien untersuchen',
        'Gemeinsamkeiten und Unterschiede erklären',
        'Ein begründetes Urteil formulieren',
      ],
      'Kriterien kommen vor der Untersuchung, das Urteil erst am Ende.',
    ),
  ],
])

export const GESCHICHTE_ERG_GEGENWART_TEIL2: GeschichteErgTopic[] = [
  { id: 'ge-erg-konstrukt', title: 'Geschichte als Konstrukt', level: 'rs', generate: KONSTRUKT },
  { id: 'ge-erg-altes-reich-1800', title: 'Das Alte Reich um 1800', level: 'ost', generate: ALTES_REICH },
  { id: 'ge-erg-gruenderkrise', title: 'Hochkonjunktur und Gründerkrise', level: 'ost', generate: GRUENDERKRISE },
  { id: 'ge-erg-usa-industrialisierung', title: 'USA: Industrialisierung nach dem Bürgerkrieg', level: 'ost', generate: USA_INDUSTRIE },
  { id: 'ge-erg-usa-deutschland', title: 'Industrialisierung in den USA und Deutschland im Vergleich', level: 'ost', generate: VERGLEICH },
]
