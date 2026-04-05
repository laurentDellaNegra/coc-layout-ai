import type { BuildingType } from './buildings'

export interface PlacedBuilding {
  id: string
  type: BuildingType
  level: number
  x: number
  y: number
}

export interface Layout {
  thLevel: number
  buildings: PlacedBuilding[]
}
