import {
  GYM_SACHSEN_GESCHICHTE_PACK_ID,
  packContentHash,
  type CurriculumPack,
} from './pack'
import { buildGeschichteGymOfficialGrades } from './geschichteGymTopics'

/** Gymnasium Sachsen · Geschichte — alle Themen K5–LK12 freigegeben (Nutzer, 30.12.2026); `__neu`-Banken in den Hauptthemen gemischt. */
export function buildGymSachsenGeschichtePack(): CurriculumPack {
  // Keine `__neu`-Themen mehr: die Banken stecken in den Generatoren der Parents (geschichteGenerators.ts).
  const official = buildGeschichteGymOfficialGrades()
  const topics = official.reduce(
    (sum, grade) => sum + grade.areas.reduce((n, area) => n + area.topics.length, 0),
    0,
  )
  const pack: Omit<CurriculumPack, 'contentHash'> = {
    id: GYM_SACHSEN_GESCHICHTE_PACK_ID,
    title: 'Gymnasium Sachsen · Geschichte',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Geschichte',
    version: '2.0.1',
    changelog: `Alle Themen der Klassen 5 bis 12 freigegeben, neue Aufgaben in die Themen eingefügt. Bilder ohne eindeutige Rechte durch Textaufgaben ersetzt. ${topics} Themen.`,
    official,
    extras: [],
  }
  return { ...pack, contentHash: packContentHash(official, []) }
}
