import { CATEGORIES, categoryById } from '../game/categories'
import { BETS, chooserIndex, tierOf, ascentRunLength, type Bet } from '../game/rules'
import { MEDLEY_TYPES } from '../data/medley'
import type { Action, GameState } from '../game/state'
import { NewsQuestion } from './questions/NewsQuestion'
import { SpellQuestion } from './questions/SpellQuestion'
import { PicQuestion } from './questions/PicQuestion'
import { LyricsQuestion } from './questions/LyricsQuestion'
import { ListQuestion } from './questions/ListQuestion'
import { MathQuestion } from './questions/MathQuestion'
import { AscentQuestion } from './questions/AscentQuestion'
import { MedleyChallenge } from './questions/MedleyChallenge'
import type { QuestionProps } from './questions/types'

const QUESTION = {
  news: NewsQuestion,
  spell: SpellQuestion,
  pic: PicQuestion,
  lyrics: LyricsQuestion,
  list: ListQuestion,
  math: MathQuestion,
}

/** What each bet means for the chosen challenge. */
const BET_DETAIL: Record<string, Record<Bet, string>> = {
  news: { safe: 'Title only', confident: 'Title + Year', allin: 'Title + Year + Specific Detail' },
  spell: { safe: 'One spelling method', confident: 'Two methods', allin: 'All three methods' },
  pic: { safe: 'Identify 5 of 20', confident: 'Identify 8 of 20', allin: 'Identify 12 of 20' },
  lyrics: { safe: 'Song only', confident: 'Song + Artist', allin: 'Song + Artist + next line' },
  list: { safe: 'Recall 7 items', confident: 'Recall 10 items', allin: 'Recall 15 items' },
  math: { safe: 'Within ±10', confident: 'Within ±5', allin: 'Exact answer' },
  ascent: { safe: 'Three attempts', confident: 'Two attempts', allin: 'One attempt' },
}

interface Props {
  state: GameState
  dispatch: (a: Action) => void
}

export function Turn({ state, dispatch }: Props) {
  const player = state.players[state.current]
  const chooser = state.players[chooserIndex(state.current, state.players.length)]
  const tier = tierOf(player.step)
  const turnKey = `${state.round}-${state.current}`

  if (state.phase === 'choose') {
    if (tier === 'gold')
      return (
        <section className="card turn">
          <h2>
            {player.name} is on the gold top!
          </h2>
          <p>
            Opponents, choose {player.name}'s <strong>Seven Deadly Medley Challenge</strong>. Pick their weakness.
          </p>
          <div className="choice-list">
            {MEDLEY_TYPES.map(t => (
              <button key={t.kind} className="choice" onClick={() => dispatch({ type: 'choose', challenge: { kind: 'medley', medley: t.kind } })}>
                <strong>{t.name}</strong>
                <span>{t.blurb}</span>
              </button>
            ))}
          </div>
        </section>
      )
    return (
      <section className="card turn">
        <h2>
          {chooser.name}, choose a colour for {player.name}
        </h2>
        <p className="hint">The player to the right picks the question type, and their token stays on its ring.</p>
        <div className="category-grid">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              className="category"
              style={{ '--cat': c.colour } as React.CSSProperties}
              onClick={() => dispatch({ type: 'choose', challenge: { kind: 'category', category: c.id, sector: i } })}
            >
              <strong>{c.name}</strong>
              <span>{c.about}</span>
            </button>
          ))}
        </div>
        {tier === 'silver' && (
          <button className="choice choice--silver" onClick={() => dispatch({ type: 'choose', challenge: { kind: 'ascent' } })}>
            <strong>An Actual Trivial Ascent</strong>
            <span>
              {player.name} may instead try {ascentRunLength(player.step)} general knowledge questions in a row. Do it and go
              straight to the gold top.
            </span>
          </button>
        )}
      </section>
    )
  }

  const challenge = state.challenge!
  const title =
    challenge.kind === 'category'
      ? categoryById(challenge.category).name
      : challenge.kind === 'ascent'
        ? 'An Actual Trivial Ascent'
        : 'Seven Deadly Medley Challenge'
  const colour = challenge.kind === 'category' ? categoryById(challenge.category).colour : challenge.kind === 'ascent' ? '#c0c0c0' : '#ffd400'
  const detailKey = challenge.kind === 'category' ? challenge.category : 'ascent'

  if (state.phase === 'bet')
    return (
      <section className="card turn" style={{ '--cat': colour } as React.CSSProperties}>
        <p className="turn__category">{title}</p>
        <h2>{player.name}, place your bet before you see the question</h2>
        <div className="bet-grid">
          {(Object.keys(BETS) as Bet[]).map(b => (
            <button key={b} className={`bet bet--${b}`} onClick={() => dispatch({ type: 'bet', bet: b })}>
              <strong>{BETS[b].label}</strong>
              <span className="bet__detail">{BET_DETAIL[detailKey][b]}</span>
              <span className="bet__move">
                {challenge.kind === 'ascent'
                  ? 'Success: go to gold'
                  : `+${BETS[b].up} if right${BETS[b].down ? `, −${BETS[b].down} if wrong` : ', no penalty'}`}
              </span>
            </button>
          ))}
        </div>
      </section>
    )

  if (state.phase === 'question') {
    const onDone: QuestionProps['onDone'] = (correct, note, used) => dispatch({ type: 'resolve', correct, note, used })
    const common = { bet: state.bet ?? 'safe', used: state.used, playerName: player.name, onDone }
    let body
    if (challenge.kind === 'category') {
      const Q = QUESTION[challenge.category]
      body = <Q key={turnKey} {...common} />
    } else if (challenge.kind === 'ascent') {
      body = <AscentQuestion key={turnKey} {...common} runLength={ascentRunLength(player.step)} />
    } else {
      body = <MedleyChallenge key={turnKey} kind={challenge.medley} onDone={(c, n) => onDone(c, n)} />
    }
    return (
      <section className="card turn" style={{ '--cat': colour } as React.CSSProperties}>
        <p className="turn__category">
          {title}
          {state.bet && ` · ${BETS[state.bet].label}`}
        </p>
        <h2>{challenge.kind === 'medley' ? `${player.name}'s final challenge` : `${player.name}'s question`}</h2>
        {body}
      </section>
    )
  }

  if (state.phase === 'result' && state.last) {
    const { from, to, correct } = state.last
    const moved = to - from
    return (
      <section className="card turn">
        <h2 className={correct ? 'good' : 'bad'}>{correct ? 'Correct!' : 'Wrong!'}</h2>
        <p className="result">
          {state.last.player}{' '}
          {moved > 0 ? `climbs ${moved} step${moved > 1 ? 's' : ''}` : moved < 0 ? `slides back ${-moved}` : 'stays put'}
          {moved !== 0 && ` (step ${from} → ${to})`}.
          {tierOf(to) === 'silver' && tierOf(from) === 'bottom' && ' Welcome to the silver layer!'}
          {tierOf(to) === 'gold' && tierOf(from) !== 'gold' && ' Gold! Next turn: the Seven Deadly Medley Challenge.'}
          {tierOf(from) === 'gold' && ' A new challenge awaits next turn.'}
        </p>
        {state.last.note && <p className="hint">{state.last.note}</p>}
        <button className="btn btn--big" onClick={() => dispatch({ type: 'next' })} autoFocus>
          Next: {state.players[(state.current + 1) % state.players.length].name}
        </button>
      </section>
    )
  }

  return null
}
