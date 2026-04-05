export const BuildingCategory = {
  Defense: 'defense',
  Resource: 'resource',
  Army: 'army',
  Trap: 'trap',
  Other: 'other',
} as const
export type BuildingCategory = (typeof BuildingCategory)[keyof typeof BuildingCategory]

export const BuildingType = {
  // Defenses
  TownHall: 'TownHall',
  Cannon: 'Cannon',
  ArcherTower: 'ArcherTower',
  Mortar: 'Mortar',
  AirDefense: 'AirDefense',
  WizardTower: 'WizardTower',
  HiddenTesla: 'HiddenTesla',
  XBow: 'XBow',
  InfernoTower: 'InfernoTower',
  BombTower: 'BombTower',
  Scattershot: 'Scattershot',
  BuildersHut: 'BuildersHut',
  AirSweeper: 'AirSweeper',
  SpellTower: 'SpellTower',
  Monolith: 'Monolith',
  RicochetCannon: 'RicochetCannon',
  MultiArcherTower: 'MultiArcherTower',
  MultiGearTower: 'MultiGearTower',
  Firespitter: 'Firespitter',
  RevengeTower: 'RevengeTower',
  SuperWizardTower: 'SuperWizardTower',
  CraftingStation: 'CraftingStation',
  Wall: 'Wall',

  // Resource
  GoldMine: 'GoldMine',
  ElixirCollector: 'ElixirCollector',
  GoldStorage: 'GoldStorage',
  ElixirStorage: 'ElixirStorage',
  DarkElixirDrill: 'DarkElixirDrill',
  DarkElixirStorage: 'DarkElixirStorage',

  // Army
  ArmyCamp: 'ArmyCamp',
  Barracks: 'Barracks',
  DarkBarracks: 'DarkBarracks',
  Laboratory: 'Laboratory',
  SpellFactory: 'SpellFactory',
  DarkSpellFactory: 'DarkSpellFactory',
  Workshop: 'Workshop',
  ClanCastle: 'ClanCastle',
  PetHouse: 'PetHouse',
  HeroHall: 'HeroHall',
  Blacksmith: 'Blacksmith',

  // Other
  BOBsHut: 'BOBsHut',

  // Traps
  Bomb: 'Bomb',
  SpringTrap: 'SpringTrap',
  GiantBomb: 'GiantBomb',
  AirBomb: 'AirBomb',
  SeekingAirMine: 'SeekingAirMine',
  SkeletonTrap: 'SkeletonTrap',
  TornadoTrap: 'TornadoTrap',
  GigaBomb: 'GigaBomb',
} as const
export type BuildingType = (typeof BuildingType)[keyof typeof BuildingType]

export interface BuildingDef {
  type: BuildingType
  name: string
  abbreviation: string
  category: BuildingCategory
  width: number
  height: number
  maxLevel: number | null
  /** TH level → max count allowed */
  countByTH: Record<number, number>
}

function thRange(unlockTH: number, count: number): Record<number, number> {
  const map: Record<number, number> = {}
  for (let th = unlockTH; th <= 18; th++) {
    map[th] = count
  }
  return map
}

function thCounts(entries: [number, number][]): Record<number, number> {
  const map: Record<number, number> = {}
  let last = 0
  for (const [th, count] of entries) {
    last = count
    map[th] = count
  }
  // Fill forward to TH18
  const maxTH = Math.max(...entries.map(([th]) => th))
  for (let th = maxTH + 1; th <= 18; th++) {
    map[th] = last
  }
  return map
}

