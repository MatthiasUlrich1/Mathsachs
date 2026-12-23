/**
 * Example schemes for tests and authoring (simplified). Facts: bpb.de and dhm.de/lemo.
 * Athens: council and most offices by lot, generals elected. Weimar: Art. 25, 41, 53, 54, 60, 63. Basic Law: Art. 38,
 * 51, 54, 63 (the Bundestag elects the chancellor, not the whole government).
 */
import type { CsSchemeInput } from './constitutionLogic'

export const athens: CsSchemeInput = {
  title: 'Attische Demokratie',
  year: 'um 440 v. Chr.',
  boxes: [
    { id: 'rat', label: 'Rat der 500', row: 0, col: 0 },
    { id: 'gericht', label: 'Volks-|gericht', row: 0, col: 2 },
    { id: 'versammlung', label: 'Volks-|versammlung', row: 1, col: 0 },
    { id: 'strategen', label: '10 Strategen', row: 1, col: 2 },
    { id: 'buerger', label: 'männliche Bürger', row: 2, col: 0, group: true },
    { id: 'ohne', label: 'Frauen, Metöken, Sklaven', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'rat', to: 'versammlung', kind: 'beruft' },
    { from: 'versammlung', to: 'strategen', kind: 'waehlt' },
    { from: 'gericht', to: 'strategen', kind: 'kontrolliert' },
    { from: 'buerger', to: 'versammlung', kind: 'bildet' },
  ],
}

export const rome: CsSchemeInput = {
  title: 'Römische Republik',
  year: 'um 200 v. Chr.',
  boxes: [
    { id: 'senat', label: 'Senat', row: 0, col: 1 },
    { id: 'konsuln', label: '2 Konsuln', row: 1, col: 0 },
    { id: 'tribunen', label: 'Volks-|tribunen', row: 1, col: 2 },
    { id: 'volk', label: 'Volks-|versammlungen', row: 2, col: 1, group: true },
  ],
  relations: [
    { from: 'volk', to: 'konsuln', kind: 'waehlt' },
    { from: 'volk', to: 'tribunen', kind: 'waehlt' },
    { from: 'senat', to: 'konsuln', kind: 'beraet' },
    { from: 'konsuln', to: 'senat', kind: 'beruft' },
    { from: 'tribunen', to: 'senat', kind: 'kontrolliert' },
  ],
}

export const france1791: CsSchemeInput = {
  title: 'Konstitutionelle Monarchie in Frankreich',
  year: '1791',
  boxes: [
    { id: 'koenig', label: 'König', row: 0, col: 0 },
    { id: 'nv', label: 'National-|versammlung', row: 0, col: 2 },
    { id: 'minister', label: 'Minister', row: 1, col: 0 },
    { id: 'wahlmaenner', label: 'Wahlmänner', row: 1, col: 2, group: true },
    { id: 'richter', label: 'Richter', row: 2, col: 0 },
    { id: 'aktiv', label: 'Aktivbürger', row: 2, col: 2, group: true },
  ],
  relations: [
    { from: 'koenig', to: 'minister', kind: 'ernennt' },
    { from: 'koenig', to: 'nv', kind: 'kontrolliert' },
    { from: 'aktiv', to: 'wahlmaenner', kind: 'waehlt' },
    { from: 'wahlmaenner', to: 'nv', kind: 'waehlt' },
    { from: 'wahlmaenner', to: 'richter', kind: 'waehlt' },
  ],
}

export const weimar: CsSchemeInput = {
  title: 'Weimarer Reichsverfassung',
  year: '1919',
  boxes: [
    { id: 'praesident', label: 'Reichs-|präsident', row: 0, col: 0 },
    { id: 'regierung', label: 'Reichs-|regierung', row: 0, col: 2 },
    { id: 'reichstag', label: 'Reichstag', row: 1, col: 1 },
    { id: 'reichsrat', label: 'Reichsrat', row: 1, col: 2 },
    { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 0, span: 2, group: true },
    { id: 'laender', label: 'Länder', row: 2, col: 2 },
  ],
  relations: [
    { from: 'volk', to: 'praesident', kind: 'waehlt' },
    { from: 'volk', to: 'reichstag', kind: 'waehlt' },
    { from: 'praesident', to: 'regierung', kind: 'ernennt' },
    { from: 'praesident', to: 'reichstag', kind: 'loest' },
    { from: 'reichstag', to: 'regierung', kind: 'kontrolliert' },
    { from: 'laender', to: 'reichsrat', kind: 'entsendet' },
  ],
}

export const basicLaw: CsSchemeInput = {
  title: 'Grundgesetz der Bundesrepublik Deutschland',
  year: '1949',
  boxes: [
    { id: 'bverfg', label: 'Bundes-|verfassungs-|gericht', row: 0, col: 0 },
    { id: 'praesident', label: 'Bundes-|präsident', row: 0, col: 1 },
    { id: 'kanzler', label: 'Bundes-|kanzler', row: 0, col: 2 },
    { id: 'versammlung', label: 'Bundes-|versammlung', row: 1, col: 1 },
    { id: 'bundestag', label: 'Bundestag', row: 2, col: 0 },
    { id: 'bundesrat', label: 'Bundesrat', row: 2, col: 2 },
    { id: 'volk', label: 'Wahl-|berechtigte', row: 3, col: 0, group: true },
    { id: 'laender', label: 'Länder-|regierungen', row: 3, col: 2 },
  ],
  relations: [
    { from: 'volk', to: 'bundestag', kind: 'waehlt' },
    { from: 'versammlung', to: 'praesident', kind: 'waehlt' },
    { from: 'bundestag', to: 'kanzler', kind: 'waehlt' },
    { from: 'praesident', to: 'kanzler', kind: 'ernennt' },
    { from: 'bverfg', to: 'bundestag', kind: 'kontrolliert' },
    { from: 'laender', to: 'bundesrat', kind: 'entsendet' },
  ],
}

export const pyramid: CsSchemeInput = {
  title: 'Gesellschaft im alten Ägypten',
  year: 'um 1300 v. Chr.',
  boxes: [
    { id: 'pharao', label: 'Pharao', row: 0, col: 1 },
    { id: 'beamte', label: 'Priester und Beamte', row: 1, col: 0.5, span: 2 },
    { id: 'bauern', label: 'Bauern und Handwerker', row: 2, col: 0, span: 3, group: true },
  ],
}

export const allSchemes = { athens, rome, france1791, weimar, basicLaw, pyramid }
