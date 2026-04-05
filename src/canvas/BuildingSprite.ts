import { Container, Graphics, Text } from 'pixi.js'
import { getBuildingDef } from '@/model/buildings'
import type { PlacedBuilding } from '@/model/layout'
import { CELL_SIZE } from '@/utils/constants'
import { CATEGORY_COLORS, OVERLAP_BORDER_COLOR } from '@/utils/colors'

export function createBuildingSprite(
  building: PlacedBuilding,
  overlapping: boolean,
): Container {
  const container = new Container()
  const def = getBuildingDef(building.type)
  const w = def.width * CELL_SIZE
  const h = def.height * CELL_SIZE

  const bg = new Graphics()
  bg.rect(0, 0, w, h)
  bg.fill({ color: CATEGORY_COLORS[def.category], alpha: 0.7 })

  if (overlapping) {
    bg.rect(0, 0, w, h)
    bg.stroke({ color: OVERLAP_BORDER_COLOR, width: 2 })
  } else {
    bg.rect(0, 0, w, h)
    bg.stroke({ color: 0xffffff, width: 1, alpha: 0.4 })
  }

  container.addChild(bg)

  const label = new Text({
    text: def.abbreviation,
    style: {
      fontFamily: 'monospace',
      fontSize: Math.min(w, h) * 0.4,
      fill: 0xffffff,
      fontWeight: 'bold',
    },
  })
  label.anchor.set(0.5)
  label.x = w / 2
  label.y = h / 2
  container.addChild(label)

  container.x = building.x * CELL_SIZE
  container.y = building.y * CELL_SIZE
  container.eventMode = 'static'
  container.cursor = 'pointer'
  container.label = building.id

  return container
}
