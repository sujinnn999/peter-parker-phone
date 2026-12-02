import React from 'react'
import { useLang } from './Lang'

/**
 * Classic iOS 3/4-era skeuomorphic app icons for the 2016 iPhone 3GS.
 * Each is drawn at 100x100 and scaled by the parent button, which also clips
 * the corners. The references: glossy green Phone/Messages, sunflower Photos,
 * leather Notes, red-header Calendar, retro TV YouTube, quadrant Calculator,
 * 280-shield Maps, compass Safari and the orange iPod.
 */

const gloss = (id) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
    <stop offset="52%" stopColor="#ffffff" stopOpacity="0.22" />
    <stop offset="53%" stopColor="#ffffff" stopOpacity="0.05" />
    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
  </linearGradient>
)

function Frame({ children, id }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      {children}
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      <rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
    </svg>
  )
}

function IconMessages() {
  return (
    <Frame id="g-msg">
      <defs>
        <linearGradient id="bg-msg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ce07a" />
          <stop offset="48%" stopColor="#4ec24a" />
          <stop offset="100%" stopColor="#178a2b" />
        </linearGradient>
        {gloss('g-msg')}
      </defs>
      <rect width="100" height="100" fill="url(#bg-msg)" />
      <path
        d="M50 25c-18.5 0-32 10.9-32 24.6 0 8.2 4.9 15.5 12.6 20.1l-2.3 9.6 11.2-5.2c3.3 1 6.8 1.5 10.5 1.5 18.5 0 32-10.9 32-24.6S68.5 25 50 25Z"
        fill="#ffffff"
      />
      <path d="M50 25c-18.5 0-32 10.9-32 24.6v.6C21 37.4 34 28 50 28s29 9.4 32 22.2v-.6C82 35.9 68.5 25 50 25Z" fill="#e7f6e2" opacity="0.9" />
    </Frame>
  )
}

function IconPhone() {
  return (
    <Frame id="g-ph">
      <defs>
        <linearGradient id="bg-ph" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ae86f" />
          <stop offset="45%" stopColor="#4ec24a" />
          <stop offset="100%" stopColor="#128a25" />
        </linearGradient>
        {gloss('g-ph')}
      </defs>
      <rect width="100" height="100" fill="url(#bg-ph)" />
      <g transform="rotate(-9 50 50)">
        <path
          d="M33.5 20.5c-5.4 0-9.6 4.4-9.6 9.9 0 3.6 1 7.1 2.6 10.6 5.6 12.8 16.1 23.5 28.7 29.2 3.4 1.6 6.9 2.5 10.4 2.5 5.4 0 9.6-4.3 9.6-9.7 0-2.8-1-5.3-2.9-7.2l-7.2-6.3c-1.9-1.7-4.5-1.3-6.1.7l-3 4.3c-7.2-4.3-12.6-9.8-16.6-16.9l4.4-3.1c2-1.5 2.4-4.2.8-6.1l-6.2-7.1c-1.9-1.9-4.5-2.9-7.3-2.9Z"
          fill="#ffffff"
        />
        <path
          d="M33.5 20.5c-5.4 0-9.6 4.4-9.6 9.9v.7c0-4.8 3.7-8.6 8.3-8.6 2.2 0 4.3.8 5.8 2.3l6.2 7.1c1.3 1.5 1.2 3.6.1 5l.4-.2c2-1.5 2.4-4.2.8-6.1l-6.2-7.1c-1.9-1.9-4.5-2.9-7.3-2.9Z"
          fill="#d9f0cf"
          opacity="0.85"
        />
      </g>
    </Frame>
  )
}

