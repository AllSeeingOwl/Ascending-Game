import { CATEGORIES } from '../game/categories'
import { tierOf } from '../game/rules'
import type { Player } from '../game/state'

// "The Cake", drawn as a stacked cake seen from an angle (2.5D):
// a coloured bottom tier (steps 1–4, 6 sectors × 4 rings), a silver tier
// (steps 5–8) and the gold top (step 9). Flat board coordinates are projected
// by squashing depth (TILT) and lifting each tier by its height.

const R_OUTER = 240
const R_SILVER = 150
const R_GOLD = 70
const BOTTOM_RING = (R_OUTER - R_SILVER) / 4
const SILVER_RING = (R_SILVER - R_GOLD) / 4
const GAP_DEG = 3
const TILT = 0.56

/** Height of each tier's top surface. */
const TOP = { bottom: 40, silver: 70, gold: 98 }

/** Board angle in degrees (0 = far side, clockwise) to flat x/y. */
function polar(r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180
  return [r * Math.cos(rad), r * Math.sin(rad)]
}

/** Flat point at a height → screen point. */
function project(x: number, y: number, h: number): [number, number] {
  return [x, y * TILT - h]
}

function sectorPath(r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(r2, a1)
  const [x2, y2] = polar(r2, a2)
  const [x3, y3] = polar(r1, a2)
  const [x4, y4] = polar(r1, a1)
  return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`
}

function arcPath(r: number, h: number, a1: number, a2: number, steps = 24) {
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const [x, y] = polar(r, a1 + ((a2 - a1) * i) / steps)
    const [sx, sy] = project(x, y, h)
    pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`)
  }
  return pts
}

/** The visible (front) side of a cylinder slice between two heights. */
function wallPath(r: number, low: number, high: number, a1 = 90, a2 = 270) {
  const top = arcPath(r, high, a1, a2)
  const bottom = arcPath(r, low, a1, a2).reverse()
  return `M${top.join(' L')} L${bottom.join(' L')} Z`
}

/** Front-facing part of a sector's angle range, if any. */
function frontRange(a1: number, a2: number): [number, number] | null {
  const lo = Math.max(a1, 90)
  const hi = Math.min(a2, 270)
  return lo < hi ? [lo, hi] : null
}

/** Radius at the middle of a step's ring. */
function stepRadius(step: number) {
  if (step >= 5) return R_SILVER - SILVER_RING * (step - 5) - SILVER_RING / 2
  return R_OUTER - BOTTOM_RING * (step - 1) - BOTTOM_RING / 2
}

function shade(hex: string, amount: number) {
  const v = parseInt(hex.slice(1), 16)
  const ch = (c: number) => Math.round(Math.max(0, Math.min(255, c * (1 + amount))))
  return `rgb(${ch(v >> 16)},${ch((v >> 8) & 255)},${ch(v & 255)})`
}

function contrast(hex: string) {
  const v = parseInt(hex.slice(1), 16)
  const lum = 0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)
  return lum > 140 ? '#000' : '#fff'
}

interface TokenSpot {
  index: number
  player: Player
  x: number
  y: number
  /** Behind the middle of its tier, so the next tier up can hide it. */
  back: boolean
}

function tokenSpots(players: Player[]): TokenSpot[] {
  return players.map((p, i) => {
    const tier = tierOf(p.step)
    if (tier === 'gold') {
      const goldIndex = players.filter((q, j) => j < i && q.step >= 9).length
      const goldCount = players.filter(q => q.step >= 9).length
      const [x, y] = project((goldIndex - (goldCount - 1) / 2) * 30, 40, TOP.gold)
      return { index: i, player: p, x, y, back: false }
    }
    // Spread tokens sharing a spot so they don't fully overlap.
    const sameSpot = players.filter(
      (q, j) => j < i && q.step === p.step && (tier === 'silver' || q.sector === p.sector),
    ).length
    const angle = tier === 'silver' ? i * 60 + 30 : p.sector * 60 + 30 + (sameSpot - 0.5) * 9
    const [fx, fy] = polar(stepRadius(p.step), angle)
    const [x, y] = project(fx, fy, TOP[tier])
    return { index: i, player: p, x, y, back: fy < 0 }
  })
}

function Token({ spot, current }: { spot: TokenSpot; current: boolean }) {
  const { player } = spot
  const outline = current ? '#ffe600' : '#1d1a17'
  return (
    <g
      className={current ? 'token token--current' : 'token'}
      style={{ transform: `translate(${spot.x}px, ${spot.y}px) scale(1.3)` }}
    >
      <ellipse rx={12} ry={5} fill="rgba(0,0,0,.35)" />
      <g className="token__body">
        <path
          d="M-10,0 C-10,-6 -5,-10 -4,-16 L4,-16 C5,-10 10,-6 10,0 Z"
          fill={player.colour}
          stroke={outline}
          strokeWidth={current ? 3 : 1.5}
        />
        <circle cy={-24} r={10} fill={player.colour} stroke={outline} strokeWidth={current ? 3 : 1.5} />
        <text y={-19.5} textAnchor="middle" fill={contrast(player.colour)} fontSize={12} fontWeight={800}>
          {player.name.slice(0, 1).toUpperCase()}
        </text>
      </g>
    </g>
  )
}

