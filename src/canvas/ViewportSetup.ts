import { Viewport } from 'pixi-viewport'
import type { Application } from 'pixi.js'
import { CANVAS_SIZE } from '@/utils/constants'

export function createViewport(app: Application): Viewport {
  const viewport = new Viewport({
    screenWidth: app.screen.width,
    screenHeight: app.screen.height,
    worldWidth: CANVAS_SIZE,
    worldHeight: CANVAS_SIZE,
    events: app.renderer.events,
  })

  viewport
    .drag({ mouseButtons: 'middle-left' })
    .pinch()
    .wheel()
    .clampZoom({
      minScale: 0.3,
      maxScale: 4,
    })
    .clamp({
      direction: 'all',
      underflow: 'center',
    })

  // Center viewport on the grid
  viewport.moveCenter(CANVAS_SIZE / 2, CANVAS_SIZE / 2)

  return viewport
}
