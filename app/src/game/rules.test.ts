import { describe, expect, it } from 'vitest'
import {
  ascentCorrect,
  chooserIndex,
  mathCorrect,
  moveAfterAnswer,
  tierOf,
  transformWord,
} from './rules'

describe('movement', () => {
  it('moves up by the bet when correct', () => {
    expect(moveAfterAnswer(1, 'safe', true)).toBe(2)
    expect(moveAfterAnswer(1, 'confident', true)).toBe(3)
    expect(moveAfterAnswer(1, 'allin', true)).toBe(4)
  })
  it('moves back by the bet penalty when wrong', () => {
    expect(moveAfterAnswer(4, 'safe', false)).toBe(4)
    expect(moveAfterAnswer(4, 'confident', false)).toBe(3)
    expect(moveAfterAnswer(4, 'allin', false)).toBe(2)
  })
  it('never falls below the bottom tier or past the top', () => {
    expect(moveAfterAnswer(1, 'allin', false)).toBe(1)
    expect(moveAfterAnswer(8, 'allin', true)).toBe(9)
  })
  it('knows the tiers', () => {
    expect(tierOf(4)).toBe('bottom')
    expect(tierOf(5)).toBe('silver')
    expect(tierOf(8)).toBe('silver')
    expect(tierOf(9)).toBe('gold')
  })
})

describe('Oh, Math Off! tolerance', () => {
  it('uses ±10, ±5 and exact', () => {
    expect(mathCorrect(110, 100, 'safe')).toBe(true)
    expect(mathCorrect(111, 100, 'safe')).toBe(false)
    expect(mathCorrect(95, 100, 'confident')).toBe(true)
    expect(mathCorrect(94, 100, 'confident')).toBe(false)
    expect(mathCorrect(100, 100, 'allin')).toBe(true)
    expect(mathCorrect(101, 100, 'allin')).toBe(false)
  })
})

describe('An Actual Trivial Ascent', () => {
  it('accepts answers within 10% (min ±1)', () => {
    expect(ascentCorrect(1650, 1500)).toBe(true)
    expect(ascentCorrect(1651, 1500)).toBe(false)
    expect(ascentCorrect(5, 4)).toBe(true)
    expect(ascentCorrect(6, 4)).toBe(false)
  })
})

describe('What The Spell!', () => {
  it('matches the rulebook examples for "world"', () => {
    expect(transformWord('world', 'backwards')).toBe('dlrow')
    expect(transformWord('world', 'novowels')).toBe('wrld')
    expect(transformWord('world', 'alphabetical')).toBe('dlorw')
  })
})

describe('turn order', () => {
  it('the previous player chooses', () => {
    expect(chooserIndex(0, 4)).toBe(3)
    expect(chooserIndex(2, 4)).toBe(1)
  })
})
