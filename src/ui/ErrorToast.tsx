import { useEffect } from 'react'
import { X, Copy } from 'lucide-react'
import { useLayoutStore } from '@/store/useLayoutStore'

export default function ErrorToast() {
  const error = useLayoutStore((s) => s.error)
  const setError = useLayoutStore((s) => s.setError)

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 4000)
      return () => clearTimeout(timer)
    }
  }, [error, setError])

  if (!error) return null

  return (
    <div className="fixed top-4 right-4 z-50 bg-gray-700 text-gray-200 rounded-lg shadow-lg px-4 py-2.5 flex items-center gap-2 text-sm animate-in">
      <span>{error}</span>
      <button
        onClick={() => navigator.clipboard.writeText(error)}
        className="text-gray-400 hover:text-gray-200"
        title="Copy"
      >
        <Copy size={14} />
      </button>
      <button onClick={() => setError(null)} className="text-gray-400 hover:text-gray-200">
        <X size={14} />
      </button>
    </div>
  )
}
