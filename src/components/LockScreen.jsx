import React, { useRef, useState } from 'react'
import { ChevronRight, ChevronUp, Lock, MapPin, CloudSun, Siren, Bell } from 'lucide-react'
import { StatusBar } from './Chrome'
import { T } from './theme'
import { useLang, L } from './Lang'
import Wall2016 from './Wall2016'

/** The 2016 3GS shows the film prop's lock screen: 11:42, Friday October 14. */
const LOCK16 = { clock: '11:42', date: 'Friday, October 14', dateKo: '10월 14일 금요일' }

function Wallpaper({ era }) {
  if (era === '2016') return <Wall2016 />
  if (era === '2030') {
    /* One UI-style "fluid metal" wallpaper: midnight blue, silver light, no grid. */
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(168deg,#1c2536 0%,#101726 38%,#090d16 68%,#05070c 100%)' }}>
        <div
          className="absolute"
          style={{
            left: '-40%',
            top: '-18%',
            width: '150%',
            height: '72%',
            background:
              'conic-gradient(from 205deg at 52% 46%, rgba(146,180,255,0.30) 0deg, rgba(214,228,255,0.10) 58deg, rgba(60,86,140,0.26) 128deg, rgba(8,12,22,0) 210deg)',
            filter: 'blur(38px)',
            transform: 'rotate(-8deg)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            right: '-34%',
            top: '34%',
            width: '120%',
            height: '54%',
            background: 'radial-gradient(closest-side, rgba(150,175,215,0.20), rgba(20,28,44,0) 72%)',
            filter: 'blur(26px)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0"
          style={{ height: '46%', background: 'linear-gradient(180deg, rgba(4,6,11,0) 0%, rgba(4,6,11,0.55) 68%, rgba(3,4,8,0.86) 100%)' }}
        />
      </div>
    )
  }
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(160deg, #1b2440 0%, #3b2c55 38%, #6b3f52 68%, #161a26 100%)' }}>
      <div className="absolute left-[-20%] top-[8%] h-56 w-56 rounded-full opacity-50" style={{ background: 'radial-gradient(circle,#ff9d6e,transparent 65%)' }} />
      <div className="absolute right-[-15%] top-[30%] h-64 w-64 rounded-full opacity-40" style={{ background: 'radial-gradient(circle,#6a8cff,transparent 65%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-[52%] opacity-80">
        <svg viewBox="0 0 404 420" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
          <g fill="#0d1018" opacity="0.85">
            <rect x="0" y="170" width="46" height="250" /><rect x="50" y="130" width="34" height="290" />
            <rect x="90" y="200" width="54" height="220" /><rect x="150" y="150" width="40" height="270" />
            <rect x="196" y="190" width="52" height="230" /><rect x="254" y="120" width="36" height="300" />
            <rect x="296" y="180" width="48" height="240" /><rect x="350" y="210" width="54" height="210" />
          </g>
          <g fill="#ffcf7a" opacity="0.35">
            {Array.from({ length: 34 }).map((_, i) => (
              <rect key={i} x={8 + ((i * 43) % 390)} y={160 + ((i * 31) % 210)} width="3" height="4" />
            ))}
          </g>
        </svg>
      </div>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.15), transparent 40%, rgba(0,0,0,0.55))' }} />
    </div>
  )
}

/* --------------------------------------------------- slide to unlock */
function SlideToUnlock({ compact = false, label, onUnlock }) {
  const trackRef = useRef(null)
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const state = useRef({ startX: 0, base: 0, span: 1, drag: 0 })

  const knob = compact ? 36 : 51
  const inset = compact ? 4 : 2

  const span = () => {
    const w = trackRef.current ? trackRef.current.clientWidth : 0
    return Math.max(1, w - knob - inset * 2)
  }

  const down = (e) => {
    e.preventDefault()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch (err) {
      /* pointer capture is a nicety, not a requirement */
    }
    state.current = { startX: e.clientX, base: state.current.drag, span: span() }
    setDragging(true)
  }

  const move = (e) => {
    if (!dragging) return
    const { startX, base, span: sp } = state.current
    const next = Math.min(1, Math.max(0, base + (e.clientX - startX) / sp))
    state.current.drag = next
    setDrag(next)
  }

  const end = () => {
    if (!dragging) return
    setDragging(false)
    if (state.current.drag >= 0.7) {
      state.current.drag = 1
      setDrag(1)
      setTimeout(onUnlock, 200)
    } else {
      state.current.drag = 0
      setDrag(0)
    }
  }

  return (
    <div
      ref={trackRef}
      className="relative block w-full select-none overflow-hidden"
      style={compact ? {
        height: 44,
        borderRadius: 999,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))',
        border: '1px solid rgba(255,255,255,0.3)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
        touchAction: 'none',
      } : {
        height: 56,
        borderRadius: 9,
        background: 'linear-gradient(180deg, rgba(9,14,30,0.78), rgba(2,5,16,0.86))',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 2px 8px rgba(0,0,0,0.45)',
        touchAction: 'none',
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={compact ? {
          fontSize: 12,
          letterSpacing: '0.06em',
          color: 'rgba(255,255,255,0.85)',
          textShadow: '0 1px 2px rgba(0,0,0,0.8)',
          opacity: Math.max(0, 1 - drag * 1.3),
        } : {
          fontSize: 14.5,
          fontWeight: 500,
          letterSpacing: '0.01em',
          color: 'rgba(214,222,236,0.78)',
          paddingLeft: 34,
          opacity: Math.max(0, 1 - drag * 1.3),
        }}
      >
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onUnlock()
          }
        }}
        className="absolute grid place-items-center"
        style={compact ? {
          top: 3,
          left: `calc(${inset}px + ${drag} * (100% - ${knob + inset * 2}px))`,
          width: knob,
          height: knob,
          borderRadius: 999,
          background: 'linear-gradient(180deg,#fdfdfd,#c9ced4)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
          color: '#3a4a5c',
          touchAction: 'none',
          cursor: dragging ? 'grabbing' : 'grab',
          transition: dragging ? 'none' : 'left 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        } : {
          top: inset,
          left: `calc(${inset}px + ${drag} * (100% - ${knob + inset * 2}px))`,
          width: knob,
          height: knob,
          borderRadius: 7,
          background: 'linear-gradient(180deg, #ffffff 0%, #f2f4f6 46%, #cfd4da 52%, #b8bec6 100%)',
          border: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.9)',
          color: '#59616d',
          touchAction: 'none',
          cursor: dragging ? 'grabbing' : 'grab',
          transition: dragging ? 'none' : 'left 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <ChevronRight size={compact ? 16 : 30} strokeWidth={2.4} />
      </button>
    </div>
  )
}

