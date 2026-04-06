import { useState } from 'react'
import { BuildingCategory, getBuildingsForTH } from '@/model/buildings'
import { useLayoutStore } from '@/store/useLayoutStore'
import THSelector from './THSelector'
import BuildingCard from './BuildingCard'
import { ChevronDown, ChevronRight } from 'lucide-react'

const CATEGORY_LABELS: Record<BuildingCategory, string> = {
  [BuildingCategory.Defense]: 'Defenses',
  [BuildingCategory.Resource]: 'Resources',
  [BuildingCategory.Army]: 'Army',
  [BuildingCategory.Trap]: 'Traps',
  [BuildingCategory.Other]: 'Other',
}

const CATEGORY_ORDER = [
  BuildingCategory.Defense,
  BuildingCategory.Resource,
  BuildingCategory.Army,
  BuildingCategory.Trap,
  BuildingCategory.Other,
]

interface Props {
  onBuildingSelected?: () => void
}

export default function Sidebar({ onBuildingSelected }: Props = {}) {
  const thLevel = useLayoutStore((s) => s.thLevel)
  const [openCategories, setOpenCategories] = useState<Set<BuildingCategory>>(
    new Set(CATEGORY_ORDER),
  )

  const availableBuildings = getBuildingsForTH(thLevel)

  function toggleCategory(cat: BuildingCategory) {
    setOpenCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  return (
    <div className="w-64 md:w-56 bg-gray-800 border-r border-gray-700 flex flex-col h-full overflow-hidden">
      <THSelector />
      <div className="flex-1 overflow-y-auto">
        {CATEGORY_ORDER.map((cat) => {
          const buildings = availableBuildings.filter((b) => b.category === cat)
          if (buildings.length === 0) return null
          const isOpen = openCategories.has(cat)

          return (
            <div key={cat}>
              <button
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-1 w-full px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider hover:bg-gray-700/50"
              >
                {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                {CATEGORY_LABELS[cat]}
                <span className="ml-auto text-gray-500">{buildings.length}</span>
              </button>
              {isOpen && (
                <div className="px-1 pb-1">
                  {buildings.map((b) => (
                    <BuildingCard key={b.type} type={b.type} onSelected={onBuildingSelected} />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
