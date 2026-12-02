import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Phone, PhoneOff, Mic, MicOff, Volume2, VolumeX, Pause, Play, Radio } from 'lucide-react'
import { Silhouette } from './Art'
import { CONTACTS } from '../data/master'
import { T, fmtDuration } from './theme'

function useCallAudio(muted) {
  const ctxRef = useRef(null)
  const ringRef = useRef(null)
  const lastCue = useRef(-1)

  const ensure = useCallback(() => {
    if (typeof window === 'undefined') return null
    try {
      if (!ctxRef.current) {
        const AC = window.AudioContext || window.webkitAudioContext
        if (!AC) return null
        ctxRef.current = new AC()
      }
      if (ctxRef.current.state === 'suspended') ctxRef.current.resume().catch(() => {})
      return ctxRef.current
    } catch {
      return null
    }
  }, [])

  const tone = useCallback(
    (freq, dur = 0.12, delay = 0, gain = 0.035, type = 'sine') => {
      if (muted) return
      const ctx = ensure()
      if (!ctx) return
      try {
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        o.type = type
        o.frequency.value = freq
        const t0 = ctx.currentTime + delay
        g.gain.setValueAtTime(0, t0)
        g.gain.linearRampToValueAtTime(gain, t0 + 0.02)
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
        o.connect(g).connect(ctx.destination)
        o.start(t0)
        o.stop(t0 + dur + 0.02)
      } catch {
        /* ignore */
      }
    },
    [muted, ensure],
  )

  const startRing = useCallback(() => {
    if (muted) return
    stopRing()
    const pattern = () => {
      tone(880, 0.2, 0, 0.045, 'sine')
      tone(660, 0.2, 0.24, 0.045, 'sine')
      tone(880, 0.2, 0.6, 0.03, 'sine')
    }
    pattern()
    ringRef.current = setInterval(pattern, 2000)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted, tone])

  const stopRing = useCallback(() => {
    if (ringRef.current) {
      clearInterval(ringRef.current)
      ringRef.current = null
    }
  }, [])

  const cueBlip = useCallback(
    (idx) => {
      if (idx === lastCue.current) return
      lastCue.current = idx
      tone(1200, 0.05, 0, 0.018, 'triangle')
    },
    [tone],
  )

  useEffect(() => () => stopRing(), [stopRing])

  return { startRing, stopRing, cueBlip, ensure, tone }
}

