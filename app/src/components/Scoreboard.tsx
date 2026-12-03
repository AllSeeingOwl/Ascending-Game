import { CATEGORIES } from '../game/categories'
import { tierOf } from '../game/rules'
import type { Player } from '../game/state'

const TIER_LABEL = { bottom: 'Bottom', silver: 'Silver', gold: 'Gold' }

export function Scoreboard({ players, current }: { players: Player[]; current: number }) {
  return (
    <ul className="scoreboard">
      {players.map((p, i) => (
        <li key={i} className={i === current ? 'scoreboard__row scoreboard__row--current' : 'scoreboard__row'}>
          <span className="swatch" style={{ background: p.colour }} />
          <span className="scoreboard__name">{p.name}</span>
          <span className={`tier tier--${tierOf(p.step)}`}>
            {TIER_LABEL[tierOf(p.step)]} · step {p.step}
          </span>
          <span className="scoreboard__stats" title="Right / wrong by category: handy when choosing for them">
            {CATEGORIES.map(c => {
              const s = p.stats[c.id]
              if (!s) return null
              return (
                <span key={c.id} className="stat" style={{ borderColor: c.colour }}>
                  {s.right}/{s.right + s.wrong}
                </span>
              )
            })}
          </span>
        </li>
      ))}
    </ul>
  )
}
