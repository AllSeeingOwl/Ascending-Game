import { useEffect, useReducer, useState } from 'react'
import { Board } from './components/Board'
import { Rules } from './components/Rules'
import { Scoreboard } from './components/Scoreboard'
import { Setup } from './components/Setup'
import { Turn } from './components/Turn'
import { loadState, reducer, saveState } from './game/state'

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)
  const [showRules, setShowRules] = useState(false)

  useEffect(() => saveState(state), [state])

  const newGame = () => {
    if (state.phase === 'setup' || confirm('Abandon this game and start a new one?')) dispatch({ type: 'reset' })
  }

  const winner = state.phase === 'won' ? state.players[state.current] : null

  return (
    <div className="app">
      <header className="header">
        <img src="./logo.png" alt="" className="header__logo" />
        <h1>
          <small>(This is)</small> A Trivial Ascent
        </h1>
        <nav className="header__nav">
          <button className="btn btn--ghost btn--small" onClick={() => setShowRules(true)}>
            Rules
          </button>
          {state.phase !== 'setup' && (
            <button className="btn btn--ghost btn--small" onClick={newGame}>
              New game
            </button>
          )}
        </nav>
      </header>

      {state.phase === 'setup' ? (
        <main className="layout layout--setup">
          <Board players={[]} current={-1} />
          <Setup onStart={players => dispatch({ type: 'start', players })} />
        </main>
      ) : (
        <main className="layout">
          <aside className="side">
            <Board players={state.players} current={state.current} />
            <p className="round">Round {state.round}</p>
            <Scoreboard players={state.players} current={state.current} />
          </aside>
          {winner ? (
            <section className="card turn winner">
              <p className="winner__cake" aria-hidden>
                🎂
              </p>
              <h2>{winner.name} has made A Trivial Ascent!</h2>
              <p>They conquered the Seven Deadly Medley Challenge and claimed the top of the cake.</p>
              <button className="btn btn--big" onClick={() => dispatch({ type: 'reset' })}>
                Play again
              </button>
            </section>
          ) : (
            <Turn state={state} dispatch={dispatch} />
          )}
        </main>
      )}
      {showRules && <Rules onClose={() => setShowRules(false)} />}
    </div>
  )
}
