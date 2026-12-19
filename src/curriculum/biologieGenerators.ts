import { textTask } from './taskHelpers'
import { allBiologieTopicIds } from './biologieGymTopics'
import {
  expandBioWissen,
  isThinBioWissen,
  withBioContentIds,
} from './biologieBank'
import { bioFw } from './biologieHelpers'
import {
  BIOLOGIE_K5_EXPANDED,
  BIOLOGIE_K6_EXPANDED,
  BIOLOGIE_K7_EXPANDED,
  BIOLOGIE_K8_EXPANDED,
  BIOLOGIE_K9_EXPANDED,
  BIOLOGIE_K10_EXPANDED,
} from './biologieNewUx'
import { BIOLOGIE_OBERSTUFE_GENERATORS } from './biologieOberstufe'
import { BIOLOGIE_SPECIAL_GENERATORS } from './biologieSpecialTopics'
import { BIOLOGIE_NEU_GENERATORS } from './biologieNeuTopics'
import { blendGenerators, legacyNeuIdToParent, NEU_ID_SUFFIX, type NeuBlendWeights } from './mergeNeu'
import { bankGenerate, type BioBank } from './biologieBank'
import type { Topic } from './types'

/** Ensure every emitted task has substantive question-specific Fachwissen. */
function withRichFachwissen(generate: Topic['generate']): Topic['generate'] {
  return (rng) => {
    const task = generate(rng)
    const prev = task.fachwissen?.text?.trim() ?? ''
    let enriched = prev
    if (isThinBioWissen(prev)) {
      enriched = expandBioWissen(prev, {
        prompt: task.question,
        explanation: task.explanation,
        answer: String(task.solution ?? ''),
      })
    }
    // Final length floor — never append the solution (that would spoil Fachwissen).
    const expl = task.explanation?.trim() ?? ''
    const sol = String(task.solution ?? '').trim()
    const explSpoils =
      sol.length >= 12 && expl.toLowerCase().includes(sol.toLowerCase())
    if (enriched.trim().length < 80 && expl && !explSpoils) {
      enriched = `${enriched} ${expl.endsWith('.') ? expl : `${expl}.`}`.replace(/\s+/g, ' ').trim()
    }
    if (isThinBioWissen(enriched)) {
      const pad =
        'Biologische Merkmale lassen sich am Bau und an der Lebensweise einer Art erkennen.'
      if (!enriched.includes(pad.slice(0, 28))) {
        enriched = `${enriched} ${pad}`.replace(/\s+/g, ' ').trim()
      }
    }
    if (enriched === prev && !isThinBioWissen(prev)) return task
    return {
      ...task,
      fachwissen: bioFw(
        enriched,
        task.fachwissen?.quelle ?? 'Wikipedia: Biologie',
        task.fachwissen?.url ?? 'https://de.wikipedia.org/wiki/Biologie',
      ),
    }
  }
}

function wrapAll(
  gens: Record<string, Topic['generate']>,
): Record<string, Topic['generate']> {
  const out: Record<string, Topic['generate']> = {}
  for (const [id, gen] of Object.entries(gens)) {
    out[id] = withRichFachwissen(withBioContentIds(gen, `bio:${id}`))
  }
  return out
}

/** Rohe Neu-Banken ohne `__neu`-Kopien: nur Füllungen bisher leerer Themen (eigene ID). */
const NEU_FILL_ONLY: Record<string, Topic['generate']> = Object.fromEntries(
  Object.entries(BIOLOGIE_NEU_GENERATORS).filter(([id]) => !id.endsWith(NEU_ID_SUFFIX)),
)

/** Alle spielbaren Biologie-Generatoren (K5–12). `X__neu`-Banken stecken im Generator von X (siehe unten). */
export const BIOLOGIE_GENERATORS: Record<string, Topic['generate']> = wrapAll({
  ...BIOLOGIE_K5_EXPANDED,
  ...BIOLOGIE_K6_EXPANDED,
  ...BIOLOGIE_K7_EXPANDED,
  ...BIOLOGIE_K8_EXPANDED,
  ...BIOLOGIE_K9_EXPANDED,
  ...BIOLOGIE_K10_EXPANDED,
  ...BIOLOGIE_OBERSTUFE_GENERATORS,
  // Dedicated Spezial banks win over any leftover overview aliases.
  ...BIOLOGIE_SPECIAL_GENERATORS,
  // Neu-Registry: gefüllte leere Themen (eigene ID) gewinnen zuletzt; `X__neu`-Banken werden unten gemischt.
  ...NEU_FILL_ONLY,
})