function IconPhotos() {
  return (
    <Frame id="g-photos">
      <defs>
        <linearGradient id="bg-photos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd2f7" />
          <stop offset="55%" stopColor="#3f9fe0" />
          <stop offset="100%" stopColor="#1f6fb4" />
        </linearGradient>
        <radialGradient id="petal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe680" />
          <stop offset="100%" stopColor="#f6b90c" />
        </radialGradient>
        {gloss('g-photos')}
      </defs>
      <rect width="100" height="100" fill="url(#bg-photos)" />
      <g fill="#2f8a3a">
        <path d="M50 62c-1 8-1 20 0 34h3c1-14 1-26 0-34Z" />
        <path d="M52 78c7-1 13-6 15-13-8 0-13 5-15 13Z" />
        <path d="M50 86c-6-1-11-5-13-11 7 0 11 4 13 11Z" />
      </g>
      <g transform="translate(50 45)">
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-20" rx="6.4" ry="15" fill="url(#petal)" stroke="#d99a04" strokeWidth="0.7" transform={`rotate(${(360 / 7) * i})`} />
        ))}
        <circle r="12.4" fill="#6b3f14" />
        <circle r="12.4" fill="none" stroke="#3d2408" strokeWidth="1.2" />
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={i} cx={((i * 37) % 17) - 8} cy={((i * 53) % 17) - 8} r="1.1" fill="#2c1a06" opacity="0.9" />
        ))}
      </g>
    </Frame>
  )
}

function IconNotes() {
  return (
    <Frame id="g-notes">
      <defs>
        <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a2703c" />
          <stop offset="55%" stopColor="#7a4c23" />
          <stop offset="100%" stopColor="#4f2d10" />
        </linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffe4" />
          <stop offset="100%" stopColor="#f6ecb6" />
        </linearGradient>
        {gloss('g-notes')}
      </defs>
      <rect width="100" height="100" fill="url(#leather)" />
      <rect y="23" width="100" height="77" fill="url(#paper)" />
      <g stroke="#d3c78f" strokeWidth="1">
        {[38, 50, 62, 74, 86].map((y) => (
          <path key={y} d={`M8 ${y} H92`} />
        ))}
      </g>
      <path d="M23 23 V100" stroke="#e3a8a0" strokeWidth="1.4" />
      <path d="M0 0 H100 V19 H0 Z" fill="#ffffff" opacity="0.14" />
      <path d="M0 19.5 H100" stroke="#3e2408" strokeWidth="1.4" opacity="0.8" />
      <g stroke="#c9a26b" strokeWidth="0.9" strokeDasharray="2.6 2.2" opacity="0.65">
        <path d="M7 8.5 H93" />
      </g>
      <rect y="0.5" width="100" height="22" fill="url(#g-notes)" />
    </Frame>
  )
}

function IconCalendar() {
  const { lang } = useLang()
  return (
    <Frame id="g-cal">
      <defs>
        <linearGradient id="redcal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f26a63" />
          <stop offset="55%" stopColor="#d3241c" />
          <stop offset="100%" stopColor="#a1120c" />
        </linearGradient>
        {gloss('g-cal')}
      </defs>
      <rect width="100" height="100" fill="#fdfdfb" />
      <rect width="100" height="24" fill="url(#redcal)" />
      <rect y="24" width="100" height="1.6" fill="#8d0f09" opacity="0.45" />
      <text x="50" y="17.4" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="Helvetica, Arial, sans-serif">
        {lang === 'ko' ? '금요일' : 'Friday'}
      </text>
      <text x="50" y="79" textAnchor="middle" fill="#1b1b1b" fontSize="54" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="-2">
        14
      </text>
    </Frame>
  )
}