interface Props {
  players: Player[]
  current: number
}

export function Board({ players, current }: Props) {
  const spots = tokenSpots(players)
  const tierSpots = (tier: 'bottom' | 'silver') =>
    spots.filter(s => tierOf(s.player.step) === tier && s.back)
  const front = spots.filter(s => !s.back).sort((a, b) => a.y - b.y)
  const tok = (s: TokenSpot) => <Token key={s.index} spot={s} current={s.index === current} />

  return (
    <svg className="board" viewBox="-262 -218 524 380" role="img" aria-label="The cake game board">
      <defs>
        {/* Darker at the sides, lighter in the middle: makes walls look round. */}
        <linearGradient id="cyl" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0.45} />
          <stop offset="0.35" stopColor="#000" stopOpacity={0} />
          <stop offset="0.55" stopColor="#fff" stopOpacity={0.18} />
          <stop offset="1" stopColor="#000" stopOpacity={0.5} />
        </linearGradient>
        <linearGradient id="silver-wall" x1="0" x2="1">
          <stop offset="0" stopColor="#8a8a8a" />
          <stop offset="0.45" stopColor="#e6e6e6" />
          <stop offset="1" stopColor="#7a7a7a" />
        </linearGradient>
        <radialGradient id="silver-top" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#ececec" />
          <stop offset="1" stopColor="#b4b4b4" />
        </radialGradient>
        <linearGradient id="gold-wall" x1="0" x2="1">
          <stop offset="0" stopColor="#b8860b" />
          <stop offset="0.45" stopColor="#ffe766" />
          <stop offset="1" stopColor="#a07400" />
        </linearGradient>
        <radialGradient id="gold-top" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#fff2a0" />
          <stop offset="1" stopColor="#ffcc00" />
        </radialGradient>
      </defs>

      {/* Cake stand and its shadow */}
      <ellipse cx={8} cy={18} rx={258} ry={258 * TILT} fill="rgba(0,0,0,.18)" />
      <ellipse cx={0} cy={6} rx={256} ry={256 * TILT} fill="#fdfbf4" stroke="#1d1a17" strokeWidth={2} />

      {/* Bottom tier: sponge core (shows through the gaps), coloured walls, top */}
      <path d={wallPath(R_OUTER - 2, 0, TOP.bottom - 1)} fill="#f3d9a4" />
      <ellipse cx={0} cy={-TOP.bottom + 1} rx={R_OUTER - 2} ry={(R_OUTER - 2) * TILT} fill="#f3d9a4" />
      {CATEGORIES.map((c, i) => {
        const range = frontRange(i * 60 + GAP_DEG / 2, (i + 1) * 60 - GAP_DEG / 2)
        return (
          range && (
            <path key={c.id} d={wallPath(R_OUTER, 0, TOP.bottom, ...range)} fill={shade(c.colour, -0.2)} stroke="#1d1a17" strokeWidth={1.5} />
          )
        )
      })}
      <path d={wallPath(R_OUTER, 0, TOP.bottom)} fill="url(#cyl)" pointerEvents="none" />
      <g transform={`translate(0 ${-TOP.bottom}) scale(1 ${TILT})`}>
        {CATEGORIES.map((c, i) => {
          const a1 = i * 60 + GAP_DEG / 2
          const a2 = (i + 1) * 60 - GAP_DEG / 2
          return (
            <g key={c.id}>
              <path d={sectorPath(R_SILVER, R_OUTER, a1, a2)} fill={c.colour} stroke="#1d1a17" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
              {[1, 2, 3].map(k => (
                <path
                  key={k}
                  d={sectorPath(R_OUTER - BOTTOM_RING * k, R_OUTER - BOTTOM_RING * k, a1, a2)}
                  fill="none"
                  stroke="rgba(0,0,0,.3)"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          )
        })}
      </g>
      {tierSpots('bottom').map(tok)}

      {/* Silver tier */}
      <path d={wallPath(R_SILVER, TOP.bottom, TOP.silver)} fill="url(#silver-wall)" stroke="#5c5c5c" strokeWidth={1.5} />
      <g transform={`translate(0 ${-TOP.silver}) scale(1 ${TILT})`}>
        <circle r={R_SILVER} fill="url(#silver-top)" stroke="#5c5c5c" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        {[1, 2, 3].map(k => (
          <circle key={k} r={R_SILVER - SILVER_RING * k} fill="none" stroke="#8a8a8a" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      {tierSpots('silver').map(tok)}

      {/* Gold top */}
      <path d={wallPath(R_GOLD, TOP.silver, TOP.gold)} fill="url(#gold-wall)" stroke="#8a6500" strokeWidth={1.5} />
      <g transform={`translate(0 ${-TOP.gold}) scale(1 ${TILT})`}>
        <circle r={R_GOLD} fill="url(#gold-top)" stroke="#8a6500" strokeWidth={2} vectorEffect="non-scaling-stroke" />
        <text y={-14} textAnchor="middle" className="board__gold-label">
          SDMC
        </text>
      </g>

      {front.map(tok)}
    </svg>
  )
}
