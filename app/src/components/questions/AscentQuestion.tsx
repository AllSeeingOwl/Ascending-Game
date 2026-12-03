import { useState } from 'react'
import { dealGk, type NumericQuestion, type Used } from '../../game/deal'
import { ASCENT_ATTEMPTS, ascentCorrect } from '../../game/rules'
import type { QuestionProps } from './types'

interface Props extends QuestionProps {
  runLength: number
}

/** An Actual Trivial Ascent: get `runLength` right in a row, with a few attempts. */
export function AscentQuestion({ bet, used, runLength, onDone }: Props) {
  const attempts = ASCENT_ATTEMPTS[bet]
  const [state, setState] = useState(() => {
    const [q, u] = dealGk(used)
    return { q, used: u, attempt: 1, streak: 0 }
  })
  const [guess, setGuess] = useState('')
  const [feedback, setFeedback] = useState<null | { ok: boolean; q: NumericQuestion; guess: string }>(null)

  const nextQuestion = (u: Used) => dealGk(u)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (guess.trim() === '' || Number.isNaN(Number(guess))) return
    setFeedback({ ok: ascentCorrect(Number(guess), state.q.answer), q: state.q, guess })
  }

  const proceed = () => {
    if (!feedback) return
    const streak = feedback.ok ? state.streak + 1 : 0
    if (feedback.ok && streak >= runLength) return onDone(true, `${runLength} in a row`, state.used)
    if (!feedback.ok && state.attempt >= attempts) return onDone(false, `Run broken after ${state.streak}`, state.used)
    const [q, u] = nextQuestion(state.used)
    setState({ q, used: u, attempt: feedback.ok ? state.attempt : state.attempt + 1, streak })
    setGuess('')
    setFeedback(null)
  }

  return (
    <div className="question">
      <div className="ascent-progress">
        <span>
          Attempt {state.attempt} of {attempts}
        </span>
        <span className="streak">
          {Array.from({ length: runLength }, (_, i) => (
            <span key={i} className={i < state.streak ? 'pip pip--on' : 'pip'} />
          ))}
        </span>
        <span>
          {state.streak} / {runLength} in a row
        </span>
      </div>
      <p className="topic">{state.q.clue}</p>
      <p className="question__text">{state.q.question}</p>
      <p className="need">Within 10% of the real number counts.</p>
      {!feedback ? (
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
          <div className={`answer ${feedback.ok ? 'answer--good' : 'answer--bad'}`}>
            {feedback.ok ? 'Yes!' : 'No.'} The answer is <strong>{feedback.q.answer}</strong>. You said {feedback.guess}.
          </div>
          <button className="btn" onClick={proceed}>
            Continue
          </button>
        </>
      )}
    </div>
  )
}
