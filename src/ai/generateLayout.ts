import { v4 as uuidv4 } from 'uuid'
import type { PlacedBuilding, Layout } from '@/model/layout'
import { BuildingType, getBuildingDef } from '@/model/buildings'
import { validateLayout } from '@/model/validation'
import { useLayoutStore } from '@/store/useLayoutStore'

type GenerateResult =
  | { ok: true; layout: Layout }
  | { ok: false; error: string }

export async function generateLayout(
  prompt: string,
  thLevel: number,
): Promise<GenerateResult> {
  const apiKey = useLayoutStore.getState().apiKey

  let res: Response
  try {
    res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, thLevel, apiKey: apiKey || undefined }),
    })
  } catch {
    return { ok: false, error: 'Failed to connect to API server' }
  }

  if (res.status === 401) {
    useLayoutStore.getState().setSettingsOpen(true)
    return { ok: false, error: 'API key required. Please configure in Settings.' }
  }

  if (!res.ok) {
    const text = await res.text()
    return { ok: false, error: `API error: ${text}` }
  }

  let data: unknown
  try {
    data = await res.json()
  } catch {
    return { ok: false, error: 'Invalid response from API' }
  }

  if (!Array.isArray(data)) {
    return { ok: false, error: 'Expected array of buildings from AI' }
  }

  const buildings: PlacedBuilding[] = []
  for (const item of data) {
    if (!item.type || typeof item.x !== 'number' || typeof item.y !== 'number') continue
    if (!Object.values(BuildingType).includes(item.type)) continue

    const def = getBuildingDef(item.type)
    buildings.push({
      id: uuidv4(),
      type: item.type,
      level: item.level ?? def.maxLevel ?? 1,
      x: Math.round(item.x),
      y: Math.round(item.y),
    })
  }

  const layout: Layout = { thLevel, buildings }
  const errors = validateLayout(layout)

  if (errors.length > 0) {
    console.warn('Layout validation warnings:', errors)
  }

  return { ok: true, layout }
}
