import React from 'react'
import { WALL24 } from './theme'

/* iPhone 12 Pro · iOS 14 wallpaper — coral-to-orange sky, a pale crescent,
   deep blue below it and a violet swell in the bottom right corner. */
export default function Wall2024({ dim = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: WALL24.base }}>
      <svg viewBox="0 0 404 824" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="w24-sky" x1="0.05" y1="0" x2="0.95" y2="0.72">
            <stop offset="0%" stopColor={WALL24.sky1} />
            <stop offset="34%" stopColor={WALL24.sky2} />
            <stop offset="68%" stopColor={WALL24.sky3} />
            <stop offset="100%" stopColor={WALL24.sky4} />
          </linearGradient>
          <linearGradient id="w24-blue" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={WALL24.blue1} />
            <stop offset="100%" stopColor={WALL24.blue2} />
          </linearGradient>
          <linearGradient id="w24-violet" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={WALL24.violet1} />
            <stop offset="100%" stopColor={WALL24.violet2} />
          </linearGradient>
          <linearGradient id="w24-ribbon" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={WALL24.ribbon1} />
            <stop offset="100%" stopColor={WALL24.ribbon2} />
          </linearGradient>
          <radialGradient id="w24-magenta" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d94bb0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d94bb0" stopOpacity="0" />
          </radialGradient>
          <clipPath id="w24-screen">
            <rect width="404" height="824" />
          </clipPath>
        </defs>

        <g clipPath="url(#w24-screen)">
          {/* sky */}
          <rect width="404" height="824" fill="url(#w24-sky)" />
          <ellipse cx="70" cy="56" rx="200" ry="150" fill="#ffb057" opacity="0.20" />

          {/* pale crescent hugging the blue edge */}
          <ellipse
            cx="150"
            cy="900"
            rx="486"
            ry="382"
            fill="none"
            stroke="url(#w24-ribbon)"
            strokeWidth="62"
          />

          {/* blue field */}
          <ellipse cx="150" cy="900" rx="430" ry="330" fill="url(#w24-blue)" />

          {/* violet swell, bottom right */}
          <ellipse cx="330" cy="944" rx="290" ry="352" fill="url(#w24-violet)" />
          <ellipse cx="300" cy="820" rx="150" ry="120" fill="url(#w24-magenta)" />
        </g>

        {dim && <rect width="404" height="824" fill="#000000" opacity="0.14" />}
      </svg>
    </div>
  )
}
