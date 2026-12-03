// Pure rules for (This is) A Trivial Ascent. No React, no randomness.

export type Bet = 'safe' | 'confident' | 'allin'

export type CategoryId = 'news' | 'spell' | 'pic' | 'lyrics' | 'list' | 'math'

export type Tier = 'bottom' | 'silver' | 'gold'

/** Steps on the cake: 1–4 bottom layer, 5–8 silver layer, 9 gold top. */
export const MIN_STEP = 1
export const SILVER_START = 5
export const GOLD_STEP = 9

export const BETS: Record<Bet, { label: string; up: number; down: number }> = {
  safe: { label: 'Safe Bet', up: 1, down: 0 },
  confident: { label: 'Confident Bet', up: 2, down: 1 },
  allin: { label: 'All-In Bet', up: 3, down: 2 },
}

export function tierOf(step: number): Tier {
  if (step >= GOLD_STEP) return 'gold'
  if (step >= SILVER_START) return 'silver'
  return 'bottom'
}

export function clampStep(step: number): number {
  return Math.max(MIN_STEP, Math.min(GOLD_STEP, step))
}

/** Where a player ends up after a regular question. */
export function moveAfterAnswer(step: number, bet: Bet, correct: boolean): number {
  const b = BETS[bet]
  return clampStep(correct ? step + b.up : step - b.down)
}

/** Oh, Math Off!: how far off an answer may be for each bet. */
export const MATH_TOLERANCE: Record<Bet, number> = { safe: 10, confident: 5, allin: 0 }

export function mathCorrect(guess: number, answer: number, bet: Bet): boolean {
  return Math.abs(guess - answer) <= MATH_TOLERANCE[bet] + 1e-9
}

/** Bid Pic: pictures that must be identified. */
export const PIC_TARGET: Record<Bet, number> = { safe: 5, confident: 8, allin: 12 }

/** List Down & Show Up: items that must be recalled. */
export const LIST_TARGET: Record<Bet, number> = { safe: 7, confident: 10, allin: 15 }

/** What The Spell!: number of spelling methods used. */
export const SPELL_METHOD_COUNT: Record<Bet, number> = { safe: 1, confident: 2, allin: 3 }

/** An Actual Trivial Ascent (silver): attempts at the run of questions. */
export const ASCENT_ATTEMPTS: Record<Bet, number> = { safe: 3, confident: 2, allin: 1 }

/** Correct answers in a row needed for An Actual Trivial Ascent = current step. */
export function ascentRunLength(step: number): number {
  return step
}

/**
 * Silver-tier general knowledge questions are number-guessing questions, so an
 * answer counts if it is within 10% of the real value (at least ±1).
 */
export function ascentCorrect(guess: number, answer: number): boolean {
  const tolerance = Math.max(1, Math.abs(answer) * 0.1)
  return Math.abs(guess - answer) <= tolerance + 1e-9
}

/** Seven Deadly Medley Challenge. */
export const MEDLEY_SECONDS = 60
export const MEDLEY_ATTEMPTS = 3

// ---- What The Spell! transformations ----

export type SpellMethod = 'backwards' | 'novowels' | 'alphabetical'

export const SPELL_METHODS: Record<SpellMethod, string> = {
  backwards: 'Spell it backwards',
  novowels: 'Spell it with no vowels',
  alphabetical: 'Spell its letters in alphabetical order',
}

export function transformWord(word: string, method: SpellMethod): string {
  const w = word.toLowerCase()
  switch (method) {
    case 'backwards':
      return [...w].reverse().join('')
    case 'novowels':
      return w.replace(/[aeiou]/g, '')
    case 'alphabetical':
      return [...w].sort().join('')
  }
}

/** Turn order: the player to your right (the previous player) chooses for you. */
export function chooserIndex(current: number, playerCount: number): number {
  return (current - 1 + playerCount) % playerCount
}
