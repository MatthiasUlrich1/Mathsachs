/** A selectable area of a map. `x`/`y` = label point, `d` = path data, all in map units. */
export interface HmRegion {
  id: string
  name: string
  x: number
  y: number
  d: string
  /** Drawn above the water layer (small areas such as Berlin sectors). */
  top?: boolean
}

export interface HmPlace {
  id: string
  name: string
  x: number
  y: number
  lon: number
  lat: number
}

export interface HmSource {
  title: string
  url: string
  author: string
  license: string
}

/**
 * One map or map state ("Kartenstand"): simplified, derived from licensed Wikimedia Commons SVGs.
 * Geographic maps (`geo` set) are plate carrée crops with places; historical states have selectable regions in the
 * coordinates of their source map.
 */
export interface HmMapData {
  id: string
  title: string
  /** Year or state of the borders, shown with every map. */
  stand: string
  width: number
  height: number
  geo?: { west: number; east: number; south: number; north: number }
  /** Reference latitude of the plate carrée projection (geographic maps). */
  lat0?: number
  /** Colour under all layers (default water). */
  background?: 'water' | 'land'
  /** Path data of the layers, bottom to top: land, regions, water, isles, focus, rivers, lines, top regions. */
  land: string
  focus: string
  water: string
  isles: string
  rivers: string
  lines: string
  regions: HmRegion[]
  places: HmPlace[]
  sources: HmSource[]
  attribution: string
  checkedAgainst: string
  simplification: string
}
