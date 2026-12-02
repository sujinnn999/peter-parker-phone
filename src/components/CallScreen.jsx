import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Phone, PhoneOff, Mic, Volume2, VolumeX, Pause, Play, Radio } from 'lucide-react'
import { Silhouette, photoSrc } from './Art'
import { CONTACTS } from '../data/master'
import { useLang, L, LangToggle } from './Lang'
import { T, fmtDuration } from './theme'

const BASE = import.meta.env.BASE_URL || './'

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
    const pattern = () => {
      tone(880, 0.2, 0, 0.04, 'sine')
      tone(660, 0.2, 0.24, 0.04, 'sine')
      tone(880, 0.2, 0.6, 0.028, 'sine')
    }
    pattern()
    if (ringRef.current) clearInterval(ringRef.current)
    ringRef.current = setInterval(pattern, 2000)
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
      tone(1200, 0.05, 0, 0.014, 'triangle')
    },
    [tone],
  )

  useEffect(() => () => stopRing(), [stopRing])

  return { startRing, stopRing, cueBlip, ensure, tone }
}

/* ---------------------------------------------------------- shared photo */
function Backdrop({ contact, era, dim = 0.55, bright = false }) {
  const src = era !== '2030' ? photoSrc(contact.id) : null
  const pos = bright ? (contact.id === 'happy' ? '52% 22%' : contact.id === 'ned' ? '50% 26%' : '50% 26%') : contact.id === 'happy' ? '52% 26%' : '50% 30%'
  const zoom = bright ? (contact.id === 'happy' ? 1.16 : 1.06) : 1.02
  const overlay = bright
    ? 'linear-gradient(180deg, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.05) 15%, rgba(0,0,0,0) 44%, rgba(0,0,0,0.04) 64%, rgba(0,0,0,0.44) 100%)'
    : `linear-gradient(180deg, rgba(0,0,0,${dim + 0.22}) 0%, rgba(0,0,0,0.10) 26%, rgba(0,0,0,0.12) 58%, rgba(0,0,0,${dim + 0.35}) 100%)`
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: '#05060a' }}>
      {src ? (
        <img
          src={src}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: pos, transform: `scale(${zoom})` }}
        />
      ) : (
        <Silhouette contact={contact} />
      )}
      <div className="absolute inset-0" style={{ background: overlay }} />
      {era === '2030' && <div className="hud-grid absolute inset-0 opacity-30" />}
    </div>
  )
}