export default function LockScreen({ era, meta, onUnlock }) {
  const theme = T[era]
  const { lang } = useLang()
  const [slid, setSlid] = useState(false)

  /* No passcode on any of the three phones: unlocking goes straight home. */
  const unlock = () => {
    if (slid) return
    setSlid(true)
    setTimeout(onUnlock, era === '2030' ? 160 : 240)
  }

  /* -------------------------------------------------------------- cover */
  if (era === '2016') {
    return (
      <div className="absolute inset-0 z-20 overflow-hidden">
        <Wall2016 />
        <div className="relative z-10 flex h-full flex-col text-white">
          {/* top band — status bar, big clock, date */}
          <div
            className="relative shrink-0"
            style={{
              paddingBottom: 16,
              background: 'linear-gradient(180deg, rgba(2,8,30,0.82) 0%, rgba(2,10,40,0.62) 42%, rgba(3,12,46,0.24) 82%, rgba(3,12,46,0) 100%)',
            }}
          >
            <StatusBar era={era} light />
            <div className="mt-1 text-center">
              <div
                style={{
                  fontSize: 58,
                  lineHeight: '64px',
                  fontWeight: 200,
                  letterSpacing: '-0.015em',
                  textShadow: '0 2px 14px rgba(0,0,0,0.55), 0 0 1px rgba(0,0,0,0.6)',
                }}
              >
                {LOCK16.clock}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '0.005em', textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}>
                {L(lang, LOCK16.date, LOCK16.dateKo)}
              </div>
            </div>
          </div>

          <div className="flex-1" />

          {/* slide to unlock — drag the knob all the way right */}
          <div className="px-3 pb-5">
            <SlideToUnlock
              onUnlock={unlock}
              label={L(lang, 'Slide to unlock', '밀어서 잠금해제')}
            />
            <div className="mt-2.5 text-center" style={{ fontSize: 9.5, letterSpacing: '0.02em', color: 'rgba(220,230,245,0.55)' }}>
              {L(lang, 'Aunt May’s old phone', '메이 이모의 헌 폰')}
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* -------------------------------------------------- 2024 / One UI 2030 */
  if (era === '2030') {
    return (
      <div className="absolute inset-0 z-20 overflow-hidden">
        <Wallpaper era={era} />
        <div className="relative z-10 flex h-full flex-col text-white" style={{ fontFamily: T['2030'].font }}>
          <StatusBar era={era} light />

          {/* One UI lock: date above a large, light clock */}
          <div className="flex flex-col items-center px-8 pt-10">
            <div className="text-[13px] font-medium" style={{ color: 'rgba(235,242,255,0.78)' }}>
              {L(lang, 'Tuesday, June 25', '6월 25일 화요일')}
            </div>
            <div
              style={{
                fontSize: 84,
                lineHeight: '92px',
                fontWeight: 300,
                letterSpacing: '-0.045em',
                color: '#ffffff',
                textShadow: '0 8px 28px rgba(0,0,0,0.35)',
              }}
            >
              {meta.clock}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11.5px]" style={{ color: 'rgba(214,226,246,0.62)' }}>
              <MapPin size={12} />
              {L(lang, 'Hell’s Kitchen, New York', '헬스키친, 뉴욕')}
            </div>
          </div>

          {/* clean glass widgets */}
          <div className="mt-8 px-5">
            <div
              className="flex items-center gap-3 rounded-[26px] px-4 py-3.5"
              style={{
                background: 'linear-gradient(150deg, rgba(255,255,255,0.14), rgba(255,255,255,0.055))',
                border: '1px solid rgba(255,255,255,0.16)',
                backdropFilter: 'blur(24px)',
                boxShadow: '0 14px 34px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.18)',
              }}
            >
              <div className="grid h-11 w-11 place-items-center rounded-full" style={{ background: 'linear-gradient(160deg,#8fbcff,#4c7bd6)' }}>
                <CloudSun size={22} color="#ffffff" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[26px] font-light leading-none">21°</span>
                  <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.62)' }}>{L(lang, 'Partly cloudy', '구름 조금')}</span>
                </div>
                <div className="mt-1 text-[10.5px]" style={{ color: 'rgba(255,255,255,0.5)' }}>{L(lang, 'Queens · low 18° / high 24°', '퀸즈 · 최저 18° / 최고 24°')}</div>
              </div>
            </div>

            <div
              className="mt-2.5 flex items-center gap-3 rounded-[26px] px-4 py-3"
              style={{
                background: 'linear-gradient(150deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04))',
                border: '1px solid rgba(255,255,255,0.13)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div className="grid h-9 w-9 place-items-center rounded-full" style={{ background: 'linear-gradient(160deg,#ff7f9c,#c8324d)' }}>
                <Siren size={17} color="#ffffff" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-semibold">{L(lang, 'Police scanner', '경찰 무전')}</div>
                <div className="mt-0.5 truncate text-[10.5px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {L(lang, '44th St · armored vehicle pursuit · 0.4 mi', '44번가 · 장갑차 추격 · 0.4마일')}
                </div>
              </div>
              <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.4)' }}>00:03</span>
            </div>

            {/* a quiet calendar reminder — grey glass, no colour, no badge */}
            <div
              className="mt-2.5 flex items-start gap-3 rounded-[26px] px-4 py-3"
              style={{
                background: 'linear-gradient(150deg, rgba(255,255,255,0.075), rgba(255,255,255,0.022))',
                border: '1px solid rgba(255,255,255,0.09)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: 'linear-gradient(160deg,#5c6a80,#272f3d)', border: '1px solid rgba(255,255,255,0.10)' }}>
                <Bell size={15} color="#dde5f1" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2 text-[8.5px] tracking-[0.16em]" style={{ color: 'rgba(255,255,255,0.38)' }}>
                  <span className="truncate">REMINDER · {L(lang, 'Yearly', '매년')}</span>
                  <span className="shrink-0 tabular-nums">{L(lang, 'today', '오늘')} 09:00</span>
                </div>
                <div className="mt-1 text-[11.5px] font-medium" style={{ color: 'rgba(240,244,250,0.92)' }}>
                  {L(lang, 'Buy flowers for Aunt May', '메이 숙모 꽃 사다 주기')}
                </div>
                <div className="mt-0.5 text-[10px]" style={{ color: 'rgba(255,255,255,0.42)' }}>
                  {L(lang, 'Yearly · Memorial', '매년 · 기일')}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1" />

          {/* One UI bottom: swipe up to open, fingerprint hint */}
          <div className="px-6 pb-5">
            <button type="button" onClick={unlock} className="tap mx-auto flex w-full flex-col items-center gap-2.5" aria-label={L(lang, 'Swipe up to unlock', '밀어 올려 잠금 해제')}>
              <span className="anim-float grid h-11 w-11 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)' }}>
                <Lock size={17} color="#ffffff" />
              </span>
              <span className="flex flex-col items-center gap-1 text-[11.5px]" style={{ color: 'rgba(255,255,255,0.72)' }}>
                <ChevronUp size={16} className="anim-pulse-soft" />
                {L(lang, 'Swipe up to unlock', '밀어 올려 잠금 해제')}
              </span>
            </button>
            <div className="mt-3 text-center text-[10px]" style={{ color: 'rgba(255,255,255,0.34)' }}>
              {L(lang, 'NIGHT SHIFT · 00:03', '나이트 시프트 · 00:03')}
            </div>
          </div>
        </div>
        {slid && <div className="pointer-events-none absolute inset-0 z-30" style={{ background: '#05070c', animation: 'pp-fade-up 160ms ease-out both' }} />}
      </div>
    )
  }

  return (
    <div className="absolute inset-0 z-20 overflow-hidden">
      <Wallpaper era={era} />
      <div className="relative z-10 flex h-full flex-col text-white">
        <StatusBar era={era} light />
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-10">
          <Lock size={15} className="mb-2 opacity-70" />
          <div
            style={{
              fontSize: 74,
              lineHeight: 1,
              fontWeight: 200,
              letterSpacing: '-0.03em',
              textShadow: '0 2px 18px rgba(0,0,0,0.45)',
            }}
          >
            {meta.clock}
          </div>
          <div className="mt-2 text-[13px] tracking-wide opacity-90">{L(lang, meta.dateLabel, meta.dateLabelKo)}</div>
          <div className="mt-5 flex items-center gap-2 text-[10px] opacity-75">
            <span className="h-px w-8 bg-white/40" />
            <span>{L(lang, 'EXPOSED D+1 · QUEENS', '정체 폭로 D+1 · QUEENS')}</span>
            <span className="h-px w-8 bg-white/40" />
          </div>
        </div>

        <div className="px-5 pb-5">
          <div className="mb-1">
            <SlideToUnlock
              compact
              onUnlock={unlock}
              label={L(lang, 'Slide to unlock', '밀어서 잠금 해제')}
            />
          </div>
          <div className="mt-3 text-center text-[9px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
            {L(lang, 'Queens, New York', '뉴욕 퀸즈')}
          </div>
        </div>
      </div>
    </div>
  )
}
