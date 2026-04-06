import type { Layout } from '@/model/layout'
import { BuildingType, getBuildingDef } from '@/model/buildings'
import { v4 as uuidv4 } from 'uuid'

export function exportAsJSON(layout: Layout): string {
  return JSON.stringify(layout, null, 2)
}

/**
 * Supercell internal data IDs for buildings and traps.
 * Source: extracted game CSVs (buildings.csv row index + 1000000, traps.csv + 12000000)
 */
const SC_DATA_IDS: Partial<Record<string, number>> = {
  // Buildings (1000000 + csv row)
  [BuildingType.ArmyCamp]: 1000000,
  [BuildingType.TownHall]: 1000001,
  [BuildingType.ElixirCollector]: 1000002,
  [BuildingType.ElixirStorage]: 1000003,
  [BuildingType.GoldMine]: 1000004,
  [BuildingType.GoldStorage]: 1000005,
  [BuildingType.Barracks]: 1000006,
  [BuildingType.Laboratory]: 1000007,
  [BuildingType.Cannon]: 1000008,
  [BuildingType.ArcherTower]: 1000009,
  [BuildingType.Wall]: 1000010,
  [BuildingType.WizardTower]: 1000011,
  [BuildingType.AirDefense]: 1000012,
  [BuildingType.Mortar]: 1000013,
  [BuildingType.ClanCastle]: 1000014,
  [BuildingType.BuildersHut]: 1000015,
  [BuildingType.HiddenTesla]: 1000019,
  [BuildingType.SpellFactory]: 1000020,
  [BuildingType.XBow]: 1000021,
  [BuildingType.DarkElixirDrill]: 1000023,
  [BuildingType.DarkElixirStorage]: 1000024,
  [BuildingType.DarkBarracks]: 1000026,
  [BuildingType.InfernoTower]: 1000027,
  [BuildingType.AirSweeper]: 1000028,
  [BuildingType.DarkSpellFactory]: 1000029,
  [BuildingType.BombTower]: 1000032,
  [BuildingType.Workshop]: 1000059,
  [BuildingType.BOBsHut]: 1000064,
  [BuildingType.Scattershot]: 1000067,
  [BuildingType.PetHouse]: 1000068,
  [BuildingType.Blacksmith]: 1000070,
  [BuildingType.HeroHall]: 1000071,
  [BuildingType.SpellTower]: 1000072,
  [BuildingType.Monolith]: 1000077,
  [BuildingType.MultiGearTower]: 1000079,
  [BuildingType.MultiArcherTower]: 1000084,
  [BuildingType.RicochetCannon]: 1000085,
  [BuildingType.Firespitter]: 1000089,
  [BuildingType.CraftingStation]: 1000097,
  // TH18 additions — IDs not yet confirmed in public datamines
  [BuildingType.SuperWizardTower]: 1000098,
  [BuildingType.RevengeTower]: 1000099,

  // Traps (12000000 + csv row)
  [BuildingType.Bomb]: 12000000,
  [BuildingType.SpringTrap]: 12000001,
  [BuildingType.GiantBomb]: 12000002,
  [BuildingType.AirBomb]: 12000005,
  [BuildingType.SeekingAirMine]: 12000006,
  [BuildingType.SkeletonTrap]: 12000008,
  [BuildingType.TornadoTrap]: 12000016,
  [BuildingType.GigaBomb]: 12000020,
}

/**
 * Export layout in Supercell's internal village JSON format.
 * This is the same format used in the game protocol (JSON + zlib).
 * Compatible with community tools that read/write village JSON.
 */
export function exportSupercellJSON(layout: Layout): string {
  const buildings: { data: number; lvl: number; x: number; y: number }[] = []
  const traps: { data: number; lvl: number; x: number; y: number }[] = []

  for (const b of layout.buildings) {
    const dataId = SC_DATA_IDS[b.type]
    if (dataId === undefined) continue

    const entry = { data: dataId, lvl: b.level, x: b.x, y: b.y }
    if (dataId >= 12000000) {
      traps.push(entry)
    } else {
      buildings.push(entry)
    }
  }

  return JSON.stringify({ buildings, traps }, null, 2)
}

/**
 * Encode layout into a compact URL-hash shareable link.
 *
 * Supercell deeplinks (link.clashofclans.com) use opaque server-side tokens
 * that cannot be generated client-side. Instead we encode the layout as a
 * compact binary payload in the URL hash of the current app.
 *
 * Format per building: typeIndex (1 byte) + x (1 byte) + y (1 byte) = 3 bytes
 * Header: version (1 byte) + thLevel (1 byte)
 */

const BUILDING_TYPES = Object.values(BuildingType)
const typeToIndex = new Map(BUILDING_TYPES.map((t, i) => [t, i]))

export function exportDeeplink(layout: Layout): string {
  const bytes: number[] = [
    1, // version
    layout.thLevel,
  ]

  for (const b of layout.buildings) {
    const idx = typeToIndex.get(b.type)
    if (idx === undefined) continue
    bytes.push(idx, b.x, b.y)
  }

  const binary = new Uint8Array(bytes)
  const base64 = btoa(String.fromCharCode(...binary))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

  return `${window.location.origin}${window.location.pathname}#layout=${base64}`
}

export function importFromHash(hash: string): { ok: true; layout: Layout } | { ok: false; error: string } {
  const match = hash.match(/layout=([A-Za-z0-9_-]+)/)
  if (!match) return { ok: false, error: 'No layout data in URL' }

  try {
    const base64 = match[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    const binary = new Uint8Array(
      atob(padded).split('').map((c) => c.charCodeAt(0)),
    )

    if (binary.length < 2) return { ok: false, error: 'Invalid layout data' }

    const version = binary[0]
    if (version !== 1) return { ok: false, error: `Unsupported layout version: ${version}` }

    const thLevel = binary[1]
    if (thLevel < 1 || thLevel > 18) return { ok: false, error: 'Invalid TH level' }

    const buildings = []
    for (let i = 2; i + 2 < binary.length; i += 3) {
      const typeIdx = binary[i]
      const x = binary[i + 1]
      const y = binary[i + 2]

      if (typeIdx >= BUILDING_TYPES.length) continue
      const type = BUILDING_TYPES[typeIdx]
      const def = getBuildingDef(type)

      buildings.push({
        id: uuidv4(),
        type,
        level: def.maxLevel ?? 1,
        x,
        y,
      })
    }

    return { ok: true, layout: { thLevel, buildings } }
  } catch {
    return { ok: false, error: 'Failed to decode layout link' }
  }
}

export function importFromJSON(
  json: string,
): { ok: true; layout: Layout } | { ok: false; error: string } {
  try {
    const data = JSON.parse(json)

    if (typeof data.thLevel !== 'number' || !Array.isArray(data.buildings)) {
      return { ok: false, error: 'Invalid layout format: missing thLevel or buildings' }
    }

    if (data.thLevel < 1 || data.thLevel > 18) {
      return { ok: false, error: 'Invalid TH level' }
    }

    for (const b of data.buildings) {
      if (!b.id || !b.type || typeof b.x !== 'number' || typeof b.y !== 'number') {
        return { ok: false, error: 'Invalid building data' }
      }
      if (!Object.values(BuildingType).includes(b.type)) {
        return { ok: false, error: `Unknown building type: ${b.type}` }
      }
    }

    return { ok: true, layout: data as Layout }
  } catch {
    return { ok: false, error: 'Invalid JSON' }
  }
}
