import { POKEMON_GEN1 } from './pokemon'
import { MEMORY_LISTS } from './lists'

// Seven Deadly Medley Challenges that the app can run.

export type MedleyKind = 'order' | 'cascade' | 'thematic' | 'custom'

export interface MedleyType {
  kind: MedleyKind
  name: string
  blurb: string
}

export const MEDLEY_TYPES: MedleyType[] = [
  { kind: 'order', name: 'Order 7 Items Correctly', blurb: 'Put 7 items into the right order. Must be perfect.' },
  { kind: 'cascade', name: 'Category Cascade', blurb: "Name 7 things in a category; each must start with the last letter of the one before." },
  { kind: 'thematic', name: 'Thematic Seven', blurb: 'Name 7 unique things that fit a theme.' },
  { kind: 'custom', name: "Opponents' Choice", blurb: 'Opponents set any other SDMC out loud (Top X, Who Said It?, Connect the Dots…). The app runs the timer.' },
]

export interface OrderPuzzle {
  prompt: string
  /** Items in the correct order. */
  items: string[]
  /** Shown on reveal next to each item, e.g. its Pokédex number. */
  labels: string[]
}

const ELEMENTS = MEMORY_LISTS.find(l => l.id === 'elements')!.items

/** Builds an ordering puzzle by picking 7 items from a numbered source. */
export function orderPuzzleSources(): { prompt: string; source: string[]; label: (i: number) => string }[] {
  return [
    {
      prompt: 'Order these Pokémon by Pokédex number, lowest first',
      source: POKEMON_GEN1,
      label: i => `#${String(i + 1).padStart(3, '0')}`,
    },
    {
      prompt: 'Order these elements by atomic number, lowest first',
      source: ELEMENTS,
      label: i => `${i + 1}`,
    },
  ]
}

export const CASCADE_CATEGORIES: string[] = [
  'Animals', 'Countries', 'Foods', 'Films', 'Famous musicians', 'Video game characters', 'Cities',
  'Football clubs', 'TV shows', 'Board games', 'Fruit & vegetables', 'Pokémon',
]

export const THEMES: string[] = [
  'Things associated with space travel',
  'Things you find in a kitchen',
  'Superheroes',
  'Musical instruments',
  'Things that are yellow',
  'Famous ships',
  'Cartoon cats',
  'Words that rhyme with "cake"',
  'Things you take on holiday',
  'Olympic sports',
  'Disney films',
  'Things with wheels',
]
