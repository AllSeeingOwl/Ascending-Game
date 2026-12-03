import { useState } from 'react'
import { Timer } from '../Timer'
import { CountJudge } from '../Judge'

interface Props {
  intro: string
  target: number
  what: string
  /** Rendered while the clock runs. */
  show: React.ReactNode
  /** Rendered after recall, for checking answers. */
  answers: React.ReactNode
  total: number
  onDone: (correct: boolean, count: number) => void
}

/** Shared flow for Bid Pic and List Down: get ready → 30 seconds → recall → count. */
export function RecallQuestion({ intro, target, what, show, answers, total, onDone }: Props) {
  const [stage, setStage] = useState<'ready' | 'viewing' | 'recall' | 'check'>('ready')

  return (
    <div className="question">
      <p className="need">
        {intro} You must recall <strong>{target}</strong>.
      </p>
      {stage === 'ready' && (
        <button className="btn btn--big" onClick={() => setStage('viewing')}>
          Start the 30 seconds
        </button>
      )}
      {stage === 'viewing' && (
        <>
          <Timer seconds={30} onExpire={() => setStage('recall')} />
          {show}
          <button className="btn btn--ghost" onClick={() => setStage('recall')}>
            Done looking
          </button>
        </>
      )}
      {stage === 'recall' && (
        <>
          <div className="callout">
            <p>Time's up! Say as many {what} as you can remember. Someone keep count.</p>
          </div>
          <button className="btn" onClick={() => setStage('check')}>
            Show the answers
          </button>
        </>
      )}
      {stage === 'check' && (
        <>
          {answers}
          <CountJudge target={target} max={total} what={what} onJudge={onDone} />
        </>
      )}
    </div>
  )
}
