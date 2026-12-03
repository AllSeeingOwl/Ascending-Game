interface Props {
  onJudge: (correct: boolean) => void
  prompt?: string
}

/** The table decides whether the answer counts. */
export function Judge({ onJudge, prompt = 'Did they get it?' }: Props) {
  return (
    <div className="judge">
      <p className="judge__prompt">{prompt}</p>
      <div className="judge__buttons">
        <button className="btn btn--good" onClick={() => onJudge(true)}>
          ✓ Correct
        </button>
        <button className="btn btn--bad" onClick={() => onJudge(false)}>
          ✗ Wrong
        </button>
      </div>
    </div>
  )
}

interface CountProps {
  target: number
  max: number
  onJudge: (correct: boolean, count: number) => void
  what: string
}

/** For Bid Pic and List Down: the table counts how many they got. */
export function CountJudge({ target, max, onJudge, what }: CountProps) {
  return (
    <div className="judge">
      <p className="judge__prompt">
        How many {what} did they get right? They need <strong>{target}</strong>.
      </p>
      <div className="count-grid">
        {Array.from({ length: max + 1 }, (_, n) => (
          <button
            key={n}
            className={`btn btn--count ${n >= target ? 'btn--count-pass' : ''}`}
            onClick={() => onJudge(n >= target, n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
