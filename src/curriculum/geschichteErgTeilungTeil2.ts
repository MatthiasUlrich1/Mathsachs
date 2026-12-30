/** Ergänzungsgruppe „teilung“, Teil 2: Aufarbeitung, Zeitzeugen, Ausstellung, Schule, Jugend, Migration. */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause, classify, ergTopic, example, match, mc, multi, quote, sort, source, timeline, write,
} from './geschichteErgTeilungHelpers'

// ---------------------------------------------------------------------------
// Aufarbeitung der DDR-Diktatur in Sachsen-Anhalt
// ---------------------------------------------------------------------------
const AUFARBEITUNG = ergTopic('ddr-aufarbeitung', 'Aufarbeitung der DDR-Diktatur in Sachsen-Anhalt', 'gym', 'Stiftung Gedenkstätten Sachsen-Anhalt', [
  [
    'orte',
    'Zur Stiftung Gedenkstätten Sachsen-Anhalt gehören Orte, die an verschiedene Verbrechen und Unrecht erinnern. Ihre Gedenkarbeit nutzt die Gebäude als Zeugnisse.',
    match(
      'Ordne jedem Gedenkort seinen historischen Bezug zu.',
      [
        ['Moritzplatz in Magdeburg', 'Untersuchungsgefängnis der Staatssicherheit'],
        ['Marienborn', 'Grenzübergangsstelle an der Autobahn zur Bundesrepublik'],
        ['Hötensleben', 'Erhaltene Sperranlagen an der innerdeutschen Grenze'],
        ['Roter Ochse in Halle', 'Gefängnis mit Unrecht in NS-Zeit und DDR'],
      ],
      'Schloss der anhaltischen Fürsten',
      'Alle vier sind Lernorte. In Halle überlagern sich mehrere Verfolgungsepochen an einem Ort.',
    ),
  ],
  [
    'roter-ochse-phasen',
    'Das Gefängnis in Halle wurde von mehreren Herrschaftssystemen genutzt. An solchen Orten muss man jede Zeit für sich untersuchen.',
    sort(
      'Ordne die Nutzungen des Gefängnisses „Roter Ochse“ chronologisch (älteste zuerst).',
      [
        'Zuchthaus und Hinrichtungsstätte im Nationalsozialismus',
        'Nutzung durch die sowjetische Besatzungsmacht',
        'Untersuchungshaft der Staatssicherheit in der DDR',
        'Ort des Gedenkens',
      ],
      'NS-Zeit (bis 1945), sowjetische Nutzung (ab 1945), MfS-Haft (bis 1989), Gedenkstätte (seit 1996).',
    ),
  ],
  [
    'unterscheiden',
    'Manche Gebäude wurden in der NS-Zeit und später erneut als Haftorte genutzt. Gedenkstätten müssen entscheiden, wie sie davon erzählen.',
    mc(
      'Welche Haltung passt zu einer verantwortungsvollen Gedenkarbeit an Orten mit mehreren Verfolgungszeiten?',
      'Jedes Unrecht wird für sich benannt, keines gleichgesetzt oder kleingeredet',
      ['Alle Zeiten gelten als genau gleich, Unterschiede sind unwichtig', 'Nur die jüngste Zeit zählt, ältere Geschichte wird ausgeblendet', 'Opfergruppen werden nach der Zahl gegeneinander aufgerechnet'],
      'Die Opfer haben ein Recht darauf, dass ihr Schicksal eigenständig erzählt wird. Gleichsetzen und Aufrechnen verfälschen.',
    ),
  ],
  [
    'akten',
    'Seit 1992 dürfen Betroffene die Unterlagen einsehen, die die Staatssicherheit über sie angelegt hat. Ein Bundesgesetz regelt Zugang und Datenschutz.',
    multi(
      'Was gilt für die Akteneinsicht nach dem Stasi-Unterlagen-Gesetz? Wähle alle passenden Aussagen aus.',
      ['Betroffene können ihre eigene Akte einsehen', 'Daten unbeteiligter Dritter werden geschützt', 'Forschung und Medien haben unter Bedingungen Zugang'],
      ['Jede Person darf jede Akte frei kopieren', 'Die Akten wurden 1991 vollständig vernichtet'],
      'Das Gesetz trat Ende 1991 in Kraft. Es verbindet Aufklärung mit Schutz der Personen. Seit 2021 verwahrt das Bundesarchiv die Unterlagen.',
    ),
  ],
  [
    'besetzung',
    'Im Dezember 1989 drangen Bürgerinnen und Bürger in Dienststellen der Staatssicherheit ein. Ihr Ziel war, die Beweise zu retten.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge für die Aufarbeitung.',
      [
        ['Akten sollen vernichtet werden', 'Bürgerkomitees besetzen Dienststellen'],
        ['Die Akten werden gesichert', 'Opfer können später Gewissheit über Bespitzelung erhalten'],
        ['Politische Urteile der DDR werden als Unrecht anerkannt', 'Betroffene können rehabilitiert werden'],
        ['Orte von Haft und Grenze bleiben erhalten', 'Spätere Generationen können dort lernen'],
      ],
      'Sicherung der Akten, Rehabilitierung und Gedenkorte sind drei Säulen der Aufarbeitung.',
    ),
  ],
  [
    'rehabilitierung',
    'Viele Menschen wurden in der DDR aus politischen Gründen verurteilt. Nach 1990 konnten sie die Aufhebung des Urteils beantragen.',
    write(
      'Wie nennt man es, wenn ein zu Unrecht verurteilter Mensch nach 1990 von einem Gericht wieder ins Recht gesetzt wird? (Fachwort)',
      ['Rehabilitierung', 'Rehabilitation', 'rehabilitieren'],
      'Die Rehabilitierung hebt das politische Urteil auf und kann Entschädigungen ermöglichen. Sie erkennt das Unrecht öffentlich an.',
    ),
  ],
  [
    'akteure',
    'Aufarbeitung ist eine gemeinsame Aufgabe verschiedener Einrichtungen. Jede hat einen eigenen Schwerpunkt.',
    classify(
      'Wer kümmert sich worum? Ordne die Tätigkeiten zu.',
      ['Gedenkstätte', 'Archiv der Stasi-Unterlagen', 'Beauftragte zur SED-Diktatur'],
      [
        ['Ausstellungen am ehemaligen Haftort zeigen', 0], ['Akten verwahren und Einsicht ermöglichen', 1],
        ['Betroffene zu Rehabilitierung beraten', 2], ['Führungen für Schulklassen anbieten', 0],
        ['Anträge auf Akteneinsicht bearbeiten', 1],
      ],
      'Gedenkstätten vermitteln am Ort, das Archiv verwaltet die Unterlagen (heute im Bundesarchiv), die Landesbeauftragte berät Betroffene und informiert.',
    ),
  ],
  [
    'quellenkritik',
    'Berichte der Staatssicherheit sind wichtige, aber parteiische Quellen. Sie entstanden, um Menschen zu überwachen.',
    source({
      mode: 'evidence',
      question: 'Erfundener Bericht eines Überwachers: Markiere die Stellen, die eine Wertung oder Vermutung des Verfassers statt eine Beobachtung sind.',
      source: example('Bericht „Objekt Gärtner“', 1984),
      statement: 'Der Verfasser vermischt Beobachtung und Unterstellung.',
      segments: [
        { text: 'Gegen 18 Uhr verließ die Person das Haus.' },
        { text: 'Sie trug eine graue Tasche.' },
        { text: 'Offensichtlich führt sie staatsfeindliche Absichten im Schilde.', evidence: true },
        { text: 'Um 18.20 Uhr betrat sie die Bibliothek.' },
        { text: 'Ihr Lächeln beweist, dass sie etwas verbergen will.', evidence: true },
      ],
      solution: 'Unterstellung staatsfeindlicher Absichten und Deutung des Lächelns',
      explanation: 'Zeiten und Wege sind Beobachtungen. „Offensichtlich“ und „beweist“ sind Unterstellungen ohne Beleg.',
    }),
  ],
  [
    'fragen-pruefen',
    'Wer Akten auswertet, muss fragen, wer sie schrieb und wozu. So lässt sich zwischen Beobachtung und Behauptung unterscheiden.',
    classify(
      'Stasi-Akte als Quelle: Sinnvolle Prüffrage oder voreiliger Schluss?',
      ['Sinnvolle Prüffrage', 'Voreiliger Schluss'],
      [
        ['Wer hat den Bericht geschrieben?', 0], ['Alles darin ist sicher wahr', 1],
        ['Welches Ziel hatte der Auftrag?', 0], ['Wer in der Akte steht, war schuldig', 1],
        ['Gibt es Belege außerhalb der Akte?', 0],
      ],
      'Akten dokumentieren die Sicht und die Ziele der Überwacher. Sie müssen mit anderen Quellen geprüft werden.',
    ),
  ],
  [
    'opfer-anerkennung',
    'Aufarbeitung soll auch den Betroffenen gerecht werden. Dazu gehören Beratung und öffentliche Anerkennung.',
    match(
      'Ordne jedem Anliegen Betroffener den passenden Weg zu.',
      [
        ['Wissen, wer über mich berichtet hat', 'Antrag auf Akteneinsicht stellen'],
        ['Ein politisches Urteil aufheben lassen', 'Antrag auf Rehabilitierung bei Gericht'],
        ['Hilfe beim Ausfüllen der Anträge', 'Beratung bei der Landesbeauftragten'],
        ['An die Haft in Halle erinnern', 'Ausstellung in der Gedenkstätte'],
      ],
      'Eintrag in ein Telefonbuch',
      'Einsicht, Gericht, Beratung und Gedenken sind verschiedene Wege mit unterschiedlichen Zuständigkeiten.',
    ),
  ],
  [
    'zeitstrahl',
    'Die Aufarbeitung begann noch während der Friedlichen Revolution. Viele Schritte folgten erst Jahre später.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Aufarbeitung auf den Zeitstrahl.',
      axis: { min: 1985, max: 2010, step: 1, tickStep: 5 },
      events: [
        { label: 'Bürger besetzen Stasi-Dienststellen', year: 1989, tolerance: 0 },
        { label: 'Akteneinsicht wird möglich', year: 1992, tolerance: 1 },
        { label: 'Gedenkstätte Marienborn öffnet', year: 1996, tolerance: 1 },
        { label: 'Stiftung Gedenkstätten beginnt', year: 2007, tolerance: 2 },
      ],
      solution: '1989 Besetzungen, 1992 Akteneinsicht, 1996 Marienborn, 2007 Stiftung',
      explanation: 'Zuerst wurden die Beweise gesichert, dann die Einsicht geregelt, später Gedenkorte und eine Stiftung geschaffen.',
    }),
  ],
  [
    'stiftung-gesetz',
    'Der Landtag von Sachsen-Anhalt schuf 2006 per Gesetz eine Stiftung für die Gedenkstätten. Sie nahm 2007 ihre Arbeit auf.',
    mc(
      'Welchen Auftrag hat die Stiftung Gedenkstätten Sachsen-Anhalt neben der Erinnerung an die NS-Verbrechen?',
      'Über Menschenrechtsverletzungen in Besatzungszeit und SED-Diktatur informieren',
      ['Die Stasi-Akten aus ganz Deutschland verwahren und Anträge darauf bearbeiten', 'Entschädigungen für frühere politische Häftlinge festsetzen und auszahlen', 'Eigene Gerichtsurteile gegen frühere Funktionäre der SED selbst verhängen'],
      'Die Stiftung erinnert an beide Unrechtssysteme. Urteile fällen nur Gerichte, Akten verwaltet das Archiv.',
    ),
  ],
  [
    'gegenwartsbezug',
    'Grenzen, Haft und Überwachung sind für viele Jugendliche heute ferne Themen. Gedenkorte machen sie anschaulich.',
    multi(
      'Was spricht dafür, einen Gedenkort wie Marienborn zu besuchen? Wähle alle passenden Gründe aus.',
      ['Originale Gebäude zeigen, wie die Kontrolle organisiert war', 'Berichte von Betroffenen machen Folgen verständlich', 'Man kann eigene Fragen an Quellen vor Ort prüfen'],
      ['Ein Besuch ersetzt jede weitere Quellenarbeit', 'Der Ort beweist, dass alle DDR-Bürger Täter waren'],
      'Orte, Gegenstände und Zeitzeugen geben Anschauung. Sie müssen mit anderen Quellen eingeordnet werden.',
    ),
  ],
  [
    'stasi',
    'Die Staatssicherheit war ein Werkzeug der SED. Sie überwachte Menschen oft ohne deren Wissen.',
    write(
      'Wie lautet die Abkürzung für das Ministerium für Staatssicherheit der DDR?',
      ['MfS', 'M f S', 'Stasi'],
      'Das MfS betrieb eigene Untersuchungsgefängnisse, etwa in Magdeburg und Halle, und stützte sich auf inoffizielle Mitarbeiter.',
    ),
  ],
  [
    'urteil-quelle',
    'Auch nach 1990 wird über die Aufarbeitung gestritten. Es geht um die Frage, wie viel Erinnern und wie viel Schutz nötig ist.',
    source({
      mode: 'text',
      question: 'Erfundene Debattenbeiträge: Markiere, was für die Öffnung der Akten spricht und was Bedenken äußert.',
      source: example('Diskussion in einer Schulaula', 2021),
      categories: ['für offene Akten', 'Bedenken'],
      segments: [
        { text: 'Wer bespitzelt wurde, hat ein Recht zu erfahren, von wem.', category: 'für offene Akten' },
        { text: 'In den Akten stehen auch private Dinge Unbeteiligter.', category: 'Bedenken' },
        { text: 'Die Stühle stehen heute in Reihen.' },
        { text: 'Nur so lässt sich Unrecht belegen und wiedergutmachen.', category: 'für offene Akten' },
        { text: 'Falsche Einträge könnten Menschen zu Unrecht belasten.', category: 'Bedenken' },
      ],
      solution: 'Offen: Wissen, Beleg. Bedenken: private Daten, falsche Einträge.',
      explanation: 'Das Gesetz versucht beides: Zugang und Schutz. Deshalb werden Namen Dritter oft unkenntlich gemacht.',
    }),
  ],
  [
    'grenze-funktion',
    'Zwischen beiden deutschen Staaten bauten die DDR-Behörden Zäune, Mauern und Wachtürme. In Hötensleben ist ein Stück davon erhalten.',
    mc(
      'Wofür dienten die Sperranlagen wie in Hötensleben vor allem?',
      'Sie sollten die Flucht von DDR-Bürgern in den Westen verhindern',
      ['Sie sollten vor allem einen Angriff westlicher Panzer aufhalten', 'Sie sollten in erster Linie den Warenschmuggel in die DDR stoppen', 'Sie sollten die Zuwanderung aus dem Westen in die DDR begrenzen'],
      'Die DDR stellte ihre Grenzanlagen als Schutz gegen den Westen dar. Tatsächlich richteten sie sich vor allem nach innen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Zeitzeugenaussagen auswerten
// ---------------------------------------------------------------------------
const ZEITZEUGEN = ergTopic('zeitzeugen', 'Zeitzeugenaussagen auswerten', 'gym', 'Zeitzeuge', [
  [
    'quelle-darstellung',
    'Zeitzeugen berichten über Erlebtes, meist viele Jahre später. Damit vermischen sich Erinnerung, späteres Wissen und Deutung.',
    classify(
      'Zeitzeugeninterview von heute über die Wende: Ist die Aussage eher Erlebnis (Quelle) oder spätere Deutung?',
      ['Eigenes Erleben', 'Spätere Deutung'],
      [
        ['„Ich stand am 9. November selbst an der Grenze.“', 0], ['„Heute weiß man, dass die SED längst am Ende war.“', 1],
        ['„Mein Vater hatte Angst, wir sollten leise reden.“', 0], ['„Im Grunde wollte damals jeder die Einheit.“', 1],
        ['„Ich habe die Menschen weinen sehen.“', 0], ['„Rückblickend war das die einzige richtige Lösung.“', 1],
      ],
      'Eigene Wahrnehmungen zeigen, wie es für die Person war. Allgemeine Urteile aus dem Rückblick sind Deutung.',
    ),
  ],
  [
    'erinnerung',
    'Erinnerung arbeitet nicht wie ein Film. Sie verändert sich mit Erfahrungen, Gesprächen und Medienbildern.',
    cause(
      'Verbinde jeden Einfluss mit seiner möglichen Wirkung auf eine Erinnerung.',
      [
        ['Jahrzehnte sind vergangen', 'Daten und Abläufe werden verwechselt'],
        ['Fernsehbilder wurden oft gesehen', 'Fremde Bilder mischen sich mit eigenen Eindrücken'],
        ['Das Urteil über die DDR hat sich geändert', 'Frühere Gefühle werden anders erzählt'],
        ['Die Frage ist suggestiv gestellt', 'Die Antwort passt sich der Erwartung an'],
      ],
      'Zeit, Medien, späteres Urteil und Fragestil können Erinnerungen formen. Deshalb vergleicht man mit anderen Quellen.',
    ),
  ],
  [
    'fragen',
    'Gute Fragen öffnen Erzählungen. Fragen, die die Antwort schon enthalten, lenken die Person.',
    classify(
      'Interview planen: Offene Frage oder Frage, die die Antwort schon vorgibt?',
      ['Offene Frage', 'Lenkende Frage'],
      [
        ['Wie haben Sie den Herbst 1989 erlebt?', 0], ['Sie waren doch bestimmt froh über die Einheit, oder?', 1],
        ['Was hat sich für Sie im Alltag verändert?', 0], ['War die Schule damals nicht schrecklich streng?', 1],
        ['Woran erinnern Sie sich zuerst?', 0], ['Die Stasi hat Sie sicher auch bedroht, stimmt’s?', 1],
      ],
      'Offene Fragen lassen die Person selbst gewichten. Lenkende Fragen legen Gefühle oder Fakten nahe.',
    ),
  ],
  [
    'rechte',
    'Aufnahmen und Berichte betreffen die Persönlichkeit der befragten Person. Deren Rechte sind auch in Schulprojekten zu achten.',
    multi(
      'Was musst du beachten, wenn du ein Interview veröffentlichen willst? Wähle alle passenden Punkte aus.',
      ['Die Person willigt ein und weiß, wofür es genutzt wird', 'Sie kann Aussagen vorher prüfen oder sperren', 'Fremde Fotos und Musik nur mit Erlaubnis nutzen'],
      ['Nach dem Gespräch darf man beliebig viel erfinden', 'Privates über Dritte wird immer ungeprüft veröffentlicht'],
      'Persönlichkeits-, Datenschutz- und Urheberrechte gelten auch für Schülerprojekte. Am besten hält man die Einwilligung schriftlich fest.',
    ),
  ],
  [
    'ablauf',
    'Ein Zeitzeugengespräch lohnt sich, wenn man es vorbereitet und danach prüft. Wer die Aufnahme festhält, kann Aussagen später genau nachprüfen.',
    sort(
      'Ordne die Arbeitsschritte eines Zeitzeugenprojekts in eine sinnvolle Reihenfolge.',
      [
        'Thema klären und Hintergrund recherchieren',
        'Leitfragen entwickeln',
        'Einwilligung einholen und Gespräch führen',
        'Aufnahme verschriftlichen',
        'Aussagen mit anderen Quellen vergleichen und einordnen',
      ],
      'Erst informieren, dann fragen, mit Einwilligung sprechen, sichern, schließlich kritisch einordnen.',
    ),
  ],
  [
    'begriffe',
    'Beim Auswerten helfen Fachbegriffe, die den Umgang mit Erinnerung beschreiben. Sie machen deutlich, dass Erzähltes geprüft und eingeordnet werden muss.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Oral History', 'Forschung mit mündlich erzählten Erinnerungen'],
        ['Transkript', 'Schriftliche Fassung einer Aufnahme'],
        ['Perspektive', 'Standpunkt, von dem aus jemand etwas erlebt hat'],
        ['Triangulation', 'Vergleich mehrerer unabhängiger Quellen'],
      ],
      'Ein Urteil eines Gerichts über ein Ereignis',
      'Oral History sammelt Erinnerungen, das Transkript macht sie prüfbar, Perspektive und Quellenvergleich helfen beim Einordnen.',
    ),
  ],
  [
    'widerspruch',
    'Zwei Menschen können dasselbe Ereignis verschieden erzählen, ohne dass einer lügt. Ihre Lage und ihre Erfahrungen unterschieden sich.',
    mc(
      'Eine frühere Lehrerin und ein früherer Ausreisewilliger schildern die DDR sehr unterschiedlich. Was ist sinnvoll?',
      'Beide Sichtweisen erklären und mit weiteren Quellen prüfen',
      ['Nur den freundlicheren Bericht als richtig übernehmen', 'Den härteren Bericht für erfunden erklären', 'Aus beiden den Mittelwert als Wahrheit nehmen'],
      'Unterschiede entstehen oft aus verschiedenen Lebenslagen. Ein Mittelwert ersetzt keine Prüfung.',
    ),
  ],
  [
    'quelle-sprache',
    'Signalwörter zeigen oft, wie sicher sich jemand ist. Sie helfen beim Einordnen. Auch eine sehr bestimmte Aussage kann trotzdem falsch erinnert sein.',
    source({
      mode: 'text',
      question: 'Erfundene Aussage eines Zeitzeugen: Markiere, was er als sicher darstellt und was er selbst als unsicher kennzeichnet.',
      source: example('Interview mit Herrn K. (Ausschnitt)', 2022),
      categories: ['als sicher dargestellt', 'als unsicher gekennzeichnet'],
      segments: [
        { text: 'Ich habe damals in einem Werk in Magdeburg gearbeitet.', category: 'als sicher dargestellt' },
        { text: 'Vielleicht war es im Oktober, genau weiß ich es nicht.', category: 'als unsicher gekennzeichnet' },
        { text: 'Möchten Sie noch einen Tee?' },
        { text: 'Mein Bruder ging im Sommer über Ungarn weg.', category: 'als sicher dargestellt' },
        { text: 'Ich glaube, mein Chef hat mitgehört, beweisen kann ich es nicht.', category: 'als unsicher gekennzeichnet' },
      ],
      solution: 'Sicher: Arbeit im Werk, Weggang des Bruders. Unsicher: Monat, Mithören des Chefs.',
      explanation: '„Vielleicht“ und „ich glaube“ sind Warnzeichen. Auch als sicher Dargestelltes sollte man nach Möglichkeit prüfen.',
    }),
  ],
  [
    'grenzen',
    'Zeitzeugen berichten aus ihrer eigenen Lage. Wer daraus Schlüsse zieht, muss überlegen, wofür ein Bericht sprechen kann.',
    mc(
      'Du hast ein einziges Interview über die Versorgung in der DDR. Was darfst du daraus schließen?',
      'So erlebte diese Person die Versorgung; andere Fälle sind zu prüfen',
      ['So war die Versorgung überall in der DDR ohne jede Ausnahme', 'Alle Menschen aus diesem Ort dachten genau wie diese Person', 'Die Staatsstatistik muss deshalb falsch gewesen sein'],
      'Aus einem Einzelfall folgt keine allgemeine Aussage. Man braucht weitere Stimmen und andere Quellen.',
    ),
  ],
  [
    'pruefung',
    'Ein Zeitungsartikel aus dem gleichen Monat und eine Erinnerung von heute haben verschiedene Stärken. Deshalb zieht man beide heran und vergleicht sie.',
    classify(
      'Was leistet die Quelle besser? Ordne zu.',
      ['Erinnerung heute', 'Dokument von damals'],
      [
        ['Zeigt, wie sich jemand später damit auseinandersetzt', 0], ['Nennt Datum und Wortlaut aus der Zeit', 1],
        ['Erzählt von Gefühlen, die nirgends notiert wurden', 0], ['Zeigt, was damals öffentlich gesagt werden durfte', 1],
        ['Erklärt Zusammenhänge aus dem Rückblick', 0],
      ],
      'Beide ergänzen sich. Amtliche Texte aus der DDR waren zensiert, Erinnerungen entstanden mit späterem Wissen.',
    ),
  ],
  [
    'leitfaden',
    'Eine gute Vorbereitung hilft, nichts Wichtiges zu vergessen. Sie lässt trotzdem Raum für spontane Nachfragen. So bleiben mehrere Gespräche miteinander vergleichbar.',
    write(
      'Wie nennt man die vorbereitete Liste von Fragen und Themen für ein Interview? (ein Wort)',
      ['Leitfaden', 'Interviewleitfaden', 'Fragenleitfaden', 'Fragebogen', 'Fragenkatalog'],
      'Er sichert, dass die Kernfragen gestellt werden. Die befragte Person soll trotzdem frei erzählen können.',
    ),
  ],
  [
    'medienbericht',
    'Auch Filme und Ausstellungen nutzen Zeitzeugen. Sie wählen aus, kürzen und ordnen die Aussagen an.',
    mc(
      'Ein Dokumentarfilm zeigt aus einem langen Interview nur zwei Sätze. Was solltest du bedenken?',
      'Die Auswahl und der Zusammenhang können die Wirkung verändern',
      ['Kurze Ausschnitte sind stets genauer als lange Gespräche', 'Echte Sätze wirken immer gleich, egal wie man sie schneidet', 'Ein Schnitt beweist, dass das Interview erfunden ist'],
      'Schnitt und Musik lenken die Deutung. Man fragt, was fehlt und in welchem Zusammenhang gesprochen wurde.',
    ),
  ],
  [
    'phasen',
    'Die Befragten haben verschiedene Zeiten erlebt. Wer 1989 zehn war, erinnert anders als jemand, der damals dreißig war.',
    timeline({
      mode: 'place',
      question: 'Erfundene Zeitzeugin Frau M.: 1954 geboren, mit 14 in die FDJ, mit 35 den Mauerfall erlebt, mit 68 interviewt. Lege die Stationen und den Volksaufstand auf den Zeitstrahl.',
      axis: { min: 1950, max: 2030, step: 1, tickStep: 20 },
      events: [
        { label: 'Volksaufstand in der DDR', year: 1953, tolerance: 0 },
        { label: 'Frau M. tritt in die FDJ ein', year: 1968, tolerance: 2 },
        { label: 'Frau M. erlebt den Mauerfall', year: 1989, tolerance: 1 },
        { label: 'Frau M. gibt ein Interview', year: 2022, tolerance: 2 },
      ],
      solution: '1953 Volksaufstand, 1968 FDJ, 1989 Mauerfall, 2022 Interview',
      explanation: '1954 + 14 = 1968, 1954 + 35 = 1989, 1954 + 68 = 2022. Zwischen Erlebnis und Interview liegen Jahrzehnte.',
    }),
  ],
  [
    'quelle-urheber',
    'Vor dem Deuten steht die Frage, wer spricht, wann, zu wem und warum. Erst diese Angaben zeigen, was die Aussage leisten kann.',
    multi(
      'Welche Angaben gehören zur Quellenkritik eines Interviews? Wähle alle passenden aus.',
      ['Wann und wo das Gespräch stattfand', 'Welche Rolle die Person damals hatte', 'Wer die Fragen stellte und warum'],
      ['Ob die Aussagen zur eigenen Meinung passen', 'Wie spannend die Person erzählen kann'],
      'Zeit, Ort, Rolle und Anlass helfen zu verstehen, was eine Aussage leisten kann.',
    ),
  ],
  [
    'quelle-bezug',
    'Ein Interview kann Quelle für verschiedene Fragen sein. Was es beantworten kann, hängt davon ab, was die Person erlebt hat.',
    match(
      'Ordne jeder Forschungsfrage die passende Zeitzeugin oder den passenden Zeitzeugen zu.',
      [
        ['Wie verlief der Alltag im Betrieb?', 'Eine frühere Arbeiterin aus einem Werk'],
        ['Wie erlebten Kinder den Schulunterricht?', 'Jemand, der damals die Schulbank drückte'],
        ['Wie lief die Arbeit in einer Kirchengemeinde?', 'Ein Gemeindemitglied aus dieser Zeit'],
        ['Wie erlebten Rentner den Umbruch?', 'Jemand, der damals schon im Ruhestand war'],
      ],
      'Eine Person, die erst 2010 geboren wurde',
      'Wer selbst dabei war, kann eigene Wahrnehmungen schildern. Später Geborene kennen es nur aus Erzählungen oder Büchern.',
    ),
  ],
  [
    'dokumentieren',
    'Zu jedem Gespräch gehören Angaben, die man später braucht. Ohne sie lässt sich eine Aufnahme kaum verwenden.',
    classify(
      'Gehört es ins Protokoll zum Interview oder nicht?',
      ['Gehört ins Protokoll', 'Gehört nicht hinein'],
      [
        ['Datum und Ort des Gesprächs', 0], ['Deine Meinung, ob die Person sympathisch ist', 1],
        ['Name oder Kürzel der befragten Person', 0], ['Deine Vermutung, was sie verschweigt', 1],
        ['Vereinbarung zur Nutzung der Aussagen', 0],
      ],
      'Ort, Zeit, Person und Einwilligung sichern die Nachprüfbarkeit und die Rechte der Befragten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Eine Geschichtsausstellung gestalten
// ---------------------------------------------------------------------------
const AUSSTELLUNG = ergTopic('ausstellung', 'Eine Geschichtsausstellung gestalten', 'rs', 'Ausstellung', [
  [
    'ablauf',
    'Eine Ausstellung entsteht in Schritten. Erst wenn die Frage klar ist, weiß man, was gezeigt werden soll.',
    sort(
      'Ordne die Schritte für eine eigene Ausstellung in eine sinnvolle Reihenfolge.',
      [
        'Thema und Leitfrage festlegen',
        'Quellen und Objekte suchen und prüfen',
        'Auswahl treffen und Rechte klären',
        'Texte schreiben und Stationen gestalten',
        'Ausstellung eröffnen und Rückmeldungen sammeln',
      ],
      'Von der Frage über Material und Gestaltung bis zur Rückmeldung der Besucher.',
    ),
  ],
  [
    'elemente',
    'Eine Ausstellung spricht mit Objekten, Bildern und kurzen Texten. Jedes Element hat eine andere Aufgabe.',
    match(
      'Ordne jedem Element der Ausstellung seine Aufgabe zu.',
      [
        ['Leitfrage', 'Sagt, was die Ausstellung klären will'],
        ['Exponat', 'Ausgestellter Gegenstand oder Dokument'],
        ['Objektschild', 'Nennt, was etwas ist, woher und wann'],
        ['Einführungstext', 'Führt kurz in das Thema und die Frage ein'],
      ],
      'Legt den Preis für den Eintritt fest',
      'Besucher sollen rasch verstehen, worum es geht und was sie sehen.',
    ),
  ],
  [
    'text-gut',
    'In Ausstellungen lesen viele Menschen im Stehen. Deshalb müssen Texte kurz und klar sein.',
    classify(
      'Gute oder schlechte Regel für Ausstellungstexte? Ordne zu.',
      ['Gute Regel', 'Schlechte Regel'],
      [
        ['Kurze Sätze und bekannte Wörter', 0], ['Jede Tafel mit mindestens zwei Seiten Text', 1],
        ['Fachwörter erklären', 0], ['Quellen ohne Herkunft abdrucken', 1],
        ['Wichtiges zuerst schreiben', 0], ['Meinungen als sichere Fakten ausgeben', 1],
      ],
      'Verständlich, knapp und belegt: So können Besucher selbst urteilen.',
    ),
  ],
  [
    'beschriftung',
    'Ein Schild soll Besuchern helfen, ein Objekt richtig einzuordnen. Ohne Angaben bleibt ein Gegenstand stumm.',
    multi(
      'Was gehört auf ein gutes Objektschild zu einem alten Schulranzen? Wähle alle passenden Angaben aus.',
      ['Ungefähres Entstehungsjahr', 'Herkunft, zum Beispiel Familie oder Sammlung', 'Kurze Einordnung, wie er genutzt wurde'],
      ['Eine ausgedachte Geschichte für mehr Spannung', 'Die Meinung eines Besuchers, ob er schön ist'],
      'Datum, Herkunft und Nutzung machen aus einem Ding eine Quelle.',
    ),
  ],
  [
    'darstellung-quelle',
    'In einer Ausstellung stehen Originale neben Erklärungen von heute. Beides muss man unterscheiden können.',
    classify(
      'Ausstellung zur DDR-Zeit: Quelle aus der Zeit oder Darstellung von heute?',
      ['Quelle aus der Zeit', 'Darstellung von heute'],
      [
        ['Ein Schulheft von 1975', 0], ['Die Erklärtafel des Ausstellungsteams', 1],
        ['Ein Foto einer Jugendweihe von 1980', 0], ['Ein Modell, das Schüler 2024 gebaut haben', 1],
        ['Ein Brief an die Verwandten von 1961', 0],
      ],
      'Quellen stammen aus der untersuchten Zeit, Darstellungen erklären sie später.',
    ),
  ],
  [
    'rechte',
    'Viele Fotos gehören jemandem. Wer sie zeigt, muss auf Rechte und auf abgebildete Personen achten.',
    mc(
      'Du möchtest ein Familienfoto von 1970 ausstellen. Was solltest du zuerst tun?',
      'Die Familie um Erlaubnis fragen und die Herkunft nennen',
      ['Das Foto ohne Hinweis kopieren und als eigenes ausgeben', 'Die Gesichter vergrößern und im Internet verteilen', 'Das Jahr erfinden, damit es älter wirkt'],
      'Erlaubnis und Quellenangabe schützen die Rechte der Beteiligten und machen die Ausstellung glaubwürdig.',
    ),
  ],
  [
    'auswahl',
    'Jede Ausstellung wählt aus. Was gezeigt wird und was fehlt, prägt das Bild der Vergangenheit.',
    source({
      mode: 'text',
      question: 'Erfundene Besucherstimmen zur Ausstellung „Unser Dorf 1990“: Markiere Lob und Kritik.',
      source: example('Gästebuch', 2024),
      categories: ['Lob', 'Kritik'],
      segments: [
        { text: 'Die alten Fotos haben mir sofort gezeigt, wie es damals aussah.', category: 'Lob' },
        { text: 'Die Sicht der Menschen ohne Arbeit fehlt ganz.', category: 'Kritik' },
        { text: 'Liebe Grüße aus Halle!' },
        { text: 'Die Tafeln sind kurz und gut verständlich.', category: 'Lob' },
        { text: 'Bei vielen Objekten steht nicht, woher sie kommen.', category: 'Kritik' },
      ],
      solution: 'Lob: anschauliche Fotos, verständliche Tafeln. Kritik: fehlende Sicht, fehlende Herkunft.',
      explanation: 'Rückmeldungen zeigen, welche Perspektiven und Angaben noch ergänzt werden sollten.',
    }),
  ],
  [
    'perspektive',
    'Geschichte wird von verschiedenen Menschen verschieden erlebt. Eine Ausstellung sollte das sichtbar machen.',
    mc(
      'Eure Ausstellung zum Alltag 1989 zeigt nur Fotos von Feiern. Was wäre eine sinnvolle Ergänzung?',
      'Auch Sorgen, Arbeitsplatzverlust und kritische Stimmen zeigen',
      ['Noch mehr Fotos von Feiern in größerem Format aufhängen', 'Alle Texte entfernen, damit nichts ablenkt', 'Erfundene Zitate berühmter Politiker hinzufügen'],
      'Mehrere Perspektiven verhindern ein einseitiges Bild.',
    ),
  ],
  [
    'stationen-zeit',
    'Ein Zeitstrahl als Wandstation hilft Besuchern, Ereignisse einzuordnen. Dafür müssen die Daten stimmen.',
    timeline({
      mode: 'place',
      question: 'Für eine Ausstellung zur deutschen Teilung: Lege die Wandtafeln auf den Zeitstrahl.',
      axis: { min: 1940, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'Zwei deutsche Staaten', year: 1949, tolerance: 1 },
        { label: 'Bau der Mauer', year: 1961, tolerance: 1 },
        { label: 'Öffnung der Grenze', year: 1989, tolerance: 0 },
        { label: 'Deutsche Einheit', year: 1990, tolerance: 0 },
      ],
      solution: '1949 zwei Staaten, 1961 Mauer, 1989 Grenzöffnung, 1990 Einheit',
      explanation: 'Die Tafeln ordnen die Teilung von der Gründung bis zur Einheit.',
    }),
  ],
  [
    'zielgruppe',
    'Wer besucht die Ausstellung? Davon hängen Sprache, Länge und Gestaltung ab. Deshalb plant man das Publikum von Anfang an mit.',
    cause(
      'Verbinde die Zielgruppe oder Lage mit der passenden Gestaltung.',
      [
        ['Kinder kommen zu Besuch', 'Große Bilder und Stationen zum Anfassen'],
        ['Die Ausstellung steht im Flur', 'Kurze Texte, die man im Vorbeigehen lesen kann'],
        ['Ältere Menschen mit schwacher Sehkraft', 'Große Schrift mit starkem Kontrast'],
        ['Wenige Originale sind vorhanden', 'Kopien mit klarem Hinweis auf die Vorlage'],
      ],
      'Gute Ausstellungen denken vom Publikum her und kennzeichnen Kopien ehrlich.',
    ),
  ],
  [
    'quelle-original',
    'Kopien und Originale wirken verschieden. Ehrliche Schilder sagen, was man vor sich hat.',
    quote(
      'Welche Angabe fehlt auf diesem Schild?',
      '„Brief aus Sachsen-Anhalt. Sehr wertvoll!“',
      'Erfundenes Objektschild',
      'Wann der Brief geschrieben wurde und von wem er stammt',
      ['Wie viel der Brief beim Verkauf einbringen würde', 'Welche Farbe das Briefpapier heute noch hat', 'Wie viele Menschen ihn schon angesehen haben'],
      'Ohne Datum und Herkunft kann man den Brief nicht einordnen. „Sehr wertvoll“ ist nur ein Urteil.',
    ),
  ],
  [
    'museum-besuch',
    'Auch fremde Ausstellungen kann man kritisch lesen. Man fragt, wer sie gemacht hat und was sie zeigen will.',
    multi(
      'Du untersuchst eine Ausstellung zur Zeitgeschichte. Welche Fragen helfen dabei? Wähle alle passenden aus.',
      ['Wer hat die Ausstellung gemacht?', 'Welche Stimmen kommen nicht vor?', 'Womit werden die Aussagen belegt?'],
      ['Wie groß ist der größte Raum?', 'Wie modern sehen die Vitrinen aus?'],
      'Urheber, Auswahl und Belege zeigen, wie eine Darstellung zustande kommt.',
    ),
  ],
  [
    'kurator',
    'Eine Ausstellung hat eine verantwortliche Person. Sie plant, wählt aus und ordnet die Stücke.',
    write(
      'Wie nennt man eine Person, die für eine Ausstellung Material auswählt, ordnet und erklärt? (ein Wort)',
      ['Kurator', 'Kuratorin', 'der Kurator', 'die Kuratorin', 'Kurator oder Kuratorin'],
      'Wer kuratiert, trifft eine Auswahl und sollte sie den Besuchern offenlegen.',
    ),
  ],
  [
    'medien',
    'Ausstellungen nutzen verschiedene Medien. Jedes kann etwas anderes besonders gut zeigen.',
    match(
      'Ordne jedem Medium zu, wofür es sich besonders eignet.',
      [
        ['Hörstation', 'Erinnerungen in der Stimme der Erzählenden hören'],
        ['Zeitleiste', 'Ereignisse in ihrer Reihenfolge überblicken'],
        ['Vitrine', 'Empfindliche Originale geschützt zeigen'],
        ['Karte', 'Orte und Grenzen räumlich darstellen'],
      ],
      'Gerüche von früher erlebbar machen',
      'Das Medium richtet sich nach dem, was man zeigen will.',
    ),
  ],
  [
    'quellen-pruefen',
    'Bevor etwas in die Ausstellung kommt, wird es geprüft. Ungeprüfte Funde können Besucher irreführen.',
    classify(
      'Kann das Fundstück so in die Ausstellung, oder musst du erst nachforschen?',
      ['Gut belegt', 'Erst nachforschen'],
      [
        ['Ein Foto mit Datum und Namen der Fotografin', 0], ['Ein Zettel aus dem Internet ohne Herkunft', 1],
        ['Eine Urkunde aus dem Familienarchiv mit Stempel', 0], ['Ein Zitat ohne Angabe, wer es sagte', 1],
        ['Ein Zeitungsausschnitt mit Name und Datum der Zeitung', 0],
      ],
      'Herkunft und Zeit machen ein Stück überprüfbar. Fehlen sie, sucht man nach weiteren Belegen oder lässt es weg.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Schule und Rollenbilder im geteilten Deutschland
// ---------------------------------------------------------------------------
const SCHULE = ergTopic('jugend-schule', 'Schule und Rollenbilder im geteilten Deutschland', 'rs', 'Polytechnische Oberschule', [
  [
    'schulsystem',
    'In der DDR gingen fast alle Kinder gemeinsam in eine Schule bis Klasse 10. In der Bundesrepublik trennten sich die Wege meist früher.',
    classify(
      'Schule im geteilten Deutschland: DDR oder Bundesrepublik?',
      ['DDR', 'Bundesrepublik'],
      [
        ['Zehnklassige Polytechnische Oberschule für fast alle', 0], ['Volksschule, Realschule oder Gymnasium', 1],
        ['Regelmäßiger Unterrichtstag in einem Betrieb', 0], ['Jedes Land entscheidet über seine Schulen', 1],
        ['Wehrunterricht ab 1978', 0],
      ],
      'Die DDR hatte ein zentral gelenktes, einheitliches Schulsystem. In der Bundesrepublik sind die Länder zuständig.',
    ),
  ],
  [
    'abkuerzungen',
    'Im DDR-Schulalltag kamen viele Abkürzungen vor. Sie bezeichnen Schularten und Fächer.',
    match(
      'Ordne jeder Abkürzung aus der DDR-Schule die Bedeutung zu.',
      [
        ['POS', 'Zehnklassige Schule für fast alle Kinder'],
        ['EOS', 'Weg zum Abitur für wenige ausgewählte Jugendliche'],
        ['ESP', 'Unterricht über Arbeit in der Produktion'],
        ['UTP', 'Praktischer Tag in einem Betrieb'],
      ],
      'Private Schule mit Schulgeld',
      'ESP und UTP verbanden Schule und Arbeit. Ob jemand zur EOS durfte, hing auch von politischem Verhalten ab.',
    ),
  ],
  [
    'ziele',
    'Die DDR-Schule wollte nicht nur Wissen vermitteln. Sie sollte junge Menschen im Sinn des Staates erziehen.',
    multi(
      'Welche Ziele hatte die Erziehung in der DDR-Schule? Wähle alle passenden aus.',
      ['Treue zum sozialistischen Staat', 'Vorbereitung auf die Arbeit in der Produktion', 'Bereitschaft zur Landesverteidigung'],
      ['Freie Wahl zwischen Parteien im Unterricht', 'Unabhängigkeit der Schulen von der Politik'],
      'Politik bestimmte den Unterricht mit. Freie Kritik am Staat war nicht erwünscht.',
    ),
  ],
  [
    'koedukation',
    'Gemeinsamer Unterricht für Mädchen und Jungen heißt Koedukation. Er war nicht überall von Anfang an üblich.',
    mc(
      'Wie entwickelte sich der gemeinsame Unterricht von Mädchen und Jungen?',
      'Er wurde in der DDR früh üblich, in vielen Westländern erst später',
      ['Er war in beiden Staaten bis 1990 streng verboten', 'Nur im Westen gab es ihn von Anfang an überall', 'In der DDR wurden Jungen und Mädchen stets getrennt'],
      'Im Westen führten viele Länder ihn erst in den 1950er bis 1970er Jahren ein.',
    ),
  ],
  [
    'frauenrolle-gesetz',
    'Das Grundgesetz verspricht Gleichberechtigung. Im Familienrecht der Bundesrepublik wurde das nur schrittweise umgesetzt.',
    sort(
      'Ordne die Schritte zur Gleichberechtigung in der Bundesrepublik chronologisch (ältestes zuerst).',
      [
        'Das Grundgesetz nennt Männer und Frauen gleichberechtigt',
        'Der Ehemann darf die Arbeitsstelle seiner Frau nicht mehr kündigen',
        'Berufstätigkeit der Frau hängt nicht mehr an Haushaltspflichten',
      ],
      '1949 Grundgesetz, 1958 Gleichberechtigungsgesetz, 1977 Reform des Eherechts.',
    ),
  ],
  [
    'frauen-bild',
    'Rollenbilder zeigen, was eine Gesellschaft von Frauen und Männern erwartet. Ost und West setzten verschiedene Schwerpunkte.',
    classify(
      'Welches Rollenbild passt eher zu DDR, welches eher zur Bundesrepublik der 1950er Jahre?',
      ['DDR', 'Bundesrepublik (1950er)'],
      [
        ['Frauen sollen in der Regel berufstätig sein', 0], ['Der Mann verdient, die Frau führt den Haushalt', 1],
        ['Kinderkrippen und Horte werden ausgebaut', 0], ['Viele Mütter bleiben nach der Heirat zu Hause', 1],
        ['Frauen arbeiten häufig in technischen Berufen', 0],
      ],
      'Die DDR brauchte Arbeitskräfte und förderte Frauenarbeit, die Hauptlast im Haushalt blieb aber meist bei Frauen. Im Westen galt lange das Hausfrauenmodell.',
    ),
  ],
  [
    'doppelbelastung',
    'Berufstätigkeit und Haushalt trafen in vielen Familien aufeinander. Auch wo Frauen arbeiteten, blieb die Aufgabenteilung oft ungleich.',
    write(
      'Wie nennt man es, wenn jemand Beruf und Haushalt mit Kindern weitgehend allein stemmt? (ein Wort, „Doppel…“)',
      ['Doppelbelastung', 'doppelte Belastung', 'Doppelte Belastung'],
      'Viele Frauen in der DDR arbeiteten voll und erledigten zusätzlich den größten Teil der Hausarbeit.',
    ),
  ],
  [
    'jugendweihe-schule',
    'Die Jugendweihe war eine weltliche Feier für etwa 14-Jährige. Dabei sprachen die Jugendlichen ein Gelöbnis auf den Staat.',
    mc(
      'Warum meldeten sich in der DDR auch viele kirchlich geprägte Jugendliche zur Jugendweihe an?',
      'Ohne Teilnahme drohten Nachteile bei Ausbildung und Abitur',
      ['Die Kirchen verlangten sie als Ersatz für die Taufe', 'Sie war die einzige Möglichkeit, Ferien zu bekommen', 'Nur mit ihr durfte man einen Personalausweis besitzen'],
      'Die Jugendweihe wurde ab den späten 1950er Jahren beinahe zur Pflicht. Die freiwillige Form täuschte über den Druck hinweg.',
    ),
  ],
  [
    'quelle-mutter',
    'Aussagen über Mädchen und Jungen verraten die Erwartungen ihrer Zeit. Solche Sätze prägten, welche Wege Kinder für möglich hielten.',
    source({
      mode: 'text',
      question: 'Erfundene Aussagen aus den 1950er und 1960er Jahren: Markiere, was ein traditionelles und was ein gleichberechtigtes Rollenbild zeigt.',
      source: example('Elternabend', 1964),
      categories: ['traditionell', 'gleichberechtigt'],
      segments: [
        { text: 'Ein Mädchen braucht kein Abitur, es heiratet doch.', category: 'traditionell' },
        { text: 'Unsere Tochter soll Ingenieurin werden dürfen wie jeder andere.', category: 'gleichberechtigt' },
        { text: 'Die Sitzung beginnt um sieben Uhr.' },
        { text: 'Kochen ist Sache der Mädchen, Werken die der Jungen.', category: 'traditionell' },
        { text: 'Beide sollen lernen, ein Fahrrad zu reparieren und zu kochen.', category: 'gleichberechtigt' },
      ],
      solution: 'Traditionell: kein Abitur, Kochen nur Mädchen. Gleichberechtigt: Ingenieurin, beide lernen beides.',
      explanation: 'Feste Zuweisungen nach Geschlecht sind traditionell. Gleiche Chancen für alle sind das Gegenteil.',
    }),
  ],
  [
    'bildung-west',
    'Um 1964 warnten Fachleute vor zu wenig höherer Bildung. Benachteiligung hing oft mit dem Elternhaus und dem Geschlecht zusammen.',
    multi(
      'Welche Gruppen hatten in der Bundesrepublik um 1960 besonders schlechte Chancen auf höhere Bildung? Wähle alle passenden aus.',
      ['Kinder aus Arbeiterfamilien', 'Mädchen, besonders auf dem Land'],
      ['Söhne von Professoren in Großstädten', 'Kinder wohlhabender Kaufleute', 'Alle Jugendlichen ausnahmslos gleich'],
      'Herkunft, Geschlecht und Wohnort beeinflussten den Bildungsweg. Seit den 1960er Jahren wurde das Schulwesen ausgebaut.',
    ),
  ],
  [
    'ddr-zugang',
    'Auch in der DDR waren Bildungswege nicht für alle gleich offen. Plätze für den Weg zum Abitur waren begrenzt.',
    mc(
      'Was spielte in der DDR beim Zugang zum Abitur neben den Noten eine wichtige Rolle?',
      'Das politische Verhalten und die Herkunft der Familie',
      ['Die Höhe des Schulgeldes, das die Eltern zahlen konnten', 'Ein Losverfahren, das die Schule jedes Jahr neu durchführte', 'Allein die sportliche Leistung in einem Sportverein'],
      'Die Schule war kostenlos, doch der Staat lenkte den Zugang zur höheren Bildung nach eigenen Vorstellungen.',
    ),
  ],
  [
    'zeitstrahl',
    'Schule veränderte sich in beiden Staaten in mehreren Schüben. Jede Reform hatte eigene Ziele und Gründe.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Schul- und Jugendpolitik auf den Zeitstrahl.',
      axis: { min: 1945, max: 1985, step: 1, tickStep: 10 },
      events: [
        { label: 'DDR führt die POS ein', year: 1959, tolerance: 1 },
        { label: 'West: Hauptschule vereinbart', year: 1964, tolerance: 2 },
        { label: 'DDR führt Wehrunterricht ein', year: 1978, tolerance: 1 },
        { label: 'DDR führt staatliche Jugendweihe ein', year: 1955, tolerance: 1 },
      ],
      solution: '1955 Jugendweihe, 1959 POS, 1964 Hauptschulbeschluss, 1978 Wehrunterricht',
      explanation: 'Ost und West ordneten ihre Schulen neu, mit verschiedenen Zielen.',
    }),
  ],
  [
    'ursachen-ausbau',
    'Bildungsreformen hatten Gründe in Wirtschaft und Politik. Beide Staaten reagierten auf ihren eigenen Bedarf.',
    cause(
      'Verbinde jede Lage mit der passenden Veränderung.',
      [
        ['Die DDR will Schule und Arbeitswelt verbinden', 'Schüler haben Unterricht in Betrieben'],
        ['In der DDR fehlen Arbeitskräfte', 'Frauen werden für den Beruf geworben'],
        ['In der Bundesrepublik gibt es zu wenige Abiturienten', 'Gymnasien und Hochschulen werden ausgebaut'],
        ['Frauenbewegungen fordern gleiche Rechte', 'Gesetze zum Eherecht werden geändert'],
      ],
      'Bedarf an Arbeitskräften und gesellschaftlicher Druck trieben Änderungen in beiden Staaten an.',
    ),
  ],
  [
    'alltag-pioniere',
    'Zum DDR-Schulalltag gehörten Kinder- und Jugendorganisationen. Fast alle Kinder wurden dort Mitglied.',
    write(
      'Zur Pionierorganisation der DDR gehörten Kinder ab Klasse 1 mit blauem Halstuch. Wie hießen diese jüngsten Pioniere? (… pioniere)',
      ['Jungpioniere', 'Junge Pioniere', 'Jung-Pioniere'],
      'Die Pionierorganisation war eng mit der Schule verbunden. Später folgte meist der Eintritt in die FDJ.',
    ),
  ],
  [
    'vergleich-begriffe',
    'Schulwege sahen in Ost und West verschieden aus. Manche Begriffe gehörten nur zu einem Staat.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Gymnasium (West)', 'Schulart, die zum Abitur führt'],
        ['Hauptschule', 'Schulart, die auf eine Berufsausbildung vorbereitet'],
        ['Wehrunterricht', 'DDR-Fach zur militärischen Vorbereitung'],
        ['Koedukation', 'Mädchen und Jungen lernen gemeinsam'],
      ],
      'Unterricht allein durch Eltern zu Hause',
      'Die Begriffe zeigen, wie verschieden Schule organisiert war und was sich angeglichen hat.',
    ),
  ],
  [
    'quelle-plan',
    'Schulpläne zeigen, was ein Staat von seinen Schülern erwartete. Neben Fächern standen auch Feiern und Übungen darin.',
    classify(
      'Erfundener Stundenplan: Dient der Eintrag eher der Fachbildung oder der politischen Erziehung?',
      ['Fachbildung', 'Politische Erziehung'],
      [
        ['Mathematik: Gleichungen lösen', 0], ['Appell mit Treuegelöbnis zum Staat', 1],
        ['Physik: Stromkreise untersuchen', 0], ['Übung zur Landesverteidigung', 1],
        ['Deutsch: Gedichte lesen', 0],
      ],
      'Fachunterricht und politische Ziele waren in der DDR verbunden. Appelle und Wehrübungen dienten vor allem der Erziehung.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Jugend zwischen FDJ, Kirche und Popkultur
// ---------------------------------------------------------------------------
const IDENTITAET = ergTopic('jugend-identitaet', 'Jugend zwischen FDJ, Kirche und Popkultur', 'rs', 'Freie Deutsche Jugend', [
  [
    'organisationen',
    'Junge Menschen suchten Gemeinschaft an verschiedenen Orten. In der DDR war nicht jeder Ort gleich frei.',
    match(
      'Ordne jedem Begriff aus der DDR-Jugend seine Beschreibung zu.',
      [
        ['FDJ', 'Staatliche Jugendorganisation in der DDR'],
        ['Junge Gemeinde', 'Evangelische Jugendarbeit in Kirchengemeinden'],
        ['Thälmann-Pioniere', 'Organisation für ältere Kinder der DDR-Schulen'],
        ['Jugendweihe', 'Weltliche Feier mit Gelöbnis um das 14. Lebensjahr'],
      ],
      'Ein Verein für Segelflug in den USA',
      'Die FDJ war politisch gelenkt, kirchliche Gruppen boten einen eigenen Raum.',
    ),
  ],
  [
    'fdj-druck',
    'Die FDJ war die staatliche Jugendorganisation der DDR. Ihr gehörte der größte Teil der Jugendlichen an.',
    mc(
      'Warum traten viele Jugendliche in der DDR der FDJ bei?',
      'Sie bot Gemeinschaft, und ohne sie drohten Nachteile',
      ['Ohne Mitgliedschaft durfte niemand zur Schule gehen', 'Ein Gesetz schrieb den Eintritt für alle Jugendlichen vor', 'Die Kirchen verlangten den Eintritt als Bedingung'],
      'Die Motive waren gemischt: Freizeit, Freunde und Aussicht auf Ausbildung oder Studium.',
    ),
  ],
  [
    'junge-gemeinde-1953',
    'Anfang 1953 ging die SED hart gegen die kirchliche Jugendarbeit vor. Im Sommer wurden Maßnahmen zurückgenommen.',
    mc(
      'Was geschah Anfang 1953 manchen Oberschülern der Jungen Gemeinde?',
      'Sie wurden vom Unterricht ausgeschlossen',
      ['Sie erhielten ein staatliches Stipendium', 'Sie wurden zu Lehrern ernannt', 'Sie durften als erste ins westliche Ausland reisen'],
      'Die SED sah in der Jungen Gemeinde eine Konkurrenz. Im Zuge des Neuen Kurses mussten die Ausgeschlossenen wieder aufgenommen werden.',
    ),
  ],
  [
    'pop',
    'Musik und Kleidung konnten eine Haltung ausdrücken. Die Führung der DDR misstraute Einflüssen aus dem Westen.',
    cause(
      'Verbinde jede Haltung oder Aktion mit ihrer Folge.',
      [
        ['Jugendliche hören West-Radio', 'Sie kennen Musik, die im Staatsradio kaum läuft'],
        ['1965 verbieten Behörden viele Beatgruppen', 'Jugendliche versammeln sich zum Protest'],
        ['Die DDR will Jugendliche an sich binden', 'Eigene Jugendsender und Musikfeste entstehen'],
        ['Lange Haare gelten als Westzeichen', 'Mancher Träger wird kontrolliert oder gemaßregelt'],
      ],
      'Popkultur war politisch. Der Staat schwankte zwischen Verbot und eigenen Angeboten.',
    ),
  ],
  [
    'beat-demo',
    'Im Herbst 1965 versammelten sich viele Jugendliche in einer sächsischen Stadt. Die Volkspolizei löste die Versammlung gewaltsam auf.',
    write(
      'In welcher Stadt protestierten im Oktober 1965 Jugendliche gegen das Verbot vieler Beatgruppen?',
      ['Leipzig'],
      'Die Beatdemonstration war eine der größten nicht genehmigten Versammlungen der DDR nach 1953.',
    ),
  ],
  [
    'west-ost',
    'Auch im Westen rebellierten Jugendliche gegen die Elterngeneration, aber unter anderen Bedingungen. Vergleiche zeigen Gemeinsamkeiten und Unterschiede.',
    classify(
      'Jugendkultur: eher Bundesrepublik oder eher DDR?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Die Zeitschrift „Bravo“ liegt am Kiosk', 0], ['Ein Jugendradio „DT64“ sendet unter staatlicher Aufsicht', 1],
        ['Die Fernsehsendung „Beat-Club“ aus Bremen', 0], ['Eine Band braucht eine Auftrittserlaubnis vom Staat', 1],
        ['Studierende demonstrieren 1968 offen gegen die Regierung', 0], ['Ein Aufnäher führt zu Ärger mit der Schulleitung', 1],
      ],
      'Im Westen waren Angebote und Proteste freier, in der DDR kontrollierte der Staat Kultur und Öffentlichkeit.',
    ),
  ],
  [
    'kirche-freiraum',
    'Die Kirchen waren in der DDR nicht Teil des Staates. Ihr Verhältnis zur SED war oft spannungsreich.',
    multi(
      'Was bot die Kirche manchen Jugendlichen in der DDR? Wähle alle passenden aus.',
      ['Gespräche über Glauben, Frieden und Umwelt', 'Konzerte wie die Bluesmessen in Berlin', 'Einen Ort mit mehr Freiheit als in der Schule'],
      ['Garantierte Studienplätze für alle', 'Einen eigenen staatlichen Jugendverband'],
      'In Kirchenräumen konnte man offener reden. Sicher vor Überwachung war man dort nicht.',
    ),
  ],
  [
    'stimmen',
    'Jugendliche erlebten die DDR verschieden. Manche fühlten sich geborgen, andere eingeengt.',
    source({
      mode: 'text',
      question: 'Erfundene Erinnerungen an die DDR-Jugend: Markiere, was Zugehörigkeit und was Einengung ausdrückt.',
      source: example('Schulprojekt „Meine Jugend“', 2023),
      categories: ['Zugehörigkeit', 'Einengung'],
      segments: [
        { text: 'Die Ferienlager mit den Freunden waren großartig.', category: 'Zugehörigkeit' },
        { text: 'Meine Lieblingsplatte durfte ich im Klub nicht spielen.', category: 'Einengung' },
        { text: 'Heute arbeite ich als Bäckerin.' },
        { text: 'Bei der FDJ habe ich gern Gitarre in der Gruppe gespielt.', category: 'Zugehörigkeit' },
        { text: 'Ich musste den Aufnäher abtrennen, sonst gab es Ärger.', category: 'Einengung' },
      ],
      solution: 'Zugehörigkeit: Ferienlager, Gitarre. Einengung: Platte, Aufnäher.',
      explanation: 'Beides gehört zur Erinnerung. Eine Befragung sollte beide Seiten zu Wort kommen lassen.',
    }),
  ],
  [
    'interview-frage',
    'Zeitzeugen aus der Familie können berichten, wie sie Jugend erlebt haben. Offene Fragen regen zum Erzählen an.',
    mc(
      'Du befragst deine Großmutter zu ihrer Jugend. Welche Frage lässt am meisten Erzählen zu?',
      'Wie hast du deine Freizeit verbracht, und was war dir wichtig?',
      ['War die FDJ nicht fürchterlich langweilig für dich?', 'Du fandest Westmusik bestimmt toll, oder?', 'Hast du damals oft Radio gehört, ja oder nein?'],
      'Offene Fragen lassen die Person selbst erzählen, statt nur zuzustimmen.',
    ),
  ],
  [
    'zeitstrahl',
    'Jugendpolitik änderte sich immer wieder zwischen Druck und Zugeständnissen. Der Staat versuchte, die Jugend zu lenken, und reagierte auf neue Trends.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Jugendgeschichte auf den Zeitstrahl.',
      axis: { min: 1940, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Gründung der FDJ', year: 1946, tolerance: 1 },
        { label: 'Vorgehen gegen die Junge Gemeinde', year: 1953, tolerance: 1 },
        { label: 'Beatdemonstration', year: 1965, tolerance: 1 },
        { label: 'Weltfestspiele in Ost-Berlin', year: 1973, tolerance: 1 },
        { label: 'Friedlicher Umbruch', year: 1989, tolerance: 1 },
      ],
      solution: '1946 FDJ, 1953 Junge Gemeinde, 1965 Beatdemo, 1973 Weltfestspiele, 1989 Umbruch',
      explanation: 'Die FDJ entstand kurz nach dem Krieg, die Weltfestspiele 1973 sollten ein weltoffenes Bild zeigen.',
    }),
  ],
  [
    'identitaet',
    'Identität bedeutet, wer man sein will und zu wem man gehört. Vorbilder, Freunde und Medien wirken mit.',
    match(
      'Ordne jedem Einfluss auf die Identität ein Beispiel zu.',
      [
        ['Familie', 'Die Großmutter erzählt von ihrer Kindheit'],
        ['Freundeskreis', 'Die Clique tauscht Kassetten mit neuen Liedern'],
        ['Schule', 'Ein Lehrer verlangt ein bestimmtes Verhalten'],
        ['Jugendverband', 'Beim Treffen der Gruppe wird ein Gelöbnis geübt'],
      ],
      'Der Fahrplan eines Linienbusses',
      'Identität entsteht in Beziehungen, Medien und Institutionen, oft auch in Abgrenzung.',
    ),
  ],
  [
    'blauhemd',
    'Kleidung zeigte Zugehörigkeit. Bei offiziellen Anlässen wurde sie oft erwartet. Viele Jugendliche besaßen ein solches Stück, auch wenn sie es selten freiwillig trugen.',
    write(
      'Welche Farbe hatte das Hemd, das Mitglieder der FDJ trugen?',
      ['blau', 'Blau', 'Blauhemd'],
      'Das Blauhemd mit dem Sonnenzeichen war das Erkennungszeichen der FDJ.',
    ),
  ],
  [
    'quelle-kultur',
    'Die SED wollte bestimmen, welche Kultur zur Jugend passt. Kritik galt als Gefahr.',
    quote(
      'Was fordert diese erfundene Rede eines Funktionärs?',
      '„Unsere Jugend braucht Lieder, die den Sozialismus stärken. Lärm aus dem Westen hat bei uns keinen Platz.“',
      'Erfundener Beispieltext, 1966',
      'Musik soll dem Staat dienen, westliche Einflüsse sollen weg',
      ['Jede Band darf frei spielen, was sie und ihr Publikum möchten', 'Die Jugend soll in Zukunft ganz ohne jede Musik aufwachsen', 'Westliche Musik soll ausführlich im Unterricht gelehrt werden'],
      '„Stärken“ und „keinen Platz“ zeigen: Kultur sollte politisch nützen und wurde kontrolliert.',
    ),
  ],
  [
    'reihenfolge-leben',
    'Viele DDR-Jugendliche durchliefen Stationen, die aufeinander aufbauten. Mit dem Alter änderten sich Gruppe und Erwartungen.',
    sort(
      'Ordne die typischen Stationen eines DDR-Kindes nach dem Alter (jüngstes zuerst).',
      [
        'Jungpionier in der ersten Klasse',
        'Thälmann-Pionier ab Klasse 4',
        'Jugendweihe und FDJ um das 14. Lebensjahr',
        'Ausbildung oder Studium nach der Schule',
      ],
      'Die Organisationen begleiteten Kinder vom Schulanfang bis ins junge Erwachsenenalter.',
    ),
  ],
  [
    'medien-wahl',
    'Jugendliche wählten aus, was sie hörten und lasen. Die Möglichkeiten waren in Ost und West unterschiedlich groß.',
    match(
      'Ordne jedem Angebot seine Beschreibung zu.',
      [
        ['Bravo', 'Jugendzeitschrift aus dem Westen mit Stars'],
        ['Beat-Club', 'Musiksendung im Fernsehen aus Bremen'],
        ['DT64', 'Jugendradio des DDR-Rundfunks'],
        ['Westradio', 'Sender, die man in der DDR heimlich oder offen hörte'],
      ],
      'Amtsblatt der Gemeindeverwaltung',
      'Medien waren für die Identität wichtig: Sie zeigten Vorbilder und Lebensstile.',
    ),
  ],
  [
    'methode-befragung',
    'Eine Zeitzeugenbefragung braucht Planung. So lassen sich Antworten später vergleichen.',
    sort(
      'Ordne die Schritte einer Befragung zur Jugend in der Familie in eine sinnvolle Reihenfolge.',
      [
        'Thema festlegen und Fragen sammeln',
        'Die Person um Einwilligung bitten',
        'Gespräch führen und mitschreiben',
        'Antworten mit anderen Quellen vergleichen',
        'Ergebnisse vorstellen',
      ],
      'Von der Frage über die Erlaubnis und das Gespräch zum Prüfen und Vorstellen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Einwanderung und Asyl in Deutschland
// ---------------------------------------------------------------------------
const MIGRATION = ergTopic('migration-heute', 'Einwanderung und Asyl in Deutschland', 'rs', 'Einwanderung nach Deutschland', [
  [
    'anwerbung-zeit',
    'Ab den 1950er Jahren suchte die Bundesrepublik Arbeitskräfte im Ausland. Die Arbeit war zunächst nur für eine begrenzte Zeit gedacht.',
    sort(
      'Ordne die Stationen der Einwanderung chronologisch (ältestes zuerst).',
      [
        'Erstes Anwerbeabkommen mit Italien',
        'Anwerbeabkommen mit der Türkei',
        'Anwerbestopp für Arbeitskräfte',
        'Änderung des Asylrechts im Grundgesetz',
        'Zuwanderungsgesetz mit Integrationskursen',
      ],
      '1955 Italien, 1961 Türkei, 1973 Anwerbestopp, 1993 Asylrecht, 2005 Zuwanderungsgesetz.',
    ),
  ],
  [
    'gastarbeiter',
    'Die angeworbenen Menschen arbeiteten oft in Industrie und Bau. Viele blieben länger als geplant.',
    write(
      'Wie nannte man die angeworbenen ausländischen Arbeitskräfte in der Bundesrepublik häufig?',
      ['Gastarbeiter', 'Gastarbeiterinnen', 'Gastarbeiterinnen und Gastarbeiter'],
      'Das Wort drückt aus, dass man an eine befristete Arbeit dachte. Viele holten später ihre Familien nach.',
    ),
  ],
  [
    'anwerbestopp',
    'Die Einwanderung zum Arbeiten veränderte sich mit der Wirtschaftslage. In der Bundesrepublik und in der DDR galten dafür verschiedene Regeln.',
    cause(
      'Verbinde Ursache und Wirkung in der Geschichte der Einwanderung.',
      [
        ['Wirtschaftswunder mit fehlenden Arbeitskräften', 'Die Bundesrepublik wirbt im Ausland an'],
        ['Ölkrise und Sorge vor Arbeitslosigkeit', 'Anwerbestopp 1973'],
        ['Rückkehr wird nach dem Stopp schwer', 'Familien ziehen nach und bleiben dauerhaft'],
        ['Die DDR braucht Arbeitskräfte', 'Menschen kommen etwa aus Vietnam und Mosambik'],
      ],
      'Anwerbung, Stopp und Familiennachzug prägten die Einwanderung. Die DDR schloss eigene Abkommen.',
    ),
  ],
  [
    'ost-west',
    'In beiden deutschen Staaten lebten Menschen aus dem Ausland, unter verschiedenen Regeln. Ihr Status und ihre Lebensbedingungen unterschieden sich.',
    classify(
      'Arbeitsmigration: Gehört die Aussage zur Bundesrepublik oder zur DDR?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Abkommen mit Italien, Spanien und der Türkei', 0], ['Abkommen mit Mosambik und Vietnam', 1],
        ['Viele holen später ihre Familien nach', 0], ['Aufenthalt befristet, meist in Wohnheimen abgeschottet', 1],
        ['Viele bleiben dauerhaft und werden Teil der Gesellschaft', 0],
      ],
      'Die DDR hielt Kontakte zur Bevölkerung klein. Nach 1990 verloren viele Vertragsarbeiter Arbeit und Wohnung.',
    ),
  ],
  [
    'asyl-artikel',
    'Das Asylrecht stand schon 1949 im Grundgesetz. Heute findet man es in einem eigenen Artikel.',
    quote(
      'Wen schützt dieser Satz aus dem Grundgesetz?',
      '„Politisch Verfolgte genießen Asylrecht.“',
      'Grundgesetz, Art. 16a Abs. 1 (früher Art. 16)',
      'Menschen, die der Staat aus politischen Gründen verfolgt',
      ['Alle Menschen, die besser verdienen möchten', 'Nur Bürger aus Nachbarländern Deutschlands', 'Ausschließlich Menschen mit deutschen Vorfahren'],
      'Politische Verfolgung ist der Kern. Die Erfahrung der NS-Zeit, in der viele Verfolgte Zuflucht suchten, spielte dabei eine Rolle.',
    ),
  ],
  [
    'asyl-begriffe',
    'Für Menschen, die Schutz suchen oder zuwandern, gibt es verschiedene rechtliche Wege. Wer welchen Weg nutzt, hängt vom Grund und von den Voraussetzungen ab.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Asyl', 'Schutz für politisch Verfolgte nach dem Grundgesetz'],
        ['Genfer Flüchtlingskonvention', 'Internationaler Vertrag von 1951 zum Schutz von Geflüchteten'],
        ['Anwerbeabkommen', 'Vertrag zweier Staaten über Arbeitskräfte'],
        ['Integrationskurs', 'Deutschunterricht und Wissen über Staat und Gesellschaft'],
      ],
      'Vertrag über die Einheit Deutschlands',
      'Die Wege unterscheiden sich: Schutz, Zuwanderung zum Arbeiten und Staatsangehörigkeit sind nicht dasselbe.',
    ),
  ],
  [
    'asyl-reform',
    'Anfang der 1990er Jahre stiegen die Antragszahlen stark, zum Beispiel aus dem zerfallenden Jugoslawien und aus Rumänien. Zugleich gab es fremdenfeindliche Gewalt.',
    mc(
      'Was änderte die Reform des Asylrechts von 1993?',
      'Wer über sichere Drittstaaten einreist, kann sich nicht auf das Asylgrundrecht berufen',
      ['Das Recht auf Asyl wurde ersatzlos aus dem Grundgesetz gestrichen', 'Jeder Mensch auf der Welt erhielt automatisch Asyl in Deutschland', 'Über Anträge entschied seither nur noch der Bundespräsident'],
      'Das Grundrecht blieb bestehen, wurde aber eingeschränkt. Die Reform war politisch sehr umstritten.',
    ),
  ],
  [
    'staatsangehoerigkeit',
    'Seit dem Jahr 2000 kann ein in Deutschland geborenes Kind ausländischer Eltern unter Bedingungen Deutsche oder Deutscher werden. Dafür gelten Voraussetzungen, die das Staatsangehörigkeitsgesetz festlegt.',
    write(
      'Wie nennt man den Erwerb der deutschen Staatsangehörigkeit auf Antrag? (ein Wort)',
      ['Einbürgerung', 'die Einbürgerung', 'Einbuergerung'],
      'Daneben gibt es seit 2000 den Erwerb durch Geburt in Deutschland. Seit 2024 muss dafür ein Elternteil seit fünf Jahren rechtmäßig hier leben und unbefristet bleiben dürfen (Stand 2026).',
    ),
  ],
  [
    'heute-debatte',
    'Über Zuwanderung wird politisch gestritten. Ein faires Urteil prüft Argumente und Fakten von mehreren Seiten.',
    source({
      mode: 'text',
      question: 'Erfundene Beiträge einer Podiumsdiskussion 2024: Markiere, was Chancen und was Herausforderungen der Zuwanderung nennt.',
      source: example('Podiumsgespräch in einer Stadt', 2024),
      categories: ['Chance', 'Herausforderung'],
      segments: [
        { text: 'In der Pflege und im Handwerk werden Fachkräfte gebraucht.', category: 'Chance' },
        { text: 'Wohnungen und Kitaplätze müssen vor Ort ausreichen.', category: 'Herausforderung' },
        { text: 'Die Veranstaltung dauert bis 21 Uhr.' },
        { text: 'Neue Nachbarn bringen Sprachen und Erfahrungen mit.', category: 'Chance' },
        { text: 'Sprachkurse müssen rechtzeitig angeboten werden.', category: 'Herausforderung' },
      ],
      solution: 'Chancen: Fachkräfte, Erfahrungen. Herausforderungen: Wohnungen und Kitas, Sprachkurse.',
      explanation: 'Beide Seiten gehören zu einer Debatte. Welche Lösungen richtig sind, wird politisch ausgehandelt.',
    }),
  ],
  [
    'zahlen-zeit',
    'Einwanderung hat in Deutschland mehrere Phasen. Jede hatte eigene Gruppen und Gründe.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1950, max: 2020, step: 1, tickStep: 10 },
      events: [
        { label: 'Abkommen mit Italien', year: 1955, tolerance: 2 },
        { label: 'Anwerbestopp', year: 1973, tolerance: 2 },
        { label: 'Asylrecht wird eingeschränkt', year: 1993, tolerance: 2 },
        { label: 'Viele Menschen fliehen aus Syrien', year: 2015, tolerance: 2 },
      ],
      solution: '1955 Italien, 1973 Anwerbestopp, 1993 Asylreform, 2015 Flucht aus Syrien',
      explanation: 'Arbeit und Schutz führten zu verschiedenen Zeiten Menschen nach Deutschland.',
    }),
  ],
  [
    'gruende',
    'Menschen verlassen ihre Heimat aus sehr unterschiedlichen Gründen. Manchmal wirken mehrere zusammen.',
    classify(
      'Eher Flucht vor Gefahr oder eher Zuwanderung zum Arbeiten und Lernen?',
      ['Flucht vor Gefahr', 'Arbeit oder Ausbildung'],
      [
        ['Ein Krieg zerstört die Heimatstadt', 0], ['Eine Firma sucht eine Fachkraft', 1],
        ['Wegen der eigenen Meinung droht Haft', 0], ['Ein Student beginnt ein Studium in Halle', 1],
        ['Eine Familie wird wegen ihrer Religion bedroht', 0], ['Eine Pflegerin unterschreibt einen Arbeitsvertrag', 1],
      ],
      'Für Geflüchtete gelten Schutzregeln, für Arbeit und Studium eigene Visa und Verträge.',
    ),
  ],
  [
    'integration',
    'Integration gelingt nicht durch eine Seite allein. Sie betrifft Zugezogene und die aufnehmende Gesellschaft.',
    multi(
      'Was kann die Integration fördern? Wähle alle passenden aus.',
      ['Sprachkurse und Begegnungen', 'Anerkennung von Berufsabschlüssen', 'Zugang zu Arbeit und Schule'],
      ['Verbot, Freundschaften zu schließen', 'Dauerhaftes Wohnen nur in abgeschiedenen Lagern'],
      'Sprache, Arbeit und Kontakte helfen. Trennung erschwert das Zusammenleben.',
    ),
  ],
  [
    'aufnahme-1945',
    'Schon nach 1945 nahmen beide Teile Deutschlands Millionen Geflüchtete auf. Damals wie heute war das Ankommen nicht einfach.',
    mc(
      'Was zeigen die Erfahrungen von 1945 und spätere Zuwanderung gemeinsam?',
      'Ankommen braucht Zeit, Wohnraum, Arbeit und Offenheit',
      ['Zuwanderung gibt es erst seit dem Jahr 2000', 'Geflüchtete bleiben immer nur wenige Wochen', 'Vorurteile gab es noch zu keiner Zeit'],
      'Historisch zeigt sich: Konflikte um Ressourcen und Vorurteile kommen vor, Integration ist trotzdem möglich.',
    ),
  ],
  [
    'vertragsarbeit',
    'Die DDR holte Menschen aus befreundeten Staaten in Betriebe. Sie lebten oft getrennt von der Bevölkerung.',
    write(
      'Wie nannte man in der DDR die ausländischen Arbeitskräfte, die auf Grundlage von Staatsabkommen kamen?',
      ['Vertragsarbeiter', 'Vertragsarbeiterinnen', 'Vertragsarbeiterinnen und Vertragsarbeiter'],
      'Der Aufenthalt war befristet. Viele arbeiteten in Industrie und wohnten in Wohnheimen.',
    ),
  ],
  [
    'rechte-verfahren',
    'Wer Schutz sucht, muss ein Verfahren durchlaufen. Dabei wird geprüft, ob Gründe für Schutz vorliegen.',
    sort(
      'Ordne die Schritte eines Asylverfahrens vereinfacht in eine sinnvolle Reihenfolge.',
      [
        'Ankommen und um Schutz bitten',
        'Antrag stellen',
        'Anhörung zu den Fluchtgründen',
        'Behörde entscheidet über den Antrag',
        'Bei Ablehnung kann ein Gericht prüfen',
      ],
      'Erst Antrag, dann Anhörung und Entscheidung. Wer abgelehnt wird, kann den Rechtsweg nutzen.',
    ),
  ],
])

export const GESCHICHTE_ERG_TEILUNG_TOPICS_2: readonly GeschichteErgTopic[] = [AUFARBEITUNG, ZEITZEUGEN, AUSSTELLUNG, SCHULE, IDENTITAET, MIGRATION]