export default function CallScreen({ era, call, mode = 'incoming', onClose }) {
  const theme = T[era]
  const { lang } = useLang()
  const is16 = era === '2016'
  const is30 = era === '2030'
  const contact = CONTACTS[call.person]
  const [muted, setMuted] = useState(false)
  const audio = useCallAudio(muted)

  const initial = useMemo(() => {
    if (mode === 'missed') return 'missed'
    if (call.noAnswer) return 'dialing'
    if (mode === 'play' || call.kind === 'voicemail') return 'ready'
    if (mode === 'outgoing') return 'dialing'
    return 'incoming'
  }, [mode, call])

  const [phase, setPhase] = useState(initial)
  const [elapsed, setElapsed] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activeCue, setActiveCue] = useState(-1)
  const listRef = useRef(null)
  const cueRefs = useRef([])
  const tickRef = useRef(null)
  const rafRef = useRef(0)
  const mediaRef = useRef(null)
  const callRef = useRef(null)
  const langBtn = <LangToggle era={era} />

  const cues = call.cues || []
  const total = cues.length ? cues[cues.length - 1].t + 4 : 0
  const audioUrl = call.audio ? `${BASE}audio/${call.audio}` : null
  const barTotal = call.audio ? call.duration || total : total

  /* stop audio on unmount */
  useEffect(
    () => () => {
      if (mediaRef.current) {
        mediaRef.current.pause()
        mediaRef.current = null
      }
      cancelAnimationFrame(rafRef.current)
    },
    [],
  )

  /* mute the actual voicemail audio as well as the synth tones */
  useEffect(() => {
    if (mediaRef.current) mediaRef.current.muted = muted
  }, [muted])

  /* ring / connect tones */
  useEffect(() => {
    if (phase === 'incoming') audio.startRing()
    else audio.stopRing()
    return () => audio.stopRing()
  }, [phase, audio])

  /* timer + audio clock */
  useEffect(() => {
    const running = ['active', 'voicemail', 'dialing'].includes(phase)
    if (!running) {
      if (tickRef.current) clearInterval(tickRef.current)
      cancelAnimationFrame(rafRef.current)
      return undefined
    }
    let last = Date.now()
    tickRef.current = setInterval(() => {
      const now = Date.now()
      const delta = (now - last) / 1000
      last = now
      const media = mediaRef.current
      if (media && !media.paused && !paused) {
        const t = media.currentTime
        setElapsed(t)
        if (phase === 'dialing' && t > 0) setPhase(call.kind === 'voicemail' ? 'voicemail' : 'active')
        if (media.ended) setPhase('ended')
        return
      }
      if (paused) return
      setElapsed((e) => {
        const next = e + delta
        if (phase === 'dialing' && call.noAnswer && next > 3.4) {
          setPhase('noanswer')
          return 0
        }
        if (!audioUrl && phase === 'active' && total > 0 && next > total + 1.5) {
          setPhase('ended')
          return next
        }
        if (!audioUrl && phase === 'voicemail' && total > 0 && next > total + 0.8) {
          setPhase('ended')
          return next
        }
        return next
      })
    }, 120)
    return () => clearInterval(tickRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, paused, call.noAnswer, total, audioUrl])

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

  const startMedia = () => {
    const el = mediaRef.current
    if (!el) return false
    try {
      el.currentTime = 0
      const p = el.play()
      if (p && p.catch) p.catch(() => {})
      return true
    } catch {
      return false
    }
  }

  const answer = () => {
    audio.ensure()
    audio.stopRing()
    audio.tone(880, 0.12, 0, 0.03)
    audio.tone(1320, 0.16, 0.1, 0.03)
    setElapsed(0)
    const playing = startMedia()
    setPhase(call.kind === 'voicemail' ? 'voicemail' : 'active')
    if (!playing) setPhase('active')
  }

  const playVoicemail = () => {
    audio.ensure()
    setElapsed(0)
    startMedia()
    setPhase('voicemail')
  }

  const hangup = () => {
    if (mediaRef.current) mediaRef.current.pause()
    setPhase('ended')
  }

  const ended = phase === 'ended'
  const mediaEl = audioUrl ? (
    <audio ref={mediaRef} src={audioUrl} preload="auto" onEnded={() => setPhase('ended')} />
  ) : null

  /* -------------------------------------------------------- 2016 screens */
  if (is16) {
    const showPhoto = <Backdrop contact={contact} era={era} bright />
    const name = contact.name.toUpperCase()

    if (phase === 'missed') {
      return (
        <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
          {mediaEl}
          {showPhoto}
          <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
            <div className="text-center">
              <div className="text-[9px] tracking-[0.24em] opacity-70">MISSED CALL</div>
              <div className="mt-1 text-[22px] font-semibold tracking-[0.06em]">{name}</div>
              <div className="mt-1 text-[10px] opacity-60">{contact.phone}</div>
            </div>
            <div className="text-center">
              <div className="text-[13px] opacity-85">{L(lang, 'Missed call', '부재중 전화')}</div>
              <div className="mt-1 text-[11px] opacity-55">{call.date} {call.time} · {L(lang, 'no audio', '음성 없음')}</div>
            </div>
            <div className="flex items-center gap-2">
              {langBtn}
              <button type="button" onClick={onClose} className="tap rounded-full px-7 py-2.5 text-[12px]" style={{ background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)' }}>
                {L(lang, 'Close', '닫기')}
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (phase === 'incoming') {
      return (
        <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#000' }}>
          {mediaEl}
          {showPhoto}
          <div className="relative flex h-full flex-col items-center justify-between px-5 pb-8 pt-9 text-white">
            <div className="absolute right-3 top-3 z-10">{langBtn}</div>
            <div className="flex flex-1 flex-col items-center justify-center pb-4">
              <div className="text-[12px] tracking-[0.05em] text-white/85" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.85)' }}>
                {L(lang, 'Incoming Call', '수신 전화')}
              </div>
              <div
                className="mt-1 text-[42px] font-bold leading-none tracking-[0.01em]"
                style={{ textShadow: '0 2px 16px rgba(0,0,0,0.8), 0 0 2px rgba(0,0,0,0.55)' }}
              >
                {name}
              </div>
              <div className="mt-2 text-[11px] tracking-[0.05em] text-white/60" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}>
                {contact.phone}
              </div>
            </div>
            <div className="flex w-full items-stretch justify-center gap-2.5">
              <button
                type="button"
                onClick={answer}
                className="tap flex h-[58px] flex-1 items-center justify-center gap-2 rounded-[6px]"
                style={{
                  background: 'linear-gradient(180deg,#8fe06a 0%,#5fbe3a 50%,#3f9a22 100%)',
                  border: '1px solid #2c7318',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.55)',
                }}
              >
                <Phone size={20} />
                <span className="text-[16px] font-semibold tracking-[0.01em]">{L(lang, 'Accept', '받기')}</span>
              </button>
              <button
                type="button"
                onClick={hangup}
                className="tap grid h-[58px] w-[86px] place-items-center rounded-[6px]"
                style={{
                  background: 'linear-gradient(180deg,#e6544b 0%,#cc2b22 50%,#a51c15 100%)',
                  border: '1px solid #7a110c',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.4)',
                }}
                aria-label={L(lang, 'Decline', '거절')}
              >
                <PhoneOff size={24} />
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (ended) {
      return (
        <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#000' }}>
          {mediaEl}
          {showPhoto}
          <div className="relative flex h-full flex-col items-center justify-center gap-2 px-8 text-center text-white">
            <div className="text-[9px] tracking-[0.24em] opacity-60">CALL ENDED</div>
            <div className="text-[21px] font-semibold tracking-[0.05em]">{name}</div>
            <div className="mt-1 font-mono text-[24px] tabular-nums opacity-90">{fmtDuration(elapsed)}</div>
            <div className="mt-1 max-w-[270px] text-[10px] leading-relaxed opacity-55">{L(lang, call.noteEn || call.note, call.note)}</div>
            <div className="mt-7 flex items-center gap-2">
              {langBtn}
              <button type="button" onClick={onClose} className="tap rounded-full px-8 py-2.5 text-[12px]" style={{ background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)' }}>
                {L(lang, 'Close', '닫기')}
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (phase === 'noanswer') {
      return (
        <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#000' }}>
          {mediaEl}
          {showPhoto}
          <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
            <div className="text-center">
              <div className="text-[9px] tracking-[0.24em] opacity-70">CALL ENDED</div>
              <div className="mt-1 text-[22px] font-semibold tracking-[0.06em]">{name}</div>
            </div>
            <div className="text-center">
              <div className="text-[13px] opacity-85">{L(lang, 'No answer', '응답 없음')}</div>
              <div className="mt-1 text-[10px] opacity-55">{L(lang, '5 rings · auto reply', '벨 5회 · 자동 응답')}</div>
            </div>
            <div className="flex w-full items-center gap-2">
              <button type="button" onClick={() => { setPhase('dialing'); setElapsed(0) }} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(52,199,89,0.9)' }}>{L(lang, 'Call back', '다시 걸기')}</button>
              {langBtn}
              <button type="button" onClick={onClose} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>{L(lang, 'Close', '닫기')}</button>
            </div>
          </div>
        </div>
      )
    }

    const isReady = phase === 'ready'
    const isVM = phase === 'voicemail'
    const isDial = phase === 'dialing'
    const cue = activeCue >= 0 ? cues[activeCue] : null
    const statusLabel = isDial ? L(lang, 'Calling', '연결 중') : isReady ? L(lang, 'Voicemail', '음성사서함') : fmtDuration(elapsed)

    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#000' }}>
        {mediaEl}
        {showPhoto}
        <div className="relative flex h-full flex-col text-white">
          {/* status strip · NO SERVICE + small signal/battery */}
          <div className="flex h-[26px] shrink-0 items-center justify-between px-2.5" style={{ background: 'rgba(0,0,0,0.62)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <span className="inline-flex items-end gap-[2px]">
              {[4, 6, 8, 10].map((h, i) => (
                <span key={h} style={{ width: 2.5, height: h, borderRadius: 1, background: '#fff', opacity: i < 1 ? 0.9 : 0.28 }} />
              ))}
            </span>
            <span className="text-[10px] tracking-[0.16em] text-white/85">NO SERVICE</span>
            <span className="inline-flex items-center gap-1">
              <span style={{ width: 20, height: 10, border: '1px solid rgba(255,255,255,0.85)', borderRadius: 2, padding: 1, display: 'inline-block' }}>
                <span style={{ display: 'block', width: '38%', height: '100%', background: '#fff', borderRadius: 1 }} />
              </span>
              <span style={{ width: 2, height: 4, background: 'rgba(255,255,255,0.85)', borderRadius: 1 }} />
            </span>
          </div>

          {/* face centre · calling / name */}
          <div className="flex flex-1 flex-col items-center justify-center px-6 pb-1 text-center">
            <div className="text-[13px] tracking-[0.06em] text-white/90" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.9)' }}>
              {statusLabel}
            </div>
            <div
              className="mt-1 text-[42px] font-bold leading-none tracking-[0.01em]"
              style={{ textShadow: '0 2px 16px rgba(0,0,0,0.82), 0 0 2px rgba(0,0,0,0.6)' }}
            >
              {name}
            </div>
            {isReady && (
              <>
                <button
                  type="button"
                  onClick={playVoicemail}
                  className="tap mt-5 grid h-14 w-14 place-items-center rounded-full"
                  style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.5)', backdropFilter: 'blur(6px)' }}
                  aria-label={L(lang, 'Play voicemail', '음성사서함 재생')}
                >
                  <Play size={22} fill="#fff" />
                </button>
                {!audioUrl && <div className="mt-2 text-[10px] text-white/70" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}>{L(lang, 'No recording · captions only', '녹음 원본 없음 · 자막만 재생')}</div>}
              </>
            )}
          </div>

          {/* captions — kept for the transcript/voicemail playback */}
          {cue && (
            <div className="mx-3 mb-1 max-h-[74px] overflow-hidden rounded-[5px] px-3 py-1.5 text-center" style={{ background: 'rgba(0,0,0,0.42)' }}>
              <div className="text-[12.5px] font-medium leading-snug">{lang === 'ko' ? cue.ko : cue.en}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-white/75">{lang === 'ko' ? cue.en : cue.ko}</div>
            </div>
          )}

          {isVM && (
            <div className="px-4 pb-1.5">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                <div style={{ width: `${Math.min(100, (elapsed / Math.max(1, barTotal)) * 100)}%`, height: '100%', background: '#fff' }} />
              </div>
            </div>
          )}

          {/* bottom bar · red handset + End call */}
          <div className="flex h-[54px] shrink-0 items-center justify-between px-4" style={{ background: 'rgba(0,0,0,0.8)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <button type="button" onClick={hangup} className="tap flex items-center gap-2.5 py-2 pr-2">
              <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: '#c8382c' }}>
                <PhoneOff size={15} />
              </span>
              <span className="text-[14px] font-medium text-white/90">{L(lang, 'End call', '통화 종료')}</span>
            </button>
            <div className="flex items-center gap-2">
              {langBtn}
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="tap grid h-8 w-8 place-items-center rounded-full"
                style={{ background: 'rgba(255,255,255,0.12)' }}
                aria-label={L(lang, 'Mute', '음소거')}
              >
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* ------------------------------------------------------- 2024 / 2030 */
  if (phase === 'missed') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {mediaEl}
        <Backdrop contact={contact} era={era} />
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
          <div className="text-center">
            <div className="text-[9px] tracking-[0.24em] opacity-70">MISSED CALL</div>
            <div className="mt-1 text-[22px] font-semibold tracking-wide">{contact.name.toUpperCase()}</div>
            <div className="mt-1 text-[10px] opacity-60">{contact.phone}</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] opacity-80">{L(lang, 'Missed call', '부재중 전화')}</div>
            <div className="mt-1 text-[11px] opacity-55">{call.date} {call.time} · {L(lang, 'no audio', '음성 없음')}</div>
            <div className="mt-4 rounded-lg px-4 py-3 text-[10px] leading-relaxed" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
              {L(lang, call.noteEn || call.note, call.note)}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {langBtn}
            <button type="button" onClick={onClose} className="tap rounded-full px-6 py-3 text-[12px]" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
              {L(lang, 'Close', '닫기')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'noanswer') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {mediaEl}
        <Backdrop contact={contact} era={era} />
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-10 text-white">
          <div className="text-center">
            <div className="text-[9px] tracking-[0.24em] opacity-70">CALL ENDED</div>
            <div className="mt-1 text-[22px] font-semibold tracking-wide">{contact.name.toUpperCase()}</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] opacity-85">{L(lang, 'No answer', '응답 없음')}</div>
            <div className="mt-1 text-[10px] opacity-55">{L(lang, '5 rings · auto reply', '벨 5회 · 자동 응답')}</div>
          </div>
          <div className="flex w-full items-center gap-2">
            <button type="button" onClick={() => { setPhase('dialing'); setElapsed(0) }} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(52,199,89,0.9)' }}>{L(lang, 'Call back', '다시 걸기')}</button>
            {langBtn}
            <button type="button" onClick={onClose} className="tap flex-1 rounded-full py-3 text-[11px]" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>{L(lang, 'Close', '닫기')}</button>
          </div>
        </div>
      </div>
    )
  }

  if (ended) {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {mediaEl}
        <Backdrop contact={contact} era={era} />
        <div className="relative flex h-full flex-col items-center justify-center gap-3 px-8 text-center text-white">
          <div className="text-[9px] tracking-[0.24em] opacity-60">{call.kind === 'voicemail' ? 'VOICEMAIL ENDED' : 'CALL ENDED'}</div>
          <div className="text-[20px] font-semibold">{contact.name.toUpperCase()}</div>
          <div className="font-mono text-[26px] font-light tabular-nums">{fmtDuration(elapsed)}</div>
          <div className="mt-1 text-[10px] opacity-60">{L(lang, call.noteEn || call.note, call.note)}</div>
          <div className="mt-6 flex items-center gap-2">
            {langBtn}
            <button type="button" onClick={onClose} className="tap rounded-full px-8 py-3 text-[12px]" style={{ background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.28)' }}>
              {L(lang, 'Close', '닫기')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'incoming') {
    return (
      <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
        {mediaEl}
        <Backdrop contact={contact} era={era} />
        <div className="relative flex h-full flex-col items-center justify-between px-6 py-8 text-white">
          <div className="absolute right-3 top-3 z-10">{langBtn}</div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-[9px] tracking-[0.26em] opacity-80">
              <span className="anim-blink h-1.5 w-1.5 rounded-full bg-green-400" />
              {L(lang, 'INCOMING CALL', '수신 전화')}
            </div>
            <div className="mt-2 text-[26px] font-semibold tracking-[0.06em]">{contact.name.toUpperCase()}</div>
            <div className="mt-1 text-[10px] opacity-65">{contact.phone} · {call.kind === 'radio' ? 'POLICE BAND' : 'mobile'}</div>
          </div>
          <div className="flex w-full items-center justify-around pb-2">
            <button type="button" onClick={hangup} className="tap flex flex-col items-center gap-2">
              <span className="grid h-16 w-16 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#ff6b6b,#c8102e)', boxShadow: '0 10px 24px rgba(200,16,46,0.4)' }}>
                <PhoneOff size={24} />
              </span>
              <span className="text-[10px] opacity-80">{L(lang, 'Decline', '거절')}</span>
            </button>
            <button type="button" onClick={answer} className="tap flex flex-col items-center gap-2">
              <span className="relative grid h-16 w-16 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#5ee27a,#1f9e3a)', boxShadow: '0 10px 24px rgba(31,158,58,0.45)' }}>
                <span className="anim-ring absolute inset-0 rounded-full" style={{ border: '2px solid rgba(94,226,122,0.6)' }} />
                <Phone size={24} />
              </span>
              <span className="text-[10px] opacity-80">{L(lang, 'Accept', '응답')}</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  const isVM = phase === 'voicemail'
  const isDial = phase === 'dialing'
  return (
    <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#05060a' }}>
      {mediaEl}
      <Backdrop contact={contact} era={era} />
      <div className="relative flex h-full flex-col text-white">
        <div className="flex items-center justify-between px-4 pt-3 text-[9px] tracking-[0.14em]">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: isDial ? '#ffcf5a' : is30 ? '#00e5ff' : '#5ee27a' }} />
            <span style={{ color: is30 ? '#7ef0ff' : '#fff', opacity: 0.85 }}>
              {isDial ? 'CALLING…' : call.kind === 'radio' ? 'POLICE BAND · 155.475' : 'NO SERVICE'}
            </span>
          </div>
          <div className="flex items-center gap-2 opacity-70">
            {is30 && <Radio size={11} />}
            <span className="tabular-nums">{fmtDuration(elapsed)}</span>
          </div>
        </div>

        <div className="mt-1 flex flex-col items-center">
          <div className={`text-[18px] font-semibold tracking-[0.08em] ${is30 ? 'neon-text' : ''}`}>{contact.name.toUpperCase()}</div>
          <div className="text-[9px] opacity-60">{isVM ? L(lang, 'Playing voicemail', '음성사서함 재생 중') : isDial ? L(lang, 'Connecting…', '연결 중…') : call.kind === 'radio' ? L(lang, 'Encrypted radio link', '암호화 무전 연결') : L(lang, 'In call', '통화 중')}</div>
          {isVM && (
            <div className="mt-2 h-[3px] w-40 overflow-hidden rounded-full bg-white/20">
              <div style={{ width: `${Math.min(100, (elapsed / Math.max(1, total)) * 100)}%`, height: '100%', background: is30 ? '#00e5ff' : '#fff' }} />
            </div>
          )}
        </div>

        <div ref={listRef} className="mask-fade mt-3 flex-1 overflow-y-auto no-scrollbar px-3 pb-2">
          <div className="space-y-1.5 py-4">
            {cues.map((c, i) => {
              const on = i === activeCue
              const past = i < activeCue
              return (
                <div
                  key={`${c.t}-${i}`}
                  ref={(n) => { cueRefs.current[i] = n }}
                  className="transition-all duration-300"
                  style={{ opacity: on ? 1 : past ? 0.38 : 0.6, transform: on ? 'scale(1)' : 'scale(0.985)' }}
                >
                  <div
                    className="rounded-xl px-3 py-2"
                    style={{
                      background: on ? (is30 ? '#000a10' : '#101014') : is30 ? '#04070b' : '#06080c',
                      border: on ? (is30 ? '1px solid rgba(0,229,255,0.55)' : '1px solid rgba(255,255,255,0.28)') : '1px solid rgba(255,255,255,0.08)',
                      boxShadow: on ? (is30 ? '0 0 22px rgba(0,229,255,0.18)' : '0 8px 24px rgba(0,0,0,0.45)') : 'none',
                      color: '#fff',
                    }}
                  >
                    <div className="flex items-center gap-1.5 text-[7.5px] tracking-[0.16em]" style={{ color: on ? (is30 ? '#7ef0ff' : 'rgba(255,255,255,0.65)') : 'rgba(255,255,255,0.45)' }}>
                      <span className="tabular-nums">{fmtDuration(c.t)}</span>
                      <span>·</span>
                      <span>{c.s}</span>
                    </div>
                    <div className="mt-0.5 text-[11.5px] font-medium leading-snug" style={{ fontFamily: lang === 'ko' || is30 ? T['2030'].font : undefined }}>{lang === 'ko' ? c.ko : c.en}</div>
                    <div className="mt-0.5 text-[10px] leading-snug" style={{ color: on ? (is30 ? '#8fd3e8' : 'rgba(255,255,255,0.7)') : 'rgba(255,255,255,0.45)' }}>{lang === 'ko' ? c.en : c.ko}</div>
                  </div>
                </div>
              )
            })}
            {!cues.length && <div className="py-16 text-center text-[11px] opacity-60">{L(lang, 'No audio to play.', '재생할 음성이 없습니다.')}</div>}
          </div>
        </div>

        <div className="px-6 pb-5">
          <div className="mb-3 flex items-center justify-center gap-4 text-[9px] opacity-70">
            <button type="button" onClick={() => setMuted((m) => !m)} className="tap grid h-10 w-10 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label={L(lang, 'Mute', '음소거')}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            {isVM && (
              <button type="button" onClick={() => {
                const el = mediaRef.current
                if (!el) { setPaused((p) => !p); return }
                if (el.paused) { el.play().catch(() => {}); setPaused(false) } else { el.pause(); setPaused(true) }
              }} className="tap grid h-10 w-10 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label={L(lang, 'Pause', '일시정지')}>
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            <div className="text-[9px]">{muted ? L(lang, 'MUTED', '음소거됨') : L(lang, 'SYNCED CAPTIONS', '자막 동기화')}</div>
            {langBtn}
          </div>
          <button type="button" onClick={hangup} className="tap mx-auto flex flex-col items-center gap-1.5">
            <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: 'linear-gradient(180deg,#ff6b6b,#c8102e)', boxShadow: '0 10px 24px rgba(200,16,46,0.45)' }}>
              <PhoneOff size={22} />
            </span>
            <span className="text-[9px] opacity-75">{L(lang, 'End call', '통화 종료')}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
