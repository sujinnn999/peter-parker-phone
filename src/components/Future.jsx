import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ExternalLink, Radar as RadarIcon, Heart, MessageCircle, Send, Bookmark, Music2, Volume2, Search, Home, User, Compass, AlertTriangle, Radio, Phone, Siren } from 'lucide-react'
import { AppHeader, StatusBar } from './Chrome'
import { PhotoArt, PixelSpider } from './Art'
import { DISPATCH, REELS, TRACKER } from '../data/world'
import { T } from './theme'
import { useLang, L, LangToggle } from './Lang'
import { CONTACTS } from '../data/master'

/* ---------------------------------------------------------------- TRACKER */
const TRACKER_URL = 'https://spideytracker.net/intl/kr/'

export function TrackerApp({ onBack, onCall }) {
  const { lang } = useLang()
  const [mode, setMode] = useState('iframe')
  const [showHint, setShowHint] = useState(true)
  const [blocked, setBlocked] = useState(false)
  const [retry, setRetry] = useState(0)
  const mountAt = useRef(Date.now())

  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 9000)
    const probe = setTimeout(() => setBlocked(true), 1500)
    return () => { clearTimeout(t); clearTimeout(probe) }
  }, [])

  const retryIframe = () => {
    setBlocked(false)
    mountAt.current = Date.now()
    setRetry((r) => r + 1)
  }

  if (mode === 'hud') return <TrackerHUD onBack={onBack} onWeb={() => setMode('iframe')} />

  return (
    <div className="absolute inset-0 z-30 overflow-hidden" style={{ background: '#050b14', fontFamily: T['2030'].font }}>
      <iframe
        key={retry}
        title="Spidey Tracker"
        src={TRACKER_URL}
        className="absolute inset-0 h-full w-full"
        style={{ border: 0, background: '#050b14', colorScheme: 'dark' }}
        referrerPolicy="no-referrer-when-downgrade"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        onError={() => setBlocked(true)}
      />
      {/* top chrome overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-24" style={{ background: 'linear-gradient(180deg, rgba(2,6,12,0.85), rgba(2,6,12,0))' }} />
      <div className="absolute inset-x-0 top-0 z-50 flex items-start justify-between px-2" style={{ paddingTop: 38 }}>
        <button type="button" onClick={onBack} className="tap grid h-8 w-8 place-items-center rounded-full" style={{ background: 'rgba(3,9,16,0.72)', border: '1px solid rgba(0,229,255,0.35)', color: '#7ef0ff', backdropFilter: 'blur(8px)' }} aria-label={L(lang, 'Home', '홈으로')}>
          <ChevronLeft size={17} />
        </button>
        <div className="flex items-center gap-1">
          <LangToggle era="2030" />
          <span className="rounded-full px-2 py-1 text-[7px] tracking-[0.16em]" style={{ background: 'rgba(3,9,16,0.72)', border: '1px solid rgba(0,229,255,0.25)', color: '#7ef0ff', backdropFilter: 'blur(8px)' }}>
            SPIDEY TRACKER · LIVE
          </span>
          <button type="button" onClick={() => setMode('hud')} className="tap rounded-full px-2 py-1 text-[7px] tracking-[0.12em]" style={{ background: 'rgba(3,9,16,0.75)', border: '1px solid rgba(0,229,255,0.4)', color: '#d9f6ff', backdropFilter: 'blur(8px)' }}>
            HUD
          </button>
          <a href={TRACKER_URL} target="_blank" rel="noreferrer" className="tap grid h-7 w-7 place-items-center rounded-full" style={{ background: 'rgba(3,9,16,0.75)', border: '1px solid rgba(0,229,255,0.4)', color: '#d9f6ff', backdropFilter: 'blur(8px)' }} aria-label={L(lang, 'Open in a new window', '새 창으로 열기')}>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {blocked && (
        <div className="absolute inset-0 z-[45] flex flex-col items-center justify-center px-6 text-center" style={{ background: 'radial-gradient(circle at 50% 30%, #0a1c2c 0%, #03070e 55%, #010307 100%)' }}>
          <div className="mb-1 text-[7px] tracking-[0.4em] text-[#ff7aa2]">SIGNAL BLOCKED</div>
          <div className="text-[15px] tracking-[0.12em] text-[#d9f6ff]">{L(lang, 'Embed blocked', '임베드가 차단되었습니다')}</div>
          <div className="mt-2 text-[9px] leading-relaxed text-[#6c8ea3]">
            spideytracker.net {L(lang, 'refuses to be shown inside another site with', '사이트는 다음 설정으로 다른 사이트 안에서의 표시를 거부하고 있습니다:')} <b style={{ color: '#9ad9e8' }}>X-Frame-Options: SAMEORIGIN</b>
            <br />{L(lang, 'The iframe is still there — open it in a new window and it works.', 'iframe은 그대로 유지됩니다 — 새 창에서 열면 정상 동작합니다.')}
          </div>
          <div className="mt-3 flex flex-col items-center gap-1 text-[8px] text-[#4b7a8c]">
            <span>{L(lang, 'This gallery does not own the external site.', '외부 사이트는 이 갤러리 소유가 아닙니다.')}</span>
          </div>
          <div className="mt-5 w-full max-w-[230px] space-y-2">
            <a href={TRACKER_URL} target="_blank" rel="noreferrer" className="tap flex items-center justify-center gap-2 rounded-md py-2.5 text-[10px] font-semibold" style={{ background: '#00e5ff', color: '#00151b' }}>
              <ExternalLink size={12} /> {L(lang, 'Open in a new window', '새 창으로 열기')}
            </a>
            <button type="button" onClick={() => setMode('hud')} className="tap flex w-full items-center justify-center gap-2 rounded-md py-2.5 text-[10px]" style={{ border: '1px solid rgba(0,229,255,0.4)', color: '#7ef0ff' }}>
              <RadarIcon size={12} /> {L(lang, 'View local HUD', '로컬 HUD로 보기')}
            </button>
            <button type="button" onClick={retryIframe} className="tap w-full text-[8px] text-[#4b7a8c] underline">
              {L(lang, 'Retry iframe', 'iframe 다시 시도')}
            </button>
            <button type="button" onClick={() => setBlocked(false)} className="tap w-full text-[8px] text-[#2f4a5a] underline">
              {L(lang, 'Keep the iframe as is', 'iframe 그대로 보기')}
            </button>
          </div>
          <div className="mt-6 text-[6.5px] tracking-[0.2em] text-[#2f4a5a]">EXTERNAL SITE · NOT OWNED BY THIS GALLERY</div>
        </div>
      )}

      {showHint && !blocked && (
        <div className="absolute inset-x-2 bottom-3 z-50 rounded-lg px-2.5 py-2" style={{ background: 'rgba(3,9,16,0.88)', border: '1px solid rgba(0,229,255,0.28)', backdropFilter: 'blur(10px)' }}>
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-[8px] text-[#ffcf5a]">⚠</span>
            <div className="min-w-0 flex-1 text-[7.5px] leading-relaxed" style={{ color: '#9ad9e8' }}>
              {L(lang, 'If the screen is blank, spideytracker.net is blocking display in an iframe (X-Frame-Options). Use the ', '화면이 비어 있다면 spideytracker.net이 iframe 표시를 차단(X-Frame-Options)한 것입니다. 상단의 ')}<b style={{ color: '#7ef0ff' }}>HUD</b> {L(lang, 'or the ', '또는 ')}<b style={{ color: '#7ef0ff' }}>{L(lang, 'new window', '새 창')}</b>{L(lang, ' button above.', ' 버튼으로 열어 주세요.')}
            </div>
            <button type="button" onClick={() => setShowHint(false)} className="tap text-[9px] text-[#6c8ea3]">✕</button>
          </div>
        </div>
      )}
    </div>
  )
}

function TrackerHUD({ onBack, onWeb }) {
  const { lang } = useLang()
  const [tick, setTick] = useState(0)
  const [scan, setScan] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTick((v) => (v + 1) % 3), 1600)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden" style={{ background: '#02060e', color: '#d9f6ff', fontFamily: T['2030'].font }}>
      <StatusBar era="2030" />
      <AppHeader
        era="2030"
        title="SPIDEY TRACKER"
        sub="TACTICAL // 155.475 MHz"
        onBack={onBack}
        right={
          <div className="flex items-center gap-1">
            <LangToggle era="2030" />
            <button type="button" onClick={onWeb} className="tap rounded px-1.5 py-1 text-[7px] tracking-[0.1em]" style={{ border: '1px solid rgba(0,229,255,0.35)', color: '#7ef0ff' }}>
              WEB
            </button>
            <a href={TRACKER_URL} target="_blank" rel="noreferrer" className="tap grid h-6 w-6 place-items-center rounded" style={{ border: '1px solid rgba(0,229,255,0.35)', color: '#7ef0ff' }} aria-label={L(lang, 'New window', '새 창')}>
              <ExternalLink size={10} />
            </a>
          </div>
        }
      />
      <div className="relative flex-1 overflow-hidden">
        {/* navy pixel map */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 80% at 50% 40%, #06243a 0%, #03101e 55%, #01050c 100%)' }}>
          <div className="hud-grid absolute inset-0 opacity-70" />
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(0,229,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.05) 1px, transparent 1px)', backgroundSize: '52px 52px' }} />
          {/* river */}
          <svg viewBox="0 0 404 620" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <path d="M330 0 C300 120 340 220 310 330 C290 420 330 520 300 620 L404 620 L404 0 Z" fill="#03202e" stroke="#0a4a5a" strokeWidth="1" />
            <g stroke="rgba(0,229,255,0.18)" strokeWidth="2" fill="none">
              <path d="M0 170 C90 160 150 190 250 178" />
              <path d="M0 300 C110 292 180 320 300 300" />
              <path d="M0 450 C120 440 200 460 310 444" />
              <path d="M80 0 L80 620" />
              <path d="M190 0 C200 140 170 300 200 430 C215 520 210 570 220 620" />
            </g>
            <g fill="#071a2a" stroke="rgba(0,229,255,0.12)">
              <rect x="96" y="86" width="56" height="64" />
              <rect x="212" y="120" width="60" height="48" />
              <rect x="104" y="330" width="66" height="70" />
              <rect x="206" y="360" width="52" height="60" />
            </g>
          </svg>
          {/* radar */}
          <div className="absolute left-1/2 top-[46%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2">
            {[1, 0.72, 0.44].map((s, i) => (
              <div key={i} className="absolute rounded-full" style={{ inset: `${(1 - s) * 50}%`, border: '1px solid rgba(0,229,255,0.18)' }} />
            ))}
            <div className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, rgba(0,229,255,0.28), rgba(0,229,255,0.02) 60deg, transparent 120deg)', borderRadius: '50%', animation: 'pp-radar 4s linear infinite' }} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid h-10 w-10 place-items-center rounded-full" style={{ background: 'rgba(255,59,78,0.12)', border: '1px solid rgba(255,59,78,0.5)' }}>
                <PixelSpider size={26} color="#ff3b4e" />
                <span className="anim-ring absolute inset-0 rounded-full" style={{ border: '1px solid rgba(255,59,78,0.5)' }} />
              </div>
            </div>
            {TRACKER.targets.map((t) => (
              <div key={t.id} className="absolute" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <span className="block h-1.5 w-1.5 rounded-full" style={{ background: t.type === 'hostile' ? '#ff2d78' : t.type === 'friendly' ? '#00e5ff' : '#ffcf5a', boxShadow: `0 0 8px ${t.type === 'hostile' ? '#ff2d78' : '#00e5ff'}` }} />
                  <span className="absolute left-2 top-[-6px] whitespace-nowrap text-[6.5px]" style={{ color: t.type === 'hostile' ? '#ff8aa8' : '#7ef0ff' }}>{L(lang, t.label, t.labelKo)}</span>
                </div>
              </div>
            ))}
          </div>
          {/* HUD readouts */}
          <div className="absolute left-2 top-2 space-y-1">
            <div className="rounded px-1.5 py-1" style={{ background: 'rgba(1,8,14,0.7)', border: '1px solid rgba(0,229,255,0.22)' }}>
              <div className="text-[6px] tracking-[0.2em] text-[#4b7a8c]">SCAN</div>
              <div className="text-[9px] text-[#7ef0ff]">{['PASSIVE', 'ACTIVE', 'PING'][tick]}</div>
            </div>
            <div className="rounded px-1.5 py-1" style={{ background: 'rgba(1,8,14,0.7)', border: '1px solid rgba(0,229,255,0.22)' }}>
              <div className="text-[6px] tracking-[0.2em] text-[#4b7a8c]">HOSTILES</div>
              <div className="text-[9px] text-[#ff7aa2]">02 · 0.4mi</div>
            </div>
          </div>
          <div className="absolute right-2 top-2 rounded px-1.5 py-1 text-right" style={{ background: 'rgba(1,8,14,0.7)', border: '1px solid rgba(0,229,255,0.22)' }}>
            <div className="text-[6px] tracking-[0.2em] text-[#4b7a8c]">GEO</div>
            <div className="text-[8px] text-[#9ad9e8]">40.7590° N</div>
            <div className="text-[8px] text-[#9ad9e8]">73.9845° W</div>
          </div>
        </div>
        {/* bottom ticker */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="flex items-center gap-2 px-2 py-1" style={{ background: 'rgba(1,6,12,0.92)', borderTop: '1px solid rgba(0,229,255,0.3)' }}>
            <span className="shrink-0 rounded bg-[#ff2d78] px-1 py-0.5 text-[6.5px] font-bold text-black">LIVE</span>
            <div className="relative flex-1 overflow-hidden">
              <div className="anim-marquee flex whitespace-nowrap text-[7px]" style={{ color: '#7ef0ff', width: 'max-content' }}>
                <span className="pr-6">{(lang === 'ko' ? TRACKER.tickerKo : TRACKER.ticker).join('   ·   ')}</span>
                <span className="pr-6">{(lang === 'ko' ? TRACKER.tickerKo : TRACKER.ticker).join('   ·   ')}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-2 py-1 text-[6.5px] tracking-[0.14em]" style={{ background: '#010409', color: '#3f6b7c' }}>
            <span>PIXEL MAP // NYC</span>
            <span>RADAR 3.6s</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- INSTAGRAM */
export function InstagramApp({ onBack }) {
  const { lang } = useLang()
  const [idx, setIdx] = useState(0)
  const [likes, setLikes] = useState({})
  const [follow, setFollow] = useState(false)
  const [paused, setPaused] = useState(false)
  const [tapHeart, setTapHeart] = useState(false)
  const lastTap = useRef(0)
  const scroller = useRef(null)

  const reels = REELS
  const reel = reels[idx]

  const doubleTap = () => {
    const now = Date.now()
    if (now - lastTap.current < 320) {
      setLikes((l) => ({ ...l, [reel.id]: true }))
      setTapHeart(true)
      setTimeout(() => setTapHeart(false), 700)
    }
    lastTap.current = now
  }

  const onScroll = (e) => {
    const el = e.currentTarget
    const i = Math.round(el.scrollTop / el.clientHeight)
    if (i !== idx && i >= 0 && i < reels.length) setIdx(i)
  }

  return (
    <div className="absolute inset-0 z-30 flex flex-col overflow-hidden bg-black" style={{ color: '#fff', fontFamily: T['2024'].font }}>
      {/* top progress + header */}
      <div className="absolute inset-x-0 top-0 z-40 px-3 pt-2">
        <div className="flex gap-1">
          {reels.map((r, i) => (
            <span key={r.id} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25">
              <span className="block h-full bg-white" style={{ width: i < idx ? '100%' : i === idx ? (paused ? '35%' : '72%') : '0%', transition: 'width .4s' }} />
            </span>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button type="button" onClick={onBack} className="tap grid h-7 w-7 place-items-center rounded-full" style={{ background: 'rgba(0,0,0,0.4)' }} aria-label={L(lang, 'Back', '뒤로')}>
            <ChevronLeft size={17} />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <span className="grid h-7 w-7 place-items-center rounded-full text-[9px] font-bold" style={{ background: 'linear-gradient(135deg,#f9ce34,#d62976,#4f5bd5)' }}>N</span>
            <div className="min-w-0">
              <div className="truncate text-[10px] font-semibold">{reel.user}</div>
              <div className="text-[7px] opacity-60">{L(lang, 'Original audio', '원본 오디오')} · {reel.name}</div>
            </div>
          </div>
          <button type="button" onClick={() => setFollow((f) => !f)} className="tap rounded-md px-2 py-1 text-[8px] font-semibold" style={{ background: follow ? 'rgba(255,255,255,0.16)' : '#fff', color: follow ? '#fff' : '#000' }}>
            {follow ? L(lang, 'Requested', '요청됨') : L(lang, 'Follow', '팔로우')}
          </button>
        </div>
      </div>

      {/* reels */}
      <div ref={scroller} onScroll={onScroll} className="h-full snap-y snap-mandatory overflow-y-auto no-scrollbar">
        {reels.map((r, i) => (
          <div key={r.id} className="relative h-full w-full snap-start overflow-hidden" onClick={doubleTap}>
            <div className="absolute inset-0" style={{ background: r.art === 'grad' ? 'linear-gradient(160deg,#2a1a4a,#0a1020)' : r.art === 'porch' ? 'linear-gradient(160deg,#101a2a,#060a12)' : r.art === 'lego' ? 'linear-gradient(160deg,#2a2f36,#0b0d10)' : 'linear-gradient(160deg,#22303f,#0a0f16)' }}>
              <div className="absolute left-1/2 top-[16%] h-[300px] w-[300px] -translate-x-1/2 opacity-95">
                <PhotoArt kind={r.art} id={`bg-${r.id}`} />
              </div>
              <div className="absolute inset-0" style={{ background: 'radial-gradient(80% 55% at 50% 36%, transparent 0%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.85) 100%)' }} />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 28%, transparent 55%, rgba(0,0,0,0.82) 100%)' }} />
            {i === idx && (
              <button type="button" onClick={(e) => { e.stopPropagation(); setPaused((p) => !p) }} className="tap absolute inset-0 grid place-items-center" aria-label={L(lang, 'Play / pause', '재생/일시정지')}>
                {paused && <span className="grid h-14 w-14 place-items-center rounded-full bg-black/40 text-white"><span style={{ fontSize: 22 }}>▶</span></span>}
              </button>
            )}
            {tapHeart && i === idx && (
              <div className="anim-pop absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[64px]">❤️</div>
            )}
            {/* right actions */}
            <div className="absolute bottom-20 right-2.5 z-20 flex flex-col items-center gap-3.5 text-[8px]">
              <button type="button" onClick={(e) => { e.stopPropagation(); setLikes((l) => ({ ...l, [r.id]: !l[r.id] })) }} className="tap flex flex-col items-center gap-0.5">
                <Heart size={22} fill={likes[r.id] ? '#ff2d55' : 'none'} color={likes[r.id] ? '#ff2d55' : '#fff'} />
                <span>{r.likes}</span>
              </button>
              <button type="button" className="tap flex flex-col items-center gap-0.5">
                <MessageCircle size={21} />
                <span>{r.commentsLabel || r.comments}</span>
              </button>
              <button type="button" className="tap flex flex-col items-center gap-0.5">
                <Send size={20} />
                <span>{L(lang, 'Share', '공유')}</span>
              </button>
              <button type="button" className="tap flex flex-col items-center gap-0.5">
                <Bookmark size={19} />
                <span>{L(lang, 'Save', '저장')}</span>
              </button>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/40" style={{ background: 'linear-gradient(135deg,#f9ce34,#d62976,#4f5bd5)' }}>
                <Music2 size={13} />
              </span>
            </div>
            {/* caption */}
            <div className="absolute inset-x-3 bottom-14 z-20 pr-12">
              <div className="text-[10px] font-semibold">{r.name} <span className="font-normal opacity-70">{r.user}</span></div>
              <div className="mt-1 text-[9px] leading-snug">{r.caption}</div>
              <div className="mt-1 flex items-center gap-1 text-[8px] opacity-80"><Music2 size={9} /> {r.music}</div>
              <div className="mt-1 text-[7.5px] opacity-55">{r.tags.join(' ')}</div>
            </div>
          </div>
        ))}
      </div>

      {/* bottom nav */}
      <div className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/10 bg-black/80 px-4 py-2 backdrop-blur">
        <Home size={17} />
        <Search size={17} className="opacity-60" />
        <span className="grid h-5 w-5 place-items-center rounded bg-white/15"><span className="text-[10px]">＋</span></span>
        <Heart size={17} className="opacity-60" />
        <span className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold" style={{ background: 'linear-gradient(135deg,#f9ce34,#d62976,#4f5bd5)' }}>N</span>
      </div>
      <div className="pointer-events-none absolute left-2 top-1/2 z-30 -translate-y-1/2 text-[7px] tracking-[0.2em] text-white/35" style={{ writingMode: 'vertical-rl' }}>
        REELS · {idx + 1}/{reels.length}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- DISPATCH */
export function DispatchApp({ onBack, onCall }) {
  const { lang } = useLang()
  const [stage, setStage] = useState('alert')
  const [lines, setLines] = useState(0)
  const [auto, setAuto] = useState(true)
  const timers = useRef([])

  useEffect(() => {
    if (stage !== 'scanner') return undefined
    timers.current.forEach(clearTimeout)
    timers.current = []
    DISPATCH.scanner.forEach((_, i) => {
      timers.current.push(setTimeout(() => setLines(i + 1), 900 * (i + 1)))
    })
    return () => timers.current.forEach(clearTimeout)
  }, [stage])

  const connect = () => onCall('dewolff-2030', 'incoming')

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden" style={{ background: '#060207', color: '#ffd9e2', fontFamily: T['2030'].font }}>
      <StatusBar era="2030" />
      <AppHeader era="2030" title={stage === 'alert' ? 'DISPATCH' : 'POLICE SCANNER'} sub="NYPD // 12TH PCT" onBack={onBack} right={<div className="flex items-center gap-1.5"><LangToggle era="2030" /><Siren size={13} color="#ff2d78" /></div>} />

      {stage === 'alert' && (
        <div className="relative flex flex-1 flex-col items-center justify-between px-5 py-5">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(255,45,120,0.18), transparent 60%)' }} />
          <div className="relative w-full">
            <div className="rounded-lg px-3 py-2" style={{ border: '1px solid rgba(255,45,120,0.55)', background: 'rgba(255,45,120,0.07)', boxShadow: '0 0 26px rgba(255,45,120,0.22)' }}>
              <div className="flex items-center gap-1.5 text-[8px] tracking-[0.3em] text-[#ff7aa2]">
                <span className="anim-blink h-1.5 w-1.5 rounded-full bg-[#ff2d78]" /> LIVE ALERT
              </div>
              <div className="neon-pink mt-1 text-[34px] font-black leading-none" style={{ letterSpacing: '0.02em' }}>ALERT!</div>
              <div className="mt-1 text-[10px] tracking-[0.18em] text-[#ffb0c8]">CRIME IN PROGRESS</div>
              <div className="mt-3 text-[12px] font-semibold text-white">{DISPATCH.alert.title}</div>
              <div className="mt-1 space-y-0.5">
                {DISPATCH.alert.lines.map((l, i) => (
                  <div key={l} className="text-[8.5px] leading-snug text-[#e8a8b8]">· {L(lang, l, (DISPATCH.alert.linesKo || [])[i] || l)}</div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[7px] text-[#8a5566]">
                <span>{DISPATCH.alert.time}</span><span>155.475 MHz</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <div className="rounded px-2 py-1.5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="text-[6px] tracking-[0.2em] text-[#8a5566]">DISTANCE</div>
                <div className="text-[11px] text-[#ffcf7a]">0.4 mi</div>
              </div>
              <div className="rounded px-2 py-1.5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="text-[6px] tracking-[0.2em] text-[#8a5566]">SUSPECTS</div>
                <div className="text-[11px] text-[#ffcf7a]">4 · HEAVY ARTILLERY</div>
              </div>
            </div>

            <div className="mt-3 overflow-hidden rounded-md" style={{ border: '1px solid rgba(255,45,120,0.25)', background: '#0a0508' }}>
              <div className="flex items-center justify-between px-2 py-1 text-[6px] tracking-[0.18em] text-[#8a5566]">
                <span>TACTICAL PREVIEW</span>
                <span>44TH ST · EAST</span>
              </div>
              <svg viewBox="0 0 340 150" className="block h-[132px] w-full" aria-hidden>
                <rect width="340" height="150" fill="#080306" />
                <g stroke="rgba(255,45,120,0.18)" strokeWidth="1">
                  <path d="M0 40 L340 40 M0 78 L340 78 M0 116 L340 116 M60 0 L60 150 M140 0 L140 150 M220 0 L220 150 M295 0 L295 150" />
                </g>
                <path d="M250 0 L250 150 L340 150 L340 0 Z" fill="#12060c" stroke="rgba(255,45,120,0.35)" />
                <path d="M140 78 L220 78 L220 40 L295 40" stroke="#ff2d78" strokeWidth="2" fill="none" strokeDasharray="5 4" />
                {[['150','72'],['205','52'],['262','44']].map(([x,y],i)=>(
                  <g key={i}><circle cx={x} cy={y} r="9" fill="rgba(255,45,120,0.16)" /><circle cx={x} cy={y} r="3" fill="#ff2d78" /></g>
                ))}
                <circle cx="220" cy="78" r="6" fill="none" stroke="#00e5ff" strokeWidth="1.4" />
                <text x="14" y="18" fill="#8a5566" fontSize="6" fontFamily="monospace">12TH PCT</text>
                <text x="266" y="140" fill="#ff7aa2" fontSize="6" fontFamily="monospace">DOCKS</text>
              </svg>
              <div className="grid grid-cols-3 border-t border-[#ff2d78]/20 text-center text-[6.5px] text-[#c98a9e]">
                <span className="py-1">UNITS 2</span>
                <span className="border-x border-[#ff2d78]/20 py-1">ETA 90s</span>
                <span className="py-1">CH 155.475</span>
              </div>
            </div>
          </div>

          <div className="relative w-full">
            <button type="button" onClick={() => { setStage('scanner'); setLines(0) }} className="tap flex w-full items-center justify-center gap-2 rounded-md py-3 text-[11px] font-bold tracking-[0.16em]" style={{ background: '#ff2d78', color: '#1a0008', boxShadow: '0 0 24px rgba(255,45,120,0.4)' }}>
              <Radio size={14} /> SCAN POLICE BAND
            </button>
            <button type="button" onClick={connect} className="tap mt-2 w-full text-center text-[8px] tracking-[0.16em] text-[#8a5566] underline">
              {L(lang, 'Skip to DeWolff', '건너뛰고 DeWolff 연결')}
            </button>
          </div>
        </div>
      )}

      {stage === 'scanner' && (
        <div className="relative flex flex-1 flex-col px-3 py-2">
          <div className="rounded-lg p-2" style={{ border: '1px solid rgba(255,45,120,0.3)', background: 'rgba(255,45,120,0.04)' }}>
            <div className="flex items-center justify-between text-[7px] tracking-[0.18em] text-[#ff7aa2]">
              <span>◉ LIVE SCANNER</span>
              <span>155.475 MHz</span>
            </div>
            <div className="mt-1 flex h-12 items-center justify-between gap-[2px]">
              {Array.from({ length: 48 }).map((_, i) => (
                <span key={i} className="w-[2px] rounded-full" style={{ height: `${8 + Math.abs(Math.sin(i * 0.7 + lines)) * 30}px`, background: 'linear-gradient(180deg,#ff2d78,#7a0b2a)', opacity: 0.4 + ((i * 7) % 6) / 10, animation: `pp-blink ${0.6 + (i % 7) * 0.12}s ease-in-out infinite` }} />
              ))}
            </div>
          </div>

          <div className="mt-2 flex-1 overflow-y-auto rounded-lg p-2 text-[8px]" style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.06)' }}>
            {DISPATCH.scanner.slice(0, lines).map((s) => (
              <div key={s.t} className="anim-fade-up mb-1.5 leading-snug">
                <span className="mr-1 text-[#8a5566]">{s.t}</span>
                <span className="mr-1 text-[#ff7aa2]">[{s.freq}]</span>
                <span className="text-[#e8c8d0]">{L(lang, s.text, s.textKo || s.text)}</span>
              </div>
            ))}
            {lines < DISPATCH.scanner.length && <div className="text-[#8a5566]">{L(lang, 'Receiving', '수신 중')}<span className="anim-blink">…</span></div>}
          </div>

          <div className="mt-2">
            <button type="button" onClick={connect} className="tap flex w-full items-center justify-center gap-2 rounded-md py-3 text-[11px] font-bold" style={{ background: 'linear-gradient(90deg,#ff2d78,#ff5a3c)', color: '#1a0008', boxShadow: '0 0 20px rgba(255,45,120,0.35)' }}>
              <Phone size={14} /> {L(lang, 'CONNECT TO CAPT. DEWOLFF', 'DEWOLFF 경위 연결')}
            </button>
            <div className="mt-1 text-center text-[7px] tracking-[0.16em] text-[#8a5566]">{L(lang, 'Waiting to connect · channel 1WPR1', '자동 연결 대기 · 채널 1WPR1')}</div>
          </div>
        </div>
      )}
    </div>
  )
}
