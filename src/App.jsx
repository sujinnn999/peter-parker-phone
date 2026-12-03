import React, { useEffect, useMemo, useState } from 'react'
import { ChevronDown, HelpCircle, Pause, X, Minimize2, Home } from 'lucide-react'
import { LangContext, LangToggle } from './components/Lang'
import DeviceFrame from './components/Frame'
import LockScreen from './components/LockScreen'
import HomeScreen from './components/HomeScreen'
import MessagesApp from './components/MessagesApp'
import Messages2016 from './components/Messages2016'
import PhoneApp from './components/PhoneApp'
import CallScreen from './components/CallScreen'
import { PhotosApp, NotesApp, CalendarApp, SafariApp, YouTubeApp, CalculatorApp, MapsApp, MusicApp } from './components/Basics'
import { TrackerApp, InstagramApp, DispatchApp } from './components/Future'
import { AshFX, SpellFX, GlitchFX } from './components/FX'
import { ERAS, MUSIC } from './data/world'
import { CALLS, CONTACTS, addExtraMessage, clockNow } from './data/master'
import { Avatar } from './components/Art'
import { FRAME, T, fmtDuration } from './components/theme'
import { unlockAudio } from './lib/audioUnlock'
import { countVisit, statsRequested } from './lib/visitorCounter'
import StatsOverlay from './components/StatsOverlay'
import Guestbook from './components/Guestbook'

const ORDER = ['2016', '2024', '2030']

const HAPPY_NO_ANSWER = {
  id: 'happy-noanswer',
  person: 'happy',
  kind: 'outgoing',
  date: '2016-08-29',
  dow: '월',
  time: '16:32',
  duration: 0,
  note: '자동 응답으로만 돌아오는 발신 — 수신자 없음',
  noteEn: 'Outgoing call that only ever reaches an auto-reply — nobody picks up',
  cues: [],
  noAnswer: true,
}

const ACCENT = { '2016': '#7fb8ad', '2024': '#7db4ff', '2030': '#5aa9ff' }
const SEASON = { '2016': '가을', '2024': '여름', '2030': '여름' }
const HINT = {
  '2016': '캘린더 어딘가에 문이 있다',
  '2024': '빛이 새는 자리에 문이 있다',
  '2030': '지워진 기억에도 문은 남는다',
}
const HINT_EN = {
  '2016': 'There is a door somewhere in the calendar',
  '2024': 'The door is where the light leaks in',
  '2030': 'Even erased memories keep a door',
}
const SEASON_EN = { '2016': 'Autumn', '2024': 'Summer', '2030': 'Summer' }
const L = (lang, en, ko) => (lang === 'ko' ? ko : en)

/* a two-note “띠링” for a reply notification — silent if audio is not unlocked */
let chimeCtx = null
const chime = () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!chimeCtx) chimeCtx = new AC()
    if (chimeCtx.state === 'suspended') chimeCtx.resume().catch(() => {})
    const t0 = chimeCtx.currentTime
    ;[880, 1318.5].forEach((hz, i) => {
      const osc = chimeCtx.createOscillator()
      const gain = chimeCtx.createGain()
      const at = t0 + i * 0.095
      osc.type = 'sine'
      osc.frequency.value = hz
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(0.045, at + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.24)
      osc.connect(gain)
      gain.connect(chimeCtx.destination)
      osc.start(at)
      osc.stop(at + 0.26)
    })
  } catch {
    /* no sound is fine */
  }
}

