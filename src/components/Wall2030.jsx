import React from 'react'
import { WALL30 } from './theme'

/* Galaxy Z Flip wallpaper — deep black/navy with a quiet blue-violet bloom. */
const PETAL = 'M0 12 C 34 -16 48 -76 18 -130 C -14 -86 -18 -28 0 12 Z'

const petals = (count, offset = 0, grow = 0) =>
  Array.from({ length: count }).map((_, i) => {
    const a = offset + (360 / count) * i
    const s = 0.84 + ((i * 7) % 5) * 0.05 + grow
    return <path key={`${offset}-${i}`} d={PETAL} fill="url(#w30-petal)" transform={`rotate(${a}) scale(${s.toFixed(3)})`} />
  })

export default function Wall2030() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: WALL30.base }}>
      <svg
        viewBox="0 0 384 824"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="w30-petal" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="152">
            <stop offset="0%" stopColor={WALL30.petalIn} stopOpacity="0.92" />
            <stop offset="36%" stopColor={WALL30.petalMid} stopOpacity="0.74" />
            <stop offset="72%" stopColor={WALL30.petalOut} stopOpacity="0.48" />
            <stop offset="100%" stopColor={WALL30.petalTip} stopOpacity="0.16" />
          </radialGradient>
          <radialGradient id="w30-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={WALL30.glow} stopOpacity="0.40" />
            <stop offset="55%" stopColor={WALL30.glow} stopOpacity="0.14" />
            <stop offset="100%" stopColor={WALL30.glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="w30-veil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02030a" stopOpacity="0" />
            <stop offset="58%" stopColor="#02030a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#010207" stopOpacity="0.86" />
          </linearGradient>
        </defs>

        <ellipse cx="198" cy="286" rx="246" ry="272" fill="url(#w30-glow)" />

        <g transform="translate(196 292)" opacity="0.9">
          <g style={{ filter: 'blur(5px)' }} opacity="0.6">
            {petals(7, 12, 0.26)}
          </g>
          <g style={{ filter: 'blur(2.4px)' }}>
            {petals(9, 0)}
          </g>
          <g style={{ filter: 'blur(3.4px)' }} opacity="0.55" transform="rotate(-22) scale(0.62)">
            {petals(6, 30)}
          </g>
          <circle r="30" fill="#080c22" opacity="0.55" style={{ filter: 'blur(9px)' }} />
          <circle r="9" fill={WALL30.petalIn} opacity="0.22" style={{ filter: 'blur(6px)' }} />
        </g>

        <rect width="384" height="824" fill="url(#w30-veil)" />
      </svg>
    </div>
  )
}
