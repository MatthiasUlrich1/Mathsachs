/**
 * NUR FUER TESTS (vi.mock der Gruppe Mech): winzige Fixture-Themen fuer den Ergaenzungspool.
 * Wird von keinem Produktivcode importiert; die echten Gruppen-Dateien bleiben leer.
 */
import { randInt, type Rng } from '../lib/rng'
import type { PhysikErgTopic } from './physikErgaenzung'
import { choicePickTask, textTask, valueTask } from './taskHelpers'
import type { Task } from './types'

/** 20 Fakten: 6 Rechnen, 8 Text, 6 Multiple Choice (30 % MC, 30 % Rechnen). */
const makeFixtureGenerate = (slug: string) => (rng: Rng): Task => {
  const i = randInt(rng, 0, 19)
  const dedupeKey = `ph:erg:mech:${slug}:f${i}`
  const base = { solution: `Loesung ${i}`, explanation: `Erklaerung zu Fixture-Fakt ${i}.`, dedupeKey }
  if (i < 6)
    return valueTask({ ...base, question: `Fixture ${slug}: Berechne ${i + 2} mal 3.`, answerKind: 'integer', value: (i + 2) * 3 })
  if (i < 14)
    return textTask({ ...base, question: `Fixture ${slug}: Nenne das Stichwort Nr. ${i}.`, accepted: [`stichwort${i}`] })
  return choicePickTask({
    ...base,
    question: `Fixture ${slug}: Welche Aussage zu Fakt ${i} stimmt?`,
    choices: [`richtige Aussage ${i}`, `Aussage A ${i}`, `Aussage B ${i}`],
    correct: `richtige Aussage ${i}`,
  })
}

export const PHYSIK_ERG_FIXTURE_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-mech-fixture-a', title: 'Fixture A', level: 'rs', generate: makeFixtureGenerate('fixture-a') },
  { id: 'ph-erg-mech-fixture-b', title: 'Fixture B', level: 'gym', generate: makeFixtureGenerate('fixture-b') },
]
