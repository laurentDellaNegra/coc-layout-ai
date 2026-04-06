import { useLayoutStore } from '@/store/useLayoutStore'
import {
  Undo2,
  Redo2,
  Trash2,
  Save,
  Upload,
  Download,
  Settings,
  Menu,
  X,
} from 'lucide-react'

interface Props {
  onExportOpen: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export default function Toolbar({ onExportOpen, onToggleSidebar, sidebarOpen }: Props) {
  const undo = useLayoutStore((s) => s.undo)
  const redo = useLayoutStore((s) => s.redo)
  const clearLayout = useLayoutStore((s) => s.clearLayout)
  const toggleSettings = useLayoutStore((s) => s.toggleSettings)
  const historyIndex = useLayoutStore((s) => s.historyIndex)
  const historyLength = useLayoutStore((s) => s.history.length)
  const buildings = useLayoutStore((s) => s.buildings)
  const thLevel = useLayoutStore((s) => s.thLevel)

  function handleSave() {
    const data = JSON.stringify({ thLevel, buildings }, null, 2)
    localStorage.setItem('coc-layout-save', data)
    useLayoutStore.getState().setError('Layout saved!')
  }

  function handleLoad() {
    try {
      const raw = localStorage.getItem('coc-layout-save')
      if (!raw) {
        useLayoutStore.getState().setError('No saved layout found')
        return
      }
      const data = JSON.parse(raw)
      useLayoutStore.getState().setLayout(data)
      useLayoutStore.getState().setError('Layout loaded!')
    } catch {
      useLayoutStore.getState().setError('Failed to load layout')
    }
  }

  const btn =
    'p-1.5 rounded hover:bg-gray-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed'

  return (
    <div className="flex items-center gap-1 px-2 md:px-3 py-1.5 bg-gray-800 border-b border-gray-700">
      <button onClick={onToggleSidebar} className={`${btn} md:hidden`} title="Toggle sidebar">
        {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
      </button>
      <span className="text-sm font-semibold text-gray-300 mr-2 hidden sm:inline">CoC Layout AI</span>
      <div className="flex-1" />
      <button onClick={undo} disabled={historyIndex <= 0} className={btn} title="Undo (Ctrl+Z)">
        <Undo2 size={16} />
      </button>
      <button
        onClick={redo}
        disabled={historyIndex >= historyLength - 1}
        className={btn}
        title="Redo (Ctrl+Shift+Z)"
      >
        <Redo2 size={16} />
      </button>
      <div className="w-px h-5 bg-gray-700 mx-1" />
      <button onClick={clearLayout} className={btn} title="Clear layout">
        <Trash2 size={16} />
      </button>
      <button onClick={handleSave} className={btn} title="Save (Ctrl+S)">
        <Save size={16} />
      </button>
      <button onClick={handleLoad} className={btn} title="Load">
        <Upload size={16} />
      </button>
      <button onClick={onExportOpen} className={btn} title="Export">
        <Download size={16} />
      </button>
      <div className="w-px h-5 bg-gray-700 mx-1" />
      <button onClick={toggleSettings} className={btn} title="Settings">
        <Settings size={16} />
      </button>
    </div>
  )
}
