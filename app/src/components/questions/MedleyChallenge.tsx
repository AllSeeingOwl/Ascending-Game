import { useState } from 'react'
import { dealCascade, dealOrderPuzzle, dealTheme, shuffle } from '../../game/deal'
import { MEDLEY_ATTEMPTS, MEDLEY_SECONDS } from '../../game/rules'
import { MEDLEY_TYPES, type MedleyKind } from '../../data/medley'
import { Timer } from '../Timer'
import { Judge } from '../Judge'

interface Props {
  kind: MedleyKind
  onDone: (correct: boolean, note: string) => void
}

export function MedleyChallenge({ kind, onDone }: Props) {
  const type = MEDLEY_TYPES.find(t => t.kind === kind)!
  return (
    <div className="question">
      <h3 className="medley-title">{type.name}</h3>
      <p className="need">
        {MEDLEY_SECONDS} seconds, {MEDLEY_ATTEMPTS} attempts, must be perfect.
      </p>
      {kind === 'order' ? <OrderChallenge onDone={onDone} /> : <SpokenChallenge kind={kind} onDone={onDone} />}
    </div>
  )
}

function OrderChallenge({ onDone }: { onDone: Props['onDone'] }) {
  const [puzzle] = useState(dealOrderPuzzle)
  const [shown] = useState(() => shuffle(puzzle.items))
  const [attempt, setAttempt] = useState(1)
  const [picked, setPicked] = useState<string[]>([])
  const [stage, setStage] = useState<'ready' | 'playing' | 'wrong' | 'done'>('ready')
  const [passed, setPassed] = useState(false)

  const check = (order: string[]) => {
    const ok = order.length === 7 && order.every((item, i) => item === puzzle.items[i])
    if (ok) {
      setPassed(true)
      setStage('done')
    } else if (attempt >= MEDLEY_ATTEMPTS) {
      setPassed(false)
      setStage('done')
    } else setStage('wrong')
  }

  if (stage === 'ready')
    return (
      <>
        <p className="question__text">{puzzle.prompt}</p>
        <button className="btn btn--big" onClick={() => setStage('playing')}>
          Start attempt {attempt}
        </button>
      </>
    )

  if (stage === 'wrong')
    return (
      <>
        <div className="answer answer--bad">Not quite. That was attempt {attempt}.</div>
        <button
          className="btn"
          onClick={() => {
            setAttempt(a => a + 1)
            setPicked([])
            setStage('playing')
          }}
        >
          Start attempt {attempt + 1}
        </button>
      </>
    )

  if (stage === 'done')
    return (
      <>
        <div className={`answer ${passed ? 'answer--good' : 'answer--bad'}`}>
          {passed ? 'Perfect!' : 'Out of attempts.'} The correct order:
          <ol>
            {puzzle.items.map((item, i) => (
              <li key={item}>
                {item} <small>({puzzle.labels[i]})</small>
              </li>
            ))}
          </ol>
        </div>
        <button className="btn" onClick={() => onDone(passed, puzzle.prompt)}>
          Continue
        </button>
      </>
    )

  return (
    <>
      <Timer key={attempt} seconds={MEDLEY_SECONDS} label={`Attempt ${attempt}`} onExpire={() => check([])} />
      <p className="question__text">{puzzle.prompt}</p>
      <p className="hint">Tap the items in order. Tap a placed item to take it back.</p>
      <ol className="order-picked">
        {picked.map(item => (
          <li key={item}>
            <button className="chip chip--picked" onClick={() => setPicked(p => p.filter(x => x !== item))}>
              {item}
            </button>
          </li>
        ))}
      </ol>
      <div className="order-pool">
        {shown
          .filter(item => !picked.includes(item))
          .map(item => (
            <button key={item} className="chip" onClick={() => setPicked(p => [...p, item])}>
              {item}
            </button>
          ))}
      </div>
      <button className="btn" disabled={picked.length !== 7} onClick={() => check(picked)}>
        Lock in order
      </button>
    </>
  )
}

function SpokenChallenge({ kind, onDone }: { kind: MedleyKind; onDone: Props['onDone'] }) {
  const [prompt] = useState(() =>
    kind === 'cascade'
      ? `Category: ${dealCascade()}. Name 7, each starting with the last letter of the one before.`
      : kind === 'thematic'
        ? `Theme: ${dealTheme()}. Name 7 unique things.`
        : 'Opponents: set the challenge now, out loud.',
  )
  const [attempt, setAttempt] = useState(1)
  const [stage, setStage] = useState<'ready' | 'playing' | 'judge'>('ready')

  const judge = (ok: boolean) => {
    if (ok) return onDone(true, prompt)
    if (attempt >= MEDLEY_ATTEMPTS) return onDone(false, prompt)
    setAttempt(a => a + 1)
    setStage('ready')
  }

  return (
    <>
      <p className="question__text">{prompt}</p>
      {stage === 'ready' && (
        <button className="btn btn--big" onClick={() => setStage('playing')}>
          Start attempt {attempt} of {MEDLEY_ATTEMPTS}
        </button>
      )}
      {stage === 'playing' && (
        <>
          <Timer key={attempt} seconds={MEDLEY_SECONDS} label={`Attempt ${attempt}`} onExpire={() => setStage('judge')} />
          <button className="btn btn--ghost" onClick={() => setStage('judge')}>
            Finished early
          </button>
        </>
      )}
      {stage === 'judge' && <Judge prompt="Was it perfect?" onJudge={judge} />}
    </>
  )
}