function IconSafari() {
  return (
    <Frame id="g-saf">
      <defs>
        <radialGradient id="bgsaf" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#9ddcfb" />
          <stop offset="60%" stopColor="#4a9ede" />
          <stop offset="100%" stopColor="#1354a3" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#e2e9f1" />
          <stop offset="100%" stopColor="#9daebf" />
        </linearGradient>
        {gloss('g-saf')}
      </defs>
      <rect width="100" height="100" fill="url(#bgsaf)" />
      <circle cx="50" cy="50" r="37" fill="url(#ring)" stroke="#7d8d9d" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="32" fill="#f4f8fc" stroke="#b9c6d2" strokeWidth="0.8" />
      <g stroke="#6f8296" strokeWidth="1.1">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * 15 * Math.PI) / 180
          const r1 = i % 6 === 0 ? 28 : 30
          return (
            <path
              key={i}
              d={`M${50 + Math.sin(a) * r1} ${50 - Math.cos(a) * r1} L${50 + Math.sin(a) * 31.4} ${50 - Math.cos(a) * 31.4}`}
            />
          )
        })}
      </g>
      <g transform="rotate(38 50 50)">
        <path d="M50 22 L57 50 L50 50 Z" fill="#e8342b" />
        <path d="M50 78 L43 50 L50 50 Z" fill="#e6ecf2" />
        <path d="M50 22 L57 50 L50 78 L43 50 Z" fill="none" stroke="#8a97a5" strokeWidth="0.6" opacity="0.7" />
      </g>
      <circle cx="50" cy="50" r="2.4" fill="#8a97a5" />
    </Frame>
  )
}

function IconYouTube() {
  return (
    <Frame id="g-yt">
      <defs>
        <linearGradient id="tvbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a6a38" />
          <stop offset="40%" stopColor="#6f4823" />
          <stop offset="100%" stopColor="#3a210c" />
        </linearGradient>
        <linearGradient id="tvscreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfc7b0" />
          <stop offset="45%" stopColor="#bdb49b" />
          <stop offset="100%" stopColor="#8c8471" />
        </linearGradient>
        {gloss('g-yt')}
      </defs>
      <rect width="100" height="100" fill="#241608" />
      <rect x="6" y="16" width="88" height="72" rx="9" fill="url(#tvbody)" stroke="#2a1708" strokeWidth="1.6" />
      <rect x="12" y="22" width="56" height="46" rx="5" fill="url(#tvscreen)" stroke="#1d1206" strokeWidth="1.6" />
      <rect x="14" y="24" width="52" height="20" rx="4" fill="#ffffff" opacity="0.16" />
      <path d="M16 62 c14 4 26 4 44 0" stroke="#f2b53f" strokeWidth="2.2" fill="none" opacity="0.55" />
      <g fill="#241608" stroke="#c99a5e" strokeWidth="0.9">
        <circle cx="80" cy="30" r="6.4" />
        <circle cx="80" cy="46" r="4.4" />
      </g>
      <g stroke="#3a210c" strokeWidth="1.6" opacity="0.8">
        <path d="M70 60 H92 M70 66 H92 M70 72 H92" />
      </g>
      <rect x="6.5" y="16.5" width="87" height="71" rx="8.5" fill="none" stroke="#c08b4e" strokeWidth="0.8" opacity="0.6" />
    </Frame>
  )
}

function IconCalculator() {
  return (
    <Frame id="g-calc">
      <defs>
        <linearGradient id="gcalc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c6068" />
          <stop offset="100%" stopColor="#2b2e34" />
        </linearGradient>
        <linearGradient id="qcalc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d828b" />
          <stop offset="100%" stopColor="#4c5058" />
        </linearGradient>
        <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc04a" />
          <stop offset="55%" stopColor="#f59a17" />
          <stop offset="100%" stopColor="#d97a06" />
        </linearGradient>
        {gloss('g-calc')}
      </defs>
      <rect width="100" height="100" fill="#22252a" />
      <g stroke="#b9bec6" strokeWidth="2.6" strokeLinecap="round" opacity="0.95">
        <path d="M20 26 H38 M29 17 V35" />
        <path d="M62 26 H80" />
        <path d="M20 66 L36 76 M36 66 L20 76" />
      </g>
      <g>
        <rect x="4" y="4" width="44" height="44" rx="5" fill="url(#qcalc)" stroke="#2b2e34" strokeWidth="1.6" />
        <rect x="52" y="4" width="44" height="44" rx="5" fill="url(#qcalc)" stroke="#2b2e34" strokeWidth="1.6" />
        <rect x="4" y="52" width="44" height="44" rx="5" fill="url(#qcalc)" stroke="#2b2e34" strokeWidth="1.6" />
        <rect x="52" y="52" width="44" height="44" rx="5" fill="url(#eq)" stroke="#8d4d02" strokeWidth="1.6" />
      </g>
      <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
        <path d="M72 68 H84 M72 80 H84" />
      </g>
    </Frame>
  )
}

