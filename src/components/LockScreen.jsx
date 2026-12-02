import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Delete, Lock, Fingerprint, ChevronUp, ChevronRight } from 'lucide-react'
import { StatusBar } from './Chrome'
import { SpiderEmblem } from './Art'
import { T } from './theme'
import { useLang, L } from './Lang'
import Wall2016 from './Wall2016'

/** The 2016 3GS shows the film prop's lock screen: 11:42, Friday October 14. */
const LOCK16 = { clock: '11:42', date: 'Friday, October 14', dateKo: '10월 14일 금요일' }

function Wallpaper({ era }) {
  if (era === '2016') return <Wall2016 />
  if (era === '2030') {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(100% 70% at 50% 12%, #12243a 0%, #060a12 50%, #02040a 100%)' }}>
        <div className="hud-grid absolute inset-0 opacity-60" />
        <div className="absolute -left-16 top-24 h-56 w-56 rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.22), transparent 65%)' }} />
        <div className="absolute -right-10 top-64 h-64 w-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.18), transparent 65%)' }} />
        <div className="absolute inset-x-0 top-[38%] flex justify-center opacity-30">
          <SpiderEmblem size={190} color="#00e5ff" />
        </div>
        <div className="scanlines absolute inset-0 opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(180deg,transparent,rgba(0,0,0,0.7))' }} />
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

function Dots({ n }) {
  return (
    <div className="flex items-center justify-center gap-3.5">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          style={{
            width: 12,
            height: 12,
            borderRadius: 99,
            border: '1.5px solid currentColor',
            background: i < n ? 'currentColor' : 'transparent',
            transition: 'background 120ms, transform 120ms',
            transform: i < n ? 'scale(1.06)' : 'scale(1)',
            opacity: i < n ? 1 : 0.55,
          }}
        />
      ))}
    </div>
  )
}

