import { useState, useEffect } from 'react'
import { X, Eye, EyeOff } from 'lucide-react'
import { useLayoutStore } from '@/store/useLayoutStore'

export default function SettingsModal() {
  const settingsOpen = useLayoutStore((s) => s.settingsOpen)
  const setSettingsOpen = useLayoutStore((s) => s.setSettingsOpen)
  const apiKey = useLayoutStore((s) => s.apiKey)
  const setApiKey = useLayoutStore((s) => s.setApiKey)

  const [key, setKey] = useState(apiKey)
  const [showKey, setShowKey] = useState(false)
  const [serverHasKey, setServerHasKey] = useState<boolean | null>(null)

  useEffect(() => {
    if (settingsOpen) {
      setKey(apiKey)
      fetch('/api/status')
        .then((r) => r.json())
        .then((d) => setServerHasKey(d.hasServerKey))
        .catch(() => setServerHasKey(null))
    }
  }, [settingsOpen, apiKey])

  if (!settingsOpen) return null

  function handleSave() {
    setApiKey(key)
    setSettingsOpen(false)
  }

  function handleClear() {
    setKey('')
    setApiKey('')
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg shadow-xl w-[calc(100%-2rem)] max-w-96 mx-4 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-200">Settings</h3>
          <button
            onClick={() => setSettingsOpen(false)}
            className="text-gray-400 hover:text-gray-200"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mb-4">
          <label className="text-xs text-gray-400 block mb-1">
            Anthropic API Key
          </label>
          <div className="flex gap-1">
            <div className="relative flex-1">
              <input
                type={showKey ? 'text' : 'password'}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full bg-gray-700 text-gray-100 rounded px-3 py-2 pr-9 text-sm
                  focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
              >
                {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Get your key at{' '}
            <a
              href="https://console.anthropic.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              console.anthropic.com
            </a>
          </p>
        </div>

        <div className="flex items-center gap-2 mb-4 text-xs">
          <div
            className={`w-2 h-2 rounded-full ${
              serverHasKey === true
                ? 'bg-green-500'
                : serverHasKey === false
                  ? 'bg-red-500'
                  : 'bg-gray-500'
            }`}
          />
          <span className="text-gray-400">
            {serverHasKey === true
              ? 'Server has API key configured'
              : serverHasKey === false
                ? 'No server API key'
                : 'Server status unknown'}
          </span>
        </div>

        <div className="flex gap-2 justify-end">
          <button
            onClick={handleClear}
            className="px-3 py-1.5 text-sm text-gray-400 hover:text-gray-200 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
