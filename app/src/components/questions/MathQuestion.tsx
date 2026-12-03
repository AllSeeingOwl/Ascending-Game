import { useState } from 'react'
import { dealMath } from '../../game/deal'
import { MATH_TOLERANCE, mathCorrect } from '../../game/rules'
import type { QuestionProps } from './types'

export function MathQuestion({ bet, used, onDone }: QuestionProps) {
  const [[q, nextUsed]] = useState(() => dealMath(used))
  const [guess, setGuess] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const tol = MATH_TOLERANCE[bet]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (guess.trim() === '' || Number.isNaN(Number(guess))) return
    setResult(mathCorrect(Number(guess), q.answer, bet))
  }

  return (
    <div className="question">
      <p className="topic">{q.topic}</p>
      <p className="question__text">{q.question}</p>
      <p className="need">{tol === 0 ? 'Exact answer required.' : `Answer within ±${tol}.`} Working on paper is allowed.</p>
      {result === null ? (
        <form className="answer-form" onSubmit={submit}>
          <input
            type="number"
            step="any"
            inputMode="decimal"
            value={guess}
            onChange={e => setGuess(e.target.value)}
            placeholder="Your answer"
            autoFocus
          />
          <button className="btn" type="submit">
            Lock in
          </button>
        </form>
      ) : (
        <>
          <div className={`answer ${result ? 'answer--good' : 'answer--bad'}`}>
            {result ? 'Correct!' : 'Not close enough.'} The answer is <strong>{q.answer}</strong>
            {q.unit ? ` ${q.unit}` : ''}. You said {guess}.
          </div>
          <button className="btn" onClick={() => onDone(result, q.question, nextUsed)}>
            Continue
          </button>
        </>
      )}
    </div>
  )
}
