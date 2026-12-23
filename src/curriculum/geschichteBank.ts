/**
 * Dünner Geschichte-Wrapper um `bankGenerate`: kein Auffüllen mit Biologie-Sätzen oder „Kurzfassung“.
 * Zu kurzes Fachwissen wird nicht gestreckt, sondern muss in der Bank selbst stehen
 * (Test: geschichteQuality.test.ts).
 */
import { bankGenerate, type BioBank } from './biologieBank'
import type { Topic } from './types'

export type GeschichteBank = BioBank

/** Für alle nicht freigegebenen und neuen Geschichte-Banken. */
export function geschichteBankGenerate(
  bank: GeschichteBank,
  pairDistractor = 'Ein Fest im Dorf zum Abschluss der Ernte',
): Topic['generate'] {
  return bankGenerate(bank, { bioPadding: false, pairDistractor })
}

/**
 * Nur für die freigegebenen K6-Themen. `pairDistractor` erscheint in Zuordnungen ohne übriges Paar
 * und muss zum Thema historisch plausibel, aber eindeutig falsch sein.
 */
export function geschichteReleasedBankGenerate(
  bank: GeschichteBank,
  pairDistractor?: string,
): Topic['generate'] {
  return bankGenerate(bank, { bioPadding: false, pairDistractor })
}
