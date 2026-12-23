import {
  GYM_SACHSEN_GESCHICHTE_PACK_ID,
  packContentHash,
  type CurriculumPack,
} from './pack'
import { buildGeschichteGymOfficialGrades } from './geschichteGymTopics'
import { withGeschichteNeuTopics } from './geschichteNeuTopics'

/** Gymnasium Sachsen · Geschichte — K6 LB1–LB4 + Wahl freigegeben. */
export function buildGymSachsenGeschichtePack(): CurriculumPack {
  const official = withGeschichteNeuTopics(buildGeschichteGymOfficialGrades())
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
    version: '1.15.0',
    changelog: `Neu und gesperrt: Aufgabenkopien für Klasse 7 und 8 mit Karten, Zeitstrahlen, Quellen, Verfassungsschemata und Bildern; neun leere Wahlbereich-Themen der Klassen 8 bis 10 ihren Pflicht-Lernbereichen zugeordnet. ${topics} Themen.`,
    official,
    extras: [],
  }
  return { ...pack, contentHash: packContentHash(official, []) }
}
