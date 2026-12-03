# (This is) A Trivial Ascent: web app

A digital version of the board game. Pass-and-play on one device (or a TV): players take turns
climbing the cake, the player to the right picks the question type, and everyone bets before seeing the question.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # rules + game-flow tests
npm run build    # static site in dist/ (works from any sub-path)
```

## Where the content comes from

| In the game | Source |
| --- | --- |
| Silver tier general knowledge | `../Low Tier Wit & Wag-*.csv`: any row with a numeric answer is used automatically (`scripts/build-content.mjs`) |
| Really (Fake) News | `src/data/fakeNews.ts`, transcribed from `Really (Fake) News - Batch I.md` |
| Oh, Math Off! | `src/data/mathQuestions.ts`, from `Oh Math Off - I.md`, with answers worked out |
| List Down & Show Up | `src/data/lists.ts`: Gen I Pokémon, UK banknote people, elements, EU states, board games |
| What The Spell! | `src/data/spellWords.ts`: transformations are computed by the app |
| Bid Pic | `src/data/bidPics.ts`: **placeholder emoji** until real picture sets are added |
| Lead On Lyrics | No lyric bank. The setter supplies a lyric out loud |
| Seven Deadly Medley Challenge | `src/data/medley.ts`: ordering puzzles, Category Cascade, Thematic Seven, or opponents' own |

Fill in more answers in the CSVs and they show up next build.
