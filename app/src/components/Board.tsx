import { useCallback, useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../game/categories'
import { tierOf } from '../game/rules'
import type { Player } from '../game/state'
import {
  BOTTOM_RING,
  DEFAULT_VIEW,
  ELEVATION,
  R_GOLD,
  R_OUTER,
  R_SILVER,
  SILVER_RING,
  frontRanges,
  polar,
  project,
  projection,
  rotationToFace,
  shortestTurn,
  type Projection,
  type View,
} from './boardGeometry'

// "The Cake", drawn as a stacked cake seen from an angle (2.5D):
// a coloured bottom tier (steps 1–4, 6 sectors × 4 rings), a silver tier
// (steps 5–8) and the gold top (step 9). Players can spin it and tilt it
// to see pawns hidden behind the higher tiers.

const GAP_DEG = 3
const VB = { x: -262, y: -218, w: 524, h: 380 }
const ROTATE_STEP = 45
const TILT_STEP = 12

function sectorPath(r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(r2, a1)
  const [x2, y2] = polar(r2, a2)
  const [x3, y3] = polar(r1, a2)
  const [x4, y4] = polar(r1, a1)
  return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`
}

function arcPoints(p: Projection, r: number, h: number, a1: number, a2: number, steps = 24) {
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const [x, y] = polar(r, a1 + ((a2 - a1) * i) / steps)
    const [sx, sy] = project(p, x, y, h)
    pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`)
  }
  return pts
}

/** The visible side of a cylinder slice between two heights (angles already rotated). */
function wallPath(p: Projection, r: number, low: number, high: number, a1 = 90, a2 = 270) {
  const top = arcPoints(p, r, high, a1, a2)
  const bottom = arcPoints(p, r, low, a1, a2).reverse()
  return `M${top.join(' L')} L${bottom.join(' L')} Z`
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
  /** Board angle of the pawn (null on the gold top). */
  boardAngle: number | null
  /** Behind the middle of its tier, so the next tier up can hide it. */
  back: boolean
}

