import { Graphics } from 'pixi.js'
import { GRID_SIZE, CELL_SIZE } from '@/utils/constants'
import { GRID_LINE_COLOR, GRID_LINE_COLOR_MAJOR, GRID_BG_COLOR } from '@/utils/colors'

export function createGrid(): Graphics {
  const g = new Graphics()
  const totalSize = GRID_SIZE * CELL_SIZE
  const center = GRID_SIZE / 2 // 22

  // Build major line set: symmetric from center every 5, plus borders
  const majorSet = new Set<number>([0, GRID_SIZE])
  for (let offset = 0; offset <= center; offset += 5) {
    majorSet.add(center - offset)
    majorSet.add(center + offset)
  }
  // majorSet: 0, 2, 7, 12, 17, 22, 27, 32, 37, 42, 44

  // Background
  g.rect(0, 0, totalSize, totalSize)
  g.fill(GRID_BG_COLOR)

  // Minor lines
  for (let i = 0; i <= GRID_SIZE; i++) {
    if (majorSet.has(i)) continue
    const pos = i * CELL_SIZE
    g.moveTo(pos, 0)
    g.lineTo(pos, totalSize)
    g.moveTo(0, pos)
    g.lineTo(totalSize, pos)
  }
  g.stroke({ color: GRID_LINE_COLOR, width: 0.5, alpha: 0.3 })

  // Major lines (symmetric from center)
  for (const i of majorSet) {
    const pos = i * CELL_SIZE
    g.moveTo(pos, 0)
    g.lineTo(pos, totalSize)
    g.moveTo(0, pos)
    g.lineTo(totalSize, pos)
  }
  g.stroke({ color: GRID_LINE_COLOR_MAJOR, width: 1.5, alpha: 0.7 })

  // Center dot
  const cx = center * CELL_SIZE
  const cy = center * CELL_SIZE
  g.circle(cx, cy, 3)
  g.fill({ color: 0xffffff, alpha: 0.6 })

  return g
}