export default function LockScreen({ era, meta, onUnlock }) {
  const theme = T[era]
  const { lang } = useLang()
  const [stage, setStage] = useState('cover')
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [slid, setSlid] = useState(false)

  const press = useCallback(
    (k) => {
      if (k === 'del') {
        setPin((p) => p.slice(0, -1))
        return
      }
      if (pin.length >= 4) return
      const next = pin + k
      setPin(next)
      if (next.length === 4) {
        if (next === meta.passcode) {
          setTimeout(() => onUnlock(), 320)
        } else {
          setError(true)
          setTimeout(() => {
            setError(false)
            setPin('')
          }, 600)
        }
      }
    },
    [pin, meta.passcode, onUnlock],
  )

  useEffect(() => {
    if (stage !== 'keypad') return undefined
    const onKey = (e) => {
      if (/^[0-9]$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') press('del')
      else if (e.key === 'Escape') setStage('cover')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stage, press])

  const unlockCover = () => {
    setSlid(true)
    setTimeout(() => setStage('keypad'), 280)
  }

  /* ------------------------------------------------------------- keypad */
  if (stage === 'keypad') {
    const is16 = era === '2016'
    const is30 = era === '2030'
    return (
      <div className={`absolute inset-0 z-20 flex flex-col ${error ? 'anim-shake' : ''}`}>
        <Wallpaper era={era} />
        {is16 && (
          <div className="absolute inset-0 z-[1]" style={{ background: 'linear-gradient(180deg, rgba(2,8,26,0.55) 0%, rgba(2,8,26,0.72) 45%, rgba(1,4,14,0.82) 100%)' }} />
        )}
        <div className={`relative z-10 flex flex-1 flex-col ${is16 ? 'text-white' : is30 ? 'text-[#d9f6ff]' : 'text-white'}`}>
          <StatusBar era={era} light />
          <div className="mt-4 flex flex-col items-center">
            <div className="mb-1 text-[10px] tracking-[0.2em] opacity-70">{is16 ? 'ENTER PASSCODE' : is30 ? 'DECRYPT // 4-DIGIT' : L(lang, 'ENTER PASSCODE', '암호 입력')}</div>
            <div className={`mb-3 text-[26px] font-light ${is30 ? 'neon-text' : ''}`}>{meta.clock}</div>
            <div style={{ color: error ? '#ff5a6a' : undefined }}>
              <Dots n={pin.length} />
            </div>
            <div className="mt-2 h-4 text-[10px]" style={{ color: error ? '#ff8a95' : 'rgba(255,255,255,0.65)' }}>
              {error ? L(lang, 'Wrong passcode', '암호가 틀렸습니다') : pin.length === 4 ? L(lang, 'Unlocking…', '해제 중…') : ''}
            </div>
          </div>

          <div className="mt-auto px-4 pb-6">
            {showHint && (
              <div className="anim-fade-up mx-auto mb-3 max-w-[260px] rounded-lg px-3 py-2 text-center text-[10.5px]" style={{ background: 'rgba(0,0,0,0.45)', color: '#ffe8a8' }}>
                {L(lang, `Hint · ${meta.hint}`, `힌트 · ${meta.hintKo || meta.hint}`)}
              </div>
            )}
            <div className="grid grid-cols-3 gap-x-6 gap-y-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) => (
                <KeyBtn key={k} era={era} onClick={() => press(k)}>{k}</KeyBtn>
              ))}
              <button type="button" onClick={() => setShowHint((v) => !v)} className="tap mx-auto text-[11px] opacity-80" style={{ width: 68, height: 56 }}>
                {L(lang, 'Hint', '힌트')}
              </button>
              <KeyBtn era={era} onClick={() => press('0')}>0</KeyBtn>
              <button type="button" onClick={() => press('del')} className="tap mx-auto grid place-items-center opacity-90" style={{ width: 68, height: 56 }} aria-label={L(lang, 'Delete', '지우기')}>
                <DeleteBar era={era} />
              </button>
            </div>
            <button type="button" onClick={() => { setStage('cover'); setPin('') }} className="tap mx-auto mt-3 block text-[10.5px] opacity-60">
              {L(lang, 'Cancel', '취소')}
            </button>
          </div>
        </div>
      </div>
    )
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
              onUnlock={unlockCover}
              label={L(lang, 'Slide to unlock', '밀어서 잠금해제')}
            />
            <div className="mt-2.5 text-center" style={{ fontSize: 9.5, letterSpacing: '0.02em', color: 'rgba(220,230,245,0.55)' }}>
              {L(lang, 'Aunt May’s old phone · the passcode is my birthday', '메이 이모의 헌 폰 · 암호는 내 생일')}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0 z-20 overflow-hidden">
      <Wallpaper era={era} />
      <div className={`relative z-10 flex h-full flex-col ${era === '2030' ? 'text-[#d9f6ff]' : 'text-white'}`}>
        <StatusBar era={era} light />
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-10">
          {era === '2024' && <Lock size={15} className="mb-2 opacity-70" />}
          {era === '2030' && <div className="mb-3 text-[9px] tracking-[0.5em] text-[#7ef0ff] opacity-80">PETER OS 3.0</div>}
          <div
            className={era === '2030' ? 'neon-text' : ''}
            style={{
              fontSize: era === '2016' ? 66 : 74,
              lineHeight: 1,
              fontWeight: era === '2016' ? 300 : 200,
              letterSpacing: '-0.03em',
              textShadow: era === '2030' ? '0 0 14px rgba(0,229,255,0.6)' : '0 2px 18px rgba(0,0,0,0.45)',
              fontFamily: era === '2030' ? T[era].font : undefined,
            }}
          >
            {meta.clock}
          </div>
          <div className="mt-2 text-[13px] tracking-wide opacity-90">{L(lang, meta.dateLabel, meta.dateLabelKo)}</div>
          {era === '2030' && (
            <div className="mt-1 text-[9px] tracking-[0.28em] text-[#6c8ea3]">HELL’S KITCHEN · 00:03:12</div>
          )}
          {era === '2024' && (
            <div className="mt-5 flex items-center gap-2 text-[10px] opacity-75">
              <span className="h-px w-8 bg-white/40" />
              <span>{L(lang, 'EXPOSED D+1 · QUEENS', '정체 폭로 D+1 · QUEENS')}</span>
              <span className="h-px w-8 bg-white/40" />
            </div>
          )}
        </div>

        {/* slide to unlock */}
        <div className="px-5 pb-5">
          {era === '2016' ? (
            <SlideToUnlock compact onUnlock={unlockCover} label={L(lang, 'Slide to unlock', '밀어서 잠금 해제')} />
          ) : era === '2030' ? (
            <button type="button" onClick={unlockCover} className="tap group mx-auto mb-2 flex flex-col items-center gap-2">
              <span className="relative grid h-14 w-14 place-items-center rounded-full" style={{ border: '1px solid rgba(0,229,255,0.35)', background: 'rgba(0,229,255,0.05)', boxShadow: '0 0 24px rgba(0,229,255,0.18)' }}>
                <span className="anim-ring absolute inset-0 rounded-full" style={{ border: '1px solid rgba(0,229,255,0.4)' }} />
                <Fingerprint size={26} color="#7ef0ff" />
              </span>
              <span className="text-[9px] tracking-[0.32em] text-[#7ef0ff]">TAP TO DECRYPT</span>
            </button>
          ) : (
            <div className="mb-1">
              <SlideToUnlock
                compact
                onUnlock={unlockCover}
                label={L(lang, 'Slide to unlock', '밀어서 잠금 해제')}
              />
            </div>
          )}
          <div className="mt-3 text-center text-[9px]" style={{ color: era === '2030' ? 'rgba(126,240,255,0.5)' : 'rgba(255,255,255,0.45)' }}>
            {era === '2016' ? L(lang, 'Aunt May’s old phone · the passcode is my birthday', '메이 이모의 헌 폰 · 암호는 내 생일') : era === '2024' ? L(lang, 'The passcode is still my birthday', '암호는 아직 내 생일') : L(lang, 'A number kept so I wouldn’t forget', '잊지 않기 위해 남겨둔 번호')}
          </div>
        </div>
      </div>
      {stage === 'cover' && (
        <div className="pointer-events-none absolute bottom-[92px] left-0 right-0 z-10 text-center">
          <span className="rounded-full px-2 py-1 text-[8.5px] tracking-[0.18em]" style={{ background: 'rgba(0,0,0,0.3)', color: 'rgba(255,255,255,0.55)' }}>
            {era === '2030' ? 'TAP TO DECRYPT' : 'DRAG TO UNLOCK'}
          </span>
        </div>
      )}
    </div>
  )
}

