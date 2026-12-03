import { describe, expect, it } from 'vitest'
import { frontRanges, projection, rotationToFace, shortestTurn } from './boardGeometry'

describe('front-facing ranges', () => {
  it('clips a range to the half facing the viewer', () => {
    expect(frontRanges(60, 120)).toEqual([[90, 120]])
    expect(frontRanges(0, 60)).toEqual([])
    expect(frontRanges(150, 210)).toEqual([[150, 210]])
  })
  it('handles ranges that have spun past 360', () => {
    expect(frontRanges(400, 460)).toEqual([[90, 100]])
    expect(frontRanges(-150, -90)).toEqual([[210, 270]])
  })
})

describe('turning to face a pawn', () => {
  it('takes the shortest way round', () => {
    expect(shortestTurn(0, 90)).toBe(90)
    expect(shortestTurn(0, 270)).toBe(-90)
    expect(shortestTurn(350, 10)).toBe(20)
  })
  it('brings the board angle to the front (180°)', () => {
    const r = rotationToFace(30, 0)
    expect((((r + 30) % 360) + 360) % 360).toBe(180)
    expect(rotationToFace(180, 0)).toBe(0)
  })
})

describe('projection', () => {
  it('looking from higher up squashes less and shows shorter sides', () => {
    const low = projection({ rotation: 0, elevation: 20 })
    const high = projection({ rotation: 0, elevation: 60 })
    expect(high.tilt).toBeGreaterThan(low.tilt)
    expect(high.top.gold).toBeLessThan(low.top.gold)
  })
})
