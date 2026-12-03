// Questions from "Oh Math Off - I.md" that have a single numeric answer.
// Answers were worked out from the numbers given in each question.

export interface MathQuestion {
  id: string
  topic: string
  question: string
  answer: number
  unit?: string
}

let n = 0
const q = (topic: string, question: string, answer: number, unit?: string): MathQuestion => ({
  id: `math-${++n}`,
  topic,
  question,
  answer,
  unit,
})

export const MATH_QUESTIONS: MathQuestion[] = [
  q('Music', 'A band plays a 3-song encore. The first song is 4 minutes 15 seconds, the second is 5 minutes 5 seconds, and the third is 3 minutes 40 seconds. How many minutes long was the total encore?', 13, 'minutes'),
  q('Music', 'A standard piano has 88 keys. A standard guitar has 6 strings. What is the product of the number of piano keys and guitar strings?', 528),
  q('Music', "Beethoven's 9th Symphony has 4 movements. If you listen to it twice, how many total movements have you heard?", 8),
  q('Video Games', 'In Mario Kart, you finish a 4-race Grand Prix. You place 1st (15 points), 3rd (10 points), 2nd (12 points), and 1st (15 points). What is your total score?', 52, 'points'),
  q('Video Games', "In Pac-Man, eating all four ghosts with one Power Pellet scores 200, 400, 800 and 1600 points respectively. What's the total score for eating all four in sequence?", 3000, 'points'),
  q('Video Games', 'A Fortnite squad has 4 players. If 5 squads land in the same location, how many players are there in total?', 20, 'players'),
  q('Video Games', 'In the original Super Smash Bros. there were 12 playable characters. If the developers had doubled the roster for Melee, how many characters would Melee have started with?', 24, 'characters'),
  q('Pro Wrestling', 'A standard wrestling ring has 4 sides. A steel cage match adds 4 more sides (walls). How many total sides enclose the wrestlers in a steel cage match?', 8, 'sides'),
  q('Pro Wrestling', 'Ric Flair is famously a 16-time World Champion. John Cena has also won 16 World Championships. How many World Championships do they have combined?', 32),
  q('Pro Wrestling', 'The Four Horsemen had 4 original members. The nWo originally had 3. How many more members did the Horsemen have than the original nWo?', 1),
  q('Board Games', "UNO: You're caught holding a 7, a 9, a Skip, a Reverse and a Wild Draw 4. What's the total point value of your hand? (Number cards = face value, Action cards = 20, Wild/Wild Draw 4 = 50)", 106, 'points'),
  q('Board Games', 'Chess: Your opponent captures your Queen and a Rook. Using standard piece values (Queen = 9, Rook = 5), how many points of material have you lost?', 14, 'points'),
  q('Board Games', 'Snooker: A player pots the Yellow (2), then the Green (3), then the Brown (4). What is the total score from these three balls?', 9, 'points'),
  q('Board Games', 'Monopoly: You own Boardwalk (£400) and Park Lane (£350). How much did it cost to buy these two properties?', 750, '£'),
  q('Board Games', "Scrabble: 'Z' is worth 10 points and 'Q' is worth 10 points. If you use both in one turn, what's their combined base score?", 20, 'points'),
  q('Bonus', 'Snooker break: Red (1), Black (7), Red (1), Pink (6), Red (1), Blue (5). What is the total score for this break?', 21, 'points'),
  q('Bonus', "UNO: Player A goes out. Player B holds a 2, a 5, a Draw 2 and a Skip. Player C holds a 0, a 9, an 8 and a Wild. How many points does Player A score from both hands? (Number cards = face value, Action cards = 20, Wild = 50)", 114, 'points'),
  q('Bonus', 'Darts: A player is on 121. They hit Treble 20, then Single 11. What score do they need with their last dart to win (finishing on a double)?', 50, 'points'),
  q('Quick Fire', 'Keys on a standard piano (88) − Strings on a cello (4) = ?', 84),
  q('Quick Fire', 'Players in a Fortnite squad (4) × Ghostbusters members (4) = ?', 16),
  q('Quick Fire', 'Sides in a wrestling ring (4) + Corners with pads (4) = ?', 8),
  q('Quick Fire', 'Cards in a standard UNO deck (108) − Starting hand size (7) = ?', 101),
  q('Quick Fire', 'Points for the snooker Black (7) − Points for the snooker Yellow (2) = ?', 5),
  q('Quick Fire', 'Value of a chess Queen (9) − Value of a chess Bishop (3) = ?', 6),
  q('Quick Fire', 'Darts Bullseye (50) ÷ Outer Bull (25) = ?', 2),
  q('Quick Fire', 'Year Stone Cold won King of the Ring (1996) − Year The Undertaker debuted in WWE (1990) = ?', 6),
  q('Quick Fire', "Tracks on The Beatles' Abbey Road (17) − Number of Beatles (4) = ?", 13),
  q('Quick Fire', 'Pac-Man ghosts (4) × Lives Mario usually starts with (3) = ?', 12),
  q('Quick Fire', 'Hours in a day (24) − Recommended hours of sleep (8) = ?', 16),
  q('Quick Fire', 'Days in a week (7) × Weeks in a year (52) = ?', 364),
  q('Quick Fire', 'Cinema ticket (£12) + Popcorn (£5) = ?', 17, '£'),
  q('Quick Fire', 'Legs on a spider (8) − Legs on an ant (6) = ?', 2),
  q('Quick Fire', 'Boiling point of water in °C (100) ÷ Dwarfs Snow White met (7) = ? (round to the nearest whole number)', 14),
  q('Music Deep Cuts', 'Pink Floyd released 15 studio albums. Led Zeppelin released 9. What is the difference?', 6, 'albums'),
  q('Music Deep Cuts', "Thriller is estimated to have sold 70 million copies; Back in Black about 50 million. How many million more did Thriller sell?", 20, 'million'),
  q('Music Deep Cuts', 'Length of "Bohemian Rhapsody" in seconds (355) − Pink Floyd studio albums (15) × 10 = ?', 205),
  q('Video Game Gauntlet', "Breath of the Wild has 900 Korok seeds. If you've found 243, how many more do you need?", 657, 'seeds'),
  q('Video Game Gauntlet', 'Elden Ring has 16 mandatory main bosses and 238 bosses in total. How many optional bosses are there?', 222, 'bosses'),
  q('Video Game Gauntlet', 'The Dreamcast launched in North America in 1999; the NES in 1985. How many years apart were those launches?', 14, 'years'),
  q('Video Game Gauntlet', 'Korok seeds in BotW (900) ÷ Main bosses in Elden Ring (16) = ? (round to the nearest whole number)', 56),
  q('Pro Wrestling Throwdown', "Bruno Sammartino's first WWWF title reign lasted 2,803 days. Hulk Hogan's first WWF title reign lasted 1,474 days. How many days longer was Sammartino's?", 1329, 'days'),
  q('Pro Wrestling Throwdown', 'The Legion of Doom weighed a combined 575 lbs. Divide that by the 6 participants in the first Money in the Bank match. (Round to the nearest whole number)', 96, 'lbs'),
  q('Pro Wrestling Throwdown', "Sammartino's first reign lasted 2,803 days and his second 1,237 days. How many days did he hold the title across both?", 4040, 'days'),
  q('Pro Wrestling Throwdown', 'Participants in the first MITB match (6) × Sides on a wrestling ring (4) = ?', 24),
  q('Mixed Bag Mayhem', 'A headliner plays for 90 minutes after two 30-minute opening acts, with a 15-minute break between each act. How many minutes from the start of the first opener to the end of the headliner?', 180, 'minutes'),
  q('Mixed Bag Mayhem', 'Street Fighter tournament: you win 2–1, then 2–0, then 2–1. How many rounds did you play in total?', 8, 'rounds'),
  q('Mixed Bag Mayhem', 'A wrestling show has 8 matches: two title matches of 25 minutes, three tag matches of 15 minutes, and the rest are 10-minute singles matches. What is the total in-ring time?', 125, 'minutes'),
]
