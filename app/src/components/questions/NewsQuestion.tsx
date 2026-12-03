import { useState } from 'react'
import { dealNews } from '../../game/deal'
import { Judge } from '../Judge'
import type { QuestionProps } from './types'

const NEED = {
  safe: 'the Title',
  confident: 'the Title + Year of release (or main actor / director / platform)',
  allin: 'the Title + Year + a Specific Detail (a main character, the console, the author…)',
}

export function NewsQuestion({ bet, used, onDone }: QuestionProps) {
  const [[item, nextUsed]] = useState(() => dealNews(used))
  const [style] = useState<'serious' | 'slang'>(() => (Math.random() < 0.5 ? 'serious' : 'slang'))
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="question">
      <p className="need">Name {NEED[bet]}.</p>
      {style === 'serious' ? (
        <article className="newspaper">
          <p className="newspaper__masthead">The Daily Ascent</p>
          <h3>{item.headline}</h3>
          <p>{item.report}</p>
        </article>
      ) : (
        <article className="newspaper newspaper--slang">
          <p className="newspaper__masthead">Hep Cat Gazette</p>
          <p>{item.slang}</p>
        </article>
      )}
      {!revealed ? (
        <button className="btn" onClick={() => setRevealed(true)}>
          Reveal answer
        </button>
      ) : (
        <>
          <div className="answer">
            <strong>{item.title}</strong> ({item.year})
            <br />
            <small>Details: {item.details}</small>
          </div>
          <Judge onJudge={c => onDone(c, `${item.title}`, nextUsed)} />
        </>
      )}
    </div>
  )
}
