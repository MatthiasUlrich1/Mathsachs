import {
  GYM_SACHSEN_BIOLOGIE_PACK_ID,
  packContentHash,
  type CurriculumPack,
} from './pack'
import { buildBiologieGymOfficialGrades } from './biologieGymTopics'

/** Gymnasium Sachsen · Biologie — alle Themen K5–LK12 freigegeben (Nutzer, 17.12.2026); `__neu`-Banken in den Hauptthemen gemischt. */
export function buildGymSachsenBiologiePack(): CurriculumPack {
  // Keine `__neu`-Themen mehr: die Banken stecken in den Generatoren der Parents (biologieGenerators.ts).
  const official = buildBiologieGymOfficialGrades()
  const topics = official.reduce(
    (sum, grade) => sum + grade.areas.reduce((n, area) => n + area.topics.length, 0),
    0,
  )
  const pack: Omit<CurriculumPack, 'contentHash'> = {
    id: GYM_SACHSEN_BIOLOGIE_PACK_ID,
    title: 'Gymnasium Sachsen · Biologie',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Biologie',
    version: '2.0.0',
    changelog: `139 Neu-Themen in die Hauptthemen gemischt (größere Aufgabenpools); alle Biologie-Themen K5–LK12 freigegeben. ${topics} Themen.`,
    official,
    extras: [],
  }
  return { ...pack, contentHash: packContentHash(official, []) }
}
