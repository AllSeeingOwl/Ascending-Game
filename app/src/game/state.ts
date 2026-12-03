import type { Bet, CategoryId } from './rules'
import { GOLD_STEP, MIN_STEP, moveAfterAnswer } from './rules'
import type { MedleyKind } from '../data/medley'
import type { Used } from './deal'

export type StatKey = CategoryId | 'ascent' | 'medley'

export interface Player {
  name: string
  colour: string
  step: number
  /** Board sector (0–5) the token was last placed on. */
  sector: number
  stats: Partial<Record<StatKey, { right: number; wrong: number }>>
}

export type Challenge =
  | { kind: 'category'; category: CategoryId; sector: number }
  | { kind: 'ascent' }
  | { kind: 'medley'; medley: MedleyKind }

export interface LastResult {
  player: string
  from: number
  to: number
  correct: boolean
  note: string
}

export interface GameState {
  phase: 'setup' | 'choose' | 'bet' | 'question' | 'result' | 'won'
  players: Player[]
  current: number
  challenge?: Challenge
  bet?: Bet
  last?: LastResult
  used: Used
  round: number
}

export const initialState: GameState = { phase: 'setup', players: [], current: 0, used: {}, round: 1 }

export type Action =
  | { type: 'start'; players: { name: string; colour: string }[] }
  | { type: 'choose'; challenge: Challenge }
  | { type: 'bet'; bet: Bet }
  | { type: 'resolve'; correct: boolean; note: string; used?: Used }
  | { type: 'next' }
  | { type: 'reset' }

function statKey(c: Challenge): StatKey {
  return c.kind === 'category' ? c.category : c.kind
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'start':
      return {
        ...initialState,
        phase: 'choose',
        players: action.players.map((p, i) => ({ ...p, step: MIN_STEP, sector: i % 6, stats: {} })),
      }
    case 'choose': {
      const players = state.players.map((p, i) =>
        i === state.current && action.challenge.kind === 'category' ? { ...p, sector: action.challenge.sector } : p,
      )
      // The Seven Deadly Medley Challenge has no bet.
      const phase = action.challenge.kind === 'medley' ? 'question' : 'bet'
      return { ...state, players, challenge: action.challenge, bet: undefined, phase }
    }
    case 'bet':
      return { ...state, bet: action.bet, phase: 'question' }
    case 'resolve': {
      const c = state.challenge
      if (!c) return state
      const p = state.players[state.current]
      let to = p.step
      if (c.kind === 'category') to = moveAfterAnswer(p.step, state.bet ?? 'safe', action.correct)
      else if (c.kind === 'ascent') to = action.correct ? GOLD_STEP : p.step
      const key = statKey(c)
      const prev = p.stats[key] ?? { right: 0, wrong: 0 }
      const stats = {
        ...p.stats,
        [key]: action.correct ? { ...prev, right: prev.right + 1 } : { ...prev, wrong: prev.wrong + 1 },
      }
      const players = state.players.map((pl, i) => (i === state.current ? { ...pl, step: to, stats } : pl))
      const won = c.kind === 'medley' && action.correct
      return {
        ...state,
        players,
        used: action.used ?? state.used,
        phase: won ? 'won' : 'result',
        last: { player: p.name, from: p.step, to, correct: action.correct, note: action.note },
      }
    }
    case 'next': {
      const current = (state.current + 1) % state.players.length
      return {
        ...state,
        current,
        round: current === 0 ? state.round + 1 : state.round,
        phase: 'choose',
        challenge: undefined,
        bet: undefined,
      }
    }
    case 'reset':
      return initialState
  }
}

const KEY = 'a-trivial-ascent:game'

export function loadState(): GameState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...initialState, ...JSON.parse(raw) }
  } catch {
    // ignore corrupt saves
  }
  return initialState
}

export function saveState(s: GameState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // storage may be unavailable (private mode)
  }
}
