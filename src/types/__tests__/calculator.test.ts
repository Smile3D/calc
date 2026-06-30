import { describe, expect, it } from 'vitest'
import { CALCULATORS } from '../calculator'

describe('CALCULATORS', () => {
  it('contains exactly 5 calculators', () => {
    expect(CALCULATORS).toHaveLength(5)
  })

  it('has tile as the only active calculator with route /tile', () => {
    const tileCalculator = CALCULATORS.find((calculator) => calculator.id === 'tile')
    expect(tileCalculator?.route).toBe('/tile')
  })

  it('has exactly 4 coming-soon calculators', () => {
    const comingSoonCalculators = CALCULATORS.filter((calculator) => calculator.route === null)
    expect(comingSoonCalculators).toHaveLength(4)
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