function tokenSpots(players: Player[], p: Projection): TokenSpot[] {
  return players.map((pl, i) => {
    const tier = tierOf(pl.step)
    if (tier === 'gold') {
      const goldIndex = players.filter((q, j) => j < i && q.step >= 9).length
      const goldCount = players.filter(q => q.step >= 9).length
      const [x, y] = project(p, (goldIndex - (goldCount - 1) / 2) * 30, 40, p.top.gold)
      return { index: i, player: pl, x, y, boardAngle: null, back: false }
    }
    // Spread pawns sharing a spot so they don't fully overlap.
    const sameSpot = players.filter(
      (q, j) => j < i && q.step === pl.step && (tier === 'silver' || q.sector === pl.sector),
    ).length
    const boardAngle = tier === 'silver' ? i * 60 + 30 : pl.sector * 60 + 30 + (sameSpot - 0.5) * 9
    const [fx, fy] = polar(stepRadius(pl.step), boardAngle + p.rotation)
    const [x, y] = project(p, fx, fy, p.top[tier])
    return { index: i, player: pl, x, y, boardAngle, back: fy < 0 }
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
      <title>
        {player.name}: step {player.step}
      </title>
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

/** View state with smooth animation towards a target, plus dragging. */
function useBoardView() {
  const [view, setView] = useState<View>(DEFAULT_VIEW)
  const [moving, setMoving] = useState(false)
  const shown = useRef(view)
  const target = useRef(view)
  const frame = useRef<number | null>(null)

  const show = useCallback((v: View) => {
    shown.current = v
    setView(v)
  }, [])

  const stop = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = null
  }, [])

  const animateTo = useCallback(
    (v: View) => {
      const clamped = { ...v, elevation: Math.max(ELEVATION.min, Math.min(ELEVATION.max, v.elevation)) }
      target.current = clamped
      stop()
      setMoving(true)
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      const tick = () => {
        const s = shown.current
        const t = target.current
        const next = reduce
          ? t
          : { rotation: s.rotation + (t.rotation - s.rotation) * 0.18, elevation: s.elevation + (t.elevation - s.elevation) * 0.18 }
        const done = Math.abs(t.rotation - next.rotation) < 0.3 && Math.abs(t.elevation - next.elevation) < 0.3
        show(done ? t : next)
        if (done) {
          frame.current = null
          setMoving(false)
        } else frame.current = requestAnimationFrame(tick)
      }
      frame.current = requestAnimationFrame(tick)
    },
    [show, stop],
  )

  const setNow = useCallback(
    (v: View) => {
      stop()
      const clamped = { ...v, elevation: Math.max(ELEVATION.min, Math.min(ELEVATION.max, v.elevation)) }
      target.current = clamped
      show(clamped)
    },
    [show, stop],
  )

  useEffect(() => stop, [stop])

  return { view, moving, setMoving, animateTo, setNow, target }
}

interface Props {
  players: Player[]
  current: number
}

export function Board({ players, current }: Props) {
  const { view, moving, setMoving, animateTo, setNow, target } = useBoardView()
  const drag = useRef<{ x: number; y: number; view: View; id: number; mouse: boolean } | null>(null)
  const p = projection(view)
  const rot = p.rotation

  const spots = tokenSpots(players, p)
  const tierSpots = (tier: 'bottom' | 'silver') => spots.filter(s => tierOf(s.player.step) === tier && s.back)
  const front = spots.filter(s => !s.back).sort((a, b) => a.y - b.y)
  const tok = (s: TokenSpot) => <Token key={s.index} spot={s} current={s.index === current} />

  // Shrink to fit when tilted so nothing is cut off.
  const top = Math.min(-(R_OUTER * p.tilt + p.top.bottom), -(R_GOLD * p.tilt + p.top.gold)) - 50
  const bottom = 256 * p.tilt + 24
  const scale = Math.min(1, VB.h / (bottom - top))
  const ty = VB.y + VB.h / 2 - (scale * (top + bottom)) / 2

  const nudge = (dRot: number, dElev: number) =>
    animateTo({ rotation: target.current.rotation + dRot, elevation: target.current.elevation + dElev })

  const findable = current >= 0 && spots[current]?.boardAngle != null
  const find = () => {
    const s = spots[current]
    if (s?.boardAngle == null) return
    animateTo({ ...target.current, rotation: rotationToFace(s.boardAngle, target.current.rotation) })
  }

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, view: target.current, id: e.pointerId, mouse: e.pointerType === 'mouse' }
    e.currentTarget.setPointerCapture(e.pointerId)
    setMoving(true)
  }
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    // On touch screens vertical swipes scroll the page, so only mice tilt by dragging.
    setNow({ rotation: d.view.rotation + dx * 0.5, elevation: d.view.elevation + (d.mouse ? dy * 0.3 : 0) })
  }
  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    setMoving(false)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-ROTATE_STEP, 0],
      ArrowRight: [ROTATE_STEP, 0],
      ArrowUp: [0, TILT_STEP],
      ArrowDown: [0, -TILT_STEP],
    }
    const m = moves[e.key]
    if (!m) return
    e.preventDefault()
    nudge(...m)
  }

  return (
    <div className="board-wrap">
      <svg
        className={`board ${moving ? 'board--moving' : ''}`}
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        role="img"
        aria-label="The cake game board. Drag, or use the arrow keys, to spin and tilt it."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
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

        <g transform={`translate(0 ${ty}) scale(${scale})`}>
          {/* Cake stand and its shadow */}
          <ellipse cx={8} cy={18} rx={258} ry={258 * p.tilt} fill="rgba(0,0,0,.18)" />
          <ellipse cx={0} cy={6} rx={256} ry={256 * p.tilt} fill="#fdfbf4" stroke="#1d1a17" strokeWidth={2} />

          {/* Bottom tier: sponge core (shows through the gaps), coloured walls, top */}
          <path d={wallPath(p, R_OUTER - 2, 0, p.top.bottom - 1)} fill="#f3d9a4" />
          <ellipse cx={0} cy={-p.top.bottom + 1} rx={R_OUTER - 2} ry={(R_OUTER - 2) * p.tilt} fill="#f3d9a4" />
          {CATEGORIES.flatMap((c, i) =>
            frontRanges(i * 60 + GAP_DEG / 2 + rot, (i + 1) * 60 - GAP_DEG / 2 + rot).map(([a1, a2]) => (
              <path
                key={`${c.id}-${a1}`}
                d={wallPath(p, R_OUTER, 0, p.top.bottom, a1, a2)}
                fill={shade(c.colour, -0.2)}
                stroke="#1d1a17"
                strokeWidth={1.5}
              />
            )),
          )}
          <path d={wallPath(p, R_OUTER, 0, p.top.bottom)} fill="url(#cyl)" pointerEvents="none" />
          <g transform={`translate(0 ${-p.top.bottom}) scale(1 ${p.tilt}) rotate(${rot})`}>
            {CATEGORIES.map((c, i) => {
              const a1 = i * 60 + GAP_DEG / 2
              const a2 = (i + 1) * 60 - GAP_DEG / 2
              return (
                <g key={c.id}>
                  <path
                    d={sectorPath(R_SILVER, R_OUTER, a1, a2)}
                    fill={c.colour}
                    stroke="#1d1a17"
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                  />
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
          <path d={wallPath(p, R_SILVER, p.top.bottom, p.top.silver)} fill="url(#silver-wall)" stroke="#5c5c5c" strokeWidth={1.5} />
          <g transform={`translate(0 ${-p.top.silver}) scale(1 ${p.tilt})`}>
            <circle r={R_SILVER} fill="url(#silver-top)" stroke="#5c5c5c" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
            {[1, 2, 3].map(k => (
              <circle key={k} r={R_SILVER - SILVER_RING * k} fill="none" stroke="#8a8a8a" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          {tierSpots('silver').map(tok)}

          {/* Gold top */}
          <path d={wallPath(p, R_GOLD, p.top.silver, p.top.gold)} fill="url(#gold-wall)" stroke="#8a6500" strokeWidth={1.5} />
          <g transform={`translate(0 ${-p.top.gold}) scale(1 ${p.tilt}) rotate(${rot})`}>
            <circle r={R_GOLD} fill="url(#gold-top)" stroke="#8a6500" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <text y={-14} textAnchor="middle" className="board__gold-label">
              SDMC
            </text>
          </g>

          {front.map(tok)}
        </g>
      </svg>

      <div className="board-controls" role="group" aria-label="Move the cake">
        <button className="btn btn--ghost btn--icon" onClick={() => nudge(-ROTATE_STEP, 0)} aria-label="Spin left" title="Spin left">
          ⟲
        </button>
        <button className="btn btn--ghost btn--icon" onClick={() => nudge(ROTATE_STEP, 0)} aria-label="Spin right" title="Spin right">
          ⟳
        </button>
        <button
          className="btn btn--ghost btn--icon"
          onClick={() => nudge(0, TILT_STEP)}
          aria-label="Tilt to see from above"
          title="Look from above"
          disabled={view.elevation >= ELEVATION.max - 0.5}
        >
          ▲
        </button>
        <button
          className="btn btn--ghost btn--icon"
          onClick={() => nudge(0, -TILT_STEP)}
          aria-label="Tilt to see from the side"
          title="Look from the side"
          disabled={view.elevation <= ELEVATION.min + 0.5}
        >
          ▼
        </button>
        <button
          className="btn btn--ghost btn--small"
          onClick={() =>
            animateTo({ ...DEFAULT_VIEW, rotation: target.current.rotation + shortestTurn(target.current.rotation, 0) })
          }
        >
          Reset
        </button>
        {findable && (
          <button className="btn btn--ghost btn--small" onClick={find}>
            Find {players[current].name}
          </button>
        )}
      </div>
    </div>
  )
}
