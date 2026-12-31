/**
 * Geschichte-Ergänzungspool, Gruppe „teilung“: nach 1945, geteiltes Deutschland, Migration (11 Themen, freigegeben 31.12.2026).
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-teilung.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_TEILUNG_TOPICS_1 } from './geschichteErgTeilungTeil1'
import { GESCHICHTE_ERG_TEILUNG_TOPICS_2 } from './geschichteErgTeilungTeil2'

export const GESCHICHTE_ERG_TEILUNG_TOPICS: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_TEILUNG_TOPICS_1,
  ...GESCHICHTE_ERG_TEILUNG_TOPICS_2,
]
