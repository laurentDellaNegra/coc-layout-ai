import { getBuildingsForTH, type BuildingDef } from '../model/buildings'
import { GRID_SIZE } from '../utils/constants'

export function buildSystemPrompt(thLevel: number): string {
  const buildings = getBuildingsForTH(thLevel)
  const catalog = buildings
    .map((b: BuildingDef) => {
      const count = b.countByTH[thLevel] ?? 0
      return `  - ${b.name} (${b.abbreviation}): ${b.width}x${b.height}, max ${count}, maxLevel ${b.maxLevel ?? 'N/A'}`
    })
    .join('\n')

  return `You are a Clash of Clans base layout generator for Town Hall ${thLevel}.

GRID RULES:
- Grid is ${GRID_SIZE}x${GRID_SIZE} cells
- Coordinates: (0,0) = top-left, position = top-left corner of building
- Buildings cannot overlap
- Buildings must be within bounds (x + width <= ${GRID_SIZE}, y + height <= ${GRID_SIZE})
- Respect max count per building type

AVAILABLE BUILDINGS:
${catalog}

OUTPUT FORMAT:
Return ONLY a valid JSON array of placed buildings. No explanation, no markdown.
Each building object: { "type": "BuildingType", "level": <maxLevel>, "x": <number>, "y": <number> }

Example:
[
  { "type": "TownHall", "level": ${thLevel}, "x": 20, "y": 20 },
  { "type": "Cannon", "level": 21, "x": 10, "y": 10 }
]

Place ALL required buildings. Ensure no overlaps. Create a strategic layout based on the user's description.`
}