export const BUILDING_CATALOG: BuildingDef[] = [
  // ── DEFENSES ──
  {
    type: BuildingType.TownHall,
    name: 'Town Hall',
    abbreviation: 'TH',
    category: BuildingCategory.Defense,
    width: 4, height: 4,
    maxLevel: 18,
    countByTH: thRange(1, 1),
  },
  {
    type: BuildingType.Cannon,
    name: 'Cannon',
    abbreviation: 'C',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 21,
    countByTH: thCounts([[1, 1], [2, 2], [3, 2], [4, 3], [5, 3], [6, 3], [7, 5], [8, 5], [9, 5], [10, 6], [11, 7], [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [17, 7], [18, 5]]),
  },
  {
    type: BuildingType.ArcherTower,
    name: 'Archer Tower',
    abbreviation: 'AT',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 21,
    countByTH: thCounts([[2, 1], [3, 1], [4, 2], [5, 3], [6, 3], [7, 4], [8, 5], [9, 5], [10, 6], [11, 7], [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [17, 6], [18, 4]]),
  },
  {
    type: BuildingType.Mortar,
    name: 'Mortar',
    abbreviation: 'M',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 17,
    countByTH: thCounts([[3, 1], [4, 1], [5, 1], [6, 2], [7, 2], [8, 3], [9, 3], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.AirDefense,
    name: 'Air Defense',
    abbreviation: 'AD',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 16,
    countByTH: thCounts([[4, 1], [5, 1], [6, 1], [7, 2], [8, 2], [9, 3], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.WizardTower,
    name: 'Wizard Tower',
    abbreviation: 'WT',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 17,
    countByTH: thCounts([[5, 1], [6, 2], [7, 2], [8, 3], [9, 3], [10, 4], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 3]]),
  },
  {
    type: BuildingType.HiddenTesla,
    name: 'Hidden Tesla',
    abbreviation: 'HT',
    category: BuildingCategory.Defense,
    width: 2, height: 2,
    maxLevel: 16,
    countByTH: thCounts([[7, 2], [8, 3], [9, 4], [10, 4], [11, 4], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5]]),
  },
  {
    type: BuildingType.XBow,
    name: 'X-Bow',
    abbreviation: 'XB',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 12,
    countByTH: thCounts([[9, 2], [10, 3], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.InfernoTower,
    name: 'Inferno Tower',
    abbreviation: 'IT',
    category: BuildingCategory.Defense,
    width: 2, height: 2,
    maxLevel: 11,
    countByTH: thCounts([[10, 2], [11, 2], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [17, 3], [18, 3]]),
  },
  {
    type: BuildingType.BombTower,
    name: 'Bomb Tower',
    abbreviation: 'BT',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 13,
    countByTH: thCounts([[11, 1], [12, 2], [13, 2], [14, 2], [15, 3], [16, 3], [17, 3], [18, 3]]),
  },
  {
    type: BuildingType.Scattershot,
    name: 'Scattershot',
    abbreviation: 'SS',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 6,
    countByTH: thCounts([[13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 2]]),
  },
  {
    type: BuildingType.BuildersHut,
    name: "Builder's Hut",
    abbreviation: 'BH',
    category: BuildingCategory.Defense,
    width: 2, height: 2,
    maxLevel: 7,
    countByTH: thCounts([[1, 1], [2, 2], [3, 3], [4, 3], [5, 4], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5]]),
  },
  {
    type: BuildingType.AirSweeper,
    name: 'Air Sweeper',
    abbreviation: 'AS',
    category: BuildingCategory.Defense,
    width: 2, height: 2,
    maxLevel: 7,
    countByTH: thCounts([[6, 1], [7, 1], [8, 1], [9, 2], [10, 2], [11, 2], [12, 2], [13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 2]]),
  },
  {
    type: BuildingType.SpellTower,
    name: 'Spell Tower',
    abbreviation: 'ST',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 3,
    countByTH: thCounts([[15, 1], [16, 2], [17, 2], [18, 2]]),
  },
  {
    type: BuildingType.Monolith,
    name: 'Monolith',
    abbreviation: 'MN',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 4,
    countByTH: thCounts([[15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.RicochetCannon,
    name: 'Ricochet Cannon',
    abbreviation: 'RC',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 4,
    countByTH: thCounts([[16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.MultiArcherTower,
    name: 'Multi-Archer Tower',
    abbreviation: 'MA',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 4,
    countByTH: thCounts([[16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.MultiGearTower,
    name: 'Multi-Gear Tower',
    abbreviation: 'MG',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 3,
    countByTH: thCounts([[17, 1], [18, 1]]),
  },
  {
    type: BuildingType.Firespitter,
    name: 'Firespitter',
    abbreviation: 'FS',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 2,
    countByTH: thCounts([[16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.RevengeTower,
    name: 'Revenge Tower',
    abbreviation: 'RT',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 2,
    countByTH: thCounts([[18, 1]]),
  },
  {
    type: BuildingType.SuperWizardTower,
    name: 'Super Wizard Tower',
    abbreviation: 'SW',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: 2,
    countByTH: thCounts([[18, 2]]),
  },
  {
    type: BuildingType.CraftingStation,
    name: 'Crafting Station',
    abbreviation: 'CS',
    category: BuildingCategory.Defense,
    width: 3, height: 3,
    maxLevel: null,
    countByTH: thCounts([[18, 1]]),
  },
  {
    type: BuildingType.Wall,
    name: 'Wall',
    abbreviation: 'W',
    category: BuildingCategory.Defense,
    width: 1, height: 1,
    maxLevel: 19,
    countByTH: thCounts([[2, 25], [3, 50], [4, 75], [5, 100], [6, 125], [7, 175], [8, 225], [9, 250], [10, 275], [11, 300], [12, 300], [13, 300], [14, 325], [15, 325], [16, 325], [17, 350], [18, 350]]),
  },

  // ── RESOURCE ──
  {
    type: BuildingType.GoldMine,
    name: 'Gold Mine',
    abbreviation: 'GM',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 17,
    countByTH: thCounts([[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 6], [8, 6], [9, 6], [10, 7], [11, 7], [12, 7], [13, 7], [14, 8], [15, 8], [16, 8], [17, 8], [18, 8]]),
  },
  {
    type: BuildingType.ElixirCollector,
    name: 'Elixir Collector',
    abbreviation: 'EC',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 17,
    countByTH: thCounts([[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 6], [8, 6], [9, 6], [10, 7], [11, 7], [12, 7], [13, 7], [14, 8], [15, 8], [16, 8], [17, 8], [18, 8]]),
  },
  {
    type: BuildingType.GoldStorage,
    name: 'Gold Storage',
    abbreviation: 'GS',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 19,
    countByTH: thCounts([[1, 1], [2, 1], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 3], [9, 3], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.ElixirStorage,
    name: 'Elixir Storage',
    abbreviation: 'ES',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 19,
    countByTH: thCounts([[1, 1], [2, 1], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 3], [9, 3], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.DarkElixirDrill,
    name: 'Dark Elixir Drill',
    abbreviation: 'DD',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 11,
    countByTH: thCounts([[8, 1], [9, 2], [10, 3], [11, 3], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [17, 3], [18, 3]]),
  },
  {
    type: BuildingType.DarkElixirStorage,
    name: 'Dark Elixir Storage',
    abbreviation: 'DS',
    category: BuildingCategory.Resource,
    width: 3, height: 3,
    maxLevel: 13,
    countByTH: thCounts([[7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },

  // ── ARMY ──
  {
    type: BuildingType.ArmyCamp,
    name: 'Army Camp',
    abbreviation: 'AC',
    category: BuildingCategory.Army,
    width: 5, height: 5,
    maxLevel: 13,
    countByTH: thCounts([[1, 1], [2, 1], [3, 2], [4, 2], [5, 3], [6, 3], [7, 4], [8, 4], [9, 4], [10, 4], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5]]),
  },
  {
    type: BuildingType.Barracks,
    name: 'Barracks',
    abbreviation: 'BK',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 19,
    countByTH: thCounts([[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.DarkBarracks,
    name: 'Dark Barracks',
    abbreviation: 'DB',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 12,
    countByTH: thCounts([[7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.Laboratory,
    name: 'Laboratory',
    abbreviation: 'LB',
    category: BuildingCategory.Army,
    width: 4, height: 4,
    maxLevel: 16,
    countByTH: thCounts([[3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.SpellFactory,
    name: 'Spell Factory',
    abbreviation: 'SF',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 9,
    countByTH: thCounts([[5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.DarkSpellFactory,
    name: 'Dark Spell Factory',
    abbreviation: 'DF',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 7,
    countByTH: thCounts([[8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.Workshop,
    name: 'Workshop',
    abbreviation: 'WS',
    category: BuildingCategory.Army,
    width: 4, height: 4,
    maxLevel: 8,
    countByTH: thCounts([[12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.ClanCastle,
    name: 'Clan Castle',
    abbreviation: 'CC',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 14,
    countByTH: thCounts([[3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.PetHouse,
    name: 'Pet House',
    abbreviation: 'PH',
    category: BuildingCategory.Army,
    width: 4, height: 4,
    maxLevel: 11,
    countByTH: thCounts([[14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.HeroHall,
    name: 'Hero Hall',
    abbreviation: 'HH',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 12,
    countByTH: thCounts([[7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },
  {
    type: BuildingType.Blacksmith,
    name: 'Blacksmith',
    abbreviation: 'BS',
    category: BuildingCategory.Army,
    width: 3, height: 3,
    maxLevel: 9,
    countByTH: thCounts([[14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },

  // ── OTHER ──
  {
    type: BuildingType.BOBsHut,
    name: "B.O.B's Hut",
    abbreviation: 'BB',
    category: BuildingCategory.Other,
    width: 2, height: 2,
    maxLevel: null,
    countByTH: thCounts([[14, 1], [15, 1], [16, 1], [17, 1], [18, 1]]),
  },

  // ── TRAPS ──
  {
    type: BuildingType.Bomb,
    name: 'Bomb',
    abbreviation: 'BO',
    category: BuildingCategory.Trap,
    width: 1, height: 1,
    maxLevel: 14,
    countByTH: thCounts([[3, 2], [4, 2], [5, 4], [6, 4], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 8], [13, 8], [14, 8], [15, 8], [16, 8], [17, 8], [18, 8]]),
  },
  {
    type: BuildingType.SpringTrap,
    name: 'Spring Trap',
    abbreviation: 'SP',
    category: BuildingCategory.Trap,
    width: 1, height: 1,
    maxLevel: 13,
    countByTH: thCounts([[4, 2], [5, 4], [6, 4], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 8], [13, 8], [14, 8], [15, 8], [16, 8], [17, 8], [18, 8]]),
  },
  {
    type: BuildingType.GiantBomb,
    name: 'Giant Bomb',
    abbreviation: 'GB',
    category: BuildingCategory.Trap,
    width: 2, height: 2,
    maxLevel: 11,
    countByTH: thCounts([[6, 1], [7, 2], [8, 3], [9, 3], [10, 4], [11, 5], [12, 5], [13, 5], [14, 6], [15, 7], [16, 7], [17, 7], [18, 7]]),
  },
  {
    type: BuildingType.AirBomb,
    name: 'Air Bomb',
    abbreviation: 'AB',
    category: BuildingCategory.Trap,
    width: 1, height: 1,
    maxLevel: 13,
    countByTH: thCounts([[5, 2], [6, 2], [7, 4], [8, 4], [9, 4], [10, 5], [11, 5], [12, 5], [13, 5], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6]]),
  },
  {
    type: BuildingType.SeekingAirMine,
    name: 'Seeking Air Mine',
    abbreviation: 'SA',
    category: BuildingCategory.Trap,
    width: 1, height: 1,
    maxLevel: 7,
    countByTH: thCounts([[9, 1], [10, 2], [11, 3], [12, 4], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5]]),
  },
  {
    type: BuildingType.SkeletonTrap,
    name: 'Skeleton Trap',
    abbreviation: 'SK',
    category: BuildingCategory.Trap,
    width: 1, height: 1,
    maxLevel: 4,
    countByTH: thCounts([[8, 2], [9, 2], [10, 3], [11, 3], [12, 3], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4]]),
  },
  {
    type: BuildingType.TornadoTrap,
    name: 'Tornado Trap',
    abbreviation: 'TT',
    category: BuildingCategory.Trap,
    width: 2, height: 2,
    maxLevel: 3,
    countByTH: thCounts([[13, 1], [14, 1], [15, 2], [16, 2], [17, 2], [18, 2]]),
  },
  {
    type: BuildingType.GigaBomb,
    name: 'Giga Bomb',
    abbreviation: 'GG',
    category: BuildingCategory.Trap,
    width: 2, height: 2,
    maxLevel: 3,
    countByTH: thCounts([[16, 1], [17, 1], [18, 1]]),
  },
]

export function getBuildingDef(type: BuildingType): BuildingDef {
  const def = BUILDING_CATALOG.find(b => b.type === type)
  if (!def) throw new Error(`Unknown building type: ${type}`)
  return def
}

export function getBuildingsForTH(thLevel: number): BuildingDef[] {
  return BUILDING_CATALOG.filter(b => (b.countByTH[thLevel] ?? 0) > 0)
}

export function getMaxCount(type: BuildingType, thLevel: number): number {
  const def = getBuildingDef(type)
  return def.countByTH[thLevel] ?? 0
}
