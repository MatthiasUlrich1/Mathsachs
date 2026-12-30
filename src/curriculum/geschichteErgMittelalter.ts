/**
 * Geschichte-Ergaenzungspool, Gruppe `mittelalter` (Mittelalter und fruehe Neuzeit), 11 Themen.
 * Niveau laut Katalog ist die Obergrenze (hs: kurze Saetze). Registrierung in geschichteErgaenzung.ts macht die Zentrale.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_MITTELALTER_TEIL1 } from './geschichteErgMittelalterTeil1'
import { GESCHICHTE_ERG_MITTELALTER_TEIL2 } from './geschichteErgMittelalterTeil2'

export const GESCHICHTE_ERG_MITTELALTER_TOPICS: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_MITTELALTER_TEIL1,
  ...GESCHICHTE_ERG_MITTELALTER_TEIL2,
]