export default function CallScreen({ era, call, mode = 'incoming', onClose }) {
  const theme = T[era]
  const is16 = era === '2016'
  const is30 = era === '2030'
  const contact = CONTACTS[call.person]
  const mutedInit = false
  const [muted, setMuted] = useState(mutedInit)
  const audio = useCallAudio(muted)

  const initial = useMemo(() => {
    if (mode === 'missed') return 'missed'
    if (call.noAnswer) return 'dialing'
    if (mode === 'play' || call.kind === 'voicemail') return 'voicemail'
    if (mode === 'outgoing') return 'dialing'
    return 'incoming'
  }, [mode, call])

  const [phase, setPhase] = useState(initial)
  const [elapsed, setElapsed] = useState(0)
  const [paused, setPaused] = useState(false)
  const [connectedAt, setConnectedAt] = useState(null)
  const listRef = useRef(null)
  const cueRefs = useRef([])
  const tickRef = useRef(null)
  const [activeCue, setActiveCue] = useState(-1)

  const cues = call.cues || []
  const total = (cues.length ? cues[cues.length - 1].t + 4 : 0) + (call.kind === 'voicemail' ? 0.5 : 0)

  /* ring / connect tones */
  useEffect(() => {
    if (phase === 'incoming') {
      audio.startRing()
    } else {
      audio.stopRing()
    }
    return () => audio.stopRing()
  }, [phase, audio])

  /* timer */
  useEffect(() => {
    const running = ['active', 'voicemail', 'dialing'].includes(phase)
    if (!running) {
      if (tickRef.current) clearInterval(tickRef.current)
      return undefined
    }
    let last = Date.now()
    tickRef.current = setInterval(() => {
      const now = Date.now()
      const delta = (now - last) / 1000
      last = now
      if (paused) return
      setElapsed((e) => {
        const next = e + delta
        if (phase === 'dialing' && call.noAnswer && next > 3.4) {
          setPhase('noanswer')
          return 0
        }
        if (phase === 'active' && total > 0 && next > total + 1.5) {
          setPhase('ended')
          return next
        }
        if (phase === 'voicemail' && total > 0 && next > total + 0.8) {
          setPhase('ended')
          return next
        }
        return next
      })
    }, 100)
    return () => clearInterval(tickRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, paused, call.noAnswer, total])

  /* cue index + scroll */
  useEffect(() => {
    if (!cues.length) return
    let idx = -1
    cues.forEach((c, i) => {
      if (elapsed >= c.t) idx = i
    })
    if (idx !== activeCue) {
      setActiveCue(idx)
      if (idx >= 0) audio.cueBlip(idx)
      const node = cueRefs.current[idx]
      if (node && node.scrollIntoView) {
        try {
          node.scrollIntoView({ block: 'center', behavior: 'smooth' })
        } catch {
          /* ignore */
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed, cues])

  useEffect(() => {
    if (phase === 'active' || phase === 'voicemail') setConnectedAt(Date.now())
  }, [phase])

  const answer = () => {
    audio.ensure()
    audio.stopRing()
    audio.tone(880, 0.12, 0, 0.03)
    audio.tone(1320, 0.16, 0.1, 0.03)
    setElapsed(0)
    setPhase(call.kind === 'voicemail' ? 'voicemail' : 'active')
  }

  const hangup = () => {
    setPhase('ended')
  }

  const ended = phase === 'ended'
  const displayTime = elapsed

  const bg = (
    <div className="absolute inset-0" style={{ background: '#05060a' }}>
      <Silhouette contact={contact} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.92) 100%)' }} />
      {is30 && <div className="hud-grid absolute inset-0 opacity-40" />}
      {is30 && <div className="scanlines absolute inset-0 opacity-40" />}
    </div>
  )

  /* --------------------------------------------------------- missed call */
  if (phase === 'missed') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {bg}
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
          <div className="text-center">
            <div className="text-[9px] tracking-[0.24em] opacity-70">MISSED CALL</div>
            <div className="mt-1 text-[22px] font-semibold tracking-wide">{contact.name.toUpperCase()}</div>
            <div className="mt-1 text-[10px] opacity-60">{contact.phone}</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] opacity-80">부재중 전화</div>
            <div className="mt-1 text-[11px] opacity-55">{call.date} {call.time} · 음성 없음</div>
            <div className="mt-4 rounded-lg px-4 py-3 text-[10px] leading-relaxed" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
              {call.note}
            </div>
          </div>
          <button type="button" onClick={onClose} className="tap rounded-full px-6 py-3 text-[12px]" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
            닫기
          </button>
        </div>
      </div>
    )
  }

  /* ------------------------------------------------------------ no answer */
  if (phase === 'noanswer') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {bg}
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
          <div className="text-center">
            <div className="text-[9px] tracking-[0.24em] opacity-70">CALL ENDED</div>
            <div className="mt-1 text-[22px] font-semibold tracking-wide">{contact.name.toUpperCase()}</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] opacity-85">응답 없음</div>
            <div className="mt-1 text-[10px] opacity-55">벨 5회 · 자동 응답</div>
          </div>
          <div className="flex w-full gap-2">
            <button type="button" onClick={() => { setPhase('dialing'); setElapsed(0) }} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(52,199,89,0.9)' }}>
              다시 걸기
            </button>
            <button type="button" onClick={onClose} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
              닫기
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* -------------------------------------------------------------- ended */
  if (ended) {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {bg}
        <div className="relative flex h-full flex-col items-center justify-center gap-3 px-8 text-center text-white">
          <div className="text-[9px] tracking-[0.24em] opacity-60">{call.kind === 'voicemail' ? 'VOICEMAIL ENDED' : 'CALL ENDED'}</div>
          <div className="text-[20px] font-semibold">{contact.name.toUpperCase()}</div>
          <div className="font-mono text-[26px] font-light tabular-nums">{fmtDuration(displayTime)}</div>
          <div className="mt-1 text-[10px] opacity-60">{call.note}</div>
          <button type="button" onClick={onClose} className="tap mt-6 rounded-full px-8 py-3 text-[12px]" style={{ background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)' }}>
            닫기
          </button>
        </div>
      </div>
    )
  }

  /* ----------------------------------------------------------- incoming */
  if (phase === 'incoming') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {bg}
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-8 text-white">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-[9px] tracking-[0.26em] opacity-80">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 anim-blink" />
              INCOMING CALL
            </div>
            <div className={`mt-2 text-[26px] font-semibold tracking-[0.06em] ${is30 ? 'neon-text' : ''}`}>{contact.name.toUpperCase()}</div>
            <div className="mt-1 text-[10px] opacity-65">{contact.phone} · {call.kind === 'radio' ? 'POLICE BAND' : 'mobile'}</div>
            <div className="mt-4 flex items-end gap-1 opacity-70">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="w-[2px] rounded-full bg-white/70" style={{ height: 6 + ((i * 7) % 16), animation: `pp-blink ${1 + (i % 5) * 0.18}s ease-in-out infinite` }} />
              ))}
            </div>
          </div>

          <div className="flex w-full items-center justify-around pb-2">
            <button type="button" onClick={() => { setPhase('ended') }} className="tap flex flex-col items-center gap-2">
              <span className="grid h-16 w-16 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#ff6b6b,#c8102e)', boxShadow: '0 10px 24px rgba(200,16,46,0.4)' }}>
                <PhoneOff size={24} />
              </span>
              <span className="text-[10px] opacity-80">거절</span>
            </button>
            <button type="button" onClick={answer} className="tap flex flex-col items-center gap-2">
              <span className="relative grid h-16 w-16 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#5ee27a,#1f9e3a)', boxShadow: '0 10px 24px rgba(31,158,58,0.45)' }}>
                <span className="anim-ring absolute inset-0 rounded-full" style={{ border: '2px solid rgba(94,226,122,0.6)' }} />
                <Phone size={24} />
              </span>
              <span className="text-[10px] opacity-80">응답</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* --------------------------------------------------------- active call */
  const isVM = phase === 'voicemail'
  const isDial = phase === 'dialing'
  return (
    <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
      {bg}
      <div className="relative flex h-full flex-col text-white">
        {/* top */}
        <div className="flex items-center justify-between px-4 pt-3 text-[9px] tracking-[0.14em]">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: isDial ? '#ffcf5a' : is30 ? '#00e5ff' : '#5ee27a' }} />
            <span style={{ color: is30 ? '#7ef0ff' : '#fff', opacity: 0.85 }}>
              {isDial ? 'CALLING…' : call.kind === 'radio' ? 'POLICE BAND · 155.475' : 'NO SERVICE'}
            </span>
          </div>
          <div className="flex items-center gap-2 opacity-70">
            {is30 && <Radio size={11} />}
            <span className="tabular-nums">{fmtDuration(displayTime)}</span>
          </div>
        </div>

        <div className="mt-1 flex flex-col items-center">
          <div className={`text-[18px] font-semibold tracking-[0.08em] ${is30 ? 'neon-text' : ''}`}>{contact.name.toUpperCase()}</div>
          <div className="text-[9px] opacity-60">{isVM ? '음성사서함 재생 중' : isDial ? '연결 중…' : call.kind === 'radio' ? '암호화 무전 연결' : '통화 중'}</div>
          {isVM && (
            <div className="mt-2 h-[3px] w-40 overflow-hidden rounded-full bg-white/20">
              <div style={{ width: `${Math.min(100, (elapsed / Math.max(1, total)) * 100)}%`, height: '100%', background: is30 ? '#00e5ff' : '#fff' }} />
            </div>
          )}
        </div>

        {/* subtitles */}
        <div ref={listRef} className="mask-fade mt-3 flex-1 overflow-y-auto no-scrollbar px-3 pb-2">
          <div className="space-y-1.5 py-4">
            {cues.map((c, i) => {
              const active = i === activeCue
              const past = i < activeCue
              return (
                <div
                  key={`${c.t}-${i}`}
                  ref={(n) => { cueRefs.current[i] = n }}
                  className="transition-all duration-300"
                  style={{
                    opacity: active ? 1 : past ? 0.38 : 0.6,
                    transform: active ? 'scale(1)' : 'scale(0.985)',
                  }}
                >
                  <div
                    className="rounded-xl px-3 py-2"
                    style={{
                      background: active
                        ? is30
                          ? '#000a10'
                          : is16
                            ? '#ffffff'
                            : '#101014'
                        : is30
                          ? '#04070b'
                          : '#06080c',
                      border: active
                        ? is30
                          ? '1px solid rgba(0,229,255,0.55)'
                          : is16
                            ? '1px solid #2a6f8a'
                            : '1px solid rgba(255,255,255,0.28)'
                        : '1px solid rgba(255,255,255,0.08)',
                      boxShadow: active ? (is30 ? '0 0 22px rgba(0,229,255,0.18)' : '0 8px 24px rgba(0,0,0,0.45)') : 'none',
                      color: active && is16 ? '#14202c' : '#fff',
                    }}
                  >
                    <div className="flex items-center gap-1.5 text-[7.5px] tracking-[0.16em]" style={{ color: active ? (is16 ? '#6a7a88' : is30 ? '#7ef0ff' : 'rgba(255,255,255,0.65)') : 'rgba(255,255,255,0.45)' }}>
                      <span className="tabular-nums">{fmtDuration(c.t)}</span>
                      <span>·</span>
                      <span>{c.s}</span>
                    </div>
                    <div className="mt-0.5 text-[11.5px] font-medium leading-snug" style={{ fontFamily: is30 ? T['2030'].font : undefined }}>
                      {c.en}
                    </div>
                    <div className="mt-0.5 text-[10px] leading-snug" style={{ color: active ? (is16 ? '#4a5a68' : is30 ? '#8fd3e8' : 'rgba(255,255,255,0.7)') : 'rgba(255,255,255,0.45)' }}>
                      {c.ko}
                    </div>
                  </div>
                </div>
              )
            })}
            {!cues.length && (
              <div className="py-16 text-center text-[11px] opacity-60">재생할 음성이 없습니다.</div>
            )}
          </div>
        </div>

        {/* bottom controls */}
        <div className="px-6 pb-5">
          <div className="mb-3 flex items-center justify-center gap-6 text-[9px] opacity-70">
            <button type="button" onClick={() => setMuted((m) => !m)} className="tap grid h-10 w-10 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label="음소거">
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            {isVM && (
              <button type="button" onClick={() => setPaused((p) => !p)} className="tap grid h-10 w-10 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label="일시정지">
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            <div className="text-[9px]">{muted ? 'MUTED' : 'SYNCED CAPTIONS'}</div>
          </div>
          <button type="button" onClick={hangup} className="tap mx-auto flex flex-col items-center gap-1.5">
            <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#ff6b6b,#c8102e)', boxShadow: '0 10px 24px rgba(200,16,46,0.45)' }}>
              <PhoneOff size={22} />
            </span>
            <span className="text-[9px] opacity-75">통화 종료</span>
          </button>
        </div>
      </div>
    </div>
  )
}
