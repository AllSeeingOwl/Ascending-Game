import { useState } from 'react'
import { dealWord, spellMethods } from '../../game/deal'
import { SPELL_METHOD_COUNT, SPELL_METHODS, transformWord } from '../../game/rules'
import { Judge } from '../Judge'
import type { QuestionProps } from './types'

export function SpellQuestion({ bet, used, onDone }: QuestionProps) {
  const [[word, nextUsed]] = useState(() => dealWord(used))
  const [methods] = useState(() => spellMethods(SPELL_METHOD_COUNT[bet]))
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="question">
      <p className="need">Out loud, no paper. Your word is:</p>
      <p className="big-word">{word.toUpperCase()}</p>
      <ol className="methods">
        {methods.map(m => (
          <li key={m}>{SPELL_METHODS[m]}</li>
        ))}
      </ol>
      {!revealed ? (
        <button className="btn" onClick={() => setRevealed(true)}>
          Reveal answer
        </button>
      ) : (
        <>
          <ul className="answer answer--list">
            {methods.map(m => (
              <li key={m}>
                {SPELL_METHODS[m]}: <strong className="mono">{transformWord(word, m).toUpperCase()}</strong>
              </li>
            ))}
          </ul>
          <Judge prompt="Every spelling has to be right. Did they get them all?" onJudge={c => onDone(c, word, nextUsed)} />
        </>
      )}
    </div>
  )
}
