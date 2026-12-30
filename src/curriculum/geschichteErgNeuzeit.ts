/**
 * Geschichte-Ergänzungspool, Gruppe „neuzeit“ (Neuzeit bis 1914): 12 Themen, zusammengeführt aus Teil1/Teil2.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-neuzeit.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL1 } from './geschichteErgNeuzeitTeil1'
import { GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL2 } from './geschichteErgNeuzeitTeil2'

export const GESCHICHTE_ERG_NEUZEIT_TOPICS: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL1,
  ...GESCHICHTE_ERG_NEUZEIT_TOPICS_TEIL2,
]
