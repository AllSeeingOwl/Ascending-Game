// Geometry for the 2.5D cake board. Board angles are in degrees, clockwise,
// with 0 at the far side of the table and 180 facing the viewer.

export const R_OUTER = 240
export const R_SILVER = 150
export const R_GOLD = 70
export const BOTTOM_RING = (R_OUTER - R_SILVER) / 4
export const SILVER_RING = (R_SILVER - R_GOLD) / 4

/** Tier top heights at the default viewing angle. */
const BASE_TOP = { bottom: 40, silver: 70, gold: 98 }

export const ELEVATION = { min: 18, max: 70, default: 34 }

export interface View {
  /** Spin of the cake in degrees. */
  rotation: number
  /** How far above the table we look from, in degrees. */
  elevation: number
}

export const DEFAULT_VIEW: View = { rotation: 0, elevation: ELEVATION.default }

export interface Projection {
  rotation: number
  /** Depth squash: 0 = side on, 1 = straight down. */
  tilt: number
  top: { bottom: number; silver: number; gold: number }
}

export function projection(view: View): Projection {
  const e = (Math.max(ELEVATION.min, Math.min(ELEVATION.max, view.elevation)) * Math.PI) / 180
  const e0 = (ELEVATION.default * Math.PI) / 180
  // Looking from higher up shows less of the sides.
  const hf = Math.cos(e) / Math.cos(e0)
  return {
    rotation: view.rotation,
    tilt: Math.sin(e),
    top: { bottom: BASE_TOP.bottom * hf, silver: BASE_TOP.silver * hf, gold: BASE_TOP.gold * hf },
  }
}

/** Board angle (degrees) and radius → flat x/y on the table, before projection. */
export function polar(r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180
  return [r * Math.cos(rad), r * Math.sin(rad)]
}

/** Flat point at a height → screen point. */
export function project(p: Projection, x: number, y: number, h: number): [number, number] {
  return [x, y * p.tilt - h]
}

/** Parts of an angle range (already rotated) that face the viewer (90°–270°). */
export function frontRanges(a1: number, a2: number): [number, number][] {
  const out: [number, number][] = []
  for (const shift of [-720, -360, 0, 360, 720]) {
    const lo = Math.max(a1 + shift, 90)
    const hi = Math.min(a2 + shift, 270)
    if (lo < hi) out.push([lo, hi])
  }
  return out
}

/** Smallest change to `from` that lands on `to` modulo 360. */
export function shortestTurn(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180
}

/** Rotation that brings a board angle round to face the viewer. */
export function rotationToFace(boardAngle: number, currentRotation: number): number {
  return currentRotation + shortestTurn(currentRotation + boardAngle, 180)
}