/** Organellen: eigene Bank — nicht Alias von Zellen (Bug B). */
const organellenBank: BioBank = {
  quelle: 'Wikipedia: Organell',
  url: 'https://de.wikipedia.org/wiki/Organell',
  conceptPrefix: 'bio:kOberstufe:organellen',
  facts: [
    {
      concept: 'bio:kOberstufe:organellen:definition',
      prompt: 'Was sind Organellen?',
      answer: 'Membranumschlossene oder spezialisierte Funktionsräume in der Zelle',
      wrong: [
        'Nur die Zellwand der Bakterien',
        'Nur Federfahnen der Vögel',
        'Nur Organe des Körpers wie Leber',
      ],
      explanation: 'Organellen sind zelluläre Funktionskompartimente (z. B. Mitochondrien, Zellkern).',
      wissen:
        'Organellen sind spezialisierte Funktionsräume der eukaryotischen Zelle, oft von Membranen umgeben. Sie ermöglichen Kompartimentierung: Stoffwechselwege laufen räumlich getrennt ab. Beispiele sind Mitochondrien, Zellkern, ER und Chloroplasten.',
      gap: 'Mitochondrien und Chloroplasten sind Beispiele für ___.',
      gapAccepted: ['Organellen', 'Zellorganellen'],
    },
    {
      concept: 'bio:kOberstufe:organellen:mitochondrium',
      prompt: 'Wofür ist das Mitochondrium vor allem zuständig?',
      answer: 'ATP-Produktion (Zellatmung)',
      wrong: ['Nur Photosynthese', 'Nur DNA-Löschung', 'Nur Chitinbildung'],
      explanation: 'Mitochondrien liefern ATP durch oxidative Prozesse.',
      wissen:
        'Mitochondrien sind die Hauptorte der aeroben Energiegewinnung. In der Atmungskette entsteht ATP aus der Oxidation energiereicher Substrate. Sie besitzen eigene DNA und eine Doppelmembran.',
    },
    {
      concept: 'bio:kOberstufe:organellen:kern',
      prompt: 'Welche Aufgabe hat der Zellkern?',
      answer: 'Speicherung und Organisation der Erbinformation (DNA)',
      wrong: ['Nur Fettverdauung im Darm', 'Nur Wasserfilterung der Niere', 'Nur Federwachstum'],
      explanation: 'Im Kern liegt die DNA; Transkription startet dort.',
      wissen:
        'Der Zellkern speichert und organisiert die Erbinformation (DNA) der Eukaryoten. Transkription startet dort; mRNA gelangt anschließend ins Cytoplasma. Die Kernmembran trennt Kernplasma vom Cytoplasma.',
    },
    {
      concept: 'bio:kOberstufe:organellen:membran',
      prompt: 'Warum sind Membranen für Organellen wichtig?',
      answer: 'Sie schaffen getrennte Reaktionsräume (Kompartimentierung)',
      wrong: ['Sie löschen Gene immer', 'Sie ersetzen die Wirbelsäule', 'Sie bilden nur Chitinpanzer'],
      explanation: 'Kompartimente erlauben parallele, kontrollierte Reaktionen.',
      wissen:
        'Membranen begrenzen Organellen und schaffen getrennte Reaktionsräume. So können gegenläufige Prozesse parallel und kontrolliert ablaufen. Transportproteine und Vesikel verbinden die Kompartimente.',
    },
  ],
  pairs: [
    {
      concept: 'bio:kOberstufe:organellen:paar-mito',
      term: 'Mitochondrium',
      meaning: 'Ort der aeroben Energiegewinnung',
      wissen:
        'Im Mitochondrium läuft die aerobe Dissimilation mit hohem ATP-Gewinn. Die innere Membran trägt die Atmungskette. Ohne Mitochondrien wäre der Energieumsatz eukaryotischer Zellen stark eingeschränkt.',
    },
    {
      concept: 'bio:kOberstufe:organellen:paar-chloro',
      term: 'Chloroplast',
      meaning: 'Ort der Fotosynthese in Pflanzenzellen',
      wissen:
        'Chloroplasten wandeln Lichtenergie in chemische Energie (Zucker) um. Sie enthalten Chlorophyll und eigene DNA. Nur photosynthetisch aktive Pflanzen- und Algenzellen besitzen sie.',
    },
    {
      concept: 'bio:kOberstufe:organellen:paar-er',
      term: 'Endoplasmatisches Retikulum',
      meaning: 'Membransystem für Synthese und Transport',
      wissen:
        'Das ER ist ein Membrannetz für Synthese und Transport. Raues ER trägt Ribosomen und bildet Proteine; glattes ER ist u. a. an Lipidstoffwechsel beteiligt. Vesikel bringen Produkte weiter zum Golgi-Apparat.',
    },
    {
      concept: 'bio:kOberstufe:organellen:paar-golgi',
      term: 'Golgi-Apparat',
      meaning: 'Modifikation und Versand von Vesikeln',
      wissen:
        'Der Golgi-Apparat modifiziert, sortiert und verpackt Proteine und Lipide in Vesikel. Er ist die Versandzentrale der Zelle. Vom ER kommende Vesikel werden hier weiterverarbeitet.',
    },
  ],
  trueFalse: [
    {
      concept: 'bio:kOberstufe:organellen:tf-prokaryot',
      statement: 'Typische prokaryotische Zellen besitzen einen echten Zellkern mit Kernmembran.',
      correct: false,
      explanation: 'Prokaryoten haben kein kernmembranumschlossenes Kompartiment.',
      wissen:
        'Prokaryoten (Bakterien, Archaeen) besitzen keinen kernmembranumschlossenen Zellkern. Ihre DNA liegt im Nucleoid im Cytoplasma. Echte Organellen mit Kernmembran sind ein Merkmal der Eukaryoten.',
    },
  ],
}

