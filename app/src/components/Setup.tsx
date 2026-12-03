import { useState } from 'react'
import { PLAYER_COLOURS } from '../game/categories'

interface Props {
  onStart: (players: { name: string; colour: string }[]) => void
}

export function Setup({ onStart }: Props) {
  const [names, setNames] = useState(['', '', ''])
  const filled = names.map(n => n.trim()).filter(Boolean)
  const canStart = filled.length >= 2

  const start = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canStart) return
    // Starting player is random, as in the rules: rotate the list.
    const players = names
      .map((n, i) => ({ name: n.trim(), colour: PLAYER_COLOURS[i] }))
      .filter(p => p.name)
    const first = Math.floor(Math.random() * players.length)
    onStart([...players.slice(first), ...players.slice(0, first)])
  }

  return (
    <form className="setup card" onSubmit={start}>
      <h2>Who's climbing?</h2>
      <p className="hint">3–6 players or teams, sitting in turn order. Pass the device round, or put it on a TV.</p>
      {names.map((n, i) => (
        <div className="setup__row" key={i}>
          <span className="swatch" style={{ background: PLAYER_COLOURS[i] }} />
          <input
            value={n}
            maxLength={20}
            placeholder={`Player ${i + 1}`}
            onChange={e => setNames(ns => ns.map((x, j) => (j === i ? e.target.value : x)))}
          />
          {names.length > 2 && (
            <button
              type="button"
              className="btn btn--ghost btn--small"
              aria-label={`Remove player ${i + 1}`}
              onClick={() => setNames(ns => ns.filter((_, j) => j !== i))}
            >
              ✕
            </button>
          )}
        </div>
      ))}
      {names.length < 6 && (
        <button type="button" className="btn btn--ghost" onClick={() => setNames(ns => [...ns, ''])}>
          + Add player
        </button>
      )}
      {filled.length === 2 && <p className="hint">The rules say 3+, but two will work for a practice climb.</p>}
      <button className="btn btn--big" type="submit" disabled={!canStart}>
        Start the ascent
      </button>
    </form>
  )
}
