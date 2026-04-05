import { getBuildingDef, getMaxCount, type BuildingType } from './buildings'
import type { PlacedBuilding } from './layout'

export interface ValidationError {
  buildingId?: string
  message: string
}

export function isOverlapping(
  building: PlacedBuilding,
  existingBuildings: PlacedBuilding[],
): boolean {
  const def = getBuildingDef(building.type)
  const ax1 = building.x
  const ay1 = building.y
  const ax2 = building.x + def.width
  const ay2 = building.y + def.height

  for (const other of existingBuildings) {
    if (other.id === building.id) continue
    const otherDef = getBuildingDef(other.type)
    const bx1 = other.x
    const by1 = other.y
    const bx2 = other.x + otherDef.width
    const by2 = other.y + otherDef.height

    if (ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1) {
      return true
    }
  }
  return false
}

export function isWithinBounds(
  building: PlacedBuilding,
  gridSize = 44,
): boolean {
  const def = getBuildingDef(building.type)
  return (
    building.x >= 0 &&
    building.y >= 0 &&
    building.x + def.width <= gridSize &&
    building.y + def.height <= gridSize
  )
}

export function isCountExceeded(
  buildingType: BuildingType,
  thLevel: number,
  existingBuildings: PlacedBuilding[],
): boolean {
  const max = getMaxCount(buildingType, thLevel)
  const count = existingBuildings.filter(b => b.type === buildingType).length
  return count >= max
}

export function validateLayout(layout: {
  thLevel: number
  buildings: PlacedBuilding[]
}): ValidationError[] {
  const errors: ValidationError[] = []

  for (const building of layout.buildings) {
    if (!isWithinBounds(building)) {
      errors.push({
        buildingId: building.id,
        message: `${building.type} at (${building.x},${building.y}) is out of bounds`,
      })
    }

    if (isOverlapping(building, layout.buildings)) {
      errors.push({
        buildingId: building.id,
        message: `${building.type} at (${building.x},${building.y}) overlaps another building`,
      })
    }
  }

  // Check counts
  const counts = new Map<BuildingType, number>()
  for (const b of layout.buildings) {
    counts.set(b.type, (counts.get(b.type) ?? 0) + 1)
  }
  for (const [type, count] of counts) {
    const max = getMaxCount(type, layout.thLevel)
    if (count > max) {
      errors.push({
        message: `${type}: placed ${count}, max allowed ${max} at TH${layout.thLevel}`,
      })
    }
  }

  return errors
}