export default function App() {
  const [year, setYear] = useState('2016')
  const [unlocked, setUnlocked] = useState(false)
  const [app, setApp] = useState(null)
  const [call, setCall] = useState(null)
  const [fx, setFx] = useState(null)
  const [read, setRead] = useState({})
  const [help, setHelp] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [vp, setVp] = useState({ w: typeof window !== 'undefined' ? window.innerWidth : 1280, h: typeof window !== 'undefined' ? window.innerHeight : 900 })
  const [player, setPlayer] = useState({ id: null, playing: false, t: 0 })
  const [yearMenu, setYearMenu] = useState(false)
  const [lang, setLang] = useState('orig')
  const [sms, setSms] = useState(null)
  const [push, setPush] = useState(null)
  const [guestbook, setGuestbook] = useState(false)

  const meta = ERAS[year]
  const theme = T[year]
  const f = FRAME[year]
  const showStats = useMemo(() => statsRequested(), [])

  /* visitor counter: silent, once per tab session / once per browser */
  useEffect(() => {
    countVisit()
  }, [])

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const mobile = vp.w < 640
  const wfit = (vp.w - (mobile ? 20 : 40)) / f.w
  const hfit = (vp.h - (mobile ? 132 : 154)) / f.h
  const scale = zoom ? Math.min(1.3, wfit) : Math.min(1.3, wfit, Math.max(0.72, hfit))

  /* env(safe-area-inset-top) isn't readable from JS, so a 0-width probe element
     carries it and we measure that instead. */
  const safeTopRef = React.useRef(null)
  const [safeTop, setSafeTop] = useState(0)
  useEffect(() => {
    const read = () => {
      const el = safeTopRef.current
      setSafeTop(el ? Math.round(el.getBoundingClientRect().height) || 0 : 0)
    }
    read()
    window.addEventListener('resize', read)
    window.addEventListener('orientationchange', read)
    return () => {
      window.removeEventListener('resize', read)
      window.removeEventListener('orientationchange', read)
    }
  }, [])

  /* full screen: show only the display itself, frame cropped away.
     A slim control strip sits above the screen and a gutter below it, so neither
     the fit/year bar nor the home button ever covers the phone's own header. */
  const ZOOM_GUTTER = 78
  const ZOOM_TOP = safeTop + 46
  const zAvailH = Math.max(200, vp.h - ZOOM_TOP - ZOOM_GUTTER)
  const zFit = Math.min(vp.w / f.sw, zAvailH / f.sh)
  const zCover = Math.max(vp.w / f.sw, zAvailH / f.sh)
  /* a very slight width-crop is fine, but never one that would push the display up
     into the control strip or down behind the home gutter */
  const zScale = zCover / zFit <= 1.08 && f.sh * zCover <= zAvailH ? zCover : zFit
  const zBoxW = f.sw * zScale
  const zBoxH = f.sh * zScale
  const zBoxX = (vp.w - zBoxW) / 2
  const zBoxY = ZOOM_TOP + (zAvailH - zBoxH) / 2
  const zFrameX = -f.left * zScale
  const zFrameY = -f.top * zScale

  /* no rubber-banding or page scroll behind the full screen phone */
  useEffect(() => {
    if (!zoom) return undefined
    const html = document.documentElement
    const prevHtml = html.style.overflow
    const prevBody = document.body.style.overflow
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [zoom])

  const unread = useMemo(() => {
    const out = {}
    Object.keys(meta.unread || {}).forEach((id) => {
      if (!read[`${year}:${id}`]) out[id] = true
    })
    return out
  }, [meta, read, year])

  const applyYear = (to) => {
    setYearMenu(false)
    setYear(to)
    setUnlocked(false)
    setApp(null)
    setCall(null)
    setFx(null)
    setPlayer({ id: null, playing: false, t: 0 })
  }

  /* a transition overlay is the one place that wants sound, so the click that
     opens it also unlocks media playback for iOS */
  const goYear = (to, kind) => {
    if (to === year) return
    if (kind) {
      unlockAudio()
      setFx({ kind, to })
    } else applyYear(to)
  }

  /* every road into 2024 runs through the Blip scene */
  const goTo = (to) => goYear(to, to === '2024' ? 'ash' : 'glitch')

  const prev = ORDER[ORDER.indexOf(year) - 1]
  const next = ORDER[ORDER.indexOf(year) + 1]

  const openCall = (idOrCall, mode = 'incoming') => {
    unlockAudio()
    setPlayer((p) => (p.playing ? { ...p, playing: false } : p))
    const c = typeof idOrCall === 'string' ? CALLS.find((x) => x.id === idOrCall) || (idOrCall === 'happy-noanswer' ? HAPPY_NO_ANSWER : null) : idOrCall
    if (!c) return
    setCall({ call: c, mode })
  }

  /* background music ticker */
  useEffect(() => {
    if (!player.playing) return undefined
    const tracks = MUSIC[year].tracks
    const cur = tracks.find((t) => t.id === player.id) || tracks[0]
    /* nothing to tick: an empty era, or a track from another timeline */
    if (!cur) return undefined
    /* tracks with a real audio file are driven by the <audio> element, not this ticker */
    if (cur.src) return undefined
    const id = setInterval(() => {
      setPlayer((p) => {
        if (!p.playing) return p
        const t = p.t + 0.5
        if (t >= cur.dur) {
          const i = tracks.findIndex((x) => x.id === cur.id)
          const nx = tracks[(i + 1) % tracks.length]
          return { id: nx.id, playing: true, t: 0 }
        }
        return { ...p, t }
      })
    }, 500)
    return () => clearInterval(id)
  }, [player.playing, player.id, year])

  const markRead = (id) => setRead((r) => ({ ...r, [`${year}:${id}`]: true }))

  const badgeFor = (id) => {
    if (id === 'messages') {
      const n = Object.keys(unread).length
      return n > 0 ? n : null
    }
    if (year === '2030' && id === 'dispatch') return '!'
    if (year === '2030' && id === 'tracker') return null
    return null
  }

  const goHome = () => {
    setApp(null)
  }

  /* Happy declines most calls and texts instead — banner + a new chat message */
  const showSms = (personId) => {
    const ko = '업무 중이라 통화 불가합니다.'
    const en = 'In a meeting — can’t take calls right now.'
    addExtraMessage('happy', '2016', { kind: 'msg', from: 'them', t: clockNow(), en, ko })
    setSms({ person: personId, ko, en, id: Date.now() })
  }

  useEffect(() => {
    if (!sms) return undefined
    const id = setTimeout(() => setSms(null), 7000)
    return () => clearTimeout(id)
  }, [sms])

  /* somebody answered my comment — chime, then a top banner */
  useEffect(() => {
    const onPush = (e) => {
      setPush({ ...e.detail, id: Date.now() })
      chime()
    }
    window.addEventListener('pp:comment-push', onPush)
    return () => window.removeEventListener('pp:comment-push', onPush)
  }, [])

  useEffect(() => {
    if (!push) return undefined
    const id = setTimeout(() => setPush(null), 6500)
    return () => clearTimeout(id)
  }, [push])

  const renderApp = () => {
    if (!app) return <HomeScreen era={year} meta={meta} onOpen={setApp} badgeFor={badgeFor} />
    if (app === 'messages') {
      if (year === '2016')
        return <Messages2016 unread={unread} onRead={markRead} onCall={openCall} onBack={goHome} />
      return <MessagesApp era={year} unread={unread} onRead={markRead} onCall={openCall} onBack={goHome} onJump2024={() => goTo('2024')} />
    }
    if (app === 'phone') return <PhoneApp era={year} onCall={openCall} onBack={goHome} />
    if (app === 'photos') return <PhotosApp era={year} onBack={goHome} />
    if (app === 'notes') return <NotesApp era={year} onBack={goHome} />
    if (app === 'calendar') return <CalendarApp era={year} onBack={goHome} onCall={openCall} onTimeslip={(to) => goYear(to, to === '2024' ? 'ash' : 'spell')} />
    if (app === 'safari') return <SafariApp era={year} onBack={goHome} />
    if (app === 'youtube') return <YouTubeApp era={year} onBack={goHome} />
    if (app === 'calculator') return <CalculatorApp era={year} onBack={goHome} />
    if (app === 'maps') return <MapsApp era={year} onBack={goHome} />
    if (app === 'music') return <MusicApp era={year} onBack={goHome} player={player} setPlayer={setPlayer} />
    if (app === 'tracker') return <TrackerApp onBack={goHome} onCall={openCall} />
    if (app === 'instagram') return <InstagramApp onBack={goHome} />
    if (app === 'dispatch') return <DispatchApp onBack={goHome} onCall={openCall} />
    return <HomeScreen era={year} meta={meta} onOpen={setApp} badgeFor={badgeFor} />
  }

  const tracks = MUSIC[year].tracks
  const currentTrack = player.id ? tracks.find((t) => t.id === player.id) : null
  const musicSrc = currentTrack && currentTrack.src ? `${import.meta.env.BASE_URL || './'}${currentTrack.src}` : null
  const musicRef = React.useRef(null)

  /* one <audio> lives at the app root so music keeps playing in the background */
  useEffect(() => {
    const el = musicRef.current
    if (!el || !musicSrc) return
    if (player.playing) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [musicSrc, player.playing])

  /* a video or a call takes the stage — pause the music */
  useEffect(() => {
    const onPlay = (e) => {
      if (e.target && e.target.tagName === 'VIDEO') setPlayer((p) => (p.playing ? { ...p, playing: false } : p))
    }
    document.addEventListener('play', onPlay, true)
    return () => document.removeEventListener('play', onPlay, true)
  }, [])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* measures env(safe-area-inset-top) for the zoom-mode header strip */}
      <div
        ref={safeTopRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 w-px"
        style={{ height: 'env(safe-area-inset-top, 0px)' }}
      />

      {/* deep navy ambience — one quiet room, one phone */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(1100px 760px at 50% -12%, #182333 0%, #101926 34%, #0b111b 62%, #070b12 100%)',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'radial-gradient(65% 55% at 50% 46%, transparent 44%, rgba(4,7,12,0.62) 100%)' }}
      />

      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 sm:px-9 sm:pt-7">
        <div className="relative">
          <button
            type="button"
            onClick={() => setYearMenu((v) => !v)}
            className="tap group flex items-baseline gap-1.5 text-white/40 transition-colors hover:text-white/80"
            aria-haspopup="listbox"
            aria-expanded={yearMenu}
          >
            <span className="text-[13px] tabular-nums tracking-[0.3em]">{year}</span>
            <span className="text-[10px] opacity-35">·</span>
            <span className="text-[12px] tracking-[0.12em]">{L(lang, SEASON_EN[year], SEASON[year])}</span>
            <ChevronDown size={11} className="ml-0.5 opacity-35 transition-opacity group-hover:opacity-80" />
          </button>

          {yearMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setYearMenu(false)} aria-hidden />
              <div className="absolute left-0 top-full z-50 mt-3 w-[228px] overflow-hidden rounded-lg border border-white/10 bg-[#0b121c]/95 p-1 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
                {ORDER.map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => goTo(y)}
                    className="tap flex w-full items-center justify-between rounded px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="flex items-baseline gap-2">
                      <span className="text-[13px] tabular-nums tracking-[0.16em]" style={{ color: y === year ? '#e9eef5' : 'rgba(255,255,255,0.55)' }}>{y}</span>
                      <span className="text-[9px] tracking-[0.04em] text-white/25">{L(lang, SEASON_EN[y], SEASON[y])} · {ERAS[y].device}</span>
                    </span>
                    {y === year && <span className="h-1 w-1 rounded-full bg-white/60" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden text-[11px] tracking-[0.05em] text-white/22 sm:block">{L(lang, HINT_EN[year], HINT[year])}</div>
          <button
            type="button"
            onClick={() => setGuestbook(true)}
            className="tap flex items-center gap-1.5 rounded-full px-2.5 py-[6px] text-[10.5px] font-medium transition-transform hover:brightness-110"
            style={{
              background: 'linear-gradient(135deg, rgba(255,209,122,0.18), rgba(255,161,84,0.10))',
              border: '1px solid rgba(255,209,122,0.4)',
              color: '#ffe2a8',
              boxShadow: '0 2px 12px rgba(255,180,90,0.14)',
            }}
            aria-haspopup="dialog"
          >
            <span aria-hidden>📝</span>
            <span>{L(lang, 'Guestbook', '방명록')}</span>
          </button>
          <LangToggle era={year} />
        </div>
      </header>

      {/* device */}
      <main
        className={
          zoom
            ? 'fixed inset-0 z-[200] overflow-hidden bg-black'
            : 'relative z-10 flex flex-1 flex-col items-center justify-center px-2 pb-1 pt-2'
        }
        style={zoom ? { overscrollBehavior: 'none', touchAction: 'manipulation' } : undefined}
      >
        <div
          className={zoom ? undefined : 'phone-shadow relative shrink-0'}
          style={
            zoom
              ? { position: 'absolute', left: zBoxX, top: zBoxY, width: zBoxW, height: zBoxH, overflow: 'hidden' }
              : { width: f.w * scale, height: f.h * scale }
          }
        >
          <div
            style={
              zoom
                ? { position: 'absolute', left: 0, top: 0, width: f.w, height: f.h, transformOrigin: '0 0', transform: `translate(${zFrameX}px, ${zFrameY}px) scale(${zScale})` }
                : { transform: `scale(${scale})`, transformOrigin: 'top left', width: f.w, height: f.h }
            }
          >
            <DeviceFrame era={year} onHome={() => { setCall(null); setApp(null) }}>
              <div className={`era-${year} absolute inset-0 overflow-hidden bg-black`}>
                {!unlocked ? (
                  <LockScreen era={year} meta={meta} onUnlock={() => setUnlocked(true)} />
                ) : (
                  <>
                    {musicSrc && (
                      <audio
                        ref={musicRef}
                        src={musicSrc}
                        preload="auto"
                        onTimeUpdate={(e) => setPlayer((p) => (p.id === currentTrack?.id ? { ...p, t: e.target.currentTime } : p))}
                        onLoadedMetadata={(e) => setPlayer((p) => ({ ...p, dur: e.target.duration }))}
                        onEnded={() => {
                          const list = MUSIC[year].tracks
                          const i = list.findIndex((x) => x.id === player.id)
                          const nx = list.length > 1 ? list[(i + 1) % list.length] : null
                          setPlayer(nx ? { id: nx.id, playing: true, t: 0 } : { id: player.id, playing: false, t: 0 })
                        }}
                      />
                    )}
                    {renderApp()}
                    {sms && (
                      <div className="pointer-events-none absolute inset-x-2 z-[115]" style={{ top: year === '2016' ? 26 : 36 }}>
                        <div
                          className="anim-fade-up flex items-center gap-2.5 rounded-[18px] px-3 py-2.5"
                          style={{
                            background: year === '2030' ? 'rgba(28,32,40,0.96)' : 'rgba(250,250,252,0.97)',
                            color: year === '2030' ? '#eef2f8' : '#0b0b0d',
                            border: year === '2030' ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.06)',
                            boxShadow: '0 14px 34px rgba(0,0,0,0.38)',
                            backdropFilter: 'blur(20px)',
                          }}
                        >
                          <Avatar contact={CONTACTS[sms.person]} size={32} era={year} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[11px] font-semibold">{CONTACTS[sms.person].name}</span>
                              <span className="text-[9px] opacity-45">{lang === 'ko' ? '지금' : 'now'}</span>
                            </div>
                            <div className="truncate text-[11px] leading-snug opacity-80">{lang === 'ko' ? sms.ko : sms.en}</div>
                          </div>
                        </div>
                      </div>
                    )}
                    {push && (
                      <div className="pointer-events-none absolute inset-x-2 z-[116]" style={{ top: year === '2016' ? 26 : 36 }}>
                        <div
                          className="anim-fade-up flex items-start gap-2.5 rounded-[18px] px-3 py-2.5"
                          style={{
                            background: year === '2030' ? 'rgba(28,32,40,0.96)' : 'rgba(250,250,252,0.97)',
                            color: year === '2030' ? '#eef2f8' : '#0b0b0d',
                            border: year === '2030' ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.06)',
                            boxShadow: '0 14px 34px rgba(0,0,0,0.38)',
                            backdropFilter: 'blur(20px)',
                          }}
                        >
                          <span
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] text-[13px] font-bold text-white"
                            style={{
                              background:
                                push.source === 'Safari'
                                  ? 'linear-gradient(155deg,#4aa3ff,#0a5bd6)'
                                  : push.source === 'Midtown'
                                    ? 'linear-gradient(155deg,#b0263c,#6a0f1c)'
                                    : 'linear-gradient(155deg,#ff5347,#c00)',
                            }}
                          >
                            {push.source === 'Safari' ? '🧭' : push.source === 'Midtown' ? '🏫' : '▶'}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="truncate text-[10px] font-semibold tracking-wide">{push.source} · {push.user}</span>
                              <span className="shrink-0 text-[9px] opacity-45">{lang === 'ko' ? '지금' : 'now'}</span>
                            </div>
                            <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug opacity-80">
                              {lang === 'ko' ? `내 댓글에 답글: “${push.ko}”` : `replied to your comment: “${push.en}”`}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {player.playing && currentTrack && app !== 'music' && (
                      <button
                        type="button"
                        onClick={() => setApp('music')}
                        className="tap absolute inset-x-2 z-40 flex items-center gap-2 rounded-lg px-2 py-1.5 text-left"
                        style={{
                          bottom: year === '2016' ? 52 : 16,
                          background: year === '2030' ? 'rgba(4,12,20,0.86)' : 'rgba(28,28,32,0.82)',
                          backdropFilter: 'blur(12px)',
                          border: year === '2030' ? '1px solid rgba(90,169,255,0.28)' : '1px solid rgba(255,255,255,0.14)',
                          color: '#fff',
                          boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                        }}
                      >
                        <span className="grid h-6 w-6 place-items-center rounded text-[10px]" style={{ background: `linear-gradient(150deg,${currentTrack.color},#111)` }}>{currentTrack.emoji}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[8px]" style={{ color: year === '2030' ? '#a8c8ff' : '#fff' }}>{currentTrack.title}</span>
                          <span className="block text-[6.5px] opacity-55">{currentTrack.artist} · {fmtDuration(player.t)}</span>
                        </span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => { e.stopPropagation(); setPlayer((p) => ({ ...p, playing: false })) }}
                          onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setPlayer((p) => ({ ...p, playing: false })) } }}
                          className="grid h-6 w-6 place-items-center rounded-full"
                          style={{ background: 'rgba(255,255,255,0.16)' }}
                        >
                          <Pause size={10} />
                        </span>
                      </button>
                    )}
                  </>
                )}
                {fx?.kind === 'ash' && <AshFX key={`ash-${fx.to}`} onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {fx?.kind === 'spell' && <SpellFX onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {fx?.kind === 'glitch' && <GlitchFX onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {call && <CallScreen era={year} call={call.call} mode={call.mode} onClose={() => setCall(null)} onSms={showSms} />}
              </div>
            </DeviceFrame>
          </div>
        </div>
      </main>

      {/* floating controls while the phone fills the screen */}
      {zoom && (
        <div
          className="fixed inset-x-0 top-0 z-[220] flex items-center justify-between gap-2 px-3"
          style={{
            height: ZOOM_TOP,
            paddingTop: safeTop,
            background: 'linear-gradient(180deg, rgba(6,9,14,0.98) 0%, rgba(7,11,17,0.92) 100%)',
            borderBottom: '1px solid rgba(255,255,255,0.09)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          <button
            type="button"
            onClick={() => setZoom(false)}
            className="tap flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium text-white"
            style={{
              background: 'rgba(10,13,20,0.62)',
              border: '1px solid rgba(255,255,255,0.22)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
            }}
            aria-label={L(lang, 'Fit to screen', '화면에 맞추기')}
          >
            <Minimize2 size={13} />
            <span>{L(lang, 'Fit to screen', '화면에 맞추기')}</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGuestbook(true)}
              className="tap grid h-9 w-9 place-items-center rounded-full text-[14px]"
              style={{
                background: 'rgba(10,13,20,0.62)',
                border: '1px solid rgba(255,209,122,0.42)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
              }}
              aria-label={L(lang, 'Guestbook', '방명록')}
            >
              📝
            </button>

          <div
            className="flex items-center gap-0.5 rounded-full p-1"
            style={{
              background: 'rgba(10,13,20,0.62)',
              border: '1px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
            }}
          >
            {ORDER.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => goTo(y)}
                className="tap rounded-full px-2 py-1 text-[10px] tabular-nums tracking-wide"
                style={{
                  background: y === year ? 'rgba(255,255,255,0.92)' : 'transparent',
                  color: y === year ? '#0b0b0d' : 'rgba(255,255,255,0.72)',
                }}
                aria-pressed={y === year}
              >
                {y}
              </button>
            ))}
            <button
              type="button"
              onClick={() => { setCall(null); setApp(null) }}
              className="tap ml-0.5 grid h-7 w-7 place-items-center rounded-full text-white/85"
              style={{ background: 'rgba(255,255,255,0.12)' }}
              aria-label={L(lang, 'Home', '홈')}
            >
              <Home size={12} />
            </button>
          </div>
          </div>
        </div>
      )}

      {/* a home button that stays reachable while the phone fills the whole screen */}
      {zoom && (
        <div
          className="fixed inset-x-0 z-[220] flex items-center justify-center"
          style={{ bottom: 0, height: ZOOM_GUTTER, paddingBottom: 'max(env(safe-area-inset-bottom), 10px)', pointerEvents: 'none' }}
        >
          {year === '2016' ? (
            /* classic iPhone home button: small, round, a rounded square etched inside */
            <button
              type="button"
              onClick={() => { setCall(null); goHome() }}
              className="tap grid place-items-center"
              aria-label={L(lang, 'Home', '홈')}
              style={{
                pointerEvents: 'auto',
                width: 44,
                height: 44,
                borderRadius: 9999,
                background: 'radial-gradient(circle at 50% 32%, rgba(74,74,80,0.96) 0%, rgba(30,30,34,0.94) 58%, rgba(14,14,17,0.92) 100%)',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 22px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.26), inset 0 -1px 2px rgba(0,0,0,0.5)',
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 3.5,
                  border: '1.6px solid rgba(255,255,255,0.78)',
                  boxShadow: '0 0 6px rgba(255,255,255,0.18)',
                }}
              />
            </button>
          ) : (
            /* 2024 · 2030: a wide, easy-to-hit home pill at the bottom edge */
            <button
              type="button"
              onClick={() => { setCall(null); goHome() }}
              className="tap flex items-center justify-center gap-1.5"
              aria-label={L(lang, 'Home', '홈')}
              style={{
                pointerEvents: 'auto',
                height: 40,
                minWidth: year === '2030' ? 190 : 168,
                paddingInline: 24,
                borderRadius: 9999,
                color: year === '2030' ? '#dcecff' : '#ffffff',
                background: year === '2030' ? 'rgba(7,17,29,0.76)' : 'rgba(10,13,20,0.66)',
                border: year === '2030' ? '1px solid rgba(120,190,255,0.45)' : '1px solid rgba(255,255,255,0.24)',
                boxShadow: year === '2030' ? '0 8px 24px rgba(0,0,0,0.5), 0 0 18px rgba(90,169,255,0.22)' : '0 8px 22px rgba(0,0,0,0.45)',
              }}
            >
              <Home size={14} />
              <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.02em' }}>{L(lang, 'Home', '홈')}</span>
            </button>
          )}
        </div>
      )}

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 pb-4 pt-1 text-[7.5px] tracking-[0.14em] text-white/18 sm:px-9">
        <span>PETER PARKER · 3 TIMELINES</span>
        <span className="flex items-center gap-3">
          <button type="button" onClick={() => setGuestbook(true)} className="tap text-[#ffe2a8]/70 hover:text-[#ffe2a8]">
            {L(lang, '📝 Guestbook', '📝 방명록')}
          </button>
          <button type="button" onClick={() => setZoom((z) => !z)} className="tap hover:text-white/45">
            {L(lang, zoom ? 'Fit to screen' : 'Zoom in', zoom ? '화면에 맞추기' : '기기 크게 보기')}
          </button>
          <button type="button" onClick={() => setHelp(true)} className="tap hover:text-white/45">{L(lang, 'Controls', '조작 가이드')}</button>
          <button type="button" onClick={() => setLang(lang === 'ko' ? 'orig' : 'ko')} className="tap hover:text-white/45" aria-pressed={lang === 'ko'}>
            {lang === 'ko' ? '가 ⇄ A' : 'A ⇄ 가'}
          </button>
        </span>
      </footer>

      {showStats && <StatsOverlay lang={lang} />}

      <Guestbook open={guestbook} onClose={() => setGuestbook(false)} era={year} />

      {help && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4" style={{ background: 'rgba(3,3,6,0.78)', backdropFilter: 'blur(8px)' }} onClick={() => setHelp(false)}>
          <div className="max-h-[86vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#0c0d13] p-5 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[8px] tracking-[0.26em] text-white/35">HOW TO PEEK</div>
                <div className="mt-1 text-[16px] font-semibold">{L(lang, 'Controls', '조작 가이드')}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setLang(lang === 'ko' ? 'orig' : 'ko')} className="tap rounded-md border border-white/15 px-2 py-1 text-[10px] text-white/70" aria-pressed={lang === 'ko'}>
                  {lang === 'ko' ? '가 ⇄ A' : 'A ⇄ 가'}
                </button>
                <button type="button" onClick={() => setHelp(false)} className="tap grid h-8 w-8 place-items-center rounded-full bg-white/10" aria-label={L(lang, 'Close', '닫기')}><X size={15} /></button>
              </div>
            </div>
            <ol className="mt-4 space-y-2.5 text-[10.5px] leading-relaxed text-white/65">
              {lang === 'ko' ? (
                <>
                  <li><b className="text-white/85">1. 잠금 해제</b> — 슬라이드/탭하면 바로 홈 화면이 열립니다. 암호 입력은 없습니다. 기기 상단 메뉴에서 2016 · 2024 · 2030을 오갈 수 있어요.</li>
                  <li><b className="text-white/85">2. 메시지</b> — 앱 안의 <b>A ⇄ 가</b>로 영어 원문/한국어 번역을 전환합니다. 말풍선을 두 번 탭하면 ❤️ 반응이 남습니다.</li>
                  <li><b className="text-white/85">3. 음성/통화</b> — 음성사서함 카드나 전화 앱의 기록을 누르면 자막과 함께 재생됩니다. 연락처를 누르면 그 사람에게 전화가 걸리고 실제 음성이 재생됩니다. 네드의 굵은 ‘슈트’ 문자를 탭하면 슈트 음성사서함이 바로 재생됩니다.</li>
                  <li><b className="text-white/85">4. 타임슬립</b> — 캘린더의 <b className="text-[#ffcf7a]">TIMESLIP</b> 카드를 누르면 2016 → 2024 → 2030으로 넘어갑니다. 상단의 년도 칩으로도 이동할 수 있습니다.</li>
                  <li><b className="text-white/85">5. 2030</b> — 스파이디 트래커는 실제 사이트(spideytracker.net)를 iframe으로 띄웁니다. 차단 시 HUD/새 창 버튼을 사용하세요. 범죄 알림 → 스캐너 → DeWolff 통화로 이어집니다.</li>
                  <li><b className="text-white/85">6. 방명록 · 여러분의 커뮤니티</b> — 상단의 <b className="text-[#ffe2a8]">📝 방명록</b>에서 피터의 폰을 본 소감을 남기고, Safari의 학교 커뮤니티 바로 아래 <b className="text-[#c7c2ff]">🌐 여러분의 커뮤니티</b>에서 세계관 속 글·댓글을 쓸 수 있어요. 게시판은 타임라인별로 나뉘어서, 2016·2024·2030 폰이 각자 그 시대의 글만 보여줍니다.</li>
                </>
              ) : (
                <>
                  <li><b className="text-white/85">1. Unlock</b> — slide or tap and the home screen opens right away. No passcode. Jump between 2016 · 2024 · 2030 from the year menu at the top.</li>
                  <li><b className="text-white/85">2. Messages</b> — switch between the English original and a Korean translation with <b>A ⇄ 가</b>. Double-tap a bubble to leave a ❤️.</li>
                  <li><b className="text-white/85">3. Calls &amp; voicemail</b> — open a voicemail card or a call in the Phone app to hear it with synced captions. Tap a contact to call them and hear a real recording. Tap Ned’s bold “suit” message to play that voicemail instantly.</li>
                  <li><b className="text-white/85">4. Timeslip</b> — tap the <b className="text-[#ffcf7a]">TIMESLIP</b> card in Calendar to move 2016 → 2024 → 2030. The year chip at the top works too.</li>
                  <li><b className="text-white/85">5. 2030</b> — the Spidey tracker embeds the real spideytracker.net. If it is blocked, use the HUD / new-window buttons. Crime alert → scanner → call with DeWolff.</li>
                  <li><b className="text-white/85">6. Guestbook &amp; Your Community</b> — tap <b className="text-[#ffe2a8]">📝 Guestbook</b> up top to leave a note about Peter’s phone, and open <b className="text-[#c7c2ff]">🌐 Your Community</b> just below the school board in Safari to write posts and replies inside the story. The board is split by timeline — the 2016, 2024 and 2030 phones each show only their own era’s posts.</li>
                </>
              )}
            </ol>
            <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-[9px] leading-relaxed text-white/45">
              {lang === 'ko'
                ? '이 앱은 팬메이드 가상 갤러리입니다. 모든 문자·통화 대사는 사용자가 제공한 마스터 문서를 그대로 옮겼으며, 일부 메모·기사·사진은 세계관을 채우기 위한 창작입니다.'
                : 'A fan-made, fictional gallery. All texts and call lines follow the master document the user provided; some notes, articles and photos are invented to fill out the world.'}
            </div>
            <button type="button" onClick={() => setHelp(false)} className="tap mt-4 w-full rounded-lg bg-white py-2.5 text-[11px] font-semibold text-black">{L(lang, 'Got it', '알겠습니다')}</button>
          </div>
        </div>
      )}
    </div>
    </LangContext.Provider>
  )
}
