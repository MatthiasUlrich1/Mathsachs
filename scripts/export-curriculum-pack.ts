import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildGymSachsenAnhaltPack } from '../src/curriculum/gymSachsenAnhaltPack'
import { buildGymSachsenBiologiePack } from '../src/curriculum/biologieGymPack'
import { buildGymSachsenGeschichtePack } from '../src/curriculum/geschichteGymPack'
import { buildOberschuleHsPack, buildOberschuleRsPack } from '../src/curriculum/oberschulePacks'
import { buildGymSachsenPhysikPack } from '../src/curriculum/physikGymPack'
import {
  buildSekundarschuleSachsenAnhaltHsPack,
  buildSekundarschuleSachsenAnhaltRsPack,
} from '../src/curriculum/sekundarschuleSachsenAnhaltPack'
import {
  buildGymSachsenAnhaltPhysikPack,
  buildOberschuleHsPhysikPack,
  buildOberschuleRsPhysikPack,
  buildSekundarschuleSachsenAnhaltHsPhysikPack,
  buildSekundarschuleSachsenAnhaltRsPhysikPack,
} from '../src/curriculum/physikLehrplanPacks'
import {
  buildGymSachsenAnhaltBiologiePack,
  buildOberschuleHsBiologiePack,
  buildOberschuleRsBiologiePack,
  buildSekundarschuleSachsenAnhaltHsBiologiePack,
  buildSekundarschuleSachsenAnhaltRsBiologiePack,
} from '../src/curriculum/biologieLehrplanPacks'
import {
  buildOberschuleHsGeschichtePack,
  buildOberschuleRsGeschichtePack,
  buildGymSachsenAnhaltGeschichtePack,
  buildSekundarschuleSachsenAnhaltHsGeschichtePack,
  buildSekundarschuleSachsenAnhaltRsGeschichtePack,
} from '../src/curriculum/geschichteLehrplanPacks'
import { buildGymSachsenSeed } from '../src/curriculum/seed'
import type { CurriculumPack } from '../src/curriculum/pack'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'curricula')
mkdirSync(dir, { recursive: true })

const rawUrl = (file: string) =>
  `https://raw.githubusercontent.com/MatthiasUlrich1/Mathsachs/main/curricula/${file}`

const writePack = (file: string, pack: CurriculumPack) => {
  const json = `${JSON.stringify(pack, null, 2)}\n`
  writeFileSync(join(dir, file), json)
  return { json, size: Buffer.byteLength(json) }
}

const packs: Array<{ file: string; pack: CurriculumPack }> = [
  { file: 'gym-sachsen.json', pack: await buildGymSachsenSeed() },
  { file: 'gym-sachsen-physik.json', pack: buildGymSachsenPhysikPack() },
  { file: 'gym-sachsen-geschichte.json', pack: buildGymSachsenGeschichtePack() },
  { file: 'gym-sachsen-biologie.json', pack: buildGymSachsenBiologiePack() },
  { file: 'gym-sachsen-anhalt.json', pack: buildGymSachsenAnhaltPack() },
  { file: 'sekundarschule-sachsen-anhalt-hs.json', pack: buildSekundarschuleSachsenAnhaltHsPack() },
  { file: 'sekundarschule-sachsen-anhalt-rs.json', pack: buildSekundarschuleSachsenAnhaltRsPack() },
  { file: 'oberschule-sachsen-hs.json', pack: buildOberschuleHsPack() },
  { file: 'oberschule-sachsen-rs.json', pack: buildOberschuleRsPack() },
  { file: 'oberschule-sachsen-hs-physik.json', pack: buildOberschuleHsPhysikPack() },
  { file: 'oberschule-sachsen-rs-physik.json', pack: buildOberschuleRsPhysikPack() },
  { file: 'gym-sachsen-anhalt-physik.json', pack: buildGymSachsenAnhaltPhysikPack() },
  { file: 'sekundarschule-sachsen-anhalt-hs-physik.json', pack: buildSekundarschuleSachsenAnhaltHsPhysikPack() },
  { file: 'sekundarschule-sachsen-anhalt-rs-physik.json', pack: buildSekundarschuleSachsenAnhaltRsPhysikPack() },
  { file: 'oberschule-sachsen-hs-biologie.json', pack: buildOberschuleHsBiologiePack() },
  { file: 'oberschule-sachsen-rs-biologie.json', pack: buildOberschuleRsBiologiePack() },
  { file: 'gym-sachsen-anhalt-biologie.json', pack: buildGymSachsenAnhaltBiologiePack() },
  { file: 'sekundarschule-sachsen-anhalt-hs-biologie.json', pack: buildSekundarschuleSachsenAnhaltHsBiologiePack() },
  { file: 'sekundarschule-sachsen-anhalt-rs-biologie.json', pack: buildSekundarschuleSachsenAnhaltRsBiologiePack() },
  { file: 'oberschule-sachsen-hs-geschichte.json', pack: buildOberschuleHsGeschichtePack() },
  { file: 'oberschule-sachsen-rs-geschichte.json', pack: buildOberschuleRsGeschichtePack() },
  { file: 'gym-sachsen-anhalt-geschichte.json', pack: buildGymSachsenAnhaltGeschichtePack() },
  { file: 'sekundarschule-sachsen-anhalt-hs-geschichte.json', pack: buildSekundarschuleSachsenAnhaltHsGeschichtePack() },
  { file: 'sekundarschule-sachsen-anhalt-rs-geschichte.json', pack: buildSekundarschuleSachsenAnhaltRsGeschichtePack() },
]

const manifest = {
  updatedAt: new Date().toISOString(),
  packs: packs.map(({ file, pack }) => {
    const out = writePack(file, pack)
    return {
      id: pack.id,
      title: pack.title,
      region: pack.region,
      school: pack.school,
      subject: pack.subject,
      version: pack.version,
      url: rawUrl(file),
      size: out.size,
      changelog: pack.changelog,
    }
  }),
}
writeFileSync(join(dir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
for (const row of manifest.packs) {
  console.log(`Wrote ${row.id} ${row.version} (${row.size} bytes)`)
}
