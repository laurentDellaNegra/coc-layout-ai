import { Graphics } from 'pixi.js'
import { GRID_SIZE, CELL_SIZE } from '@/utils/constants'
import { GRID_LINE_COLOR, GRID_LINE_COLOR_MAJOR, GRID_BG_COLOR } from '@/utils/colors'

export function createGrid(): Graphics {
  const g = new Graphics()
  const totalSize = GRID_SIZE * CELL_SIZE

  // Background
  g.rect(0, 0, totalSize, totalSize)
  g.fill(GRID_BG_COLOR)

  // Grid lines
  for (let i = 0; i <= GRID_SIZE; i++) {
    const pos = i * CELL_SIZE
    const isMajor = i % 5 === 0
    const color = isMajor ? GRID_LINE_COLOR_MAJOR : GRID_LINE_COLOR
    const width = isMajor ? 1.5 : 0.5

    g.moveTo(pos, 0)
    g.lineTo(pos, totalSize)
    g.stroke({ color, width, alpha: isMajor ? 0.6 : 0.3 })

    g.moveTo(0, pos)
    g.lineTo(totalSize, pos)
    g.stroke({ color, width, alpha: isMajor ? 0.6 : 0.3 })
  }

  return g
}
