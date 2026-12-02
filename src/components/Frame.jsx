import React from 'react'
import { FRAME } from './theme'

/* ------------------------------------------------------------ 2016 3GS */
function CrackOverlay() {
  const lines = [
    'M368 706 L308 636 L262 590 L214 522 L168 470 L120 432',
    'M368 706 L344 616 L356 536 L332 466 L344 404 L318 356',
    'M368 706 L398 654 L362 596 L386 540',
    'M368 706 L318 694 L258 684 L198 696 L150 682',
    'M368 706 L356 786 L332 818',
    'M368 706 L300 756 L252 736 L212 766',
    'M262 590 L250 528 L268 470',
    'M214 522 L176 512 L140 526',
    'M356 536 L392 512 L404 520',
    'M332 466 L296 440 L284 402',
    'M258 684 L268 742 L246 790',
    'M318 694 L322 744',
  ]
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[55] h-full w-full"
      viewBox="0 0 336 504"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" transform="scale(0.832 0.612)">
        {/* soft shadow line under each crack */}
        <g stroke="rgba(0,0,0,0.16)" strokeWidth="1.5" transform="translate(0.7 0.9)">
          {lines.map((d, i) => (
            <path key={`s${i}`} d={d} />
          ))}
        </g>
        {/* glass fracture */}
        <g stroke="rgba(255,255,255,0.62)" strokeWidth="0.75">
          {lines.map((d, i) => (
            <path key={`l${i}`} d={d} />
          ))}
        </g>
        <g stroke="rgba(120,140,160,0.30)" strokeWidth="0.5" transform="translate(-0.5 -0.4)">
          {lines.map((d, i) => (
            <path key={`g${i}`} d={d} />
          ))}
        </g>
      </g>
      {/* impact star at the lower right */}
      <g stroke="rgba(255,255,255,0.55)" strokeWidth="0.7" fill="none" transform="scale(0.832 0.612)">
        <path d="M368 706 l10 -14 M368 706 l16 4 M368 706 l-6 16 M368 706 l-14 -2" />
      </g>
      <circle cx="306" cy="356" r="3" fill="#fff" opacity="0.30" />
      <circle cx="306" cy="356" r="9" fill="url(#crackStar)" opacity="0.5" />
      <defs>
        <radialGradient id="crackStar" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function EarphoneCable() {
  return (
    <svg
      className="pointer-events-none absolute z-30 hidden sm:block"
      style={{ left: -26, top: -72, width: 220, height: 200 }}
      viewBox="0 0 220 200"
      aria-hidden
    >
      <g fill="none" strokeLinecap="round">
        <path
          d="M117 84 C117 60 98 52 76 44 C46 34 26 16 22 -2 C18 -18 8 -28 -6 -34"
          stroke="rgba(0,0,0,0.5)"
          strokeWidth="6.5"
          opacity="0.5"
        />
        <path
          d="M117 84 C117 60 98 52 76 44 C46 34 26 16 22 -2 C18 -18 8 -28 -6 -34"
          stroke="#f4f4f1"
          strokeWidth="3.2"
        />
        <path d="M117 84 C117 68 108 60 96 56" stroke="#cfcfc9" strokeWidth="0.9" opacity="0.6" />
      </g>
      {/* 3.5mm plug in the top-left jack */}
      <g>
        <rect x="107" y="80" width="20" height="38" rx="6" fill="#ecece7" stroke="#b9b9b2" strokeWidth="1" />
        <rect x="110" y="74" width="14" height="10" rx="3" fill="#c9c9c2" stroke="#a8a8a1" strokeWidth="0.8" />
        <rect x="112" y="90" width="10" height="2" rx="1" fill="#bdbdb6" />
        <rect x="112" y="106" width="10" height="3" rx="1.5" fill="#c7c7c0" />
      </g>
    </svg>
  )
}

function Frame2016({ children, onHome }) {
  const f = FRAME['2016']
  return (
    <div className="relative select-none" style={{ width: f.w, height: f.h }}>
      <EarphoneCable />
      {/* rubberised body */}
      <div
        className="absolute"
        style={{
          left: 0,
          top: 16,
          width: f.w,
          height: f.h - 22,
          borderRadius: 58,
          background:
            'linear-gradient(158deg,#33373d 0%,#191c20 22%,#0b0d10 55%,#07080a 74%,#1d2126 100%)',
          boxShadow:
            '0 44px 90px rgba(0,0,0,0.85), 0 6px 18px rgba(0,0,0,0.6), inset 0 2px 3px rgba(255,255,255,0.20), inset 0 -6px 14px rgba(0,0,0,0.85)',
        }}
      />
      {/* outer chrome lip */}
      <div
        className="absolute"
        style={{
          left: 3,
          top: 19,
          width: f.w - 6,
          height: f.h - 27,
          borderRadius: 55,
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9), inset 0 0 26px rgba(0,0,0,0.8)',
        }}
      />
      {/* side buttons */}
      <div className="absolute" style={{ left: -2, top: 168, width: 4, height: 30, borderRadius: 2, background: 'linear-gradient(180deg,#3a3f45,#101216)' }} />
      <div className="absolute" style={{ left: -2, top: 216, width: 4, height: 44, borderRadius: 2, background: 'linear-gradient(180deg,#3a3f45,#101216)' }} />
      <div className="absolute" style={{ left: -2, top: 272, width: 4, height: 44, borderRadius: 2, background: 'linear-gradient(180deg,#3a3f45,#101216)' }} />

      {/* earpiece slot */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 28,
          width: 54,
          height: 9,
          borderRadius: 99,
          background: 'linear-gradient(180deg,#050608,#111418)',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.10)',
        }}
      />
      <div
        className="absolute"
        style={{ left: 126, top: 33, width: 4, height: 4, borderRadius: 99, background: '#0a0c0f', boxShadow: 'inset 0 0 1px rgba(255,255,255,0.2)' }}
      />

      {/* screen */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: 32,
          top: f.top,
          width: f.sw,
          height: f.sh,
          borderRadius: 3,
          background: '#000',
          boxShadow: '0 0 0 1px #000, 0 0 0 2px rgba(255,255,255,0.045), inset 0 0 12px rgba(0,0,0,0.8)',
        }}
      >
        {children}
        <CrackOverlay />
        {/* glass glare */}
        <div
          className="pointer-events-none absolute inset-0 z-[54]"
          style={{ background: 'linear-gradient(118deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.025) 22%, transparent 42%)' }}
        />
      </div>

      {/* home button */}
      <button
        type="button"
        onClick={onHome}
        aria-label="Home button"
        className="absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{
          top: f.h - 76,
          width: 50,
          height: 50,
          background: 'radial-gradient(circle at 40% 32%, #2c3035 0%, #14171a 48%, #050607 100%)',
          border: '1.5px solid #3a4046',
          boxShadow: 'inset 0 2px 5px rgba(255,255,255,0.14), inset 0 -3px 6px rgba(0,0,0,0.9), 0 1px 3px rgba(0,0,0,0.8)',
        }}
      >
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: 15, height: 15, border: '1.5px solid rgba(255,255,255,0.38)', borderRadius: 4 }}
        />
      </button>
    </div>
  )
}

