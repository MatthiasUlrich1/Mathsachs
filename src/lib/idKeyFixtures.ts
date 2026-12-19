/** Sample keys for the tests of the identification key widget (Laubbäume, Bodentiere, Blütenpflanzenfamilien). Not content. */
import type { IdkBuildInput } from './idKeyLogic'

export const treeKey: IdkBuildInput = {
  mode: 'walk',
  specimen: 'ahorn',
  couplets: [
    { id: '1', feature: 'Blattaufbau', a: { text: 'Blattspreite ungeteilt', value: 'einfach', goto: '2' }, b: { text: 'Blatt aus mehreren Teilblättchen', value: 'gefiedert', taxon: 'esche' } },
    { id: '2', feature: 'Blattrand', a: { text: 'Rand tief eingeschnitten (gelappt)', value: 'gelappt', goto: '3' }, b: { text: 'Rand nicht gelappt', value: 'ungelappt', goto: '4' } },
    { id: '3', feature: 'Lappenform', a: { text: 'Lappen abgerundet', value: 'rund', taxon: 'eiche' }, b: { text: 'Lappen zugespitzt', value: 'spitz', taxon: 'ahorn' } },
    { id: '4', feature: 'Blattgrund', a: { text: 'Blattgrund herzförmig', value: 'herzförmig', taxon: 'linde' }, b: { text: 'Blattgrund keilförmig', value: 'keilförmig', taxon: 'hainbuche' } },
  ],
  taxa: [
    { id: 'ahorn', label: 'Spitzahorn', description: 'Ein handtellergroßes, ungeteiltes Blatt, tief eingeschnitten, die Lappen laufen in feine Spitzen aus.', traits: { Blattaufbau: 'einfach', Blattrand: 'gelappt', Lappenform: 'spitz' } },
    { id: 'esche', label: 'Esche' },
    { id: 'eiche', label: 'Stieleiche' },
    { id: 'linde', label: 'Winterlinde' },
    { id: 'hainbuche', label: 'Hainbuche' },
  ],
}

export const soilKey: IdkBuildInput = {
  mode: 'result',
  specimen: 'schnur',
  couplets: [
    { id: '1', feature: 'Beine', a: { text: 'Körper ohne Beine', value: 'keine', goto: '2' }, b: { text: 'Körper mit Beinen', value: 'Beine', goto: '3' } },
    { id: '2', feature: 'Körperringe', a: { text: 'Körper aus vielen Ringen', value: 'geringelt', taxon: 'wurm' }, b: { text: 'Körper ungegliedert, mit Kriechsohle und Gehäuse', value: 'ungeringelt', taxon: 'schnecke' } },
    { id: '3', feature: 'Beinzahl', a: { text: 'Mehr als drei Beinpaare', value: 'mehr als sechs', goto: '4' }, b: { text: 'Drei Beinpaare', value: 'sechs', taxon: 'laufkaefer' } },
    { id: '4', feature: 'Beinpaare', a: { text: 'An jedem Abschnitt zwei Beinpaare', value: 'zwei Paare', taxon: 'schnur' }, b: { text: 'An jedem Abschnitt ein Beinpaar', value: 'ein Paar', taxon: 'hundert' } },
  ],
  taxa: [
    { id: 'wurm', label: 'Regenwurm' },
    { id: 'schnecke', label: 'Weinbergschnecke' },
    { id: 'laufkaefer', label: 'Laufkäfer' },
    { id: 'hundert', label: 'Steinläufer' },
    { id: 'schnur', label: 'Schnurfüßer', description: 'Ein langgestrecktes, rundes Tier aus der Laubstreu, aus vielen Abschnitten, an jedem sitzen zwei Beinpaare; es rollt sich bei Gefahr ein.', traits: { Beine: 'Beine', Beinzahl: 'mehr als sechs', Beinpaare: 'zwei Paare' } },
  ],
}

export const familyKey: IdkBuildInput = {
  mode: 'build',
  couplets: [
    { id: '1', feature: 'Kronblätter', a: { text: 'Vier Kronblätter in Kreuzform', value: 'vier', taxon: 'kreuz' }, b: { text: 'Blüte nicht kreuzförmig', value: 'andere', goto: '2' } },
    { id: '2', feature: 'Symmetrie', a: { text: 'Blüte zweiseitig symmetrisch', value: 'zygomorph', goto: '3' }, b: { text: 'Blüte oder Blütenstand strahlig', value: 'radiär', goto: '4' } },
    { id: '3', feature: 'Blütenform', a: { text: 'Fahne, Flügel und Schiffchen', value: 'Schmetterling', taxon: 'schmetterling' }, b: { text: 'Ober- und Unterlippe', value: 'Lippen', taxon: 'lippen' } },
    { id: '4', feature: 'Blütenstand', a: { text: 'Köpfchen aus vielen kleinen Blüten', value: 'Köpfchen', taxon: 'korb' }, b: { text: 'Dolde', value: 'Dolde', taxon: 'dolde' } },
  ],
  taxa: [
    { id: 'kreuz', label: 'Kreuzblütler', description: 'Vier gelbe Kronblätter stehen wie ein Kreuz, die Frucht ist eine Schote.', traits: { Kronblätter: 'vier' } },
    { id: 'schmetterling', label: 'Schmetterlingsblütler', description: 'Blüte mit Fahne, zwei Flügeln und einem Schiffchen, die Frucht ist eine Hülse.', traits: { Kronblätter: 'andere', Symmetrie: 'zygomorph', Blütenform: 'Schmetterling' } },
    { id: 'lippen', label: 'Lippenblütler', description: 'Blüte mit Ober- und Unterlippe, der Stängel ist vierkantig.', traits: { Kronblätter: 'andere', Symmetrie: 'zygomorph', Blütenform: 'Lippen' } },
    { id: 'korb', label: 'Korbblütler', description: 'Was wie eine Blüte aussieht, ist ein Körbchen aus vielen kleinen Zungen- und Röhrenblüten.', traits: { Kronblätter: 'andere', Symmetrie: 'radiär', Blütenstand: 'Köpfchen' } },
    { id: 'dolde', label: 'Doldenblütler', description: 'Viele winzige weiße Blüten stehen auf Stielen wie bei einem Regenschirm.', traits: { Kronblätter: 'andere', Symmetrie: 'radiär', Blütenstand: 'Dolde' } },
  ],
}
