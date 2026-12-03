import { useState } from 'react'
import { dealList, listItems } from '../../game/deal'
import { LIST_TARGET } from '../../game/rules'
import { RecallQuestion } from './RecallQuestion'
import type { QuestionProps } from './types'

export function ListQuestion({ bet, used, onDone }: QuestionProps) {
  const [[list, nextUsed]] = useState(() => dealList(used))
  const [items] = useState(() => listItems(list.items))
  const grid = (
    <ol className="memory-list">
      {items.map(i => (
        <li key={i}>{i}</li>
      ))}
    </ol>
  )
  return (
    <RecallQuestion
      intro={`Clue: ${list.clue}. You'll see ${items.length} of them for 30 seconds.`}
      target={LIST_TARGET[bet]}
      what="items"
      total={items.length}
      show={grid}
      answers={grid}
      onDone={(c, n) => onDone(c, `${n} of ${items.length}: ${list.clue}`, nextUsed)}
    />
  )
}
