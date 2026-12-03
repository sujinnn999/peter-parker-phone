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
  const ringbackRef = useRef(null)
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

  /* outgoing ringback — the low “뚜르르” a Korean handset hears while it dials */
  const startRingback = useCallback(() => {
    if (muted || ringbackRef.current) return
    const pattern = () => {
      tone(450, 0.9, 0, 0.026, 'sine')
      tone(480, 0.9, 0, 0.02, 'sine')
    }
    pattern()
    ringbackRef.current = setInterval(pattern, 3000)
  }, [muted, tone])

  const stopRingback = useCallback(() => {
    if (ringbackRef.current) {
      clearInterval(ringbackRef.current)
      ringbackRef.current = null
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

  useEffect(() => () => { stopRing(); stopRingback() }, [stopRing, stopRingback])

  return { startRing, stopRing, startRingback, stopRingback, cueBlip, ensure, tone }
}

/* ---------------------------------------------------------- dialing out
   The moment a call leaves the phone: the photo fills the screen, “Calling”
   over the name, one red bar to hang up — the ringback runs underneath. */
function DialingScreen({ contact, era, muted, onMute, onHangup, langBtn }) {
  const { lang } = useLang()
  const theme = T[era]
  const name = (contact.name || contact.phone || '').toUpperCase()
  return (
    <div className="absolute inset-0 z-[80] overflow-hidden" style={{ fontFamily: theme.font, background: '#000' }}>
      <Backdrop contact={contact} era={era} bright dialing />
      <div className="relative flex h-full flex-col text-white">
        {/* status strip · NO SERVICE */}
        <div className="flex h-[26px] shrink-0 items-center justify-between px-2.5" style={{ background: 'rgba(0,0,0,0.58)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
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

        {/* centred over the face */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-4 text-center">
          <div className="text-[13px] tracking-[0.1em] text-white/90" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.9)' }}>
            {L(lang, 'Calling', '연결 중')}
          </div>
          <div
            className="mt-1 text-[44px] font-bold leading-none tracking-[0.01em]"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.6)' }}
          >
            {name}
          </div>
          <div className="mt-2 text-[10px] tracking-[0.14em] text-white/55" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}>{contact.phone}</div>
          <div className="mt-3 flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-white/85"
                style={{ animation: 'pp-blink 1.2s ease-in-out infinite', animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </div>
        </div>

        {/* one red bar to end it */}
        <div className="flex h-[64px] shrink-0 items-center gap-3 px-3" style={{ background: 'rgba(0,0,0,0.8)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button type="button" onClick={onHangup} className="tap flex items-center gap-2.5 py-2 pl-1 pr-2 text-left" aria-label={L(lang, 'End call', '통화 종료')}>
            <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: '#c8382c', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
              <PhoneOff size={16} />
            </span>
            <span className="text-[14px] font-medium text-white/90">{L(lang, 'End call', '통화 종료')}</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            {langBtn}
            <button
              type="button"
              onClick={onMute}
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

/* ---------------------------------------------------------- shared photo */
function Backdrop({ contact, era, dim = 0.55, bright = false, hero = false, dialing = false }) {
  /* every timeline uses the real person photo when the asset exists */
  const src = photoSrc(contact.id)
  const pos = bright ? (contact.id === 'happy' ? '52% 22%' : contact.id === 'ned' ? '50% 26%' : '50% 26%') : contact.id === 'happy' ? '52% 26%' : '50% 30%'
  const zoom = bright ? (contact.id === 'happy' ? 1.16 : 1.06) : 1.02

  /* voicemail: a clean portrait band up top instead of a face stretched over the whole phone */
  if (hero && src) {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: '#05060a' }}>
        <div className="absolute inset-x-0 top-0" style={{ height: '47%' }}>
          <img
            src={src}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: contact.id === 'happy' ? '52% 16%' : '50% 18%' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.10) 26%, rgba(0,0,0,0.18) 56%, rgba(5,6,10,0.92) 86%, #05060a 100%)',
            }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(5,6,10,0) 34%, rgba(5,6,10,0.55) 56%, rgba(5,6,10,0.96) 76%, #05060a 100%)' }}
        />
        {era === '2030' && <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,16,28,0.18), rgba(5,6,10,0.5))' }} />}
      </div>
    )
  }

  /* outgoing: leave the face clean and lit, only a thin shade for the text */
  if (dialing) {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: '#05060a' }}>
        {src ? (
          <img src={src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: contact.id === 'happy' ? '52% 22%' : '50% 24%' }} />
        ) : (
          <Silhouette contact={contact} />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.04) 18%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.08) 66%, rgba(0,0,0,0.62) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-1/3 h-1/3" style={{ background: 'radial-gradient(60% 60% at 50% 50%, rgba(0,0,0,0.28), rgba(0,0,0,0))' }} />
      </div>
    )
  }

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
    </div>
  )
}

