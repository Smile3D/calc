export type CardStatus = 'available' | 'coming-soon'

export interface CalculatorCard {
  id: string
  name: string
  description: string
  emoji: string
  route: string | null
  status: CardStatus
}

export const CALCULATORS: CalculatorCard[] = [
  {
    id: 'tile',
    name: 'Плитка',
    description: 'Розрахунок кількості плитки',
    emoji: '🟦',
    route: '/tile',
    status: 'available',
  },
  {
    id: 'paint',
    name: 'Фарба',
    description: 'Розрахунок кількості фарби',
    emoji: '🎨',
    route: '/paint',
    status: 'available',
  },
  {
    id: 'wallpaper',
    name: 'Шпалери',
    description: 'Розрахунок кількості шпалер',
    emoji: '🖼️',
    route: '/wallpaper',
    status: 'available',
  },
  {
    id: 'laminate',
    name: 'Ламінат',
    description: 'Розрахунок кількості ламінату',
    emoji: '🪵',
    route: '/laminate',
    status: 'available',
  },
  {
    id: 'plaster',
    name: 'Штукатурка',
    description: 'Розрахунок кількості штукатурки',
    emoji: '🪚',
    route: '/plaster',
    status: 'available',
  },
  {
    id: 'screed',
    name: 'Стяжка',
    description: 'Розрахунок об\'єму суміші',
    emoji: '🪣',
    route: null,
    status: 'coming-soon',
  },
  {
    id: 'drywall',
    name: 'Гіпсокартон',
    description: 'Розрахунок листів та профілю',
    emoji: '📋',
    route: null,
    status: 'coming-soon',
  },
  {
    id: 'tile-adhesive',
    name: 'Плитковий клей',
    description: 'Розрахунок витрати клею',
    emoji: '🧱',
    route: null,
    status: 'coming-soon',
  },
  {
    id: 'facade-insulation',
    name: 'Утеплення фасаду',
    description: 'Розрахунок утеплювача та кріплення',
    emoji: '🏠',
    route: null,
    status: 'coming-soon',
  },
  {
    id: 'primer',
    name: 'Грунтовка',
    description: 'Розрахунок витрати грунтовки',
    emoji: '🧴',
    route: null,
    status: 'coming-soon',
  },
  {
    id: 'brickwork',
    name: 'Цегла та блоки',
    description: 'Розрахунок кладки',
    emoji: '🏗️',
    route: null,
    status: 'coming-soon',
  },
]
