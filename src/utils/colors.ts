import { BuildingCategory } from '@/model/buildings'

export const CATEGORY_COLORS: Record<BuildingCategory, number> = {
  [BuildingCategory.Defense]: 0xe74c3c,
  [BuildingCategory.Resource]: 0xf1c40f,
  [BuildingCategory.Army]: 0x9b59b6,
  [BuildingCategory.Trap]: 0xe67e22,
  [BuildingCategory.Other]: 0x95a5a6,
}

export const CATEGORY_HEX: Record<BuildingCategory, string> = {
  [BuildingCategory.Defense]: '#e74c3c',
  [BuildingCategory.Resource]: '#f1c40f',
  [BuildingCategory.Army]: '#9b59b6',
  [BuildingCategory.Trap]: '#e67e22',
  [BuildingCategory.Other]: '#95a5a6',
}

export const GRID_LINE_COLOR = 0x333333
export const GRID_LINE_COLOR_MAJOR = 0x555555
export const GRID_BG_COLOR = 0x1a1a2e
export const GHOST_VALID_COLOR = 0x2ecc71
export const GHOST_INVALID_COLOR = 0xe74c3c
export const OVERLAP_BORDER_COLOR = 0xff0000
