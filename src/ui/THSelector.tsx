import { useLayoutStore } from '@/store/useLayoutStore'

export default function THSelector() {
  const thLevel = useLayoutStore((s) => s.thLevel)
  const setTHLevel = useLayoutStore((s) => s.setTHLevel)

  return (
    <div className="px-3 py-2 border-b border-gray-700">
      <label className="text-xs text-gray-400 block mb-1">Town Hall Level</label>
      <select
        value={thLevel}
        onChange={(e) => setTHLevel(Number(e.target.value))}
        className="w-full bg-gray-700 text-gray-100 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        {Array.from({ length: 18 }, (_, i) => i + 1).map((level) => (
          <option key={level} value={level}>
            TH {level}
          </option>
        ))}
      </select>
    </div>
  )
}
