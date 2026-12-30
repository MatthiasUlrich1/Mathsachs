/**
 * Aufgaben des Masters (Gymnasium Sachsen), die einzelne Lehrplan-Packs NICHT übernehmen. Der Master bleibt unverändert.
 * Begründung je Aufgabe: `docs/lehrplan-mapping/geschichte-niveau-hs.md`. Schlüssel = `dedupeKey` (sonst Frage), je Master-Thema.
 */
import type { Topic } from './types'

/** Zu schwer für den Hauptschulgang (Oberschule Sachsen HS, Sekundarschule Sachsen-Anhalt HS). */
export const GESCHICHTE_HS_AUSSCHLUSS: Readonly<Record<string, readonly string[]>> = {
  'ge-k5-lb1-orientierung': [
    'ge:k5:orientierung:ge:k5:o:pers',
    'ge:k5:orientierung:ge:k5:o:src1',
    'ge:k5:orientierung:ge:k5:o:src2',
  ],
  'ge-k5-lb1-quellen': [
    'ge:k5:quellen:tradition',
    'ge:k5:quellen:ueberrest',
    'ge:k5a:quellen:ueberrest-tradition',
    'pair:ge:k5:quellen:p1+ge:k5:quellen:p2+ge:k5:quellen:p3',
    'pair:ge:k5:quellen:p1+ge:k5:quellen:p2+ge:k5:quellen:p4',
    'pair:ge:k5:quellen:p1+ge:k5:quellen:p3+ge:k5:quellen:p4',
    'pair:ge:k5:quellen:p2+ge:k5:quellen:p3+ge:k5:quellen:p4',
  ],
  'ge-k5-lb1-zeitrechnung': [
    'ge:k5:zeitrechnung:rekonstruktion',
    'ge:k5a:zeit:mondjahr',
    'ge:k5a:zeit:islam-jahr',
  ],
  'ge-k5-lb2-steinzeit-hochkultur': [
    'ge:k5a:ueberblick:name',
  ],
  'ge-k5-lb3-athen': [
    'ge:k5b:athen:begriffe',
    'ge:k5b:athen:kontrolle',
    'ge:k5b:athen:ostrakon-bild',
    'ge:k5b:athen:thukydides',
  ],
  'ge-k5-lb3-ohne-mitbestimmung': [
    'ge:k5b:ohne:aristoteles-sklaven',
    'ge:k5b:ohne:arme-frauen',
    'ge:k5b:ohne:urteil',
  ],
  'ge-k5-lb1-archaologie-sachsen': [
    'ge:k5:archaeo:match2',
    'ge:k5:archaeo:mc2:Was verrät die Fundschicht (Stratigraphi',
  ],
  'ge-k5-lb3-polis': [
    'ge:k5b:polis:aristoteles',
    'ge:k5b:polis:mutterstadt',
  ],
  'ge-k5-lb3-sparta': [
    'ge:k5b:sparta:gerusia',
  ],
  'ge-k6-lb1-anfaenge': [
    'ge:k6c:anfaenge:livius-woelfin',
    'Was bedeutet „ab urbe condita“ grob?',
    'ge:k6c:anfaenge:woelfin-bild',
  ],
  'ge-k6-lb1-begriffe': [
    'ge:k6c:begriffe:zwoelftafeln',
    'Lateinisch: Wie heißt „öffentliche Sache“? (zwei Wörter)',
    'Welcher lateinische Begriff bedeutet „öffentliche Sache“?',
  ],
  'ge-k6-lb1-weltreich': [
    'ge:k6c:weltreich:res-gestae',
    'ge:k6c:weltreich:res-gestae-sicht',
    'Lateinisch: Wie nannten die Römer das Mittelmeer? (zwei Wörter)',
    'Was zeigt die beige Farbe auf dieser Karte?',
    'Was zeigt die blassgrüne (sehr helle) Farbe auf dieser Karte?',
    'Was zeigt die dunkelrote Farbe auf dieser Karte?',
    'Was zeigt die gelbe Farbe auf dieser Karte?',
    'Was zeigt die grüne Farbe auf dieser Karte?',
    'Was zeigt die hellbraune Farbe auf dieser Karte?',
    'Was zeigt die hellgrüne Farbe auf dieser Karte?',
    'Was zeigt die hellrote Farbe auf dieser Karte?',
    'Was zeigt die leuchtend rote Farbe auf dieser Karte?',
    'Was zeigt die orange-rote Farbe auf dieser Karte?',
  ],
  'ge-k6-lb1-caesar-augustus': [
    'ge:k6d:caesar:prinzipat',
    'ge:k6d:caesar:res-gestae-ansehen',
    'ge:k6d:caesar:res-gestae-rueckgabe',
    'ge:k6d:caesar:schein',
    'ge:k6d:caesar:statue',
    'ge:k6d:caesar:tacitus',
  ],
  'ge-k6-lb1-kaiserzeit-gesellschaft': [
    'ge:k6d:kaiserzeit:juvenal',
    'ge:k6d:kaiserzeit:seneca',
    'ge:k6d:kaiserzeit:thermen',
  ],
  'ge-k6-lb1-germanen': [
    'ge:k6d:germanen:tacitus-getraenk',
    'ge:k6d:germanen:tacitus-siedlung',
  ],
  'ge-k6-lb1-rom': [
    'ge:k6c:rom:lehnwoerter',
    'ge:k6c:rom:stadtnamen',
  ],
  'ge-k6-lb1-buergerrecht': [
    'ge:k6c:buergerrecht:cicero-verres',
    'Ordne: Wer hat typischerweise welches Verhältnis zum Bürgerrecht?',
  ],
  'ge-k6-lb2-frankenreich': [
    'ge:k6:frankenreich:src1',
    'ge:k6e:frankenreich:aemter',
    'ge:k6e:frankenreich:aufsicht',
    'ge:k6e:frankenreich:kroenung',
    'ge:k6e:frankenreich:recht',
    'ge:k6e:frankenreich:schreiben',
    'ge:k6e:frankenreich:krongut',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p4',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p5',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p4+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p2+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p3+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p3+ge:k6:frankenreich:p4+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p3+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p1+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5',
    'pair:ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p4+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p2+ge:k6:frankenreich:p3+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p2+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
    'pair:ge:k6:frankenreich:p3+ge:k6:frankenreich:p4+ge:k6:frankenreich:p5+ge:k6:frankenreich:p6',
  ],
  'ge-k6-lb2-reichsbildung': [
    'ge:k6:reichsbildung:lotharingien',
    'ge:k6e:reichsbildung:eide',
    'ge:k6e:reichsbildung:sprachen',
  ],
  'ge-k6-lb3-juden': [
    'ge:k6g:jud:mc-raschi',
    'ge:k6g:jud:sa-beleg',
    'ge:k6g:jud:sa-speyer',
  ],
  'ge-k6-lb3-juden-verfolgung': [
    'ge:k6g:ver:sa-closener',
    'ge:k6g:ver:write-papst',
  ],
  'ge-k6-lb2-kloester': [
    'ge:k6f:kloester:klosterplan-urteil',
    'ge:k6f:kloester:tageslauf',
  ],
  'ge-k6-lb3-kreuzzuege': [
    'ge:k6:kreuzzuege:dschihad',
    'ge:k6g:kre:mc-dschihad',
    'ge:k6g:kre:sa-fulcher',
    'ge:k6g:kre:sa-usama',
  ],
  'ge-k6-lb3-begegnung': [
    'ge:k6g:beg:match-begriffe',
    'ge:k6g:beg:sa-friedrich',
    'ge:k6g:beg:sa-stimmen',
  ],
  'ge-k6-lb3-al-andalus': [
    'ge:k6g:and:mc-alvarus',
    'ge:k6g:and:mc-konvivenz',
    'ge:k6g:and:sa-alvarus',
  ],
  'ge-k6-lb3-kulturtransfer': [
    'ge:k6g:tra:match-personen',
    'ge:k6g:tra:sa-fibonacci',
    'ge:k6g:tra:tl-transfer',
  ],
  'ge-k6-lb2-grundherrschaft': [
    'ge:k6e:grundherrschaft:urbar-grenzen',
    'ge:k6e:grundherrschaft:verzeichnis',
    'ge:k6e:grundherrschaft:zeitstrahl',
  ],
  'ge-k6-lb2-lehnswesen': [
    'ge:k6e:lehnswesen:begriffe',
    'ge:k6e:lehnswesen:fulbert',
    'ge:k6e:lehnswesen:ritual',
    'ge:k6e:lehnswesen:urkunde',
  ],
  'ge-k6-lb2-alltag-staende': [
    'ge:k6f:staende:helmbrecht-inhalt',
    'ge:k6f:staende:helmbrecht-zweck',
    'ge:k6f:staende:zeit',
    'ge:k6f:staende:ministerialen',
  ],
  'ge-k6-lb2-burg-ritter': [
    'ge:k6f:burg-ritter:walther-bild',
    'ge:k6f:burg-ritter:walther-quelle',
  ],
  'ge-k6-lb2-missionierung': [
    'ge:k6:missionierung:sachsen',
    'ge:k6e:missionierung:willibald',
  ],
  'ge-k7-lb1-humanismus': [
    'ge:k7h:humanismus:ad-fontes',
    'ge:k7h:humanismus:erasmus-werk',
    'ge:k7h:humanismus:pico-rede',
    'ge:k7h:humanismus:studien',
    'ge:k7h:humanismus:textkritik',
  ],
  'ge-k7-lbw-reformation-sachsen': [
    'ge:k7i:kernland:gemeinde',
    'ge:k7i:kernland:zwei-sachsen',
    'ge:k7i:kernland:thesenanschlag',
  ],
  'ge-k7-lb1-reformation-krieg': [
    'ge:k7h:reformation:thesen-these',
  ],
  'ge-k7-lbw-reformation-katholisch': [
    'ge:k7i:katholisch:begriffe',
    'ge:k7i:katholisch:schrift-tradition',
  ],
  'ge-k7-lbw-reformation-gerechtigkeit': [
    'ge:k7i:gerecht:melanchthon',
  ],
  'ge-k7-lb2-machtstuetzzen': [
    'ge:k7i:machtstuetzen:intendanten',
  ],
  'ge-k7-lb2-aufklaerung': [
    'ge:k7i:aufklaerung:kant-kern',
    'ge:k7i:aufklaerung:montesquieu-text',
    'ge:k7i:aufklaerung:rousseau',
    'ge:k7i:aufklaerung:unmuendigkeit',
    'ge:k7i:aufklaerung:voltaire-toleranz',
  ],
  'ge-k7-lb3-franzoesische-revolution': [
    'ge:k7j:rev:mc-sklaverei',
    'ge:k7j:rev:sa-gouges',
    'ge:k7j:rev:sa-sieyes',
  ],
  'ge-k7-lb3-konstitutionelle-monarchie': [
    'ge:k7j:kon:cs-england',
    'ge:k7j:kon:cs-pfeile',
  ],
  'ge-k7-lb2-absolutismus': [
    'ge:k7i:absolutismus:etat-moi',
    'ge:k7i:absolutismus:etat-moi-quelle',
    'ge:k7i:absolutismus:europa-hoefe',
    'ge:k7i:absolutismus:wortsinn',
  ],
  'ge-k7-lb2-preussen-sachsen': [
    'ge:k7i:preussen:hubertusburg',
  ],
  'ge-k7-lb3-karikatur': [
    'ge:k7j:kar:class-stufen',
    'ge:k7j:kar:img-pudding',
  ],
  'ge-k8-lb1-napoleon-wiener': [
    'ge:k8:napoleon-wiener:sachsen',
    'ge:k8p1:napoleon-wiener:karte-fremde-koenige',
    'ge:k8p1:napoleon-wiener:art13',
    'ge:k8p1:napoleon-wiener:bund-zweck',
  ],
  'ge-k8-lb1-vormaerz-1848': [
    'ge:k8p1:vormaerz-1848:ablehnung',
    'ge:k8p1:vormaerz-1848:grundrechte',
    'ge:k8p1:vormaerz-1848:verfassung-kaesten',
    'ge:k8p1:vormaerz-1848:verfassung-pfeile',
  ],
  'ge-k8-lb1-kaiserreich': [
    'ge:k8p1:kaiserreich:art11',
    'ge:k8p1:kaiserreich:art20',
    'ge:k8p1:kaiserreich:bundesrat',
    'ge:k8p1:kaiserreich:gegenzeichnung',
    'ge:k8p1:kaiserreich:militaer',
    'ge:k8p1:kaiserreich:proklamation-abweichungen',
  ],
  'ge-k8-lb1-reichseinigung': [
    'ge:k8p1:reichseinigung:eisen-blut',
    'ge:k8p1:reichseinigung:emser-vergleich',
  ],
  'ge-k8-lb1-reichsfeinde': [
    'ge:k8p1:reichsfeinde:botschaft',
  ],
  'ge-k8-lb1-quellen-lied-denkmal': [
    'ge:k8p1:quellen-lied-denkmal:gedanken',
    'ge:k8p1:quellen-lied-denkmal:gedanken-wirkung',
    'ge:k8p1:quellen-lied-denkmal:wacht',
    'ge:k8p1:quellen-lied-denkmal:weber-absicht',
    'ge:k8p1:quellen-lied-denkmal:weber-fluch',
    'ge:k8p1:quellen-lied-denkmal:weber-quelle',
  ],
  'ge-k8-lb2-england': [
    'ge:k8p2:england:manchester',
    'ge:k8p2:england:manchester-urteil',
  ],
  'ge-k8-lb2-folgen': [
    'ge:k8p2:folgen:koch',
  ],
  'ge-k8-lbw-technikfolgen': [
    'ge:k8p2:technikfolgen:heine',
  ],
  'ge-k8-lb2-soziale-frage': [
    'ge:k8p2:soziale-frage:manifest',
    'ge:k8p2:soziale-frage:manifest-adressat',
  ],
  'ge-k8-lb3-kinderarbeit': [
    'ge:k8:kinderarbeit:laengsschnitt',
  ],
  'ge-k8-lb4-imperialismus': [
    'ge:k8p3:imperialismus:befehl',
    'ge:k8p3:imperialismus:buelow',
  ],
  'ge-k8-lb4-wettruesten': [
    'ge:k8p3:wettruesten:risiko',
  ],
  'ge-k8-lb4-ursachen-wk1': [
    'ge:k8:ursachen-wk1:schuldfrage',
    'ge:k8p3:ursachen:clark',
    'ge:k8p3:ursachen:debatte',
    'ge:k8p3:ursachen:debatte-urteil',
    'ge:k8p3:ursachen:fischer',
    'ge:k8p3:ursachen:stimmen',
    'ge:k8p3:ursachen:blankoscheck',
  ],
  'ge-k8-lb4-buendnisse': [
    'ge:k8p3:buendnisse:kissingen',
    'ge:k8p3:buendnisse:saturiert',
  ],
  'ge-k8-lb4-kriegsverlauf-wk1': [
    'ge:k8p3:verlauf:resolution',
  ],
  'ge-k8-lbw-massenmedien': [
    'ge:k8p3:medien:manifest',
    'ge:k8p3:medien:manifest-wirkung',
  ],
  'ge-k9-lb1-oktober-stalin': [
    'ge:k9p4:oktober:hunger',
  ],
  'ge-k9-lb1-versailles': [
    'ge:k9p4:versailles:art231-beleg',
    'ge:k9p4:versailles:scheidemann',
  ],
  'ge-k9-lb2-weimar': [
    'ge:k9p5:weimar:begriffe',
  ],
  'ge-k9-lb2-demokratie-diktatur': [
    'ge:k9p5:ueberblick:obrigkeit',
  ],
  'ge-k9-lb2-praesidial': [
    'ge:k9p5:praesidial:art48-quelle',
    'ge:k9p5:praesidial:artikel',
    'ge:k9p5:praesidial:gesetz-verordnung',
  ],
  'ge-k9-lbw-justiz': [
    'ge:k9:justiz:kontinuitaeten',
    'ge:k9p6:justiz:aufhebung',
    'ge:k9p6:justiz:gumbel',
    'ge:k9p6:justiz:gumbel-name',
    'ge:k9p6:justiz:kreyssig',
    'ge:k9p6:justiz:litten',
  ],
  'ge-k9-lb3-terror': [
    'ge:k9p6:terror:porajmos-wort',
    'ge:k9p6:terror:schema-partei-staat',
    'ge:k9p6:terror:schema-spitze',
  ],
  'ge-k9-lb3-krieg-verlauf': [
    'ge:k9p6:krieg-verlauf:hunger-quelle',
  ],
  'ge-k9-lb4-aggression': [
    'ge:k9p4:aggression:hossbach',
  ],
  'ge-k9-lb3-widerstand': [
    'ge:k9p6:widerstand:rosenstrasse',
  ],
  'ge-k9-lbw-widerstand-formen': [
    'ge:k9p6:widerstand-formen:begriff',
    'ge:k9p6:widerstand-formen:huebener-name',
    'ge:k9p6:widerstand-formen:stufen-faelle',
    'ge:k9p6:widerstand-formen:stufen-sort',
  ],
  'ge-k9-lb3-volksgemeinschaft': [
    'ge:k9p6:volksgemeinschaft:ruestung',
    'ge:k9p6:volksgemeinschaft:sopade',
  ],
  'ge-k10-lb2-integration-west-ost': [
    'ge:k10p8:integration:stalin-debatte',
  ],
  'ge-k10-lb2-ost-west': [
    'ge:k10p8:ost-west:praeambel',
    'ge:k10p8:ost-west:quelle-ddr-verfassung',
  ],
  'ge-k10-lbw-70er': [
    'ge:k10p9:70er:nischen',
  ],
  'ge-k10-lb1-blockbildung': [
    'ge:k10p7:block:truman-doktrin',
  ],
  'ge-k10-lb1-kaltkrieg-phasen': [
    'ge:k10p7:phasen:kennedy',
    'ge:k10p7:phasen:reagan',
  ],
  'ge-k10-lb1-allianz-bruch': [
    'ge:k10p7:allianz:deutungen',
    'ge:k10p7:allianz:fulton',
  ],
  'ge-k10-lb1-usa-udssr': [
    'ge:k10p7:usaudssr:tocqueville-deutung',
    'ge:k10p7:usaudssr:tocqueville-quelle',
  ],
  'ge-k10-lb1-stellvertreter': [
    'ge:k10p7:stellvertreter:ho',
  ],
  'ge-k10-lb1-feindbilder': [
    'ge:k10p7:feindbild:coolidge',
    'ge:k10p7:feindbild:erklaerung-1924',
    'ge:k10p7:feindbild:kennan',
    'ge:k10p7:feindbild:kominform',
  ],
  'ge-k10-lb2-deutsche-frage': [
    'ge:k10p8:deutsche-frage:brandt-satz',
    'ge:k10p8:deutsche-frage:brandt-ziel',
    'ge:k10p8:deutsche-frage:ddr-abgrenzung',
    'ge:k10p8:deutsche-frage:erfurt',
    'ge:k10p8:deutsche-frage:gruende',
    'ge:k10p8:deutsche-frage:hallstein-ende',
  ],
  'ge-k10-lb3-glasnost-perestroika': [
    'ge:k10p9:glasnost:hager',
  ],
  'ge-k10-lbw-opposition': [
    'ge:k10p9:opposition:zersetzung',
  ],
}

