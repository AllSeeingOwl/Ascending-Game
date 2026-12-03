import { Judge } from '../Judge'
import type { QuestionProps } from './types'

const NEED = {
  safe: 'the song',
  confident: 'the song and the artist(s)',
  allin: 'the song, the artist(s), and sing (if you can) the next line',
}

/** No lyric bank yet: the player choosing reads or plays a lyric of their own. */
export function LyricsQuestion({ bet, playerName, onDone }: QuestionProps) {
  return (
    <div className="question">
      <p className="need">
        {playerName} must name {NEED[bet]}.
      </p>
      <div className="callout">
        <p>
          <strong>Setter:</strong> read out or play a lyric of your choosing. (The app doesn't ship song lyrics, so
          pick one from your own head or playlist.)
        </p>
      </div>
      <Judge onJudge={c => onDone(c, 'Lead On Lyrics')} />
    </div>
  )
}
