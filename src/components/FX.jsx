import React, { useEffect, useRef, useState } from 'react'
import { ChevronRight, Volume2 } from 'lucide-react'
import { useLang, L } from './Lang'

const BASE = import.meta.env.BASE_URL || './'
/* the Blip, in Peter's own footage — see public/video/blip-dust.mp4 (27.2s) */
const BLIP_VIDEO = `${BASE}video/blip-dust.mp4`
const BLIP_POSTER = `${BASE}video/blip-dust.jpg`
const BLIP_DUR = 27.2

/* --------------------------------------------------------- shared skip chip
   Every transition overlay carries the same chip in the same corner, so the
   hand already knows where it is: stop the scene, land in the new era. */
export function SkipButton({ onSkip, tone = 'light' }) {
  const { lang } = useLang()
  const label = L(lang, 'Skip', '건너뛰기')
  return (
    <button
      type="button"
      onClick={onSkip}
      className="tap absolute z-[60] flex items-center gap-1 rounded-full"
      style={{
        bottom: 22,
        right: 11,
        height: 36,
        paddingLeft: 15,
        paddingRight: 11,
        background: tone === 'gold' ? 'rgba(24,14,4,0.52)' : 'rgba(8,10,14,0.5)',
        border: tone === 'gold' ? '1px solid rgba(255,207,122,0.45)' : '1px solid rgba(255,255,255,0.34)',
        color: '#fff',
        fontSize: 11.5,
        fontWeight: 600,
        letterSpacing: '0.05em',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow: '0 8px 22px rgba(0,0,0,0.45)',
      }}
      aria-label={L(lang, 'Skip the transition', '전환 건너뛰기')}
    >
      <span>{label}</span>
      <ChevronRight size={12} strokeWidth={2.6} style={{ marginLeft: 1, opacity: 0.85 }} />
      <ChevronRight size={12} strokeWidth={2.6} style={{ marginLeft: -8, opacity: 0.85 }} />
    </button>
  )
}

/* ------------------------------------------------------------- blip overlay
   The ash scene plays under the “Mr. Stark, I don't feel so good” title: the
   footage is ultra-wide (2.2:1), so it sits as a cinema band over a blurred
   copy of itself instead of being cropped to a sliver on a 404-wide screen. */
