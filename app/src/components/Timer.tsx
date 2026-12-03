import { useEffect, useRef, useState } from 'react'

interface Props {
  seconds: number
  onExpire?: () => void
  label?: string
}

/** Counts down once from `seconds`. Remount (change `key`) to restart. */
export function Timer({ seconds, onExpire, label }: Props) {
  const [left, setLeft] = useState(seconds)
  const expire = useRef(onExpire)
  useEffect(() => {
    expire.current = onExpire
  })

  useEffect(() => {
    const end = Date.now() + seconds * 1000
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(remaining)
      if (remaining === 0) {
        clearInterval(id)
        expire.current?.()
      }
    }, 200)
    return () => clearInterval(id)
  }, [seconds])

  const pct = (left / seconds) * 100
  return (
    <div className={`timer ${left <= 5 ? 'timer--low' : ''}`} role="timer" aria-live="off">
      <div className="timer__bar" style={{ width: `${pct}%` }} />
      <span className="timer__text">
        {label ? `${label} · ` : ''}
        {left}s
      </span>
    </div>
  )
}
