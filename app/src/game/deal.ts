// Picks questions without repeating until a pool runs out.
import { FAKE_NEWS } from '../data/fakeNews'
import { MATH_QUESTIONS } from '../data/mathQuestions'
import { SPELL_WORDS } from '../data/spellWords'
import { BID_PICS } from '../data/bidPics'
import { MEMORY_LISTS } from '../data/lists'
import { CASCADE_CATEGORIES, THEMES, orderPuzzleSources } from '../data/medley'
import ltww from '../data/generated/ltww.json'
import type { SpellMethod } from './rules'

export type Used = Record<string, string[]>

export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Draws one item from a pool, preferring ones not used yet. Returns the new `used` too. */
export function draw<T>(pool: string, items: readonly T[], idOf: (t: T) => string, used: Used): [T, Used] {
  const seen = new Set(used[pool] ?? [])
  let fresh = items.filter(i => !seen.has(idOf(i)))
  let list = used[pool] ?? []
  if (fresh.length === 0) {
    fresh = [...items]
    list = []
  }
  const pick = fresh[Math.floor(Math.random() * fresh.length)]
  return [pick, { ...used, [pool]: [...list, idOf(pick)] }]
}

export interface NumericQuestion {
  id: string
  clue: string
  question: string
  answer: number
  unit?: string
}

export const GK_QUESTIONS: NumericQuestion[] = ltww as NumericQuestion[]

export const dealNews = (used: Used) => draw('news', FAKE_NEWS, n => n.id, used)
export const dealMath = (used: Used) => draw('math', MATH_QUESTIONS, m => m.id, used)
export const dealGk = (used: Used) => draw('gk', GK_QUESTIONS, g => g.id, used)
export const dealWord = (used: Used) => draw('spell', SPELL_WORDS, w => w, used)
export const dealList = (used: Used) => draw('list', MEMORY_LISTS, l => l.id, used)

export function spellMethods(count: number): SpellMethod[] {
  const all: SpellMethod[] = ['backwards', 'novowels', 'alphabetical']
  return shuffle(all).slice(0, count)
}

export function dealPics(): typeof BID_PICS {
  return shuffle(BID_PICS).slice(0, 20)
}

export function listItems(items: string[]): string[] {
  return items.length > 20 ? shuffle(items).slice(0, 20) : shuffle(items)
}

export function dealOrderPuzzle() {
  const sources = orderPuzzleSources()
  const s = sources[Math.floor(Math.random() * sources.length)]
  const indexes = shuffle(s.source.map((_, i) => i)).slice(0, 7).sort((a, b) => a - b)
  return { prompt: s.prompt, items: indexes.map(i => s.source[i]), labels: indexes.map(s.label) }
}

export const dealCascade = () => CASCADE_CATEGORIES[Math.floor(Math.random() * CASCADE_CATEGORIES.length)]
export const dealTheme = () => THEMES[Math.floor(Math.random() * THEMES.length)]
