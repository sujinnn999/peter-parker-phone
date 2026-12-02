import React from 'react'
import { WALL24 } from './theme'

/* iPhone 12 Pro · iOS 14 wallpaper — coral-to-orange sky, one pale ribbon,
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
          <linearGradient id="w24-blue" x1="0.1" y1="0.2" x2="0.9" y2="1">
            <stop offset="0%" stopColor={WALL24.blue1} />
            <stop offset="100%" stopColor={WALL24.blue2} />
          </linearGradient>
          <linearGradient id="w24-violet" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={WALL24.violet1} />
            <stop offset="100%" stopColor={WALL24.violet2} />
          </linearGradient>
          <linearGradient id="w24-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={WALL24.ribbon1} />
            <stop offset="100%" stopColor={WALL24.ribbon2} />
          </linearGradient>
          <radialGradient id="w24-magenta" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d94bb0" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#d94bb0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sky */}
        <rect width="404" height="824" fill="url(#w24-sky)" />
        <ellipse cx="86" cy="70" rx="190" ry="150" fill="#ffb057" opacity="0.22" />

        {/* violet swell, bottom right */}
        <path d="M404 824 L404 452 C 366 512 334 588 346 664 C 357 736 384 792 404 824 Z" fill="url(#w24-violet)" />
        <ellipse cx="352" cy="742" rx="150" ry="120" fill="url(#w24-magenta)" />

        {/* blue mass, bottom left, edged by the ribbon */}
        <path d="M0 530 C 88 478 168 512 234 584 C 300 656 342 712 404 742 L404 824 L0 824 Z" fill="url(#w24-blue)" />

        {/* pale ribbon between the two */}
        <path
          d="M-4 528 C 84 476 164 510 230 582 C 296 654 338 710 404 740 L404 664 C 340 634 298 580 232 508 C 166 436 86 402 -4 452 Z"
          fill="url(#w24-ribbon)"
          opacity="0.96"
        />
        <path
          d="M-4 528 C 84 476 164 510 230 582 C 296 654 338 710 404 740 L404 726 C 340 696 298 646 232 574 C 166 502 86 468 -4 520 Z"
          fill="#ffffff"
          opacity="0.22"
        />

        {dim && <rect width="404" height="824" fill="#000000" opacity="0.16" />}
      </svg>
    </div>
  )
}
