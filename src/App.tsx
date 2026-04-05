import { useState, useEffect, useCallback } from 'react'
import PixiCanvas from '@/canvas/PixiCanvas'
import Sidebar from '@/ui/Sidebar'
import Toolbar from '@/ui/Toolbar'
import PromptPanel from '@/ui/PromptPanel'
import ExportPanel from '@/ui/ExportPanel'
import SettingsModal from '@/ui/SettingsModal'
import ErrorToast from '@/ui/ErrorToast'
import { useLayoutStore } from '@/store/useLayoutStore'
import { generateLayout } from '@/ai/generateLayout'

export default function App() {
  const [exportOpen, setExportOpen] = useState(false)
  const thLevel = useLayoutStore((s) => s.thLevel)
  const setLayout = useLayoutStore((s) => s.setLayout)
  const setLoading = useLayoutStore((s) => s.setLoading)
  const setError = useLayoutStore((s) => s.setError)
  const apiKey = useLayoutStore((s) => s.apiKey)
  const setSettingsOpen = useLayoutStore((s) => s.setSettingsOpen)
  const undo = useLayoutStore((s) => s.undo)
  const redo = useLayoutStore((s) => s.redo)
  const hoveredCell = useLayoutStore((s) => s.hoveredCell)
  const selectBuilding = useLayoutStore((s) => s.selectBuilding)

  // Auto-open settings if no API key on first load (check server too)
  useEffect(() => {
    if (apiKey) return
    fetch('/api/status')
      .then((r) => r.json())
      .then((d) => {
        if (!d.hasServerKey) {
          setSettingsOpen(true)
        }
      })
      .catch(() => setSettingsOpen(true))
  }, [])

  async function handleGenerate(prompt: string) {
    setLoading(true)
    setError(null)
    const result = await generateLayout(prompt, thLevel)
    setLoading(false)
    if (result.ok) {
      setLayout(result.layout)
      setError('Layout generated!')
    } else {
      setError(result.error)
    }
  }

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        selectBuilding(null)
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault()
        redo()
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault()
        const data = JSON.stringify(
          {
            thLevel: useLayoutStore.getState().thLevel,
            buildings: useLayoutStore.getState().buildings,
          },
          null,
          2,
        )
        localStorage.setItem('coc-layout-save', data)
        setError('Layout saved!')
      }
    },
    [undo, redo, selectBuilding, setError],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      <Toolbar onExportOpen={() => setExportOpen(true)} />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <PixiCanvas />
          <PromptPanel onGenerate={handleGenerate} />
          {hoveredCell && (
            <div className="bg-gray-800 border-t border-gray-700 px-3 py-1 text-xs text-gray-500">
              Grid: ({hoveredCell.x}, {hoveredCell.y})
            </div>
          )}
        </div>
      </div>
      <ExportPanel open={exportOpen} onClose={() => setExportOpen(false)} />
      <SettingsModal />
      <ErrorToast />
    </div>
  )
}