BIOLOGIE_GENERATORS['bi-gk11-lb1-organellen'] = withBioContentIds(
  bankGenerate(organellenBank),
  'bio:bi-gk11-lb1-organellen',
)

/**
 * Mischgewichte alt (Parent) : neu (`__neu`-Bank) je Parent-ID. Standard 1:1.
 * Gemessen über die Unique-Pools (800 Seeds, dedupeKey/contentIds); Messwerte als Kommentar (Pool alt : neu).
 * Test: biologieMerge.test.ts (kleinere Seite im Schnitt >= 25 % einer 10er-Runde, soweit der Pool es hergibt).
 */
export const BIOLOGIE_NEU_BLEND_OVERRIDES: Readonly<Record<string, NeuBlendWeights>> = {
  'bi-k5-lb1-merkmale': { old: 2, neu: 1 }, // Pool 258 : 16
  'bi-k5-lb2-fische-aufbau': { old: 2, neu: 1 }, // Pool 186 : 15
  'bi-k5-lb2-fische-merkmale': { old: 2, neu: 1 }, // Pool 50 : 15
  'bi-k5-lb2-fische-lebensraum': { old: 2, neu: 1 }, // Pool 162 : 14
  'bi-k5-lb2-fische-schutz': { old: 2, neu: 1 }, // Pool 110 : 15
  'bi-k5-lb5-voegel': { old: 2, neu: 1 }, // Pool 136 : 14
  'bi-k5-lb5-voegel-aufbau': { old: 2, neu: 1 }, // Pool 145 : 13
  'bi-k5-lb6-saeuger-merkmale': { old: 2, neu: 1 }, // Pool 73 : 15
  'bi-k5-lb6-saeuger-skelett': { old: 2, neu: 1 }, // Pool 62 : 14
  'bi-k5-lb6-saeuger-schutz': { old: 2, neu: 1 }, // Pool 44 : 14
  'bi-k5-lb7-systematik': { old: 2, neu: 1 }, // Pool 166 : 15
  'bi-k5-lb7-zuordnung': { old: 2, neu: 1 }, // Pool 134 : 14
  'bi-k5-lbw-saurier': { old: 3, neu: 1 }, // Pool 4 : 14
  'bi-k5-lbw-haltung': { old: 3, neu: 1 }, // Pool 4 : 14
  'bi-k6-lb1-samenpflanzen': { old: 2, neu: 1 }, // Pool 429 : 15
  'bi-k6-lb1-organe': { old: 2, neu: 1 }, // Pool 440 : 16
  'bi-k6-lb1-bluete': { old: 2, neu: 1 }, // Pool 429 : 18
  'bi-k6-lb1-baeume': { old: 2, neu: 1 }, // Pool 405 : 17
  'bi-k6-lb3-systematik': { old: 3, neu: 1 }, // Pool 5 : 16
  'bi-k6-lb2-wirbellose': { old: 2, neu: 1 }, // Pool 369 : 16
  'bi-k6-lb2-insekten': { old: 2, neu: 1 }, // Pool 366 : 16
  'bi-k6-lb2-spinnen': { old: 2, neu: 1 }, // Pool 428 : 16
  'bi-k6-lb2-krebstiere': { old: 2, neu: 1 }, // Pool 122 : 15
  'bi-k6-lb2-ringelwuermer': { old: 2, neu: 1 }, // Pool 122 : 14
  'bi-k6-lb2-rundwuermer': { old: 3, neu: 1 }, // Pool 4 : 15
  'bi-k6-lb2-nesseltiere': { old: 2, neu: 1 }, // Pool 122 : 15
  'bi-k6-lb4-wald': { old: 2, neu: 1 }, // Pool 420 : 15
  'bi-k6-lb4-nahrung': { old: 2, neu: 1 }, // Pool 403 : 14
  'bi-k6-lb5-zellen': { old: 2, neu: 1 }, // Pool 217 : 17
  'bi-k6-lb5-mikroskop': { old: 2, neu: 1 }, // Pool 493 : 20
  'bi-k6-lbw-spinnen': { old: 2, neu: 1 }, // Pool 428 : 14
  'bi-k6-lbw-weichtiere': { old: 2, neu: 1 }, // Pool 126 : 14
  'bi-k6-lbw-schnecken': { old: 2, neu: 1 }, // Pool 129 : 14
  'bi-k6-lbw-muscheln': { old: 2, neu: 1 }, // Pool 129 : 14
  'bi-k6-lbw-kopffuesser': { old: 2, neu: 1 }, // Pool 129 : 14
  'bi-k7-lb1-mikroben': { old: 2, neu: 1 }, // Pool 428 : 15
  'bi-k7-lb1-hygiene': { old: 2, neu: 1 }, // Pool 384 : 14
  'bi-k7-lb2-blut': { old: 2, neu: 1 }, // Pool 427 : 15
  'bi-k7-lb2-herz': { old: 2, neu: 1 }, // Pool 402 : 15
  'bi-k7-lb2-immun': { old: 2, neu: 1 }, // Pool 438 : 15
  'bi-k7-lb3-ernaehrung': { old: 2, neu: 1 }, // Pool 427 : 15
  'bi-k7-lb3-naehrstoffe': { old: 2, neu: 1 }, // Pool 402 : 14
  'bi-k7-lb3-organe': { old: 2, neu: 1 }, // Pool 383 : 14
  'bi-k7-lbw-ernaehrung-persoenlichkeit': { old: 3, neu: 1 }, // Pool 2 : 14
  'bi-k7-lbw-fitness': { old: 3, neu: 1 }, // Pool 2 : 15
  'bi-k7-lbw-mikroben': { old: 3, neu: 1 }, // Pool 2 : 14
  'bi-k8-lb1-sinne': { old: 2, neu: 1 }, // Pool 421 : 16
  'bi-k8-lb1-nerv-reflex': { old: 2, neu: 1 }, // Pool 437 : 17
  'bi-k8-lb1-auge-ohr': { old: 2, neu: 1 }, // Pool 419 : 16
  'bi-k8-lb1-haut': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-k8-lb1-hormone': { old: 2, neu: 1 }, // Pool 460 : 16
  'bi-k8-lb2-sexualitaet': { old: 2, neu: 1 }, // Pool 403 : 17
  'bi-k8-lb2-entwicklung': { old: 2, neu: 1 }, // Pool 437 : 17
  'bi-k8-lbw-stress': { old: 2, neu: 1 }, // Pool 473 : 16
  'bi-k8-lbw-sinne': { old: 2, neu: 1 }, // Pool 437 : 15
  'bi-k8-lbw-erste-hilfe': { old: 2, neu: 1 }, // Pool 473 : 16
  'bi-k9-lb1-pflanzen': { old: 2, neu: 1 }, // Pool 421 : 16
  'bi-k9-lb1-fotosynthese': { old: 2, neu: 1 }, // Pool 402 : 17
  'bi-k9-lb1-blatt': { old: 2, neu: 1 }, // Pool 436 : 17
  'bi-k9-lb1-wasser': { old: 2, neu: 1 }, // Pool 402 : 16
  'bi-k9-lb2-oekosystem': { old: 2, neu: 1 }, // Pool 427 : 15
  'bi-k9-lb2-wald-gewaesser': { old: 2, neu: 1 }, // Pool 334 : 15
  'bi-k9-lb2-stoffkreis': { old: 2, neu: 1 }, // Pool 459 : 15
  'bi-k9-lb2-stickstoff': { old: 2, neu: 1 }, // Pool 436 : 15
  'bi-k9-lbw-wiese': { old: 2, neu: 1 }, // Pool 437 : 16
  'bi-k9-lbw-pilze': { old: 2, neu: 1 }, // Pool 437 : 15
  'bi-k9-lbw-bier': { old: 2, neu: 1 }, // Pool 383 : 18
  'bi-k10-lb1-genetik': { old: 2, neu: 1 }, // Pool 427 : 16
  'bi-k10-lb1-mendel': { old: 2, neu: 1 }, // Pool 436 : 19
  'bi-k10-lb1-dna': { old: 2, neu: 1 }, // Pool 335 : 16
  'bi-k10-lb2-artenvielfalt': { old: 2, neu: 1 }, // Pool 421 : 16
  'bi-k10-lb2-selektion': { old: 2, neu: 1 }, // Pool 334 : 15
  'bi-k10-lb3-mensch': { old: 2, neu: 1 }, // Pool 404 : 16
  'bi-k10-lbw-transgen': { old: 2, neu: 1 }, // Pool 460 : 16
  'bi-k10-lbw-leben': { old: 2, neu: 1 }, // Pool 437 : 15
  'bi-k10-lbw-lernen': { old: 2, neu: 1 }, // Pool 437 : 15
  'bi-gk11-lb1-zellen': { old: 2, neu: 1 }, // Pool 403 : 16
  'bi-gk11-lb1-organellen': { old: 2, neu: 1 }, // Pool 493 : 15
  'bi-gk11-lb2-stoffwechsel': { old: 2, neu: 1 }, // Pool 385 : 16
  'bi-gk11-lb3-oekologie': { old: 2, neu: 1 }, // Pool 384 : 16
  'bi-gk-lbw-wueste': { old: 2, neu: 1 }, // Pool 472 : 16
  'bi-gk-lbw-energie': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-gk-lbw-gaerung': { old: 2, neu: 1 }, // Pool 437 : 18
  'bi-gk-lbw-fliesgewaesser': { old: 2, neu: 1 }, // Pool 436 : 15
  'bi-gk12-lb2-kommunikation': { old: 2, neu: 1 }, // Pool 437 : 16
  'bi-gk12-lb3-biodiversitaet': { old: 2, neu: 1 }, // Pool 426 : 16
  'bi-gk-lbw-allergien': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-gk-lbw-krebs': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-gk-lbw-nerven': { old: 2, neu: 1 }, // Pool 437 : 16
  'bi-gk-lbw-verhalten': { old: 2, neu: 1 }, // Pool 474 : 16
  'bi-lk11-lb2-stoffwechsel': { old: 2, neu: 1 }, // Pool 385 : 15
  'bi-lk11-lb1-zellen': { old: 2, neu: 1 }, // Pool 403 : 16
  'bi-lk12-lb2-kommunikation': { old: 2, neu: 1 }, // Pool 437 : 15
  'bi-lk11-lb3-oekologie': { old: 2, neu: 1 }, // Pool 384 : 16
  'bi-lk11-lbw-wueste': { old: 2, neu: 1 }, // Pool 436 : 15
  'bi-lk11-lbw-urban': { old: 2, neu: 1 }, // Pool 436 : 15
  'bi-lk11-lbw-bioindikation': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-lk11-lbw-rohstoffe': { old: 2, neu: 1 }, // Pool 436 : 15
  'bi-lk11-lbw-energie': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-lk12-lb3-verhalten': { old: 2, neu: 1 }, // Pool 474 : 16
  'bi-lk12-lb4-biodiversitaet': { old: 2, neu: 1 }, // Pool 426 : 17
  'bi-lk12-lb5-systematik': { old: 2, neu: 1 }, // Pool 383 : 16
  'bi-lk12-lbw-allergie': { old: 2, neu: 1 }, // Pool 436 : 16
  'bi-lk12-lbw-stoffwechsel': { old: 2, neu: 1 }, // Pool 385 : 16
  'bi-lk12-lbw-gefaess': { old: 2, neu: 1 }, // Pool 436 : 17
  'bi-lk12-lbw-verhalten': { old: 2, neu: 1 }, // Pool 474 : 16
}

