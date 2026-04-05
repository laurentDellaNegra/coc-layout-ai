import { Container, Graphics, Text } from 'pixi.js'
import { getBuildingDef, type BuildingType } from '@/model/buildings'
import { CELL_SIZE } from '@/utils/constants'
import { GHOST_VALID_COLOR, GHOST_INVALID_COLOR } from '@/utils/colors'

export function createGhostSprite(
  type: BuildingType,
  valid: boolean,
): Container {
  const container = new Container()
  const def = getBuildingDef(type)
  const w = def.width * CELL_SIZE
  const h = def.height * CELL_SIZE
  const color = valid ? GHOST_VALID_COLOR : GHOST_INVALID_COLOR

  const bg = new Graphics()
  bg.rect(0, 0, w, h)
  bg.fill({ color, alpha: 0.35 })
  bg.rect(0, 0, w, h)
  bg.stroke({ color, width: 2, alpha: 0.8 })
  container.addChild(bg)

  const label = new Text({
    text: def.abbreviation,
    style: {
      fontFamily: 'monospace',
      fontSize: Math.min(w, h) * 0.4,
      fill: color,
      fontWeight: 'bold',
    },
  })
  label.anchor.set(0.5)
  label.x = w / 2
  label.y = h / 2
  label.alpha = 0.7
  container.addChild(label)

  return container
}
