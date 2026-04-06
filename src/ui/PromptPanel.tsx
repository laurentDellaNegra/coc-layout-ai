import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { useLayoutStore } from '@/store/useLayoutStore'

const EXAMPLE_PROMPTS = [
  'Anti-3 star war base with central TH',
  'Ring base with funneling traps',
  'Anti-air with centered Infernos',
  'Compact trophy base',
]

interface Props {
  onGenerate: (prompt: string) => void
}

export default function PromptPanel({ onGenerate }: Props) {
  const [prompt, setPrompt] = useState('')
  const loading = useLayoutStore((s) => s.loading)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!prompt.trim() || loading) return
    onGenerate(prompt.trim())
  }

  return (
    <div className="bg-gray-800 border-t border-gray-700 px-2 md:px-4 py-2 md:py-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your base layout..."
          className="flex-1 min-w-0 bg-gray-700 text-gray-100 rounded px-3 py-2 text-sm
            placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!prompt.trim() || loading}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600
            text-white rounded px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed shrink-0"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          <span className="hidden sm:inline">Generate</span>
        </button>
      </form>
      <div className="hidden sm:flex gap-1.5 mt-2 flex-wrap">
        {EXAMPLE_PROMPTS.map((ex) => (
          <button
            key={ex}
            onClick={() => setPrompt(ex)}
            className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-full px-2.5 py-1 transition-colors"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  )
}
