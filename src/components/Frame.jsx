import React from 'react'
import { FRAME } from './theme'

/* ------------------------------------------------------------ 2016 3GS */
function CrackOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[55] h-full w-full"
      viewBox="0 0 404 824"
      aria-hidden
      style={{ mixBlendMode: 'screen' }}
    >
      <defs>
        <radialGradient id="crackGlow" cx="0.78" cy="0.16" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="rgba(255,255,255,0.34)" strokeWidth="1" fill="none">
        <path d="M318 128 L262 176 L228 158 L186 206 L150 196 L96 246" />
        <path d="M318 128 L296 78 L300 40" />
        <path d="M318 128 L352 96 L392 108" />
        <path d="M318 128 L356 176 L340 236 L368 286" />
        <path d="M318 128 L272 116 L240 70" />
        <path d="M318 128 L330 196 L314 260" />
        <path d="M262 176 L270 232 L242 288" />
        <path d="M228 158 L214 118" />
        <path d="M356 176 L392 200" />
      </g>
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" fill="none">
        <path d="M318 128 L300 160 L316 190" />
        <path d="M318 128 L284 142 L262 120" />
        <path d="M186 206 L176 246" />
        <path d="M252 214 L286 250" />
        <path d="M334 244 L300 292" />
      </g>
      <circle cx="318" cy="128" r="4.5" fill="#fff" opacity="0.22" />
      <circle cx="318" cy="128" r="14" fill="url(#crackGlow)" opacity="0.6" />
      <path d="M318 128 L336 120 L346 138 L330 148 Z" fill="#fff" opacity="0.10" />
    </svg>
  )
}

