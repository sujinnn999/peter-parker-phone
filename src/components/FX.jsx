import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SkipForward } from 'lucide-react'
import { useLang, L } from './Lang'

/* ------------------------------------------------------------- ash canvas */
function useAshCanvas(active) {
  const ref = useRef(null)
  useEffect(() => {
    if (!active) return undefined
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const W = (canvas.width = 404)
    const H = (canvas.height = 824)
    let raf = 0
    let stopped = false
    const parts = Array.from({ length: 240 }).map(() => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.5 + Math.random() * 2.4,
      vy: 0.25 + Math.random() * 0.85,
      vx: -0.35 + Math.random() * 0.7,
      a: 0.15 + Math.random() * 0.6,
      w: Math.random() * Math.PI * 2,
    }))
    const draw = () => {
      if (stopped) return
      ctx.clearRect(0, 0, W, H)

      parts.forEach((p) => {
        p.w += 0.02
        p.x += p.vx + Math.sin(p.w) * 0.55
        p.y -= p.vy
        p.a *= 0.998
        if (p.y < -10 || p.x < -10 || p.x > W + 10) {
          p.y = H + Math.random() * 40
          p.x = Math.random() * W
          p.a = 0.15 + Math.random() * 0.55
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${170 + Math.random() * 50 | 0},${165 + Math.random() * 45 | 0},${160 + Math.random() * 40 | 0},${p.a * 0.65})`
        ctx.fill()
      })

      // film noise
      for (let i = 0; i < 90; i += 1) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4)
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      stopped = true
      cancelAnimationFrame(raf)
    }
  }, [active])
  return ref
}

export function AshFX({ onSwitch, onDone }) {
  const { lang } = useLang()
  const canvasRef = useAshCanvas(true)
  const [step, setStep] = useState(0)
  const [out, setOut] = useState(false)
  const done = useRef(false)

  const finish = (early) => {
    if (done.current) return
    done.current = true
    if (early) {
      onSwitch()
      onDone()
      return
    }
  }

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 900)
    const t2 = setTimeout(() => setStep(2), 2600)
    const t3 = setTimeout(() => setStep(3), 3900)
    const t4 = setTimeout(() => {
      if (!done.current) {
        done.current = true
        onSwitch()
      }
      setOut(true)
    }, 4100)
    const t5 = setTimeout(() => onDone(), 4900)
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className="absolute inset-0 z-[95] overflow-hidden"
      style={{ opacity: out ? 0 : 1, transition: 'opacity 700ms ease' }}
    >
      <div className="absolute inset-0">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ width: '100%', height: '100%' }} />
      </div>
      <div className="absolute inset-0 bg-black" style={{ opacity: step >= 2 ? 0.94 : step >= 1 ? 0.74 : 0.18, transition: 'opacity 1400ms ease' }} />
      {/* vignette */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(75% 60% at 50% 45%, transparent 0%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.92) 100%)' }} />

      {/* cracking glass */}
      <svg viewBox="0 0 404 824" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden style={{ opacity: step >= 1 ? 0.85 : 0, transition: 'opacity 700ms' }}>
        <g stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" fill="none" style={{ strokeDasharray: 600, strokeDashoffset: step >= 1 ? 0 : 600, transition: 'stroke-dashoffset 1.6s ease' }}>
          <path d="M70 90 L150 210 L120 300 L210 420 L180 560 L260 700" />
          <path d="M150 210 L60 250 L30 380" />
          <path d="M210 420 L330 380 L390 460" />
          <path d="M180 560 L90 640 L60 760" />
          <path d="M260 700 L350 760 L360 824" />
          <path d="M120 300 L230 280 L300 180" />
          <path d="M300 180 L390 120" />
        </g>
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="0.6" fill="none">
          <path d="M150 210 L180 260 L150 300" />
          <path d="M210 420 L260 380 L300 400" />
          <path d="M180 560 L220 520 L260 540" />
        </g>
      </svg>

      {/* quote */}
      <div className="absolute inset-x-6 top-[30%] z-20 text-center" style={{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 1200ms ease', background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.78) 18%, rgba(0,0,0,0.78) 82%, transparent 100%)', padding: '26px 0' }}>
        <div className="text-[8px] tracking-[0.4em] text-white/60">I DON’T FEEL SO GOOD</div>
        <div className="mt-2 text-[18px] font-light leading-relaxed text-white" style={{ textShadow: '0 0 24px rgba(255,255,255,0.25)' }}>“Mr. Stark, I don’t feel so good…”</div>
        <div className="mt-1 text-[11px] leading-relaxed text-white/80">{L(lang, '“Mr. Stark, I don’t feel so good…”', '“스타크 씨, 나 좀 이상해요…”')}</div>
        <div className="mt-3 text-[10px] italic text-white/45">“I don’t wanna go.”</div>
      </div>

      {/* ash drifting overlay */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {Array.from({ length: 46 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              bottom: `${-10 + (i * 13) % 40}%`,
              width: 1 + (i % 4),
              height: 1 + (i % 4),
              background: `rgba(${190 + (i % 40)},${185 + (i % 30)},${180 + (i % 20)},${0.25 + (i % 5) * 0.1})`,
              animation: `pp-rise ${5 + (i % 6)}s linear ${(i % 9) * 0.25}s infinite`,
            }}
          />
        ))}
      </div>

      {/* 5 years later */}
      <div className="absolute inset-x-0 bottom-[22%] z-20 text-center" style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 900ms ease' }}>
        <div className="text-[7px] tracking-[0.45em] text-white/35">2018 · 04 · 27</div>
        <div className="mt-2 text-[13px] tracking-[0.32em] text-white/80">5 YEARS LATER</div>
        <div className="mt-1 text-[8px] tracking-[0.18em] text-white/40">{L(lang, 'and nothing was ever the same', '그리고 아무것도 예전 같지 않았다')}</div>
      </div>

      {/* white flash */}
      <div className="pointer-events-none absolute inset-0 z-30 bg-white" style={{ opacity: step >= 3 ? 1 : 0, transition: 'opacity 500ms ease' }} />

      <button
        type="button"
        onClick={() => finish(true)}
        className="tap absolute bottom-4 right-3 z-40 flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[8px] text-white/60"
        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}
      >
        SKIP <SkipForward size={9} />
      </button>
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

      <button
        type="button"
        onClick={finish}
        className="tap absolute bottom-4 right-3 z-40 flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[8px] text-white/60"
        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}
      >
        SKIP <SkipForward size={9} />
      </button>
    </div>
  )
}

/* ------------------------------------------------------------ glitch nav */
export function GlitchFX({ onSwitch, onDone }) {
  const { lang } = useLang()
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
