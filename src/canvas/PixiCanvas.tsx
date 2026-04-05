import { useEffect, useRef } from 'react'
import { Application, Container } from 'pixi.js'
import { createViewport } from './ViewportSetup'
import { createGrid } from './GridRenderer'
import { createBuildingSprite } from './BuildingSprite'
import { createGhostSprite } from './GhostSprite'
import { setupInteractions } from './InteractionManager'
import { useLayoutStore } from '@/store/useLayoutStore'
import { isOverlapping } from '@/model/validation'
import { getBuildingDef } from '@/model/buildings'
import { CELL_SIZE, GRID_SIZE } from '@/utils/constants'
import type { Viewport } from 'pixi-viewport'

export default function PixiCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const appRef = useRef<Application | null>(null)
  const viewportRef = useRef<Viewport | null>(null)
  const buildingLayerRef = useRef<Container | null>(null)
  const ghostLayerRef = useRef<Container | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let destroyed = false
    const app = new Application()
    appRef.current = app

    async function init() {
      await app.init({
        background: 0x111122,
        resizeTo: el!,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      })
      if (destroyed) {
        app.destroy(true)
        return
      }

      el!.appendChild(app.canvas as HTMLCanvasElement)

      const viewport = createViewport(app)
      viewportRef.current = viewport
      app.stage.addChild(viewport)

      // Grid
      const grid = createGrid()
      viewport.addChild(grid)

      // Building layer
      const buildingLayer = new Container()
      buildingLayerRef.current = buildingLayer
      viewport.addChild(buildingLayer)

      // Ghost layer
      const ghostLayer = new Container()
      ghostLayerRef.current = ghostLayer
      viewport.addChild(ghostLayer)

      // Interactions
      const cleanupInteractions = setupInteractions(viewport)

      // Disable context menu
      ;(app.canvas as HTMLCanvasElement).addEventListener('contextmenu', (e) =>
        e.preventDefault(),
      )

      // Subscribe to store changes
      const unsub = useLayoutStore.subscribe((state, prev) => {
        if (state.buildings !== prev.buildings) {
          renderBuildings()
        }
        if (
          state.selectedBuilding !== prev.selectedBuilding ||
          state.hoveredCell !== prev.hoveredCell ||
          state.buildings !== prev.buildings
        ) {
          renderGhost()
        }
      })

      // Initial render
      renderBuildings()

      // Cleanup
      return () => {
        unsub()
        cleanupInteractions()
      }
    }

    const initPromise = init()

    return () => {
      destroyed = true
      initPromise.then((cleanup) => cleanup?.())
      if (appRef.current) {
        try {
          appRef.current.destroy(true, { children: true })
        } catch {
          // Already destroyed
        }
        appRef.current = null
      }
      // Remove canvas
      while (el.firstChild) {
        el.removeChild(el.firstChild)
      }
    }
  }, [])

  function renderBuildings() {
    const layer = buildingLayerRef.current
    if (!layer) return

    layer.removeChildren()
    const state = useLayoutStore.getState()

    for (const building of state.buildings) {
      const overlapping = isOverlapping(building, state.buildings)
      const sprite = createBuildingSprite(building, overlapping)
      layer.addChild(sprite)
    }
  }

  function renderGhost() {
    const layer = ghostLayerRef.current
    if (!layer) return

    layer.removeChildren()
    const state = useLayoutStore.getState()
    const { selectedBuilding, hoveredCell, buildings } = state

    if (!selectedBuilding || !hoveredCell) return

    const def = getBuildingDef(selectedBuilding)
    const snapX = Math.max(0, Math.min(hoveredCell.x, GRID_SIZE - def.width))
    const snapY = Math.max(0, Math.min(hoveredCell.y, GRID_SIZE - def.height))

    const testBuilding = { id: '__ghost__', type: selectedBuilding, level: 1, x: snapX, y: snapY }
    const valid = !isOverlapping(testBuilding, buildings)

    const ghost = createGhostSprite(selectedBuilding, valid)
    ghost.x = snapX * CELL_SIZE
    ghost.y = snapY * CELL_SIZE
    layer.addChild(ghost)
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 relative overflow-hidden"
      style={{ minHeight: 0 }}
    />
  )
}
