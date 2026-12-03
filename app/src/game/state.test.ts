import { describe, expect, it } from 'vitest'
import { initialState, reducer, type GameState } from './state'

const start = (): GameState =>
  reducer(initialState, {
    type: 'start',
    players: [
      { name: 'Ann', colour: '#fff' },
      { name: 'Bo', colour: '#000' },
      { name: 'Cy', colour: '#f0f' },
    ],
  })

describe('game flow', () => {
  it('starts everyone on step 1', () => {
    const s = start()
    expect(s.phase).toBe('choose')
    expect(s.players.map(p => p.step)).toEqual([1, 1, 1])
  })

  it('applies a winning All-In bet and records stats', () => {
    let s = start()
    s = reducer(s, { type: 'choose', challenge: { kind: 'category', category: 'math', sector: 3 } })
    expect(s.phase).toBe('bet')
    s = reducer(s, { type: 'bet', bet: 'allin' })
    s = reducer(s, { type: 'resolve', correct: true, note: '' })
    expect(s.players[0].step).toBe(4)
    expect(s.players[0].sector).toBe(3)
    expect(s.players[0].stats.math).toEqual({ right: 1, wrong: 0 })
    s = reducer(s, { type: 'next' })
    expect(s.current).toBe(1)
    expect(s.phase).toBe('choose')
  })

  it('a successful Actual Trivial Ascent goes straight to gold', () => {
    let s = start()
    s = { ...s, players: s.players.map((p, i) => (i === 0 ? { ...p, step: 6 } : p)) }
    s = reducer(s, { type: 'choose', challenge: { kind: 'ascent' } })
    s = reducer(s, { type: 'bet', bet: 'safe' })
    s = reducer(s, { type: 'resolve', correct: true, note: '' })
    expect(s.players[0].step).toBe(9)
  })

  it('passing the medley wins; failing keeps you on top', () => {
    let s = start()
    s = { ...s, players: s.players.map((p, i) => (i === 0 ? { ...p, step: 9 } : p)) }
    const medley = reducer(s, { type: 'choose', challenge: { kind: 'medley', medley: 'order' } })
    expect(medley.phase).toBe('question')
    expect(reducer(medley, { type: 'resolve', correct: true, note: '' }).phase).toBe('won')
    const failed = reducer(medley, { type: 'resolve', correct: false, note: '' })
    expect(failed.phase).toBe('result')
    expect(failed.players[0].step).toBe(9)
  })

  it('counts rounds', () => {
    let s = start()
    for (let i = 0; i < 3; i++) s = reducer(s, { type: 'next' })
    expect(s.round).toBe(2)
    expect(s.current).toBe(0)
  })
})
