import { describe, expect, it } from 'vitest'
import { CALCULATORS } from '../calculator'

describe('CALCULATORS', () => {
  it('contains exactly 11 calculators', () => {
    expect(CALCULATORS).toHaveLength(11)
  })

  it('has tile calculator with route /tile', () => {
    const tileCalculator = CALCULATORS.find((calculator) => calculator.id === 'tile')
    expect(tileCalculator?.route).toBe('/tile')
  })

  it('has wallpaper calculator with route /wallpaper', () => {
    const wallpaperCalculator = CALCULATORS.find((calculator) => calculator.id === 'wallpaper')
    expect(wallpaperCalculator?.route).toBe('/wallpaper')
  })

  it('has paint calculator with route /paint', () => {
    const paintCalculator = CALCULATORS.find((calculator) => calculator.id === 'paint')
    expect(paintCalculator?.route).toBe('/paint')
  })

  it('has laminate calculator with route /laminate', () => {
    const laminateCalculator = CALCULATORS.find((calculator) => calculator.id === 'laminate')
    expect(laminateCalculator?.route).toBe('/laminate')
  })

  it('has plaster calculator with route /plaster', () => {
    const plasterCalculator = CALCULATORS.find((calculator) => calculator.id === 'plaster')
    expect(plasterCalculator?.route).toBe('/plaster')
  })

  it('has exactly 6 coming-soon calculators', () => {
    const comingSoonCalculators = CALCULATORS.filter(
      (calculator) => calculator.status === 'coming-soon',
    )
    expect(comingSoonCalculators).toHaveLength(6)
  })

  it('all entries have id, name, description, and emoji', () => {
    for (const calculator of CALCULATORS) {
      expect(calculator.id).toBeTruthy()
      expect(calculator.name).toBeTruthy()
      expect(calculator.description).toBeTruthy()
      expect(calculator.emoji).toBeTruthy()
    }
  })
})