export function AshFX({ onSwitch, onDone }) {
  const { lang } = useLang()
  const [step, setStep] = useState(0)
  const [out, setOut] = useState(false)
  const [shown, setShown] = useState(false)
  const [needSound, setNeedSound] = useState(false)
  const done = useRef(false)
  const mainRef = useRef(null)
  const ambRef = useRef(null)

  const stopAll = () => {
    ;[mainRef.current, ambRef.current].forEach((v) => {
      if (!v) return
      try {
        v.pause()
        v.muted = true
      } catch {
        /* already gone */
      }
    })
  }

  /* the skip chip: cut the scene where it stands and open the new era */
  const finish = () => {
    if (done.current) return
    done.current = true
    stopAll()
    setOut(true)
    onSwitch()
    onDone()
  }

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true))
    const beats = [
      setTimeout(() => setStep(1), 700), // “I don't feel so good”
      setTimeout(() => setStep(2), 8800), // “I don't wanna go.”
      setTimeout(() => setStep(3), 22400), // 5 YEARS LATER
      setTimeout(() => setStep(4), 26300), // white cut
      setTimeout(() => {
        if (done.current) return
        done.current = true
        stopAll()
        onSwitch()
        onDone()
      }, 26600),
    ]
    /* if the file never plays (blocked, offline) the beats still run, so the
       transition cannot leave the phone stuck on a black screen */
    const net = setTimeout(() => {
      if (done.current) return
      done.current = true
      stopAll()
      onSwitch()
      onDone()
    }, BLIP_DUR * 1000 + 1500)
    return () => {
      cancelAnimationFrame(raf)
      beats.forEach(clearTimeout)
      clearTimeout(net)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* the tap that started the transition is the best chance at sound: try
     unmuted first, and fall back to a muted loop with a “sound on” chip */
  useEffect(() => {
    const v = mainRef.current
    const a = ambRef.current
    if (a) {
      a.muted = true
      a.play().catch(() => {})
    }
    if (!v) return undefined
    v.volume = 1
    v.muted = false
    const fallback = () => {
      v.muted = true
      setNeedSound(true)
      v.play().catch(() => {})
    }
    const p = v.play()
    if (p && p.catch) p.catch(fallback)
    const t = setTimeout(() => {
      if (done.current) return
      if (v.paused) fallback()
    }, 700)
    return () => clearTimeout(t)
  }, [])

  const turnSoundOn = () => {
    const v = mainRef.current
    if (!v) return
    v.muted = false
    v.volume = 1
    setNeedSound(false)
    v.play().catch(() => setNeedSound(true))
  }

  return (
    <div
      className="absolute inset-0 z-[95] overflow-hidden bg-black"
      style={{ opacity: shown && !out ? 1 : 0, transition: 'opacity 620ms ease' }}
    >
      {/* the same footage, blown up and blurred, so the band is not a hole in the screen */}
      <video
        ref={ambRef}
        src={BLIP_VIDEO}
        poster={BLIP_POSTER}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ transform: 'scale(1.32)', filter: 'blur(24px) brightness(0.4) saturate(1.08)' }}
      />

      {/* the frame itself */}
      <div
        className="pointer-events-none absolute inset-x-0 overflow-hidden"
        style={{ top: 92, height: 226, background: '#000' }}
      >
        <video
          ref={mainRef}
          src={BLIP_VIDEO}
          poster={BLIP_POSTER}
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          style={{ objectPosition: '50% 45%' }}
        />
      </div>

      {/* dark top and bottom, so titles sit on black like a print */}
      <div className="pointer-events-none absolute inset-x-0 top-0" style={{ height: 130, background: 'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.86) 45%, transparent 100%)' }} />
      <div className="pointer-events-none absolute inset-x-0" style={{ top: 300, height: 200, background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, #000 42%, #000 100%)' }} />
      {/* vignette */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(78% 62% at 50% 38%, transparent 0%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.88) 100%)' }} />

      {/* quote */}
      <div
        className="absolute inset-x-5 z-20 text-center"
        style={{ top: 322, opacity: step >= 1 && step < 3 ? 1 : 0, transition: 'opacity 1100ms ease' }}
      >
        <div className="text-[8px] tracking-[0.4em] text-white/55">I DON’T FEEL SO GOOD</div>
        <div className="mt-2 text-[17px] font-light leading-relaxed text-white" style={{ textShadow: '0 0 24px rgba(255,255,255,0.25)' }}>
          “Mr. Stark, I don’t feel so good…”
        </div>
        <div className="mt-1 text-[11px] leading-relaxed text-white/80">{L(lang, '“Mr. Stark, I don’t feel so good…”', '“스타크 씨, 나 좀 이상해요…”')}</div>
        <div className="mt-3 text-[10px] italic text-white/50" style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 900ms ease' }}>“I don’t wanna go.”</div>
        <div className="mt-1 text-[9.5px] italic text-white/40" style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 900ms ease' }}>
          {L(lang, 'I don’t wanna go.', '가기 싫어요.')}
        </div>
      </div>

      {/* 5 years later */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: 470, opacity: step >= 3 ? 1 : 0, transition: 'opacity 900ms ease' }}>
        <div className="text-[7px] tracking-[0.45em] text-white/35">2018 · 04 · 27</div>
        <div className="mt-2 text-[14px] tracking-[0.32em] text-white/85">5 YEARS LATER</div>
        <div className="mt-2 text-[9px] tracking-[0.16em] text-white/45">{L(lang, 'and nothing was ever the same', '그리고 아무것도 예전 같지 않았다')}</div>
      </div>

      {/* the date we land on */}
      <div className="absolute inset-x-0 z-20 text-center" style={{ top: 596, opacity: step >= 3 ? 1 : 0, transition: 'opacity 1400ms ease 400ms' }}>
        <div className="text-[9px] tracking-[0.34em] text-white/30">{L(lang, 'JULY 2024 · QUEENS', '2024년 7월 · 퀸즈')}</div>
      </div>

      {/* white cut */}
      <div className="pointer-events-none absolute inset-0 z-40 bg-white" style={{ opacity: step >= 4 ? 1 : 0, transition: 'opacity 420ms ease' }} />

      {needSound && (
        <button
          type="button"
          onClick={turnSoundOn}
          className="tap absolute z-[61] flex items-center gap-1.5 rounded-full"
          style={{
            bottom: 66,
            right: 11,
            height: 34,
            paddingInline: 13,
            background: 'rgba(8,10,14,0.62)',
            border: '1px solid rgba(255,255,255,0.32)',
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 8px 22px rgba(0,0,0,0.45)',
            animation: 'pp-pulse-soft 2.4s ease-in-out infinite',
          }}
          aria-label={L(lang, 'Play the scene with sound', '소리를 켜고 장면 재생')}
        >
          <Volume2 size={13} />
          <span>{L(lang, 'Sound on', '소리 켜기')}</span>
        </button>
      )}

      <SkipButton onSkip={finish} />
    </div>
  )
}

