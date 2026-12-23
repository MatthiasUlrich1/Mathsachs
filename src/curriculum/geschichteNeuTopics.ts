/**
 * Geschichte Gymnasium Sachsen: Registry der Neu-Banken (aus `geschichteNeuFiles.ts`) und ihre
 * Anbindung an die Gliederung. Alles aus dieser Registry bleibt `neu: true` / `released: false`.
 */
import { GESCHICHTE_NEU_FILES, type GeschichteNeuFile } from './geschichteNeuFiles'
import { legacyNeuIdToParent, NEU_ID_SUFFIX } from './mergeNeu'
import type { PackGrade, PackTopic } from './pack'
import type { Topic } from './types'

function mergeGenerators(files: readonly GeschichteNeuFile[]): Record<string, Topic['generate']> {
  const out: Record<string, Topic['generate']> = {}
  for (const file of files) {
    for (const [id, gen] of Object.entries(file.generators)) {
      // Doppelte Registrierung fängt geschichteNeuQuality.test.ts ab; hier gewinnt die erste.
      if (!(id in out)) out[id] = gen
    }
  }
  return out
}

/** Alle registrierten Neu-Banken (Kopien und Füllungen). */
export const GESCHICHTE_NEU_GENERATORS: Readonly<Record<string, Topic['generate']>> =
  mergeGenerators(GESCHICHTE_NEU_FILES)

export function isGeschichteNeuCopy(topicId: string): boolean {
  return topicId.startsWith('ge-') && topicId.endsWith(NEU_ID_SUFFIX)
}

export function geschichteNeuParentId(copyId: string): string {
  return legacyNeuIdToParent(copyId)
}

/** true, wenn das Thema selbst (Füllung oder Kopie) von einer Neu-Datei bedient wird. */
export function isGeschichteNeuManaged(topicId: string): boolean {
  return topicId in GESCHICHTE_NEU_GENERATORS
}

const lockedNeu = (topic: PackTopic): PackTopic => ({ ...topic, neu: true, released: false })

/**
 * Gliederung um die Neu-Banken ergänzen: Kopien direkt hinter dem Parent, gefüllte Themen gesperrt
 * mit Neu-Kennzeichen. Ohne registrierte Banken bleibt die Gliederung unverändert.
 */
export function withGeschichteNeuTopics(
  grades: PackGrade[],
  generators: Readonly<Record<string, Topic['generate']>> = GESCHICHTE_NEU_GENERATORS,
): PackGrade[] {
  return grades.map((grade) => ({
    ...grade,
    areas: grade.areas.map((area) => ({
      ...area,
      topics: area.topics.flatMap((topic) => {
        const own = topic.id in generators ? lockedNeu(topic) : topic
        const copyId = `${topic.id}${NEU_ID_SUFFIX}`
        if (!(copyId in generators)) return [own]
        const copy = lockedNeu({ ...topic, id: copyId, title: `${topic.title} · Neu (Prüfung)` })
        return [own, copy]
      }),
    })),
  }))
}
