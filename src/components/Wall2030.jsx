import React from 'react'
import { WALL30 } from './theme'

/* Galaxy Z Flip wallpaper — deep black/navy with one quiet blue-violet bloom. */
const petals = (count, offset, rx, ry, cy) =>
  Array.from({ length: count }).map((_, i) => (
    <ellipse
      key={`${offset}-${i}`}
      cx="0"
      cy={cy}
      rx={rx}
      ry={ry}
      fill="url(#w30-petal)"
      transform={`rotate(${offset + (360 / count) * i})`}
      opacity={i % 2 ? 0.82 : 1}
    />
  ))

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
          <radialGradient id="w30-petal" gradientUnits="userSpaceOnUse" cx="0" cy="10" r="150">
            <stop offset="0%" stopColor={WALL30.petalIn} stopOpacity="0.95" />
            <stop offset="34%" stopColor={WALL30.petalMid} stopOpacity="0.80" />
            <stop offset="70%" stopColor={WALL30.petalOut} stopOpacity="0.55" />
            <stop offset="100%" stopColor={WALL30.petalTip} stopOpacity="0.20" />
          </radialGradient>
          <radialGradient id="w30-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={WALL30.glow} stopOpacity="0.30" />
            <stop offset="58%" stopColor={WALL30.glow} stopOpacity="0.10" />
            <stop offset="100%" stopColor={WALL30.glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="w30-veil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02030a" stopOpacity="0" />
            <stop offset="58%" stopColor="#02030a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#010207" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        <ellipse cx="192" cy="292" rx="230" ry="250" fill="url(#w30-glow)" />

        <g transform="translate(192 300)">
          <g style={{ filter: 'blur(3px)' }} opacity="0.5">
            {petals(10, 18, 34, 78, -48)}
          </g>
          <g style={{ filter: 'blur(1.4px)' }} opacity="0.92">
            {petals(8, 0, 26, 62, -40)}
          </g>
          <g style={{ filter: 'blur(2px)' }} opacity="0.5">
            {petals(6, 30, 17, 44, -28)}
          </g>
          <circle r="34" fill="#080c22" opacity="0.6" style={{ filter: 'blur(10px)' }} />
          <circle r="10" fill={WALL30.petalIn} opacity="0.28" style={{ filter: 'blur(7px)' }} />
        </g>

        <rect width="384" height="824" fill="url(#w30-veil)" />
      </svg>
    </div>
  )
}
