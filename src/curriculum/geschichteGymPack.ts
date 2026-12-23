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
    version: '1.14.0',
    changelog: `Oberstufe neu gegliedert (81 Leistungskurs-Titel nach Lehrplan, Grundkurs-Umwidmungen), sechs Oberstufen-Themen und ein leeres Klasse-6-Thema gestrichen, neu und gesperrt: Partizipation in den USA und zwei Themen zum Zweiten Weltkrieg; Fakten in den Aufgaben geprüft und korrigiert. Neu und gesperrt: Aufgabenkopien für Klasse 5 und 6 mit Karten, Zeitstrahlen, Quellen, Verfassungsschemata und Bildern. ${topics} Themen.`,
    official,
    extras: [],
  }
  return { ...pack, contentHash: packContentHash(official, []) }
}
