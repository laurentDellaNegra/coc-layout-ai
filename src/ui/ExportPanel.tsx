import { X, Copy, Download, Upload } from 'lucide-react'
import { useLayoutStore } from '@/store/useLayoutStore'
import { exportAsJSON, exportDeeplink, exportSupercellJSON, importFromJSON } from '@/export/deeplink'
import { useRef } from 'react'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ExportPanel({ open, onClose }: Props) {
  const buildings = useLayoutStore((s) => s.buildings)
  const thLevel = useLayoutStore((s) => s.thLevel)
  const setLayout = useLayoutStore((s) => s.setLayout)
  const setError = useLayoutStore((s) => s.setError)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!open) return null

  const layout = { thLevel, buildings }

  function handleCopyJSON() {
    navigator.clipboard.writeText(exportAsJSON(layout))
    setError('JSON copied to clipboard!')
  }

  function handleDownloadJSON() {
    const blob = new Blob([exportAsJSON(layout)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `coc-layout-th${thLevel}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleCopyLink() {
    navigator.clipboard.writeText(exportDeeplink(layout))
    setError('Link copied to clipboard!')
  }

  function handleImport() {
    fileInputRef.current?.click()
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = importFromJSON(reader.result as string)
      if (result.ok) {
        setLayout(result.layout)
        setError('Layout imported!')
      } else {
        setError(result.error)
      }
      onClose()
    }
    reader.readAsText(file)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg shadow-xl w-[calc(100%-2rem)] max-w-80 mx-4 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-200">Export / Import</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200">
            <X size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleCopyJSON}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Copy size={14} /> Copy JSON
          </button>
          <button
            onClick={handleDownloadJSON}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Download size={14} /> Download JSON
          </button>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Copy size={14} /> Copy Share Link
          </button>
          <hr className="border-gray-700" />
          <p className="text-xs text-gray-500 px-1">Supercell Format</p>
          <button
            onClick={() => {
              navigator.clipboard.writeText(exportSupercellJSON(layout))
              setError('Supercell JSON copied!')
            }}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Copy size={14} /> Copy Village JSON
          </button>
          <button
            onClick={() => {
              const blob = new Blob([exportSupercellJSON(layout)], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = `village-th${thLevel}.json`
              a.click()
              URL.revokeObjectURL(url)
            }}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Download size={14} /> Download Village JSON
          </button>
          <hr className="border-gray-700" />
          <button
            onClick={handleImport}
            className="flex items-center gap-2 w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200"
          >
            <Upload size={14} /> Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
    </div>
  )
}
