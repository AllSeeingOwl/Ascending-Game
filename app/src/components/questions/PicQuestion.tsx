import { useState } from 'react'
import { dealPics } from '../../game/deal'
import { PIC_TARGET } from '../../game/rules'
import { RecallQuestion } from './RecallQuestion'
import type { QuestionProps } from './types'

export function PicQuestion({ bet, onDone }: QuestionProps) {
  const [pics] = useState(dealPics)
  return (
    <RecallQuestion
      intro="You'll see 20 pictures for 30 seconds."
      target={PIC_TARGET[bet]}
      what="pictures"
      total={pics.length}
      show={
        <div className="pic-grid">
          {pics.map(p => (
            <span key={p.emoji} className="pic">
              {p.emoji}
            </span>
          ))}
        </div>
      }
      answers={
        <div className="pic-grid pic-grid--answers">
          {pics.map(p => (
            <span key={p.emoji} className="pic pic--small">
              {p.emoji}
              <small>{p.answer}</small>
            </span>
          ))}
        </div>
      }
      onDone={(c, n) => onDone(c, `${n} of 20 pictures`)}
    />
  )
}