/** Verlangt sächsische Orts- oder Landeskenntnis: nicht in den Packs für Sachsen-Anhalt. */
export const GESCHICHTE_ST_AUSSCHLUSS: Readonly<Record<string, readonly string[]>> = {
  'ge-k5-lb1-orientierung': [
    'ge:k5a:orientierung:karte-ort',
  ],
  'ge-k5-lb1-quellen': [
    'ge:k5:quellen:sachsen-fund',
  ],
  'ge-k6-lb2-staedte': [
    'ge:k6f:staedte:messe',
    'ge:k6f:staedte:stadtbrief',
  ],
  'ge-k6-lb2-alltag-froemmigkeit': [
    'ge:k6f:froemmigkeit:lebenszeit',
    'ge:k6f:froemmigkeit:wallfahrt',
  ],
  'ge-k6-lb2-kloester': [
    'ge:k6f:kloester:altzella-zahlen',
    'ge:k6f:kloester:altzella-zeit',
    'ge:k6f:kloester:marienstern',
  ],
  'ge-k6-lb2-burg-ritter': [
    'ge:k6:burg-ritter:sachsen',
    'ge:k6f:burg-ritter:burgen-sachsen',
    'ge:k6f:burg-ritter:kriebstein-bild',
    'ge:k6f:burg-ritter:zeitleiste',
  ],
  'ge-k7-lb1-reformation-krieg': [
    'ge:k7:reformation-krieg:sachsen',
  ],
  'ge-k8-lb1-napoleon-wiener': [
    'ge:k8p1:napoleon-wiener:sachsen',
    'ge:k8:napoleon-wiener:sachsen',
  ],
  'ge-k8-lb1-vormaerz-1848': [
    'ge:k8p1:vormaerz-1848:dresden',
    'ge:k8p1:vormaerz-1848:dresden-ablauf',
  ],
  'ge-k8-lb1-reichseinigung': [
    'ge:k8p1:reichseinigung:sachsen-1866',
  ],
  'ge-k8-lb2-deutschland': [
    'ge:k8p2:deutschland:hartmann',
    'ge:k8p2:deutschland:hartmann-weg',
    'ge:k8p2:deutschland:karte-strecke',
    'ge:k8p2:deutschland:sachsen-grundlagen',
    'ge:k8p2:deutschland:sachsen-manchester',
    'ge:k8p2:deutschland:standorte',
    'pair:ge:k8:ind-deutschland:p1+ge:k8:ind-deutschland:p2+ge:k8:ind-deutschland:p4',
    'pair:ge:k8:ind-deutschland:p1+ge:k8:ind-deutschland:p3+ge:k8:ind-deutschland:p4',
    'ge:k8:ind-deutschland:sachsen',
  ],
  'ge-k8-lb2-vorindustrie': [
    'ge:k8p2:vorindustrie:karte-meissen',
  ],
  'ge-k8-lb2-folgen': [
    'ge:k8p2:folgen:freiberg-karte',
    'ge:k8p2:folgen:staedte-kurve',
    'ge:k8p2:folgen:staedte-rechnen',
    'ge:k8p2:folgen:umwelt-esse',
    'ge:k8p2:folgen:umwelt-freiberg',
  ],
  'ge-k8-lbw-technikfolgen': [
    'ge:k8p2:technikfolgen:abstand',
    'ge:k8p2:technikfolgen:akteure',
    'ge:k8p2:technikfolgen:taler-jahr',
  ],
  'ge-k9-lb2-gleichschaltung': [
    'ge:k9p5:gleichschaltung:mutschmann',
  ],
  'ge-k9-lb3-terror': [
    'ge:k9:terror:sachsen',
    'ge:k9p6:terror:karte-sonnenstein',
  ],
  'ge-k9-lb3-widerstand': [
    'ge:k9p6:widerstand:schumann-ort',
  ],
  'ge-k10-lb2-zwei-staaten': [
    'ge:k10p8:zwei-staaten:juni-orte',
  ],
  'ge-k10-lbw-friedliche-revolution': [
    'ge:k10p9:revolution:gruppe20',
  ],
  'ge-k8-lbw-alltag-industrie': [
    'ge:k8p2:alltag-industrie:leipzig',
  ],
  'ge-k9-lb2-terror-beginn': [
    'ge:k9p5:terror:sachsenburg-karte',
  ],
  'ge-k10-lb2-nachkriegs-1945': [
    'ge:k10p8:nachkriegs:lager-ort',
  ],
  'ge-k10-lbw-alltag-ddr': [
    'ge:k10p9:alltag-ddr:sachsen-karte',
  ],
  'ge-k10-lbw-erinnerung-teilung': [
    'ge:k10p9:erinnerung:karte',
  ],
  'ge-gk-lb1-politik-partizipation': [
    'ge:gk:os1:politik:sachsen-proklamation',
  ],
  'ge-gk-lb1-wirtschaft': [
    'ge:gk:wirtschaft:sachsen',
  ],
  'ge-lk11-lb2-strukturen': [
    'ge:lk:os9:strukturen:standort',
  ],
}

/** Ausgeschlossene Schlüssel für ein Pack-Thema und eine Master-Quelle. */
export function geschichteAusschluss(packTopicId: string, masterTopicId: string): readonly string[] {
  return [
    ...(/^(os|sks)-ge-hs-/.test(packTopicId) ? (GESCHICHTE_HS_AUSSCHLUSS[masterTopicId] ?? []) : []),
    ...(/^(gym-st|sks)-ge-/.test(packTopicId) ? (GESCHICHTE_ST_AUSSCHLUSS[masterTopicId] ?? []) : []),
  ]
}

const MAX_TRIES = 200

/** Zieht erneut, solange die Aufgabe ausgeschlossen ist. */
export function withoutTasks(gen: Topic['generate'], keys: readonly string[]): Topic['generate'] {
  if (keys.length === 0) return gen
  const blocked = new Set(keys)
  return (rng) => {
    let task = gen(rng)
    for (let i = 0; i < MAX_TRIES && blocked.has(task.dedupeKey ?? task.question); i++) task = gen(rng)
    return task
  }
}
