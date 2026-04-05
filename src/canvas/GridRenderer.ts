import { Graphics } from 'pixi.js'
import { GRID_SIZE, CELL_SIZE } from '@/utils/constants'
import { GRID_LINE_COLOR, GRID_LINE_COLOR_MAJOR, GRID_BG_COLOR } from '@/utils/colors'

export function createGrid(): Graphics {
  const g = new Graphics()
  const totalSize = GRID_SIZE * CELL_SIZE

  // Background
  g.rect(0, 0, totalSize, totalSize)
  g.fill(GRID_BG_COLOR)

  // Major = every 5 cells + first and last border (0 and 44)
  const isMajor = (i: number) => i % 5 === 0 || i === GRID_SIZE

  // Draw minor lines first
  for (let i = 0; i <= GRID_SIZE; i++) {
    if (isMajor(i)) continue
    const pos = i * CELL_SIZE
    g.moveTo(pos, 0)
    g.lineTo(pos, totalSize)
    g.moveTo(0, pos)
    g.lineTo(totalSize, pos)
  }
  g.stroke({ color: GRID_LINE_COLOR, width: 0.5, alpha: 0.3 })

  // Draw major lines on top (every 5 cells + borders)
  for (let i = 0; i <= GRID_SIZE; i++) {
    if (!isMajor(i)) continue
    const pos = i * CELL_SIZE
    g.moveTo(pos, 0)
    g.lineTo(pos, totalSize)
    g.moveTo(0, pos)
    g.lineTo(totalSize, pos)
  }
  g.stroke({ color: GRID_LINE_COLOR_MAJOR, width: 1.5, alpha: 0.7 })

  // Center crosshair dot (grid center = 22,22)
  const cx = (GRID_SIZE / 2) * CELL_SIZE
  const cy = (GRID_SIZE / 2) * CELL_SIZE
  g.circle(cx, cy, 3)
  g.fill({ color: 0xffffff, alpha: 0.6 })

  return g
}