export default function CallScreen({ era, call, mode = 'incoming', onClose, onSms }) {
  const theme = T[era]
  const { lang } = useLang()
  const is16 = era === '2016'
  const is30 = era === '2030'
  const known = CONTACTS[call.person]
  /* a number typed on the keypad that is not in the address book still dials */
  const contact = known || {
    id: `dialed-${call.phone || 'number'}`,
    name: call.dialName || call.phone || 'Unknown',
    full: call.dialName || call.phone || '',
    phone: call.phone || '',
    role: '',
    hue: '#3a4a5a',
    hue2: '#0b0f16',
    initial: '#',
  }
  const [muted, setMuted] = useState(false)
  const audio = useCallAudio(muted)

  const initial = useMemo(() => {
    if (mode === 'missed') return 'missed'
    if (call.noAnswer) return 'dialing'
    /* a message turned into a real call: ring first, the audio waits for Answer */
    if (mode === 'ring') return 'incoming'
    /* dialling out always rings first, even when the recording is a voicemail */
    if (mode === 'outgoing') return 'dialing'
    if (mode === 'play' || call.kind === 'voicemail') return 'ready'
    return 'incoming'
  }, [mode, call])

  const [phase, setPhase] = useState(initial)
  const [elapsed, setElapsed] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activeCue, setActiveCue] = useState(-1)
  const listRef = useRef(null)
  const cueRefs = useRef([])
  /* follow the playback while the reader stays at the live edge of the
     transcript — a deliberate scroll (to re-read, or ahead) is left alone
     until the live line comes back into view */
  const followRef = useRef(true)
  const onUserScroll = useCallback(() => {
    followRef.current = false
  }, [])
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

  /* outgoing ringback while the number rings */
  useEffect(() => {
    if (phase === 'dialing') audio.startRingback()
    return () => audio.stopRingback()
  }, [phase, audio.startRingback, audio.stopRingback])

  /* ring vibration — a handset buzzes while it rings, where the browser allows it */
  useEffect(() => {
    if (phase !== 'incoming') return undefined
    if (typeof navigator === 'undefined' || !navigator.vibrate) return undefined
    const buzz = () => {
      try {
        navigator.vibrate([420, 220, 420, 640])
      } catch {
        /* ignore */
      }
    }
    buzz()
    const id = setInterval(buzz, 2000)
    return () => {
      clearInterval(id)
      try {
        navigator.vibrate(0)
      } catch {
        /* ignore */
      }
    }
  }, [phase])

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
      const box = listRef.current
      if (idx >= 0 && node && box) {
        try {
          const nb = node.getBoundingClientRect()
          const bb = box.getBoundingClientRect()
          const visible = nb.top >= bb.top - 2 && nb.bottom <= bb.bottom + 2
          if (idx === 0 || (!visible && followRef.current)) {
            /* centre the live line inside the transcript box only — scrollIntoView
               would also drag the page (and the whole phone) around */
            const top = box.scrollTop + (nb.top - bb.top) - (box.clientHeight - nb.height) / 2
            box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
          } else if (visible) {
            followRef.current = true
          }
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
    const kick = () => {
      try {
        if (el.readyState >= 1) el.currentTime = 0
        const p = el.play()
        if (p && p.catch) p.catch(() => {})
      } catch {
        /* the visible Play button remains as the fallback */
      }
    }
    if (el.readyState >= 1) {
      kick()
    } else {
      /* metadata not ready yet: wait for it, then start from the top */
      const onReady = () => {
        el.removeEventListener('loadedmetadata', onReady)
        kick()
      }
      el.addEventListener('loadedmetadata', onReady)
      try { el.load() } catch { /* ignore */ }
    }
    return true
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
    /* if the browser blocked playback, go back to the tappable Play state */
    setTimeout(() => {
      const el = mediaRef.current
      if (el && el.paused && (el.error || el.readyState >= 2)) setPhase('ready')
    }, 1100)
  }

  /* contact-dialled calls: show Calling… for a beat, then connect and play */
  const autoRef = useRef(false)
  useEffect(() => {
    if (autoRef.current || !call.autoAnswer) return undefined
    if (phase !== 'dialing' && phase !== 'ready') return undefined
    autoRef.current = true
    const id = setTimeout(() => {
      if (call.kind === 'voicemail') playVoicemail()
      else answer()
    }, call.autoAnswer === 'instant' ? 120 : 1900 + Math.random() * 600)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, call.autoAnswer, call.kind])

  /* opening a voicemail starts it; iOS can still need the visible button */
  const openPlayRef = useRef(false)
  useEffect(() => {
    if (openPlayRef.current || mode !== 'play' || call.kind !== 'voicemail' || phase !== 'ready') return undefined
    openPlayRef.current = true
    const id = setTimeout(() => playVoicemail(), 260)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, call.kind, phase])

  /* a voicemail opened from a message can start right away (Ned: the suit) */
  const autoPlayRef = useRef(false)
  useEffect(() => {
    if (!call.autoPlay || autoPlayRef.current || phase !== 'ready') return undefined
    autoPlayRef.current = true
    const id = setTimeout(() => playVoicemail(), 420)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, call.autoPlay])

  /* a declined call can text back instead (Happy: 5 out of 6) */
  const smsRef = useRef(false)
  useEffect(() => {
    if (phase !== 'noanswer' || !call.smsOnMiss || smsRef.current) return
    smsRef.current = true
    onSms?.(call.person)
  }, [phase, call.smsOnMiss, call.person, onSms])

  const hangup = () => {
    if (mediaRef.current) mediaRef.current.pause()
    setPhase('ended')
  }

  const ended = phase === 'ended'
  const mediaEl = audioUrl ? (
    <audio ref={mediaRef} src={audioUrl} preload="auto" onEnded={() => setPhase('ended')} />
  ) : null

  /* every outgoing call shows the ringing screen first */
  if (phase === 'dialing') {
    return <DialingScreen contact={contact} era={era} muted={muted} onMute={() => setMuted((m) => !m)} onHangup={hangup} langBtn={langBtn} />
  }

  /* -------------------------------------------------------- 2016 screens */
  if (is16) {
    const ringing = phase === 'incoming'
    /* a call that arrived from a message keeps the full portrait through the whole call */
    const heroPhoto = call.kind === 'voicemail' && mode !== 'ring' && !ringing
    const showPhoto = <Backdrop contact={contact} era={era} bright={ringing} hero={heroPhoto} />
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
          <div className="absolute inset-0" style={{ animation: 'pp-ringpulse 2.6s ease-in-out infinite' }}>
            {showPhoto}
          </div>
          <div className="relative flex h-full flex-col items-center justify-between px-5 pb-7 pt-8 text-white">
            <div className="absolute right-3 top-3 z-10">{langBtn}</div>
            <div className="flex flex-1 flex-col items-center justify-center pb-6">
              <div
                className="text-[11px] font-medium tracking-[0.2em] text-white/80"
                style={{ textShadow: '0 1px 10px rgba(0,0,0,0.9)' }}
              >
                {L(lang, 'Incoming Call', '수신 전화')}
              </div>
              <div
                className="mt-2 text-[46px] font-bold leading-[0.95] tracking-[0.01em]"
                style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.6)' }}
              >
                {name}
              </div>
              <div className="mt-2 text-[10px] tracking-[0.12em] text-white/55" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}>
                {contact.phone}
              </div>
            </div>
            <div className="flex w-full items-stretch justify-center gap-2.5">
              <button
                type="button"
                onClick={answer}
                className="tap flex h-[62px] flex-1 flex-col items-center justify-center rounded-[7px]"
                style={{
                  background: 'linear-gradient(180deg,#93e46c 0%,#5fbe3a 52%,#3f9a22 100%)',
                  border: '1px solid #2c7318',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.6)',
                }}
                aria-label={L(lang, 'Answer', '받기')}
              >
                <Phone size={17} />
                <span className="mt-0.5 text-[13px] font-semibold tracking-[0.04em]">{L(lang, 'Answer', '받기')}</span>
              </button>
              <button
                type="button"
                onClick={hangup}
                className="tap flex h-[62px] w-[92px] flex-col items-center justify-center rounded-[7px]"
                style={{
                  background: 'linear-gradient(180deg,#e6544b 0%,#cc2b22 52%,#a51c15 100%)',
                  border: '1px solid #7a110c',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.45)',
                }}
                aria-label={L(lang, 'Decline', '거절')}
              >
                <PhoneOff size={20} />
                <span className="mt-0.5 text-[11px] tracking-[0.04em] text-white/90">{L(lang, 'Decline', '거절')}</span>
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
            <div className="mt-1 max-w-[270px] text-[12px] leading-relaxed opacity-70">{L(lang, call.noteEn || call.note, call.note)}</div>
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
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 pb-1 text-center">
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

          {/* transcript — every line of the call, scrollable so a long script is never cut */}
          {cues.length > 0 && (isVM || isReady || phase === 'active') && (
            <div
              ref={listRef}
              onWheel={onUserScroll}
              onTouchStart={onUserScroll}
              onKeyDown={onUserScroll}
              tabIndex={0}
              role="region"
              aria-label={L(lang, 'Call transcript', '통화 대본')}
              className="transcript-fade no-scrollbar mx-3 mb-1 shrink overflow-y-auto overscroll-contain rounded-[5px] px-2.5 py-2"
              style={{ background: 'rgba(0,0,0,0.44)', maxHeight: 170, minHeight: 40 }}
            >
              {cues.map((c, i) => {
                const on = i === activeCue
                const past = activeCue >= 0 && i < activeCue
                return (
                  <div
                    key={`${c.t}-${i}`}
                    ref={(n) => { cueRefs.current[i] = n }}
                    className="rounded-[3px] px-1 py-[3px] transition-colors"
                    style={{ opacity: on ? 1 : past ? 0.42 : 0.64, background: on ? 'rgba(255,255,255,0.1)' : 'transparent' }}
                  >
                    <div className="text-[8px] tabular-nums tracking-[0.14em] text-white/45">
                      {fmtDuration(c.t)} · {c.s}
                    </div>
                    <div className="text-[12.5px] font-medium leading-snug">{lang === 'ko' ? c.ko : c.en}</div>
                    <div className="text-[10.5px] leading-snug text-white/70">{lang === 'ko' ? c.en : c.ko}</div>
                  </div>
                )
              })}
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
            <div className="mt-4 rounded-lg px-4 py-3 text-[12px] leading-relaxed" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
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
          <div className="mt-1 text-[12px] leading-relaxed opacity-70">{L(lang, call.noteEn || call.note, call.note)}</div>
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
      <Backdrop contact={contact} era={era} hero={call.kind === 'voicemail'} />
      <div className="relative flex h-full flex-col text-white">
        <div className="flex shrink-0 items-center justify-between px-4 pt-3 text-[9px] tracking-[0.14em]">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: isDial ? '#ffcf5a' : is30 ? '#5aa9ff' : '#5ee27a' }} />
            <span style={{ color: is30 ? '#a8c8ff' : '#fff', opacity: 0.85 }}>
              {isDial ? 'CALLING…' : call.kind === 'radio' ? 'POLICE BAND · 155.475' : 'NO SERVICE'}
            </span>
          </div>
          <div className="flex items-center gap-2 opacity-70">
            {is30 && <Radio size={11} />}
            <span className="tabular-nums">{fmtDuration(elapsed)}</span>
          </div>
        </div>

        <div className="mt-1 flex shrink-0 flex-col items-center">
          <div className={`text-[18px] font-semibold tracking-[0.08em] `}>{contact.name.toUpperCase()}</div>
          <div className="text-[9px] opacity-60">{isVM ? L(lang, 'Playing voicemail', '음성사서함 재생 중') : phase === 'ready' ? L(lang, 'Voicemail', '음성사서함') : isDial ? L(lang, 'Connecting…', '연결 중…') : call.kind === 'radio' ? L(lang, 'Encrypted radio link', '암호화 무전 연결') : L(lang, 'In call', '통화 중')}</div>
          {phase === 'ready' && call.kind === 'voicemail' && (
            <button
              type="button"
              onClick={playVoicemail}
              className="tap mt-3 flex items-center gap-2 rounded-full px-4 py-2"
              style={{ background: is30 ? 'rgba(61,139,253,0.22)' : 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.32)', color: '#fff', backdropFilter: 'blur(8px)' }}
              aria-label={L(lang, 'Play voicemail', '음성사서함 재생')}
            >
              <Play size={14} fill="#fff" />
              <span className="text-[11px] font-medium">{L(lang, 'Play voicemail', '음성사서함 재생')}</span>
            </button>
          )}
          {isVM && (
            <div className="mt-2 h-[3px] w-40 overflow-hidden rounded-full bg-white/20">
              <div style={{ width: `${Math.min(100, (elapsed / Math.max(1, total)) * 100)}%`, height: '100%', background: is30 ? '#5aa9ff' : '#fff' }} />
            </div>
          )}
        </div>

        <div
          ref={listRef}
          onWheel={onUserScroll}
          onTouchStart={onUserScroll}
          onKeyDown={onUserScroll}
          tabIndex={0}
          role="region"
          aria-label={L(lang, 'Call transcript', '통화 대본')}
          className="transcript-fade mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain no-scrollbar px-3 pb-3"
        >
          <div className="space-y-2 pb-8 pt-3">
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
                      border: on ? (is30 ? '1px solid rgba(90,169,255,0.55)' : '1px solid rgba(255,255,255,0.28)') : '1px solid rgba(255,255,255,0.08)',
                      boxShadow: on ? (is30 ? '0 0 22px rgba(90,169,255,0.18)' : '0 8px 24px rgba(0,0,0,0.45)') : 'none',
                      color: '#fff',
                    }}
                  >
                    <div className="flex items-center gap-1.5 text-[7.5px] tracking-[0.16em]" style={{ color: on ? (is30 ? '#a8c8ff' : 'rgba(255,255,255,0.65)') : 'rgba(255,255,255,0.45)' }}>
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

        <div className="shrink-0 px-6 pb-5">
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
