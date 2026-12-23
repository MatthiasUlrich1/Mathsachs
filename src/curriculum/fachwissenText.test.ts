import { describe, expect, it } from 'vitest'
import { bioFw } from './biologieHelpers'

describe('Fachwissen-Text', () => {
  it('kürzt Wörter wie „ausgewertet“ nicht', () => {
    const text = 'Die Daten werden erfasst und ausgewertet. Manches Volk wurde abgewertet.'
    expect(bioFw(text).text).toBe(text)
  })

  it('entfernt Bewertungshinweise weiterhin', () => {
    expect(bioFw('Wird als richtig gewertet').text).toBe('Wird als richtig')
  })
})