function KeyBtn({ era, children, onClick }) {
  const is16 = era === '2016'
  const is30 = era === '2030'
  return (
    <button
      type="button"
      onClick={onClick}
      className="tap mx-auto grid place-items-center rounded-full transition-transform active:scale-95"
      style={{
        width: 68,
        height: 56,
        fontSize: is30 ? 20 : 24,
        fontWeight: is16 ? 600 : 300,
        color: is30 ? '#d8f6ff' : '#fff',
        background: is16
          ? 'linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.10))'
          : is30
            ? 'rgba(0,229,255,0.05)'
            : 'rgba(255,255,255,0.16)',
        border: is16 ? '1px solid rgba(255,255,255,0.32)' : is30 ? '1px solid rgba(0,229,255,0.22)' : '0.5px solid rgba(255,255,255,0.18)',
        boxShadow: is16 ? 'inset 0 1px 0 rgba(255,255,255,0.3), 0 1px 2px rgba(0,0,0,0.4)' : is30 ? 'inset 0 0 12px rgba(0,229,255,0.08)' : 'none',
        backdropFilter: 'blur(10px)',
        fontFamily: is30 ? T[era].font : undefined,
      }}
    >
      {children}
    </button>
  )
}

function DeleteBar({ era }) {
  if (era === '2030') return <Delete size={20} color="#7ef0ff" />
  return (
    <span className="flex items-center gap-1" style={{ color: '#fff' }}>
      <span style={{ width: 22, height: 13, border: '1px solid currentColor', borderRadius: 2, display: 'inline-block', opacity: 0.8, position: 'relative' }}>
        <span style={{ position: 'absolute', left: 4, top: 5, width: 12, height: 1.5, background: 'currentColor' }} />
      </span>
      <Delete size={14} />
    </span>
  )
}
