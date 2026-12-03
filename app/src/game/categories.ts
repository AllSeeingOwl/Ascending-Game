import type { CategoryId } from './rules'

export interface Category {
  id: CategoryId
  name: string
  colour: string
  colourName: string
  about: string
}

/** In board order, clockwise from the top-right sector of the cake. */
export const CATEGORIES: Category[] = [
  { id: 'list', name: 'List Down & Show Up', colour: '#ff5500', colourName: 'Orange', about: 'View a list for 30 seconds, then recall it.' },
  { id: 'pic', name: 'Bid Pic', colour: '#44dd00', colourName: 'Green', about: 'View 20 pictures for 30 seconds, then name them.' },
  { id: 'spell', name: 'What The Spell!', colour: '#ffe600', colourName: 'Yellow', about: 'Spell a word backwards, without vowels, or alphabetically.' },
  { id: 'math', name: 'Oh, Math Off!', colour: '#6a22ff', colourName: 'Purple', about: 'Maths with a side of general knowledge. Paper allowed.' },
  { id: 'lyrics', name: 'Lead On Lyrics', colour: '#cc0000', colourName: 'Red', about: 'Name the song from a lyric.' },
  { id: 'news', name: 'Really (Fake) News', colour: '#22c4ff', colourName: 'Blue', about: 'Identify the film, show, book or game from a news report.' },
]

export const categoryById = (id: CategoryId) => CATEGORIES.find(c => c.id === id)!

export const PLAYER_COLOURS = ['#ffffff', '#111111', '#ff3ea5', '#00b894', '#8d5524', '#7f8c8d']
