import type { Bet } from '../../game/rules'
import type { Used } from '../../game/deal'

export interface QuestionProps {
  bet: Bet
  used: Used
  playerName: string
  onDone: (correct: boolean, note: string, used?: Used) => void
}
