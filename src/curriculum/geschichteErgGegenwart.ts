/**
 * Geschichte-Ergänzungsaufgaben, Gruppe `gegenwart`: Gegenwart, Geschichtskultur, Oberstufe.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-gegenwart.md. Registrierung erfolgt zentral.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_GEGENWART_TEIL1 } from './geschichteErgGegenwartTeil1'
import { GESCHICHTE_ERG_GEGENWART_TEIL2 } from './geschichteErgGegenwartTeil2'

export const GESCHICHTE_ERG_GEGENWART_TOPICS: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_GEGENWART_TEIL1,
  ...GESCHICHTE_ERG_GEGENWART_TEIL2,
]