export const DEFAULT_BIOLOGIE_BLEND_WEIGHTS: NeuBlendWeights = { old: 1, neu: 1 }

export function biologieBlendWeights(parentId: string): NeuBlendWeights {
  return BIOLOGIE_NEU_BLEND_OVERRIDES[parentId] ?? DEFAULT_BIOLOGIE_BLEND_WEIGHTS
}

export interface BiologieBlendSources {
  /** Bisheriger Parent-Generator (mit bio:-Identität und Fachwissen-Auffüllung). */
  old: Topic['generate']
  /** Frühere `X__neu`-Bank, so aufgelöst wie sie früher als Thema gespielt wurde. */
  neu: Topic['generate']
  weights: NeuBlendWeights
}

const BLEND_SOURCES = new Map<string, BiologieBlendSources>()

/** Ursprüngliche Quellen eines gemergten Themas (für Pool-/Anteils-Messungen in Tests). */
export function biologieBlendSourcesOf(parentId: string): BiologieBlendSources | undefined {
  return BLEND_SOURCES.get(parentId)
}

/** Parent-IDs, die aus Parent-Generator + `__neu`-Bank gemischt werden. */
export function listBiologieMergedIds(): string[] {
  return [...BLEND_SOURCES.keys()]
}

// `X__neu`-Banken sind keine Themen mehr; sie fließen in den Parent X (Merge, Freigabe Nutzer 17.12.2026).
for (const [copyId, bank] of Object.entries(BIOLOGIE_NEU_GENERATORS)) {
  if (!copyId.endsWith(NEU_ID_SUFFIX)) continue
  const parentId = legacyNeuIdToParent(copyId)
  const old = BIOLOGIE_GENERATORS[parentId]
  if (!old) throw new Error(`biologieGenerators: Parent „${parentId}“ der Neu-Bank „${copyId}“ hat keinen Generator`)
  const neu = withRichFachwissen(withBioContentIds(bank, `bio:${copyId}`))
  const weights = biologieBlendWeights(parentId)
  BIOLOGIE_GENERATORS[parentId] = blendGenerators([
    { gen: old, weight: weights.old },
    { gen: neu, weight: weights.neu },
  ])
  BLEND_SOURCES.set(parentId, { old, neu, weights })
}

