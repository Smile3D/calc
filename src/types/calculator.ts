export interface CalculatorCard {
  id: string
  name: string
  description: string
  emoji: string
  route: string | null
}

export const CALCULATORS: CalculatorCard[] = [
  {
    id: 'tile',
    name: 'Плитка',
    description: 'Расчёт количества плитки',
    emoji: '🟦',
    route: '/tile',
  },
  {
    id: 'paint',
    name: 'Краска',
    description: 'Расчёт количества краски',
    emoji: '🎨',
    route: null,
  },
  {
    id: 'wallpaper',
    name: 'Обои',
    description: 'Расчёт количества обоев',
    emoji: '🖼️',
    route: null,
  },
  {
    id: 'laminate',
    name: 'Ламинат',
    description: 'Расчёт количества ламината',
    emoji: '🪵',
    route: null,
  },
  {
    id: 'screed',
    name: 'Стяжка',
    description: 'Расчёт объёма смеси',
    emoji: '🪣',
    route: null,
  },
]