/* --------------------------------------------------------- 2024 12 Pro */
function Frame2024({ children }) {
  const f = FRAME['2024']
  return (
    <div className="relative select-none" style={{ width: f.w, height: f.h }}>
      <div
        className="absolute inset-0"
        style={{
          borderRadius: 58,
          background: 'linear-gradient(145deg,#6a6e75 0%,#33363b 16%,#191b1f 46%,#101215 72%,#3e4248 100%)',
          boxShadow: '0 32px 74px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.28)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 4,
          top: 4,
          width: f.w - 8,
          height: f.h - 8,
          borderRadius: 54,
          background: 'linear-gradient(180deg,#141518,#0a0b0d)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
        }}
      />
      {/* side buttons */}
      <div className="absolute" style={{ left: -2, top: 150, width: 3, height: 34, borderRadius: 2, background: 'linear-gradient(180deg,#8b8e93,#3a3c40)' }} />
      <div className="absolute" style={{ left: -2, top: 204, width: 3, height: 60, borderRadius: 2, background: 'linear-gradient(180deg,#8b8e93,#3a3c40)' }} />
      <div className="absolute" style={{ left: -2, top: 282, width: 3, height: 60, borderRadius: 2, background: 'linear-gradient(180deg,#8b8e93,#3a3c40)' }} />
      <div className="absolute" style={{ right: -2, top: 220, width: 3, height: 78, borderRadius: 2, background: 'linear-gradient(180deg,#8b8e93,#3a3c40)' }} />
      {/* screen */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: f.left,
          top: f.top,
          width: f.sw,
          height: f.sh,
          borderRadius: 46,
          background: '#000',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
        }}
      >
        {children}
        {/* notch */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-[60] -translate-x-1/2"
          style={{
            width: 156,
            height: 30,
            background: '#000',
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
          }}
        >
          <div className="absolute left-1/2 top-[11px] h-[9px] w-[52px] -translate-x-1/2 rounded-full" style={{ background: '#0c0d10', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.08)' }} />
          <div className="absolute right-[30px] top-[12px] h-[7px] w-[7px] rounded-full" style={{ background: '#101827', boxShadow: 'inset 0 0 2px rgba(80,140,255,0.7)' }} />
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------- 2030 Galaxy Z Flip */
function Frame2030({ children, onHome }) {
  const f = FRAME['2030']
  return (
    <div className="relative select-none" style={{ width: f.w, height: f.h }}>
      {/* matte Armor Aluminum body — flat sides, soft graphite/silver */}
      <div
        className="absolute inset-0"
        style={{
          borderRadius: 30,
          background:
            'linear-gradient(100deg,#5a6069 0%,#3a3f47 6%,#22262c 16%,#171a1f 50%,#1d2126 84%,#3c424a 95%,#666d77 100%)',
          boxShadow: '0 34px 80px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.6)',
        }}
      />
      {/* flat inner frame, slightly darker with a hairline highlight */}
      <div
        className="absolute"
        style={{
          left: 3,
          top: 3,
          width: f.w - 6,
          height: f.h - 6,
          borderRadius: 27,
          background: 'linear-gradient(180deg,#14161a,#0c0e11)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
        }}
      />
      {/* hinge caps on both edges, sitting on the fold line at 50% */}
      <div
        className="absolute"
        style={{
          left: -2,
          top: 'calc(50% - 31px)',
          width: 5,
          height: 62,
          borderRadius: 3,
          background: 'linear-gradient(180deg,#8b939d 0%,#4a5058 26%,#23282e 50%,#4a5058 74%,#7b838d 100%)',
          boxShadow: '0 0 7px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.22)',
        }}
      />
      <div
        className="absolute"
        style={{
          right: -2,
          top: 'calc(50% - 31px)',
          width: 5,
          height: 62,
          borderRadius: 3,
          background: 'linear-gradient(180deg,#8b939d 0%,#4a5058 26%,#23282e 50%,#4a5058 74%,#7b838d 100%)',
          boxShadow: '0 0 7px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.22)',
        }}
      />
      {/* right side: volume rocker + power/fingerprint key */}
      <div className="absolute" style={{ right: -2.5, top: 176, width: 3.5, height: 66, borderRadius: 2, background: 'linear-gradient(180deg,#8a919b,#454b53)' }} />
      <div className="absolute" style={{ right: -2.5, top: 258, width: 3.5, height: 40, borderRadius: 2, background: 'linear-gradient(180deg,#8a919b,#3c424a)' }} />
      {/* bottom: USB-C, speaker, antenna lines */}
      <div className="absolute left-1/2 h-[3px] w-[54px] -translate-x-1/2 rounded-full" style={{ bottom: 2.5, background: '#0a0c0f', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.12)' }} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="absolute rounded-full" style={{ bottom: 3.5, left: `calc(50% + ${34 + i * 6}px)`, width: 3, height: 3, background: '#0a0c0f' }} />
      ))}
      <span className="absolute" style={{ bottom: 1, left: 46, width: 26, height: 2, background: 'rgba(255,255,255,0.12)', borderRadius: 2 }} />
      <span className="absolute" style={{ top: 1, right: 46, width: 26, height: 2, background: 'rgba(255,255,255,0.12)', borderRadius: 2 }} />

      {/* main display — thin, symmetrical bezels */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: f.left,
          top: f.top,
          width: f.sw,
          height: f.sh,
          borderRadius: 23,
          background: '#000',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.9), 0 0 0 2px rgba(255,255,255,0.06)',
        }}
      >
        {children}
        {/* centred punch-hole selfie camera */}
        <div
          className="pointer-events-none absolute left-1/2 top-[9px] z-[62] h-[9px] w-[9px] -translate-x-1/2 rounded-full"
          style={{ background: '#020305', boxShadow: '0 0 0 1.5px #05070a, inset 0 0 2px rgba(120,160,255,0.45)' }}
        />
        {/* fold crease — a light catch on the hinge line with a soft shadow above and below */}
        <div
          className="pointer-events-none absolute inset-x-0 z-[61]"
          style={{ top: '50%', transform: 'translateY(-50%)' }}
        >
          <div
            style={{
              height: 26,
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 26%, rgba(0,0,0,0.05) 42%, rgba(255,255,255,0.035) 47%, rgba(255,255,255,0.11) 50%, rgba(0,0,0,0.09) 54%, rgba(0,0,0,0.17) 74%, rgba(0,0,0,0) 100%)',
            }}
          />
          <div
            style={{
              height: 1,
              marginTop: -13.5,
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.08) 10%, rgba(255,255,255,0.20) 50%, rgba(255,255,255,0.08) 90%, rgba(255,255,255,0.01) 100%)',
            }}
          />
        </div>
        {/* glass reflection */}
        <div className="pointer-events-none absolute inset-0 z-[60]" style={{ background: 'linear-gradient(118deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.015) 20%, transparent 40%)' }} />
        {/* gesture bar (tap = home) */}
        <button
          type="button"
          onClick={onHome}
          aria-label="Home"
          className="absolute inset-x-0 z-[63] flex h-6 items-center justify-center"
          style={{ bottom: 0, background: 'transparent' }}
        >
          <span style={{ width: 108, height: 3.5, borderRadius: 99, background: 'rgba(255,255,255,0.55)' }} />
        </button>
      </div>
    </div>
  )
}

export default function DeviceFrame({ era, children, onHome }) {
  if (era === '2016') return <Frame2016 onHome={onHome}>{children}</Frame2016>
  if (era === '2030') return <Frame2030 onHome={onHome}>{children}</Frame2030>
  return <Frame2024>{children}</Frame2024>
}
