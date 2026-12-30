/** Geschichte Merge: Anteil alt/neu je 10er-Runde, Klasse 7 bis 12 (zwei Dateien, damit vitest sie gleichzeitig prüft). */
import { describe, expect, it } from 'vitest'
import { listGeschichteMergedIds } from './geschichteGenerators'
import { mergeShareFailures } from './geschichteMergeHelpers'

describe('Geschichte Merge: Anteile alt/neu, Klasse 7 bis 12', () => {
  it('alt und neu haben im Schnitt je >= 25 % einer 10er-Runde', () => {
    const ids = listGeschichteMergedIds().filter((id) => !/^ge-k[56]-/.test(id))
    expect(ids.length).toBeGreaterThan(50)
    expect(mergeShareFailures(ids)).toEqual([])
  }, 600000)
})
