import React, { useEffect, useMemo, useState } from 'react'
import { ChevronDown, HelpCircle, Pause, X } from 'lucide-react'
import { LangContext } from './components/Lang'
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
  noteEn: 'Outgoing call that only ever reaches an auto-reply — nobody picks up',
  cues: [],
  noAnswer: true,
}

const ACCENT = { '2016': '#7fb8ad', '2024': '#7db4ff', '2030': '#00e5ff' }
const SEASON = { '2016': '가을', '2024': '여름', '2030': '여름' }
const HINT = {
  '2016': '캘린더 어딘가에 문이 있다',
  '2024': '빛이 새는 자리에 문이 있다',
  '2030': '지워진 기억에도 문은 남는다',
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
  const hfit = (vp.h - (mobile ? 132 : 154)) / f.h
  const scale = zoom ? Math.min(1.3, wfit) : Math.min(1.3, wfit, Math.max(0.72, hfit))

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

  const renderApp = () => {
    if (!app) return <HomeScreen era={year} meta={meta} onOpen={setApp} badgeFor={badgeFor} />
    if (app === 'messages') {
      if (year === '2016')
        return <Messages2016 unread={unread} onRead={markRead} onCall={openCall} onBack={goHome} />
      return <MessagesApp era={year} unread={unread} onRead={markRead} onCall={openCall} onBack={goHome} onJump2024={() => goYear('2024', 'glitch')} />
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

  return (
    <LangContext.Provider value={{ lang, setLang }}>
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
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
            <span className="text-[12px] tracking-[0.12em]">{SEASON[year]}</span>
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
                    onClick={() => goYear(y, 'glitch')}
                    className="tap flex w-full items-center justify-between rounded px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="flex items-baseline gap-2">
                      <span className="text-[13px] tabular-nums tracking-[0.16em]" style={{ color: y === year ? '#e9eef5' : 'rgba(255,255,255,0.55)' }}>{y}</span>
                      <span className="text-[9px] tracking-[0.04em] text-white/25">{SEASON[y]} · {ERAS[y].device}</span>
                    </span>
                    {y === year && <span className="h-1 w-1 rounded-full bg-white/60" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="hidden text-[11px] tracking-[0.05em] text-white/22 sm:block">{HINT[year]}</div>
      </header>

      {/* device */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-2 pb-1 pt-2">
        <div style={{ width: f.w * scale, height: f.h * scale }} className="phone-shadow relative shrink-0">
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: f.w, height: f.h }}>
            <DeviceFrame era={year} onHome={() => { setCall(null); setApp(null) }}>
              <div
                className={`era-${year} absolute inset-0 overflow-hidden bg-black`}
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
                          bottom: year === '2016' ? 52 : 16,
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
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 pb-4 pt-1 text-[7.5px] tracking-[0.14em] text-white/18 sm:px-9">
        <span>PETER PARKER · 3 TIMELINES</span>
        <span className="flex items-center gap-3">
          <button type="button" onClick={() => setZoom((z) => !z)} className="tap hover:text-white/45">
            {zoom ? '화면에 맞추기' : '기기 크게 보기'}
          </button>
          <button type="button" onClick={() => setHelp(true)} className="tap hover:text-white/45">조작 가이드</button>
        </span>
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
    </LangContext.Provider>
  )
}
