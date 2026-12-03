import { POKEMON_GEN1 } from './pokemon'

// Lists for List Down & Show Up. Each needs at least 15 items (All-In target).
// When a list has more than 20 items, a random 20 are shown.

export interface MemoryList {
  id: string
  clue: string
  items: string[]
}

export const MEMORY_LISTS: MemoryList[] = [
  {
    id: 'pokemon',
    clue: 'Generation I Pokémon',
    items: POKEMON_GEN1,
  },
  {
    // From "On A UK Banknote.pdf".
    id: 'banknotes',
    clue: 'People who have appeared on a Bank of England banknote',
    items: [
      'Sir Isaac Newton',
      'Duke of Wellington',
      'George Stephenson',
      'Elizabeth Fry',
      'Winston Churchill',
      'Florence Nightingale',
      'Charles Dickens',
      'Charles Darwin',
      'Jane Austen',
      'William Shakespeare',
      'Michael Faraday',
      'Sir Edward Elgar',
      'Adam Smith',
      'JMW Turner',
      'Sir Christopher Wren',
      'Sir John Houblon',
      'Matthew Boulton & James Watt',
      'Alan Turing',
    ],
  },
  {
    id: 'elements',
    clue: 'The first 20 chemical elements',
    items: [
      'Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon',
      'Sodium', 'Magnesium', 'Aluminium', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon', 'Potassium', 'Calcium',
    ],
  },
  {
    id: 'eu',
    clue: 'Member states of the European Union',
    items: [
      'Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France',
      'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands',
      'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden',
    ],
  },
  {
    id: 'board-games',
    clue: 'Board and card games',
    items: [
      'Monopoly', 'Scrabble', 'Chess', 'Backgammon', 'Cluedo', 'Risk', 'Uno', 'Catan', 'Ticket to Ride', 'Trivial Pursuit',
      'Connect 4', 'Battleship', 'Snakes and Ladders', 'Ludo', 'Draughts', 'Mouse Trap', 'Operation', 'Guess Who?',
      'Pictionary', 'Jenga', 'Kerplunk', 'Buckaroo', 'Hungry Hippos', 'Pandemic', 'Carcassonne',
    ],
  },
]