function EarphoneCable() {
  return (
    <svg className="pointer-events-none absolute left-0 bottom-0 z-10" width="468" height="78" viewBox="0 0 468 78" aria-hidden>
      <path d="M148 34 C150 54 168 64 190 66 C222 70 236 62 246 48" stroke="#f4f4f2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M148 34 C150 54 168 64 190 66" stroke="rgba(0,0,0,0.25)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.35" />
      <g transform="translate(240 40) rotate(18)">
        <rect x="0" y="0" width="16" height="22" rx="7" fill="#f8f8f6" stroke="#cfcfca" strokeWidth="1" />
        <circle cx="8" cy="8" r="3.2" fill="#d8d8d3" />
        <rect x="6.5" y="20" width="3" height="10" fill="#ececea" />
      </g>
      <g transform="translate(92 44) rotate(-14)">
        <rect x="0" y="0" width="9" height="16" rx="4" fill="#f8f8f6" stroke="#cfcfca" strokeWidth="1" />
      </g>
      <path d="M96 34 C120 48 136 40 148 34" stroke="#f4f4f2" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Frame2016({ children, onHome }) {
  const f = FRAME['2016']
  return (
    <div className="relative select-none" style={{ width: f.w, height: f.h }}>
      {/* rubber bumper */}
      <div
        className="absolute"
        style={{
          left: 4,
          top: 24,
          width: f.w - 8,
          height: f.h - 56,
          borderRadius: 78,
          background: 'linear-gradient(150deg,#33383f 0%,#171a1f 38%,#0d0f13 70%,#22262c 100%)',
          boxShadow: '0 26px 60px rgba(0,0,0,0.75), inset 0 2px 2px rgba(255,255,255,0.12), inset 0 -3px 6px rgba(0,0,0,0.7)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 8,
          top: 28,
          width: f.w - 16,
          height: f.h - 64,
          borderRadius: 74,
          border: '2px solid rgba(255,255,255,0.06)',
          boxShadow: 'inset 0 0 22px rgba(0,0,0,0.8)',
        }}
      />
      {/* phone body / chrome bezel */}
      <div
        className="absolute"
        style={{
          left: 20,
          top: 42,
          width: 428,
          height: 936,
          borderRadius: 60,
          background: 'linear-gradient(145deg,#d9dde2 0%,#8e959e 18%,#3a4048 42%,#1b1f24 70%,#6a727c 100%)',
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5), inset 0 -4px 8px rgba(0,0,0,0.65)',
        }}
      >
        <div
          className="absolute"
          style={{
            left: 10,
            top: 14,
            width: 408,
            height: 850,
            borderRadius: 46,
            background: '#07080a',
            boxShadow: 'inset 0 0 0 2px #0a0b0d, inset 0 0 18px rgba(0,0,0,0.9)',
          }}
        />
        {/* earpiece */}
        <div
          className="absolute left-1/2 top-[26px] -translate-x-1/2 rounded-full"
          style={{ width: 62, height: 9, background: '#0b0d10', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.18)' }}
        />
        {/* screen */}
        <div
          className="absolute"
          style={{
            left: f.left - 20,
            top: f.top - 42,
            width: f.sw,
            height: f.sh,
            borderRadius: 6,
            overflow: 'hidden',
            background: '#000',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)',
          }}
        >
          {children}
          <CrackOverlay />
          {/* glass glare */}
          <div
            className="pointer-events-none absolute inset-0 z-[54]"
            style={{ background: 'linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 26%, transparent 46%)' }}
          />
        </div>
        {/* home button */}
        <button
          type="button"
          onClick={onHome}
          aria-label="홈 버튼"
          className="absolute left-1/2 -translate-x-1/2 rounded-full"
          style={{
            top: 884,
            width: 52,
            height: 52,
            background: 'radial-gradient(circle at 38% 30%, #4a5058 0%, #20242a 55%, #0c0e11 100%)',
            border: '2px solid #6d747d',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.25), 0 1px 2px rgba(0,0,0,0.8)',
          }}
        >
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[3px]"
            style={{ width: 15, height: 15, border: '1.5px solid rgba(255,255,255,0.4)' }}
          />
        </button>
      </div>
      <EarphoneCable />
      {/* case scuffs */}
      <div className="pointer-events-none absolute" style={{ left: 16, top: 250, width: 6, height: 46, borderRadius: 4, background: 'rgba(255,255,255,0.05)' }} />
      <div className="pointer-events-none absolute" style={{ left: 12, top: 640, width: 8, height: 26, borderRadius: 4, background: 'rgba(0,0,0,0.45)' }} />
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
          background: 'linear-gradient(145deg,#c7c9cd 0%,#6f7278 14%,#2a2c30 40%,#1b1d21 70%,#8d9096 100%)',
          boxShadow: '0 30px 70px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.55)',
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

/* ---------------------------------------------------------- 2030 Z Flip */
function Frame2030({ children }) {
  const f = FRAME['2030']
  return (
    <div className="relative select-none" style={{ width: f.w, height: f.h }}>
      <div
        className="absolute inset-0"
        style={{
          borderRadius: 38,
          background: 'linear-gradient(145deg,#2a3542 0%,#0b121a 35%,#05090e 65%,#22303c 100%)',
          boxShadow: '0 0 40px rgba(0,229,255,0.18), 0 30px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(120,240,255,0.25)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 3,
          top: 3,
          width: f.w - 6,
          height: f.h - 6,
          borderRadius: 35,
          border: '1px solid rgba(0,229,255,0.22)',
          boxShadow: 'inset 0 0 22px rgba(0,229,255,0.08)',
        }}
      />
      {/* side button */}
      <div className="absolute" style={{ right: -2, top: 180, width: 3, height: 74, borderRadius: 2, background: 'linear-gradient(180deg,#3b6b78,#0a1a20)' }} />
      {/* screen */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: f.left,
          top: f.top,
          width: f.sw,
          height: f.sh,
          borderRadius: 26,
          background: '#04070d',
          boxShadow: 'inset 0 0 0 1px rgba(0,229,255,0.2)',
        }}
      >
        {children}
        {/* punch hole */}
        <div
          className="pointer-events-none absolute left-1/2 top-[10px] z-[62] h-[10px] w-[10px] -translate-x-1/2 rounded-full"
          style={{ background: '#010204', boxShadow: '0 0 0 1.5px #0a121a, 0 0 0 2.5px rgba(0,229,255,0.18), inset 0 0 3px rgba(90,180,255,0.6)' }}
        />
        {/* hinge crease */}
        <div className="pointer-events-none absolute left-0 right-0 z-[61]" style={{ top: '49.7%' }}>
          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.18) 18%, rgba(255,255,255,0.10) 50%, rgba(0,229,255,0.18) 82%, transparent)' }} />
          <div style={{ height: 8, background: 'linear-gradient(180deg, rgba(0,0,0,0.42), rgba(0,0,0,0) 55%, rgba(0,0,0,0.28))' }} />
          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.12) 22%, rgba(255,255,255,0.06) 50%, rgba(0,229,255,0.12) 78%, transparent)' }} />
        </div>
      </div>
    </div>
  )
}

export default function DeviceFrame({ era, children, onHome }) {
  if (era === '2016') return <Frame2016 onHome={onHome}>{children}</Frame2016>
  if (era === '2030') return <Frame2030>{children}</Frame2030>
  return <Frame2024>{children}</Frame2024>
}
