import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, HelpCircle, Music2, Pause, Play, X, Volume2 } from 'lucide-react'
import DeviceFrame from './components/Frame'
import LockScreen from './components/LockScreen'
import HomeScreen from './components/HomeScreen'
import MessagesApp from './components/MessagesApp'
import PhoneApp from './components/PhoneApp'
import CallScreen from './components/CallScreen'
import { PhotosApp, NotesApp, CalendarApp, SafariApp, YouTubeApp, CalculatorApp, MapsApp, MusicApp } from './components/Basics'
import { TrackerApp, InstagramApp, DispatchApp } from './components/Future'
import { AshFX, SpellFX, GlitchFX } from './components/FX'
import { ERAS, MUSIC } from './data/world'
import { CALLS } from './data/master'
import { FRAME, T, fmtDuration } from './components/theme'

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
  cues: [],
  noAnswer: true,
}

const ACCENT = { '2016': '#f0b45a', '2024': '#7db4ff', '2030': '#00e5ff' }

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

  const meta = ERAS[year]
  const theme = T[year]
  const f = FRAME[year]

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const mobile = vp.w < 640
  const wfit = (vp.w - (mobile ? 20 : 40)) / f.w
  const hfit = (vp.h - (mobile ? 268 : 214)) / f.h
  const scale = zoom ? Math.min(1, wfit) : Math.min(1, wfit, Math.max(0.72, hfit))

  const unread = useMemo(() => {
    const out = {}
    Object.keys(meta.unread || {}).forEach((id) => {
      if (!read[`${year}:${id}`]) out[id] = true
    })
    return out
  }, [meta, read, year])

  const applyYear = (to) => {
    setYear(to)
    setUnlocked(false)
    setApp(null)
    setCall(null)
    setFx(null)
    setPlayer({ id: null, playing: false, t: 0 })
  }

  const goYear = (to, kind) => {
    if (to === year) return
    if (kind) setFx({ kind, to })
    else applyYear(to)
  }

  const prev = ORDER[ORDER.indexOf(year) - 1]
  const next = ORDER[ORDER.indexOf(year) + 1]

  const openCall = (idOrCall, mode = 'incoming') => {
    const c = typeof idOrCall === 'string' ? CALLS.find((x) => x.id === idOrCall) || (idOrCall === 'happy-noanswer' ? HAPPY_NO_ANSWER : null) : idOrCall
    if (!c) return
    setCall({ call: c, mode })
  }

  /* background music ticker */
  useEffect(() => {
    if (!player.playing) return undefined
    const tracks = MUSIC[year].tracks
    const cur = tracks.find((t) => t.id === player.id) || tracks[0]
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

  const renderApp = () => {
    if (!app) return <HomeScreen era={year} meta={meta} onOpen={setApp} badgeFor={badgeFor} />
    if (app === 'messages')
      return <MessagesApp era={year} unread={unread} onRead={markRead} onCall={openCall} onBack={goHome} onJump2024={() => goYear('2024', 'glitch')} />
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

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* ambient background art */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <svg className="absolute -left-24 top-10 h-[420px] w-[420px] opacity-[0.07]" viewBox="0 0 200 200" aria-hidden>
          <g stroke="#fff" strokeWidth="0.6" fill="none">
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d={`M100 100 L${100 + 90 * Math.cos((i / 16) * Math.PI * 2)} ${100 + 90 * Math.sin((i / 16) * Math.PI * 2)}`} />
            ))}
            {[18, 34, 50, 66, 82].map((r) => (
              <circle key={r} cx="100" cy="100" r={r} />
            ))}
          </g>
        </svg>
        <div className="absolute right-[-10%] top-[30%] h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle,rgba(200,16,46,0.18),transparent 65%)' }} />
      </div>

      <header className="relative z-10 mx-auto max-w-5xl px-4 pb-2 pt-5 sm:pt-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[8.5px] tracking-[0.34em] text-white/40">
              <span className="h-px w-6 bg-white/25" />
              PEEKABLE PHONE GALLERY
            </div>
            <h1 className="mt-1.5 text-[26px] font-semibold leading-none tracking-tight text-white sm:text-[34px]">
              PETER PARKER
              <span className="ml-2 align-middle text-[11px] font-normal tracking-[0.22em] text-[#e0384a] sm:text-[13px]">3 TIMELINES</span>
            </h1>
            <p className="mt-2 max-w-lg text-[10.5px] leading-relaxed text-white/50 sm:text-[11.5px]">
              세 대의 폰, 세 개의 시간. 잠금을 풀고, 메시지를 읽고, 타임슬립으로 2016 → 2024 → 2030을 건너가세요.
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => prev && goYear(prev, 'glitch')}
                disabled={!prev}
                className="tap rounded-full px-2.5 py-1.5 text-[9px] transition-colors disabled:opacity-30"
                style={{ border: `1px solid ${ACCENT[year]}55`, color: ACCENT[year], background: `${ACCENT[year]}0d` }}
              >
                ← 이전 년도로 돌아가기
              </button>
              <button
                type="button"
                onClick={() => next && goYear(next, 'glitch')}
                disabled={!next}
                className="tap hidden rounded-full px-2.5 py-1.5 text-[9px] transition-colors disabled:opacity-30 sm:block"
                style={{ border: '1px solid rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.72)' }}
              >
                다음 시대로 이동 →
              </button>
            </div>
            <button type="button" onClick={() => setHelp(true)} className="tap flex items-center gap-1 text-[8.5px] text-white/35 hover:text-white/70">
              <HelpCircle size={10} /> 조작 가이드
            </button>
          </div>
        </div>

        {/* era chips */}
        <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {ORDER.map((y) => {
            const m = ERAS[y]
            const active = y === year
            return (
              <button
                key={y}
                type="button"
                onClick={() => goYear(y, 'glitch')}
                className="tap flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-all"
                style={{
                  border: active ? `1px solid ${ACCENT[y]}99` : '1px solid rgba(255,255,255,0.08)',
                  background: active ? `linear-gradient(180deg, ${ACCENT[y]}1f, ${ACCENT[y]}08)` : 'rgba(255,255,255,0.02)',
                  boxShadow: active ? `0 0 18px ${ACCENT[y]}22` : 'none',
                  opacity: active ? 1 : 0.62,
                }}
              >
                <span className="text-[12px] font-semibold" style={{ color: active ? ACCENT[y] : '#fff' }}>{m.year}</span>
                <span className="text-[8px] leading-tight text-white/45">{m.device}</span>
                <span className="ml-1 h-1.5 w-1.5 rounded-full" style={{ background: active ? ACCENT[y] : 'rgba(255,255,255,0.2)', boxShadow: active ? `0 0 6px ${ACCENT[y]}` : 'none' }} />
              </button>
            )
          })}
          <div className="ml-auto hidden shrink-0 items-center gap-2 pl-2 md:flex">
            <span className="text-[7.5px] tracking-[0.18em] text-white/25">STATIC SPA · NO ADMIN · NO SERVER</span>
          </div>
        </div>
      </header>

      {/* device */}
      <main className="relative z-10 flex flex-col items-center px-2 pb-4">
        <div style={{ width: f.w * scale, height: f.h * scale }} className="phone-shadow relative shrink-0">
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: f.w, height: f.h }}>
            <DeviceFrame era={year} onHome={() => { setCall(null); setApp(null) }}>
              <div
                className="absolute inset-0 overflow-hidden bg-black"
                style={{
                  filter: fx?.kind === 'ash' ? 'grayscale(1) contrast(1.12) brightness(0.72)' : 'none',
                  transition: 'filter 1200ms ease',
                }}
              >
                {!unlocked ? (
                  <LockScreen era={year} meta={meta} onUnlock={() => setUnlocked(true)} />
                ) : (
                  <>
                    {renderApp()}
                    {player.playing && currentTrack && app !== 'music' && (
                      <button
                        type="button"
                        onClick={() => setApp('music')}
                        className="tap absolute inset-x-2 z-40 flex items-center gap-2 rounded-lg px-2 py-1.5 text-left"
                        style={{
                          bottom: year === '2016' ? 6 : 16,
                          background: year === '2030' ? 'rgba(4,12,20,0.86)' : 'rgba(28,28,32,0.82)',
                          backdropFilter: 'blur(12px)',
                          border: year === '2030' ? '1px solid rgba(0,229,255,0.28)' : '1px solid rgba(255,255,255,0.14)',
                          color: '#fff',
                          boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                        }}
                      >
                        <span className="grid h-6 w-6 place-items-center rounded text-[10px]" style={{ background: `linear-gradient(150deg,${currentTrack.color},#111)` }}>{currentTrack.emoji}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[8px]" style={{ color: year === '2030' ? '#7ef0ff' : '#fff' }}>{currentTrack.title}</span>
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
                {fx?.kind === 'ash' && <AshFX onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {fx?.kind === 'spell' && <SpellFX onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {fx?.kind === 'glitch' && <GlitchFX onSwitch={() => applyYear(fx.to)} onDone={() => setFx(null)} />}
                {call && <CallScreen era={year} call={call.call} mode={call.mode} onClose={() => setCall(null)} />}
              </div>
            </DeviceFrame>
          </div>
        </div>

        {/* under-device caption */}
        <div className="mt-4 w-full max-w-[520px] px-2 text-center">
          <div className="flex items-center justify-center gap-2 text-[9px] text-white/45">
            <span className="rounded-full px-2 py-0.5" style={{ border: `1px solid ${ACCENT[year]}44`, color: ACCENT[year] }}>{meta.badge}</span>
            <span className="truncate">{meta.subtitle}</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[8px] text-white/28">
            <span>잠금 힌트 · {meta.hint}</span>
            <span className="text-white/15">|</span>
            <span>타임슬립 · 캘린더의 TIMESLIP 카드</span>
            <span className="text-white/15">|</span>
            <button type="button" onClick={() => setZoom((z) => !z)} className="underline decoration-white/20 underline-offset-2 hover:text-white/60">
              {zoom ? '화면에 맞추기' : '기기 크게 보기'}
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 mx-auto max-w-5xl px-4 pb-8 pt-2 text-center text-[7.5px] leading-relaxed text-white/20">
        A fan-made fictional phone gallery · MCU Peter Parker · 2016 / 2024 / 2030
        <br />
        문자 293건 · 통화 13건 + 2030년 무전 1건 · 모든 대사는 제공된 마스터 문서 기준
      </footer>

      {help && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4" style={{ background: 'rgba(3,3,6,0.78)', backdropFilter: 'blur(8px)' }} onClick={() => setHelp(false)}>
          <div className="max-h-[86vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#0c0d13] p-5 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[8px] tracking-[0.26em] text-white/35">HOW TO PEEK</div>
                <div className="mt-1 text-[16px] font-semibold">조작 가이드</div>
              </div>
              <button type="button" onClick={() => setHelp(false)} className="tap grid h-8 w-8 place-items-center rounded-full bg-white/10" aria-label="닫기"><X size={15} /></button>
            </div>
            <ol className="mt-4 space-y-2.5 text-[10.5px] leading-relaxed text-white/65">
              <li><b className="text-white/85">1. 잠금 해제</b> — 슬라이드/탭 후 4자리 암호를 입력하세요. 세 기기 모두 <b className="text-[#f0b45a]">내 생일(MMDD)</b>이며, 키패드의 ‘힌트’ 버튼에서 확인할 수 있습니다.</li>
              <li><b className="text-white/85">2. 메시지</b> — 상단 <b>A ⇄ 가</b>로 영어 원문/한국어 번역을 전환합니다. 말풍선을 두 번 탭하면 ❤️ 반응이 남습니다.</li>
              <li><b className="text-white/85">3. 음성/통화</b> — 대화방의 음성사서함 카드나 전화 앱의 기록을 누르면 자막과 함께 재생됩니다. 네드의 굵은 메시지를 탭하면 수신 전화가 옵니다.</li>
              <li><b className="text-white/85">4. 타임슬립</b> — 캘린더의 <b className="text-[#ffcf7a]">TIMESLIP</b> 카드를 누르면 2016 → 2024 → 2030으로 넘어갑니다. 상단의 년도 칩과 ‘← 이전 년도로 돌아가기’로도 이동할 수 있습니다.</li>
              <li><b className="text-white/85">5. 2030</b> — 스파이디 트래커는 실제 사이트(spideytracker.net)를 iframe으로 띄웁니다. 차단 시 HUD/새 창 버튼을 사용하세요. 범죄 알림 → 스캐너 → DeWolff 통화로 이어집니다.</li>
            </ol>
            <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 text-[9px] leading-relaxed text-white/45">
              이 앱은 팬메이드 가상 갤러리입니다. 모든 문자·통화 대사는 사용자가 제공한 마스터 문서를 그대로 옮겼으며, 일부 메모·기사·사진은 세계관을 채우기 위한 창작입니다.
            </div>
            <button type="button" onClick={() => setHelp(false)} className="tap mt-4 w-full rounded-lg bg-white py-2.5 text-[11px] font-semibold text-black">알겠습니다</button>
          </div>
        </div>
      )}
    </div>
  )
}
