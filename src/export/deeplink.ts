import type { Layout } from '@/model/layout'
import { BuildingType } from '@/model/buildings'

export function exportAsJSON(layout: Layout): string {
  return JSON.stringify(layout, null, 2)
}

export function exportDeeplink(_layout: Layout): string {
  // TODO: Implement Supercell binary link encoding
  // The binary format is reverse-engineered and undocumented.
  return 'https://link.clashofclans.com/en?action=OpenLayout&id=placeholder'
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