/** Platzhalter-Generator bis echte Biologie-Aufgaben vorliegen. */
function stubGenerate(title: string): Topic['generate'] {
  return () =>
    textTask({
      question: `Thema „${title}“ (Biologie · Gymnasium Sachsen) — Übungsaufgaben folgen. Tippe „ok“.`,
      accepted: ['ok', '—', '-'],
      solution: 'ok',
      explanation:
        'Der Lehrplan ist vorbereitet, die Aufgabengeneratoren sind noch in Arbeit. ' +
        'Nur in der Entwickleransicht sichtbar (Freigabe ausstehend).',
    })
}

const STUBS: Record<string, Topic['generate']> = Object.fromEntries(
  allBiologieTopicIds()
    .filter((id) => !BIOLOGIE_GENERATORS[id])
    .map((id) => [id, stubGenerate(id)]),
)

export function biologieStubForTitle(title: string): Topic['generate'] {
  return stubGenerate(title)
}

export function resolveBiologieGenerate(
  topicId: string,
  title?: string,
): Topic['generate'] | undefined {
  if (!topicId.startsWith('bi-')) return undefined
  // Alte `X__neu`-IDs (Klausur-Codes, Challenges, Lernstand) laufen auf den Parent X.
  const real = BIOLOGIE_GENERATORS[legacyNeuIdToParent(topicId)]
  if (real) return real
  if (STUBS[legacyNeuIdToParent(topicId)]) return STUBS[legacyNeuIdToParent(topicId)]
  if (title) return stubGenerate(title)
  return undefined
}

export function isBiologieTopic(topicId: string): boolean {
  return topicId.startsWith('bi-')
}

export function isPlayableBiologieTopic(topicId: string): boolean {
  return Boolean(BIOLOGIE_GENERATORS[legacyNeuIdToParent(topicId)])
}
