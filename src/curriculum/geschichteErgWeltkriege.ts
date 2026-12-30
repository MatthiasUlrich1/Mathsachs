/**
 * Geschichte-Ergänzungsgruppe „Weltkriege und Diktaturen“ (11 Themen, Katalog geschichte-ergaenzung-katalog.md).
 * Noch nicht registriert: Die Zentrale trägt die Gruppe in geschichteErgaenzung.ts ein.
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-weltkriege.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_WELTKRIEGE_TEIL1 } from './geschichteErgWeltkriegeTeil1'
import { GESCHICHTE_ERG_WELTKRIEGE_TEIL2 } from './geschichteErgWeltkriegeTeil2'
import { GESCHICHTE_ERG_WELTKRIEGE_TEIL3 } from './geschichteErgWeltkriegeTeil3'
import { GESCHICHTE_ERG_WELTKRIEGE_TEIL4 } from './geschichteErgWeltkriegeTeil4'

const ALL: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_WELTKRIEGE_TEIL1,
  ...GESCHICHTE_ERG_WELTKRIEGE_TEIL2,
  ...GESCHICHTE_ERG_WELTKRIEGE_TEIL3,
  ...GESCHICHTE_ERG_WELTKRIEGE_TEIL4,
]

/** Reihenfolge wie im Katalog. */
const ORDER = [
  'expressionismus', 'kriegerdenkmale', 'sowjetunion', 'propaganda', 'ns-mythen', 'kriegsverbrechen',
  'strafprozesse', 'ns-gedenken-region', 'dokumentation', 'stalin-terror', 'weitere-opfer',
]

export const GESCHICHTE_ERG_WELTKRIEGE_TOPICS: readonly GeschichteErgTopic[] = ORDER.map(
  (slug) => ALL.find((t) => t.id === `ge-erg-${slug}`)!,
)
