import { CATEGORIES } from '../game/categories'
import type { Player } from '../game/state'

// SVG version of "The Cake": 6 coloured sectors with 4 rings (steps 1–4),
// a silver layer with 4 rings (steps 5–8) and the gold top (step 9).

const R_OUTER = 240
const R_SILVER = 150
const R_GOLD = 70
const BOTTOM_RING = (R_OUTER - R_SILVER) / 4
const SILVER_RING = (R_SILVER - R_GOLD) / 4
const GAP_DEG = 3

function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return [r * Math.cos(rad), r * Math.sin(rad)]
}

function sectorPath(r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(r2, a1)
  const [x2, y2] = polar(r2, a2)
  const [x3, y3] = polar(r1, a2)
  const [x4, y4] = polar(r1, a1)
  return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`
}

/** Radius at the middle of a step's ring. */
function stepRadius(step: number) {
  if (step >= 9) return 0
  if (step >= 5) return R_SILVER - SILVER_RING * (step - 5) - SILVER_RING / 2
  return R_OUTER - BOTTOM_RING * (step - 1) - BOTTOM_RING / 2
}

interface Props {
  players: Player[]
  current: number
}

export function Board({ players, current }: Props) {
  return (
    <svg className="board" viewBox="-250 -250 500 500" role="img" aria-label="The cake game board">
      {CATEGORIES.map((c, i) => {
        const a1 = i * 60 + GAP_DEG / 2
        const a2 = (i + 1) * 60 - GAP_DEG / 2
        return (
          <g key={c.id}>
            <path d={sectorPath(R_SILVER + 4, R_OUTER, a1, a2)} fill={c.colour} stroke="#333" strokeWidth={1} />
            {[1, 2, 3].map(k => (
              <path
                key={k}
                d={sectorPath(R_OUTER - BOTTOM_RING * k, R_OUTER - BOTTOM_RING * k, a1, a2)}
                fill="none"
                stroke="rgba(0,0,0,.35)"
              />
            ))}
          </g>
        )
      })}
      <circle r={R_SILVER} fill="#c0c0c0" stroke="#777" />
      {[1, 2, 3].map(k => (
        <circle key={k} r={R_SILVER - SILVER_RING * k} fill="none" stroke="#888" />
      ))}
      <circle r={R_GOLD} fill="#ffd400" stroke="#b8860b" strokeWidth={2} />
      <text y={-22} textAnchor="middle" className="board__gold-label">
        SDMC
      </text>
      {players.map((p, i) => {
        // Spread tokens sharing a spot so they don't fully overlap.
        const sameSpot = players.filter((q, j) => j < i && q.step === p.step && (p.step >= 5 || q.sector === p.sector)).length
        const angle = p.step >= 5 ? i * 60 + 30 : p.sector * 60 + 30 + (sameSpot - 0.5) * 9
        const r = stepRadius(p.step)
        const goldIndex = players.filter((q, j) => j < i && q.step >= 9).length
        const goldCount = players.filter(q => q.step >= 9).length
        const [x, y] = p.step >= 9 ? [(goldIndex - (goldCount - 1) / 2) * 30, 18] : polar(r, angle)
        return (
          <g key={i} transform={`translate(${x},${y})`} className={i === current ? 'token token--current' : 'token'}>
            <circle r={13} fill={p.colour} stroke={i === current ? '#ff0' : '#000'} strokeWidth={i === current ? 4 : 2} />
            <text y={5} textAnchor="middle" fill={contrast(p.colour)} fontSize={14} fontWeight={700}>
              {p.name.slice(0, 1).toUpperCase()}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function contrast(hex: string) {
  const v = parseInt(hex.slice(1), 16)
  const lum = 0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)
  return lum > 140 ? '#000' : '#fff'
}
