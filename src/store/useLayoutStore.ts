import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import type { BuildingType } from '@/model/buildings'
import { getBuildingDef } from '@/model/buildings'
import type { PlacedBuilding, Layout } from '@/model/layout'
import { isOverlapping, isWithinBounds, isCountExceeded } from '@/model/validation'

interface HistoryEntry {
  buildings: PlacedBuilding[]
  thLevel: number
}

interface LayoutState {
  thLevel: number
  buildings: PlacedBuilding[]
  selectedBuilding: BuildingType | null
  history: HistoryEntry[]
  historyIndex: number
  apiKey: string
  settingsOpen: boolean
  loading: boolean
  error: string | null
  hoveredCell: { x: number; y: number } | null

  setTHLevel: (level: number) => void
  selectBuilding: (type: BuildingType | null) => void
  placeBuilding: (type: BuildingType, x: number, y: number) => void
  moveBuilding: (id: string, x: number, y: number) => void
  removeBuilding: (id: string) => void
  setLayout: (layout: Layout) => void
  setApiKey: (key: string) => void
  toggleSettings: () => void
  setSettingsOpen: (open: boolean) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setHoveredCell: (cell: { x: number; y: number } | null) => void
  undo: () => void
  redo: () => void
  clearLayout: () => void
}

function pushHistory(state: LayoutState): Pick<LayoutState, 'history' | 'historyIndex'> {
  const entry: HistoryEntry = {
    buildings: [...state.buildings],
    thLevel: state.thLevel,
  }
  const newHistory = state.history.slice(0, state.historyIndex + 1)
  newHistory.push(entry)
  return {
    history: newHistory,
    historyIndex: newHistory.length - 1,
  }
}

const STORAGE_KEY = 'coc-layout-api-key'

function loadApiKey(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export const useLayoutStore = create<LayoutState>()((set, get) => ({
  thLevel: 18,
  buildings: [],
  selectedBuilding: null,
  history: [{ buildings: [], thLevel: 18 }],
  historyIndex: 0,
  apiKey: loadApiKey(),
  settingsOpen: false,
  loading: false,
  error: null,
  hoveredCell: null,

  setTHLevel: (level) =>
    set((state) => {
      const next = { ...state, thLevel: level }
      return { thLevel: level, ...pushHistory(next) }
    }),

  selectBuilding: (type) => set({ selectedBuilding: type }),

  placeBuilding: (type, x, y) =>
    set((state) => {
      const def = getBuildingDef(type)
      const newBuilding: PlacedBuilding = {
        id: uuidv4(),
        type,
        level: def.maxLevel ?? 1,
        x,
        y,
      }

      if (!isWithinBounds(newBuilding)) return state
      if (isOverlapping(newBuilding, state.buildings)) return state
      if (isCountExceeded(type, state.thLevel, state.buildings)) return state

      const buildings = [...state.buildings, newBuilding]
      const next = { ...state, buildings }
      return { buildings, ...pushHistory(next) }
    }),

  moveBuilding: (id, x, y) =>
    set((state) => {
      const idx = state.buildings.findIndex((b) => b.id === id)
      if (idx === -1) return state

      const moved = { ...state.buildings[idx], x, y }
      const others = state.buildings.filter((b) => b.id !== id)

      if (!isWithinBounds(moved)) return state
      if (isOverlapping(moved, others)) return state

      const buildings = [...others.slice(0, idx), moved, ...others.slice(idx)]
      const next = { ...state, buildings }
      return { buildings, ...pushHistory(next) }
    }),

  removeBuilding: (id) =>
    set((state) => {
      const buildings = state.buildings.filter((b) => b.id !== id)
      const next = { ...state, buildings }
      return { buildings, ...pushHistory(next) }
    }),

  setLayout: (layout) =>
    set((state) => {
      const next = { ...state, buildings: layout.buildings, thLevel: layout.thLevel }
      return {
        buildings: layout.buildings,
        thLevel: layout.thLevel,
        ...pushHistory(next),
      }
    }),

  setApiKey: (key) => {
    try {
      if (key) {
        localStorage.setItem(STORAGE_KEY, key)
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // localStorage not available
    }
    set({ apiKey: key })
  },

  toggleSettings: () => set((state) => ({ settingsOpen: !state.settingsOpen })),
  setSettingsOpen: (open) => set({ settingsOpen: open }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setHoveredCell: (cell) => set({ hoveredCell: cell }),

  undo: () =>
    set((state) => {
      if (state.historyIndex <= 0) return state
      const newIndex = state.historyIndex - 1
      const entry = state.history[newIndex]
      return {
        historyIndex: newIndex,
        buildings: entry.buildings,
        thLevel: entry.thLevel,
      }
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state
      const newIndex = state.historyIndex + 1
      const entry = state.history[newIndex]
      return {
        historyIndex: newIndex,
        buildings: entry.buildings,
        thLevel: entry.thLevel,
      }
    }),

  clearLayout: () =>
    set((state) => {
      const buildings: PlacedBuilding[] = []
      const next = { ...state, buildings }
      return { buildings, selectedBuilding: null, ...pushHistory(next) }
    }),
}))