function IconMaps() {
  return (
    <Frame id="g-maps">
      <defs>
        <linearGradient id="mapbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efd8" />
          <stop offset="100%" stopColor="#e6dbbe" />
        </linearGradient>
        {gloss('g-maps')}
      </defs>
      <rect width="100" height="100" fill="url(#mapbg)" />
      <path d="M0 62 C18 50 28 46 42 52 C58 59 66 46 82 44 C90 43 96 44 100 46 L100 100 L0 100 Z" fill="#cfe0b0" />
      <path d="M-4 30 C16 34 30 26 46 28 C62 30 74 22 104 26" stroke="#ffffff" strokeWidth="7" fill="none" />
      <path d="M-4 30 C16 34 30 26 46 28 C62 30 74 22 104 26" stroke="#e8c76a" strokeWidth="4.6" fill="none" />
      <path d="M28 -4 C26 22 34 40 30 62 C26 82 34 96 32 104" stroke="#ffffff" strokeWidth="6" fill="none" />
      <path d="M74 -4 C70 20 78 44 72 66" stroke="#ffffff" strokeWidth="4" fill="none" />
      <path d="M60 96 C66 76 80 70 96 74" stroke="#9fc7e8" strokeWidth="6" fill="none" opacity="0.9" />
      <g transform="translate(66 17)">
        <path d="M0 0 H28 L32 8 L28 20 H0 Z" fill="#1e5fa8" stroke="#ffffff" strokeWidth="1.6" />
        <text x="15" y="14.6" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">
          280
        </text>
      </g>
      <g transform="translate(30 44)">
        <path d="M0 -16 C9 -16 16 -9 16 0 C16 11 0 26 0 26 C0 26 -16 11 -16 0 C-16 -9 -9 -16 0 -16 Z" fill="#dc3b30" stroke="#9c1c14" strokeWidth="1.2" />
        <circle cy="0" r="6" fill="#ffffff" />
      </g>
    </Frame>
  )
}

function IconMusic() {
  return (
    <Frame id="g-music">
      <defs>
        <linearGradient id="bgmusic" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcf6b" />
          <stop offset="42%" stopColor="#f9a02a" />
          <stop offset="100%" stopColor="#dd6c00" />
        </linearGradient>
        <linearGradient id="ipod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dfe4ea" />
        </linearGradient>
        {gloss('g-music')}
      </defs>
      <rect width="100" height="100" fill="url(#bgmusic)" />
      <rect x="33" y="16" width="34" height="68" rx="6" fill="url(#ipod)" stroke="#8d8d8d" strokeWidth="1" />
      <rect x="38" y="21" width="24" height="19" rx="2" fill="#f9a02a" stroke="#b96a06" strokeWidth="0.8" />
      <rect x="38" y="21" width="24" height="8" fill="#ffffff" opacity="0.35" />
      <circle cx="50" cy="60" r="13" fill="#f2f4f7" stroke="#a9adb4" strokeWidth="1" />
      <circle cx="50" cy="60" r="4.6" fill="#ffffff" stroke="#b3b8bf" strokeWidth="0.8" />
      <path d="M50 52.6 v7.4 l4 -2" fill="none" stroke="#9aa0a8" strokeWidth="1.1" />
    </Frame>
  )
}

const MAP = {
  messages: IconMessages,
  phone: IconPhone,
  photos: IconPhotos,
  notes: IconNotes,
  calendar: IconCalendar,
  safari: IconSafari,
  youtube: IconYouTube,
  calculator: IconCalculator,
  maps: IconMaps,
  music: IconMusic,
}

export const HAS_ICON2016 = Object.keys(MAP).reduce((acc, k) => ({ ...acc, [k]: true }), {})

export default function Icon2016({ app }) {
  const C = MAP[app]
  return C ? <C /> : null
}
