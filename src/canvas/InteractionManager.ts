import type { Viewport } from 'pixi-viewport'
import type { FederatedPointerEvent } from 'pixi.js'
import { CELL_SIZE, GRID_SIZE } from '@/utils/constants'
import { useLayoutStore } from '@/store/useLayoutStore'
import { getBuildingDef } from '@/model/buildings'
import { isOverlapping, isWithinBounds } from '@/model/validation'
import type { PlacedBuilding } from '@/model/layout'

export function setupInteractions(viewport: Viewport): () => void {
  let dragTarget: { id: string; offsetX: number; offsetY: number } | null = null

  function worldToGrid(worldX: number, worldY: number): { gx: number; gy: number } {
    return {
      gx: Math.floor(worldX / CELL_SIZE),
      gy: Math.floor(worldY / CELL_SIZE),
    }
  }

  function onPointerDown(e: FederatedPointerEvent) {
    if (e.button === 2) {
      // Right-click: remove building
      const world = viewport.toWorld(e.global)
      const { gx, gy } = worldToGrid(world.x, world.y)
      const store = useLayoutStore.getState()
      const hit = findBuildingAt(gx, gy, store.buildings)
      if (hit) {
        store.removeBuilding(hit.id)
      }
      return
    }

    if (e.button !== 0) return

    const world = viewport.toWorld(e.global)
    const { gx, gy } = worldToGrid(world.x, world.y)
    const store = useLayoutStore.getState()

    // If a building type is selected from palette, place it
    if (store.selectedBuilding) {
      const def = getBuildingDef(store.selectedBuilding)
      const snapX = Math.max(0, Math.min(gx, GRID_SIZE - def.width))
      const snapY = Math.max(0, Math.min(gy, GRID_SIZE - def.height))
      store.placeBuilding(store.selectedBuilding, snapX, snapY)
      return
    }

    // Otherwise try to start dragging an existing building
    const hit = findBuildingAt(gx, gy, store.buildings)
    if (hit) {
      const def = getBuildingDef(hit.type)
      dragTarget = {
        id: hit.id,
        offsetX: gx - hit.x,
        offsetY: gy - hit.y,
      }
      // Pause viewport dragging while moving a building
      viewport.plugins.pause('drag')
      // Prevent default to stop event propagation
      void def
    }
  }

  function onPointerMove(e: FederatedPointerEvent) {
    const world = viewport.toWorld(e.global)
    const { gx, gy } = worldToGrid(world.x, world.y)

    // Update hovered cell
    if (gx >= 0 && gx < GRID_SIZE && gy >= 0 && gy < GRID_SIZE) {
      useLayoutStore.getState().setHoveredCell({ x: gx, y: gy })
    } else {
      useLayoutStore.getState().setHoveredCell(null)
    }

    if (!dragTarget) return

    const store = useLayoutStore.getState()
    const building = store.buildings.find((b) => b.id === dragTarget!.id)
    if (!building) {
      dragTarget = null
      return
    }

    const def = getBuildingDef(building.type)
    const newX = Math.max(0, Math.min(gx - dragTarget.offsetX, GRID_SIZE - def.width))
    const newY = Math.max(0, Math.min(gy - dragTarget.offsetY, GRID_SIZE - def.height))

    if (newX !== building.x || newY !== building.y) {
      const moved: PlacedBuilding = { ...building, x: newX, y: newY }
      const others = store.buildings.filter((b) => b.id !== building.id)
      if (!isOverlapping(moved, others) && isWithinBounds(moved)) {
        store.moveBuilding(building.id, newX, newY)
      }
    }
  }

  function onPointerUp() {
    if (dragTarget) {
      dragTarget = null
      viewport.plugins.resume('drag')
    }
  }

  viewport.on('pointerdown', onPointerDown)
  viewport.on('pointermove', onPointerMove)
  viewport.on('pointerup', onPointerUp)
  viewport.on('pointerupoutside', onPointerUp)

  return () => {
    viewport.off('pointerdown', onPointerDown)
    viewport.off('pointermove', onPointerMove)
    viewport.off('pointerup', onPointerUp)
    viewport.off('pointerupoutside', onPointerUp)
  }
}

function findBuildingAt(gx: number, gy: number, buildings: PlacedBuilding[]): PlacedBuilding | null {
  for (let i = buildings.length - 1; i >= 0; i--) {
    const b = buildings[i]
    const def = getBuildingDef(b.type)
    if (gx >= b.x && gx < b.x + def.width && gy >= b.y && gy < b.y + def.height) {
      return b
    }
  }
  return null
}