/* --------------------------------------------------------------- spell FX */
const SPELL_NAMES = ['MAY', 'NED', 'MJ', 'HAPPY', 'TONY', 'BETTY', 'PETER PARKER']

export function SpellFX({ onSwitch, onDone }) {
  const { lang } = useLang()
  const [step, setStep] = useState(0)
  const [nameIdx, setNameIdx] = useState(0)
  const [out, setOut] = useState(false)
  const done = useRef(false)
  const [sparks] = useState(() =>
    Array.from({ length: 60 }).map((_, i) => ({
      left: (i * 29) % 100,
      delay: ((i * 7) % 30) / 10,
      dur: 2.6 + ((i * 11) % 20) / 10,
      size: 1 + (i % 3),
      gold: i % 3 !== 0,
    })),
  )

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 500)
    const t2 = setTimeout(() => setStep(2), 1200)
    const t3 = setTimeout(() => setStep(3), 2900)
    const t4 = setTimeout(() => setStep(4), 4100)
    const t5 = setInterval(() => setNameIdx((i) => (i + 1) % SPELL_NAMES.length), 260)
    const t6 = setTimeout(() => {
      if (!done.current) {
        done.current = true
        onSwitch()
      }
      setOut(true)
      clearInterval(t5)
    }, 4300)
    const t7 = setTimeout(() => onDone(), 5000)
    return () => {
      [t1, t2, t3, t4, t6, t7].forEach(clearTimeout)
      clearInterval(t5)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const finish = () => {
    if (done.current) return
    done.current = true
    onSwitch()
    onDone()
  }

  return (
    <div className="absolute inset-0 z-[95] overflow-hidden bg-black" style={{ opacity: out ? 0 : 1, transition: 'opacity 700ms ease' }}>
      {/* golden void */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 48%, rgba(80,50,10,0.55) 0%, rgba(12,6,20,0.95) 45%, #000 80%)' }} />

      {/* rune circles */}
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2" style={{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 800ms' }}>
        <svg viewBox="0 0 420 420" className="anim-spin-slow absolute inset-0 h-full w-full" aria-hidden>
          <g fill="none" stroke="#f0b45a" strokeOpacity="0.7" strokeWidth="1.1">
            <circle cx="210" cy="210" r="180" />
            <circle cx="210" cy="210" r="150" strokeOpacity="0.4" strokeDasharray="3 9" />
            <circle cx="210" cy="210" r="112" strokeOpacity="0.55" />
          </g>
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2
            const r1 = 168
            const r2 = i % 3 === 0 ? 152 : 160
            return <line key={i} x1={210 + Math.cos(a) * r1} y1={210 + Math.sin(a) * r1} x2={210 + Math.cos(a) * r2} y2={210 + Math.sin(a) * r2} stroke="#f0b45a" strokeOpacity={i % 3 === 0 ? 0.8 : 0.35} strokeWidth={i % 3 === 0 ? 2 : 1} />
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2
            return <circle key={i} cx={210 + Math.cos(a) * 180} cy={210 + Math.sin(a) * 180} r="4" fill="none" stroke="#ffd9a0" strokeOpacity="0.5" />
          })}
        </svg>
        <svg viewBox="0 0 420 420" className="anim-spin-rev absolute inset-0 h-full w-full" aria-hidden style={{ opacity: 0.7 }}>
          <g fill="none" stroke="#c06aff" strokeOpacity="0.55" strokeWidth="0.9">
            <circle cx="210" cy="210" r="96" strokeDasharray="2 7" />
            <path d="M210 60 L340 280 L80 280 Z" strokeOpacity="0.35" />
            <path d="M210 360 L80 140 L340 140 Z" strokeOpacity="0.22" />
          </g>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-24 w-24 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,200,120,0.55), transparent 70%)', filter: 'blur(6px)' }} />
        </div>
      </div>

      {/* cracks */}
      <svg viewBox="0 0 404 824" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden style={{ opacity: step >= 2 ? 0.9 : 0, transition: 'opacity 500ms' }}>
        <g stroke="#ffcf7a" strokeWidth="0.8" fill="none" strokeOpacity="0.75">
          <path d="M202 60 L180 190 L240 260 L200 400 L260 520 L180 680" />
          <path d="M180 190 L80 220 L40 330" />
          <path d="M240 260 L350 320 L380 430" />
          <path d="M200 400 L110 450 L70 560" />
          <path d="M260 520 L350 570 L360 700" />
        </g>
        <g stroke="#c06aff" strokeWidth="0.6" fill="none" strokeOpacity="0.5">
          <path d="M120 120 L160 240 L120 330" />
          <path d="M300 160 L270 280 L320 360" />
        </g>
      </svg>

      {/* sparks */}
      <div className="pointer-events-none absolute inset-0" style={{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 700ms' }}>
        {sparks.map((s, i) => (
          <span
            key={i}
            className="absolute bottom-0 block rounded-full"
            style={{
              left: `${s.left}%`,
              width: s.size,
              height: s.size * (s.gold ? 1 : 2.4),
              background: s.gold ? '#ffd18a' : '#c48aff',
              boxShadow: `0 0 6px ${s.gold ? '#ffb457' : '#a855f7'}`,
              animation: `pp-rise ${s.dur}s linear ${s.delay}s infinite`,
              opacity: 0.8,
            }}
          />
        ))}
      </div>

      {/* names dissolving */}
      <div className="absolute inset-x-0 top-[36%] z-20 flex flex-col items-center py-4" style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 500ms', background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.6) 70%, transparent)' }}>
        <div className="text-[7px] tracking-[0.44em] text-[#ffcf7a]/60">FORGET</div>
        <div key={nameIdx} className="anim-glitch-a mt-3 text-[30px] font-light tracking-[0.2em]" style={{ color: '#ffe0ae', textShadow: '0 0 18px rgba(255,180,90,0.6), 2px 0 rgba(255,45,120,0.5), -2px 0 rgba(90,169,255,0.4)' }}>
          …{SPELL_NAMES[nameIdx]}…
        </div>
        <div className="mt-2 text-[9px] tracking-[0.14em] text-white/35">{L(lang, 'Memory erases the name first', '기억이 이름부터 지워진다')}</div>
      </div>

      {/* who is peter parker */}
      <div className="absolute inset-x-0 bottom-[26%] z-20 text-center" style={{ opacity: step >= 3 ? 1 : 0, transition: 'opacity 600ms' }}>
        <div className="anim-flicker text-[14px] tracking-[0.3em] text-white" style={{ textShadow: '0 0 16px rgba(255,255,255,0.4)' }}>WHO IS PETER PARKER?</div>
        <div className="mt-2 text-[8px] tracking-[0.2em] text-[#c48aff]/70">…MJ… …NED… …MAY… …HAPPY…</div>
        <div className="mt-3 text-[8px] text-white/30">{L(lang, 'No one answers', '아무도 대답하지 않는다')}</div>
      </div>

      {/* static / glitch bands */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-40">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="absolute left-0 w-full"
            style={{
              top: `${12 + i * 17}%`,
              height: 1 + (i % 24),
              background: i % 2 ? 'rgba(255,207,122,0.35)' : 'rgba(192,106,255,0.3)',
              animation: `pp-glitch-${i % 2 ? 'a' : 'b'} ${0.18 + i * 0.04}s steps(2) infinite`,
            }}
          />
        ))}
      </div>
      <div className="scanlines pointer-events-none absolute inset-0 z-10 opacity-50" />

      {/* white wipe */}
      <div className="pointer-events-none absolute inset-0 z-30 bg-white" style={{ opacity: step >= 4 ? 1 : 0, transition: 'opacity 450ms ease' }} />

      <SkipButton onSkip={finish} tone="gold" />
    </div>
  )
}

/* ------------------------------------------------------------ glitch nav */
export function GlitchFX({ onSwitch, onDone }) {
  const done = useRef(false)
  useEffect(() => {
    const t1 = setTimeout(() => {
      if (done.current) return
      done.current = true
      onSwitch()
    }, 320)
    const t2 = setTimeout(() => onDone(), 620)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="pointer-events-none absolute inset-0 z-[95] overflow-hidden" style={{ background: 'rgba(0,0,0,0.35)' }}>
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className="absolute left-0 w-full"
          style={{
            top: `${i * 15}%`,
            height: 6 + (i % 4) * 6,
            background: i % 2 ? 'rgba(255,45,120,0.55)' : 'rgba(90,169,255,0.5)',
            mixBlendMode: 'screen',
            animation: `pp-glitch-${i % 2 ? 'a' : 'b'} ${0.12 + i * 0.02}s steps(2) infinite`,
          }}
        />
      ))}
      <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 3px)' }} />
    </div>
  )
}
