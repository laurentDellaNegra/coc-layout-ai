import { getBuildingDef, type BuildingType } from '@/model/buildings'
import { useLayoutStore } from '@/store/useLayoutStore'
import { CATEGORY_HEX } from '@/utils/colors'

interface Props {
  type: BuildingType
  onSelected?: () => void
}

export default function BuildingCard({ type, onSelected }: Props) {
  const def = getBuildingDef(type)
  const selectedBuilding = useLayoutStore((s) => s.selectedBuilding)
  const selectBuilding = useLayoutStore((s) => s.selectBuilding)
  const thLevel = useLayoutStore((s) => s.thLevel)
  const buildings = useLayoutStore((s) => s.buildings)

  const maxCount = def.countByTH[thLevel] ?? 0
  const currentCount = buildings.filter((b) => b.type === type).length
  const isMaxed = currentCount >= maxCount
  const isSelected = selectedBuilding === type

  return (
    <button
      onClick={() => {
        selectBuilding(isSelected ? null : type)
        if (!isSelected) onSelected?.()
      }}
      disabled={isMaxed}
      className={`
        flex items-center gap-2 w-full px-2 py-1.5 rounded text-left text-sm
        transition-colors
        ${isSelected ? 'bg-blue-600/30 ring-1 ring-blue-500' : 'hover:bg-gray-700'}
        ${isMaxed ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <div
        className="w-5 h-5 rounded-sm flex-shrink-0"
        style={{ backgroundColor: CATEGORY_HEX[def.category] }}
      />
      <span className="flex-1 truncate text-gray-200">{def.name}</span>
      <span className={`text-xs font-mono ${isMaxed ? 'text-red-400' : 'text-gray-400'}`}>
        {currentCount}/{maxCount}
      </span>
    </button>
  )
}
