import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play, Pause, SkipForward, SkipBack, Search, Plus, Minus, MapPin, X, Heart, Music2, ListMusic, Volume2, ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react'
import { AppHeader, StatusBar } from '../components/Chrome'
import { Avatar, PhotoArt } from '../components/Art'
import { CALENDARS, MAPS, MUSIC, NOTES, PHOTOS, SAFARI, VIDEOS, TRENDING } from '../data/world'
import { CONTACTS, getCall } from '../data/master'
import { T, dateLabel, fmtDuration } from '../components/theme'

const BASE = import.meta.env.BASE_URL || './'
const MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DOW_KO = ['일', '월', '화', '수', '목', '금', '토']
const DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
import { LangToggle, useLang, tr, L } from './Lang'
import { VIDEOS_KO, SAFARI_KO, NOTES_KO } from '../data/translations'
import { VIDEO_COMMENTS, SAFARI_COMMENTS } from '../data/comments'
import { midtownPosts } from '../data/community'
import CommentThread from './Comments'
import CommunityBoard from './Community'
import { countCommunityPosts } from '../lib/supabase'

/* --------------------------------------------------------------- helpers */
function Screen({ era, title, sub, onBack, children, bg, right, showLang }) {
  const theme = T[era]
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: bg || theme.bg, color: theme.ink, fontFamily: theme.font }}>
      <StatusBar era={era} />
      <AppHeader
        era={era}
        title={title}
        sub={sub}
        onBack={onBack}
        right={
          <div className="flex items-center gap-1.5">
            {right}
            {showLang && <LangToggle era={era} />}
          </div>
        }
      />
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------- PHOTOS */
export function PhotosApp({ era, onBack }) {
  const { lang } = useLang()
  const theme = T[era]
  const photos = useMemo(
    () => PHOTOS[era].slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    [era],
  )
  const [idx, setIdx] = useState(null)
  const is16 = era === '2016'
  const is30 = era === '2030'
  const cur = idx === null ? null : photos[idx]
  const media = (p, cls) => {
    if (!p) return null
    if (p.kind === 'video') {
      return <img src={`${BASE}${p.poster}`} alt="" draggable={false} className={cls} />
    }
    if (p.src) return <img src={`${BASE}${p.src}`} alt="" draggable={false} className={cls} loading="lazy" />
    return <PhotoArt kind={p.kind} id={p.id} />
  }
  return (
    <Screen era={era} showLang title={lang === 'ko' ? '사진' : 'Photos'} sub={is16 ? 'Photos' : is30 ? 'GALLERY // LOCAL' : undefined} onBack={onBack} bg={is16 ? '#e6eaee' : is30 ? theme.bg : '#fff'}>
      <div className="flex items-center justify-between px-3 pb-2 pt-1">
        <div>
          <div className="text-[13px] font-semibold">{L(lang, 'Recents', '최근 항목')}</div>
          <div className="text-[8.5px] opacity-50">{L(lang, `${photos.length} items · ${era}`, `${photos.length}개 · ${era}`)}</div>
        </div>
        <div className="text-[8px] opacity-50">{L(lang, 'See all', '모두 보기')}</div>
      </div>
      <div className="flex-1 overflow-y-auto px-1 pb-3 thin-scroll">
        <div className="grid grid-cols-3 gap-[3px]">
          {photos.map((p, i) => (
            <button key={p.id} type="button" onClick={() => setIdx(i)} className="tap relative aspect-square overflow-hidden" style={{ borderRadius: is16 ? 2 : is30 ? 4 : 6, background: '#111' }}>
              {media(p, 'absolute inset-0 h-full w-full object-cover')}
              {p.kind === 'video' && (
                <>
                  <span className="pointer-events-none absolute inset-0 grid place-items-center">
                    <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.55)', color: '#fff' }}>
                      <Play size={12} fill="currentColor" />
                    </span>
                  </span>
                  <span className="pointer-events-none absolute bottom-1 right-1 rounded px-1 py-[1px] text-[7px] text-white" style={{ background: 'rgba(0,0,0,0.55)' }}>
                    {fmtDuration(p.duration || 0)}
                  </span>
                </>
              )}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-1 pb-0.5 pt-3 text-left text-[7px] text-white opacity-0 hover:opacity-100">{L(lang, p.title, p.titleKo)}</span>
            </button>
          ))}
        </div>
        <div className="px-2 py-3 text-center text-[8px]" style={{ color: is30 ? '#7d8697' : '#9aa3ad' }}>{is30 ? L(lang, 'Some photos were not restored from the original device.', '일부 사진은 원본 기기에서 복원되지 않았습니다.') : L(lang, '2016 album · May’s old phone', '2016년 사진첩 · May의 헌 폰')}</div>
      </div>

      {cur && (
        <div className="absolute inset-0 z-40 flex flex-col" style={{ background: is30 ? '#02040a' : '#0a0a0c' }}>
          <div className="flex items-center justify-between px-3 py-2 text-white">
            <button type="button" onClick={() => setIdx(null)} className="tap grid h-8 w-8 place-items-center rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label={L(lang, 'Close', '닫기')}>
              <X size={16} />
            </button>
            <div className="text-[10px] opacity-70">{idx + 1} / {photos.length}</div>
            <LangToggle era={era} />
          </div>
          <div className="relative flex-1">
            {cur.kind === 'video' ? (
              <video
                key={cur.id}
                src={`${BASE}${cur.src}`}
                poster={`${BASE}${cur.poster}`}
                controls
                playsInline
                autoPlay
                className="absolute inset-0 h-full w-full object-contain"
              />
            ) : cur.src ? (
              <img src={`${BASE}${cur.src}`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <PhotoArt kind={cur.kind} id={cur.id} />
            )}
            <button type="button" onClick={() => setIdx((i) => (i - 1 + photos.length) % photos.length)} className="tap absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white" aria-label={L(lang, 'Previous', '이전')}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => setIdx((i) => (i + 1) % photos.length)} className="tap absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white" aria-label={L(lang, 'Next', '다음')}>
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="px-4 py-4 text-white">
            <div className="text-[12px] font-semibold">{L(lang, cur.title, cur.titleKo)}</div>
            <div className="mt-1 text-[8px] opacity-45">{cur.date}{cur.kind === 'video' ? L(lang, ' · video', ' · 동영상') : ''}{is30 ? L(lang, ' · original missing', ' · 원본 없음') : ''}</div>
          </div>
        </div>
      )}
    </Screen>
  )
}

/* ----------------------------------------------------------------- NOTES */
export function NotesApp({ era, onBack }) {
  const theme = T[era]
  const { lang } = useLang()
  const notes = NOTES[era]
  const [sel, setSel] = useState(null)
  const is16 = era === '2016'
  const is30 = era === '2030'
  const note = sel ? notes.find((n) => n.id === sel) : null

  if (note) {
    return (
      <Screen era={era} showLang title={lang === 'ko' ? '메모' : 'Notes'} sub={is30 ? 'MEMO // LOCAL ONLY' : undefined} onBack={() => setSel(null)} bg={is16 ? '#fbf7e4' : is30 ? theme.bg : '#fff'}>
        <div className="flex-1 overflow-y-auto px-4 py-3 thin-scroll">
          <div className="text-[8.5px] opacity-50">{note.date}</div>
          <div className="mt-1 text-[17px] font-semibold leading-tight">{tr(lang, note.title, NOTES_KO[note.id]?.title)}</div>
          <div className="my-3 h-px" style={{ background: is16 ? '#e3d9b5' : is30 ? 'rgba(90,169,255,0.2)' : '#ececf0' }} />
          <pre className="whitespace-pre-wrap text-[11.5px] leading-[1.75]" style={{ fontFamily: is16 ? '"Marker Felt","Apple SD Gothic Neo",cursive' : is30 ? T['2030'].font : undefined, color: is30 ? '#bfe8f4' : '#2a2a2a' }}>{L(lang, note.body, NOTES_KO[note.id]?.body || note.body)}</pre>
          {is30 && <div className="mt-6 text-[8px] tracking-[0.16em]" style={{ color: '#3f6b7c' }}>NO SYNC · NO CONTACTS · LOCAL ENCRYPTION</div>}
        </div>
      </Screen>
    )
  }

  return (
    <Screen era={era} showLang title={lang === 'ko' ? '메모' : 'Notes'} sub={is16 ? 'Notes' : is30 ? 'MEMO // LOCAL ONLY' : undefined} onBack={onBack} bg={is16 ? '#f8f4e2' : is30 ? theme.bg : '#fff'}>
      <div className="flex items-center justify-between px-3 pb-2 pt-1">
        <div className="text-[8.5px] opacity-50">{L(lang, `${notes.length} notes`, `${notes.length}개의 메모`)}</div>
        <div className="text-[8px] opacity-50">{is30 ? L(lang, 'No sync', '동기화 없음') : L(lang, 'All', '전체')}</div>
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {notes.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSel(n.id)}
            className="tap mb-1.5 block w-full rounded-md px-3 py-2 text-left"
            style={{
              background: is16 ? 'linear-gradient(180deg,#fffdf2,#f4edd3)' : is30 ? '#0a1422' : '#fff',
              border: is16 ? '1px solid #ddd2ab' : is30 ? '1px solid rgba(90,169,255,0.15)' : '0.5px solid #e5e5ea',
              boxShadow: is16 ? 'inset 0 1px 0 #fff' : 'none',
            }}
          >
            <div className="flex items-baseline gap-1.5">
              {n.pinned && <span className="text-[8px]" style={{ color: is30 ? '#ffcf5a' : '#c8a02a' }}>●</span>}
              <span className="truncate text-[11.5px] font-semibold">{tr(lang, n.title, NOTES_KO[n.id]?.title)}</span>
              <span className="ml-auto shrink-0 text-[7.5px] opacity-45">{n.date}</span>
            </div>
            <div className="mt-1 line-clamp-2 text-[9px] leading-relaxed opacity-60" style={{ whiteSpace: 'pre-line' }}>{L(lang, n.body, NOTES_KO[n.id]?.body || n.body).split('\n').filter(Boolean)[0]}</div>
          </button>
        ))}
        {is30 && (
          <div className="mx-1 mt-3 rounded border px-2.5 py-2 text-[8px] leading-relaxed" style={{ borderColor: 'rgba(255,45,120,0.25)', color: '#d3a2ae' }}>
            {L(lang, 'Warning: the notes on this device are not synced to any account. If it’s lost, they can’t be recovered.', '경고: 이 기기의 메모는 어떤 계정과도 동기화되지 않습니다. 분실 시 복구할 수 없습니다.')}
          </div>
        )}
      </div>
    </Screen>
  )
}

/* -------------------------------------------------------------- CALENDAR */
export function CalendarApp({ era, onBack, onTimeslip, onCall }) {
  const theme = T[era]
  const { lang } = useLang()
  const cal = CALENDARS[era]
  const is16 = era === '2016'
  const is30 = era === '2030'
  const [selDay, setSelDay] = useState(cal.today)
  const leading = cal.firstDow
  const cells = useMemo(() => {
    const arr = Array(leading).fill(null)
    for (let d = 1; d <= cal.days; d += 1) arr.push(d)
    return arr
  }, [leading, cal.days])
  const dayEvents = cal.events.filter((e) => e.day === selDay)

  return (
    <Screen era={era} showLang title={lang === 'ko' ? '캘린더' : 'Calendar'} sub={is16 ? 'Calendar' : is30 ? 'SCHEDULE // LOCAL' : undefined} onBack={onBack} bg={is16 ? '#eef1f5' : is30 ? theme.bg : '#fff'}>
      <div className="flex-1 overflow-y-auto px-2 pb-3 thin-scroll">
        <div className="flex items-center justify-between px-2 py-1">
          <div className="text-[14px] font-semibold">{L(lang, cal.monthLabel, cal.monthLabelKo)}</div>
          <div className="flex gap-2 text-[10px] opacity-50"><span>‹</span><span>›</span></div>
        </div>

        {cal.timeslip && (
          <button
            type="button"
            onClick={() => onTimeslip(cal.timeslip.to)}
            className="relative mb-2 block w-full overflow-hidden rounded-lg px-3 py-2.5 text-left"
            style={{
              background: is30 ? 'linear-gradient(135deg,#2a0b18,#0a1422)' : 'linear-gradient(135deg,#2a1a12,#5a2a20 55%,#2a1410)',
              border: is30 ? '1px solid rgba(255,45,120,0.4)' : '1px solid rgba(255,200,120,0.35)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
            }}
          >
            <div className="flex items-center justify-between text-[7.5px] tracking-[0.2em]" style={{ color: '#ffcf7a' }}>
              <span>◈ TIMESLIP · TIMELINE EVENT</span>
              <span style={{ color: '#ffb0c8' }}>TAP TO JUMP →</span>
            </div>
            <div className="mt-1 text-[15px] font-semibold text-white">{L(lang, cal.timeslip.title, cal.timeslip.titleKo)}</div>
            <div className="text-[9px] text-white/65">{cal.timeslip.dateLabel} · {L(lang, cal.timeslip.sub, cal.timeslip.subKo)}</div>
            <div className="mt-1 text-[8px] leading-relaxed text-white/50">{L(lang, cal.timeslip.detail, cal.timeslip.detailKo)}</div>
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full" style={{ background: 'radial-gradient(circle,rgba(255,207,122,0.35),transparent 70%)' }} />
          </button>
        )}

        <div className="rounded-lg px-1.5 py-2" style={{ background: is16 ? 'linear-gradient(180deg,#fbfcfe,#e7ecf2)' : is30 ? '#08111c' : '#fff', border: is16 ? '1px solid #c3ccd6' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea' }}>
          <div className="grid grid-cols-7 text-center text-[7.5px]" style={{ color: is30 ? '#7d8697' : '#8b939d' }}>
            {(lang === 'ko' ? DOW_KO : DOW_EN).map((d, i) => (
              <div key={d} className="py-0.5" style={{ color: i === 0 ? '#e0384a' : i === 6 ? '#3a6ea8' : undefined }}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-0.5">
            {cells.map((d, i) => {
              if (!d) return <div key={`b${i}`} />
              const evs = cal.events.filter((e) => e.day === d)
              const selected = d === selDay
              const today = d === cal.today
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelDay(d)}
                  className="tap relative mx-auto grid h-7 w-7 place-items-center rounded-full text-[9.5px]"
                  style={{
                    background: selected ? (is30 ? '#5aa9ff' : is16 ? '#3a5a80' : '#0a84ff') : today ? (is30 ? 'rgba(90,169,255,0.12)' : 'rgba(10,132,255,0.10)') : 'transparent',
                    color: selected ? (is30 ? '#00151b' : '#fff') : is30 ? '#bfe8f4' : '#2a2a2a',
                    fontWeight: selected || today ? 700 : 400,
                  }}
                >
                  {d}
                  {evs.length > 0 && (
                    <span className="absolute bottom-0.5 h-1 w-1 rounded-full" style={{ background: selected ? (is30 ? '#00151b' : '#fff') : evs.some((e) => e.call) ? '#ff6b81' : is30 ? '#5aa9ff' : '#0a84ff' }} />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-3 px-1">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[9px] font-semibold tracking-wide" style={{ color: is30 ? '#a8c8ff' : '#4a5a68' }}>{L(lang, `${MONTH_EN[cal.month - 1]} ${selDay} · Schedule`, `${cal.month}월 ${selDay}일 일정`)}</span>
            <span className="text-[7.5px] opacity-40">{L(lang, `${dayEvents.length} events`, `${dayEvents.length}건`)}</span>
          </div>
          {dayEvents.map((e) => (
            <button
              key={`${e.day}-${e.title}`}
              type="button"
              onClick={() => e.call && onCall(e.call, 'incoming')}
              className="tap mb-1 flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left"
              style={{ background: is16 ? '#fff' : is30 ? '#0a1422' : '#f7f7fa', border: is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : 'none' }}
            >
              <span className="mt-0.5 h-6 w-0.5 shrink-0 rounded" style={{ background: e.call ? '#ff6b81' : is30 ? '#5aa9ff' : '#0a84ff' }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold">{L(lang, e.title, e.titleKo)} {e.call && <span className="text-[7px] text-[#ff6b81]">{L(lang, '· radio link', '· 무전 연결')}</span>}</span>
                <span className="block truncate text-[8.5px] opacity-55">{L(lang, e.desc, e.descKo)}</span>
              </span>
              <span className="shrink-0 text-[8px] tabular-nums opacity-45">{e.time}</span>
            </button>
          ))}
          {!dayEvents.length && <div className="py-6 text-center text-[9px] opacity-40">{L(lang, 'No events', '일정 없음')}</div>}
        </div>

        <div className="mt-3 px-1 pb-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[9px] font-semibold tracking-wide" style={{ color: is30 ? '#a8c8ff' : '#4a5a68' }}>{L(lang, 'All events this month', '이번 달 전체 일정')}</span>
            <span className="text-[7.5px] opacity-40">{L(lang, `${cal.events.length} events`, `${cal.events.length}건`)}</span>
          </div>
          {cal.events.map((e) => (
            <div key={`m-${e.day}-${e.title}`} className="flex items-baseline gap-1.5 border-b py-1 last:border-0" style={{ borderColor: is30 ? 'rgba(90,169,255,0.08)' : 'rgba(0,0,0,0.06)' }}>
              <span className="w-4 shrink-0 text-right text-[8px] tabular-nums opacity-45">{e.day}</span>
              <span className="truncate text-[9px] font-medium">{L(lang, e.title, e.titleKo)}</span>
              <span className="ml-auto shrink-0 text-[7.5px] tabular-nums opacity-40">{e.time}</span>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  )
}

/* ---------------------------------------------------------------- SAFARI */
export function SafariApp({ era, onBack }) {
  const theme = T[era]
  const { lang } = useLang()
  const data = SAFARI[era]
  const [article, setArticle] = useState(null)
  const [query, setQuery] = useState(null)
  const [board, setBoard] = useState(false)
  const [community, setCommunity] = useState(false)
  const [boardCount, setBoardCount] = useState(null)
  const [votes, setVotes] = useState({}) // article id -> 'like' | 'dislike'
  const is16 = era === '2016'
  const is30 = era === '2030'
  const list = data.articles
  const trending = TRENDING[era] || []

  /* how many visitor posts this timeline's community holds — silent when the DB is away */
  useEffect(() => {
    let alive = true
    setBoardCount(null)
    countCommunityPosts(era).then((n) => {
      if (alive && n !== null) setBoardCount(n)
    })
    return () => {
      alive = false
    }
  }, [era])

  /* 피터가 이미 싫어요를 눌러둔 글은 그 상태로 시작하고, 누르면 토글된다 */
  const voteOf = (a) => (votes[a.id] !== undefined ? votes[a.id] : a.dislikedByPeter ? 'dislike' : null)
  const castVote = (a, v) => setVotes((m) => ({ ...m, [a.id]: voteOf(a) === v ? null : v }))

  const VoteBar = ({ a }) => {
    /* 피터의 폰 투표 줄은 피터가 실제로 손댄 글에만 붙는다 (지금은 AO3 글 하나) */
    if (!a.dislikedByPeter) return null
    const v = voteOf(a)
    const liked = v === 'like'
    const disliked = v === 'dislike'
    const idle = is30 ? 'rgba(168,200,255,0.6)' : '#7a7a80'
    return (
      <div
        className="my-3 rounded-md px-2.5 py-2"
        style={{ background: is30 ? 'rgba(90,169,255,0.05)' : '#f7f7f9', border: is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e6e6ea' }}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => castVote(a, 'like')}
            className="tap flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold"
            style={{
              background: liked ? '#0a84ff' : 'transparent',
              color: liked ? '#fff' : idle,
              border: `1px solid ${liked ? '#0a84ff' : is30 ? 'rgba(255,255,255,0.12)' : '#dcdce2'}`,
            }}
            aria-pressed={liked}
            aria-label={L(lang, 'Like', '좋아요')}
          >
            <ThumbsUp size={11} />{L(lang, 'Like', '좋아요')}
          </button>
          <button
            type="button"
            onClick={() => castVote(a, 'dislike')}
            className="tap flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold"
            style={{
              background: disliked ? '#e0245e' : 'transparent',
              color: disliked ? '#fff' : idle,
              border: `1px solid ${disliked ? '#e0245e' : is30 ? 'rgba(255,255,255,0.12)' : '#dcdce2'}`,
              boxShadow: disliked ? '0 3px 10px rgba(224,36,94,0.35)' : 'none',
            }}
            aria-pressed={disliked}
            aria-label={L(lang, 'Dislike', '싫어요')}
          >
            <ThumbsDown size={11} />{L(lang, 'Dislike', '싫어요')}
          </button>
          <span className="ml-auto text-[8.5px]" style={{ color: is30 ? 'rgba(168,200,255,0.45)' : '#a8a8ae' }}>
            {L(lang, 'Peter’s phone', '피터의 폰')}
          </span>
        </div>
        {disliked && (
          <div className="mt-1.5 flex items-center gap-1 text-[9.5px] font-semibold" style={{ color: '#e0245e' }}>
            <ThumbsDown size={10} />
            {L(lang, 'Peter already disliked this', '피터가 이미 싫어요를 눌러두었어요')}
          </div>
        )}
      </div>
    )
  }

  if (community) {
    return (
      <CommunityBoard
        era={era}
        onBack={() => {
          setCommunity(false)
          countCommunityPosts(era, true).then((n) => setBoardCount(n))
        }}
      />
    )
  }

  if (board) {
    return <MidtownBoard era={era} onBack={() => setBoard(false)} />
  }

  if (article) {
    return (
      <Screen era={era} showLang title={is30 ? 'READER' : is16 ? 'Safari' : 'Safari'} sub={article.source} onBack={() => setArticle(null)} bg={is16 ? '#fff' : is30 ? '#050a12' : '#fff'}>
        <div className="flex-1 overflow-y-auto px-4 py-3 thin-scroll">
          <div className="text-[8px] tracking-[0.18em]" style={{ color: article.accent }}>{article.source} · {article.date}</div>
          <h1 className="mt-1 text-[19px] font-bold leading-tight" style={{ color: is30 ? '#f2f4f8' : '#111' }}>{tr(lang, article.headline, SAFARI_KO[article.id]?.headline)}</h1>
          <div className="mt-1 text-[10.5px] leading-relaxed opacity-60">{tr(lang, article.dek, SAFARI_KO[article.id]?.dek)}</div>
          {article.ao3 && (
            <div
              className="mt-2 rounded-md px-2.5 py-2"
              style={{ background: is30 ? 'rgba(138,28,44,0.12)' : '#fff5f6', border: is30 ? '1px solid rgba(224,36,94,0.28)' : '0.5px solid #f0d4da' }}
            >
              <div className="text-[8.5px] leading-relaxed" style={{ color: is30 ? 'rgba(255,196,206,0.78)' : '#8a5a63' }}>{article.meta}</div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {(article.tags || []).map((tg) => (
                  <span
                    key={tg}
                    className="rounded-full px-1.5 py-0.5 text-[8.5px] font-medium"
                    style={{ background: is30 ? 'rgba(90,169,255,0.08)' : '#fff', border: is30 ? '1px solid rgba(90,169,255,0.18)' : '0.5px solid #e8d0d5', color: is30 ? '#a8c8ff' : '#7a4a55' }}
                  >
                    {tg}
                  </span>
                ))}
              </div>
            </div>
          )}
          <VoteBar a={article} />
          {article.thumb && (
            <figure className="mt-3 overflow-hidden rounded-md" style={{ border: is30 ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e3e3e8' }}>
              <img src={`${BASE}${article.thumb}`} alt="" className="block w-full" style={{ aspectRatio: '912 / 446', objectFit: 'cover' }} loading="lazy" />
              <figcaption className="px-2 py-1 text-[8px] opacity-45" style={{ background: is30 ? 'rgba(255,255,255,0.03)' : '#fafafa' }}>
                {L(lang, article.caption || 'Reader submission · Forest Hills, Queens, 6:12 p.m.', article.captionKo || '독자 제보 · 퀸즈 포레스트 힐스, 오후 6:12')}
              </figcaption>
            </figure>
          )}
          <div className="my-3 h-px" style={{ background: is30 ? 'rgba(90,169,255,0.2)' : '#e6e6ea' }} />
          {(lang === 'ko' && SAFARI_KO[article.id]?.body ? SAFARI_KO[article.id].body : article.body).map((p, i) => (
            <p key={i} className="mb-3 text-[12.5px] leading-[1.7]" style={{ color: is30 ? '#bfe8f4' : '#2b2b2b' }}>{p}</p>
          ))}
          <VoteBar a={article} />
          <div className="mb-2 flex items-center justify-between text-[8px] opacity-40">
            <span>© {article.source} · {era}</span>
            <span>{L(lang, 'Reader comments', '독자 댓글')}</span>
          </div>
          <CommentThread era={era} comments={SAFARI_COMMENTS[article.id] || []} heading={article.commentCount ? L(lang, 'Comments', '댓글') : L(lang, 'Reader comments', '독자 댓글')} count={article.commentCount} source="Safari" />
        </div>
      </Screen>
    )
  }

  if (query) {
    return (
      <Screen era={era} showLang title="Safari" sub={is30 ? 'BROWSER // TOR' : undefined} onBack={() => setQuery(null)} bg={is16 ? '#dfe4ea' : is30 ? theme.bg : '#f2f2f7'}>
        <div className="px-2 pb-2">
          <div className="flex items-center gap-2 rounded-md px-2 py-1.5" style={{ background: is16 ? 'linear-gradient(180deg,#fff,#dfe5ec)' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #aab5c1' : is30 ? '1px solid rgba(90,169,255,0.2)' : '0.5px solid #dcdce2' }}>
            <span className="text-[8px] opacity-40">🔍</span>
            <span className="flex-1 truncate text-[9.5px]" style={{ color: is30 ? '#a8c8ff' : '#333' }}>{L(lang, query.en, query.ko)}</span>
            <button type="button" onClick={() => setQuery(null)} className="tap text-[8px] opacity-45" aria-label={L(lang, 'Clear', '지우기')}>✕</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-4 thin-scroll">
          <div className="flex items-center gap-1.5 pb-1.5 pt-0.5">
            <span className="rounded px-1.5 py-0.5 text-[7px] font-bold tracking-[0.1em]" style={{ background: is30 ? 'rgba(255,45,120,0.15)' : '#ffe8ec', color: is30 ? '#ff9aa9' : '#c8102e' }}>#{query.rank}</span>
            <span className="text-[7.5px] opacity-45">{L(lang, 'Trending search', '실시간 검색어')} · {era}</span>
          </div>
          <div className="pb-2 text-[7.5px] opacity-40">
            {L(lang, 'About 4,120,000 results (0.42 seconds)', '검색 결과 약 4,120,000건 (0.42초)')}
          </div>
          {query.results.map((r, i) => {
            const linked = r.article ? list.find((a) => a.id === r.article) : null
            return (
              <button
                key={`${r.src}-${i}`}
                type="button"
                onClick={() => { if (linked) setArticle(linked) }}
                className="tap mb-1.5 block w-full rounded-md p-2 text-left"
                style={{ background: is16 ? '#fff' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea', cursor: linked ? 'pointer' : 'default' }}
              >
                <span className="block truncate text-[7px] tracking-[0.08em]" style={{ color: is30 ? '#7d8697' : '#8a8a8e' }}>{r.src}</span>
                <span className="mt-0.5 block text-[10.5px] font-semibold leading-tight" style={{ color: is30 ? '#f2f4f8' : '#1558b0' }}>{L(lang, r.title, r.titleKo)}</span>
                <span className="mt-0.5 block text-[9px] leading-relaxed opacity-60" style={{ whiteSpace: 'normal' }}>{L(lang, r.snippet, r.snippetKo)}</span>
                {linked && <span className="mt-1 block text-[7.5px]" style={{ color: is30 ? '#a8c8ff' : '#0a84ff' }}>{L(lang, 'Open in Daily Bugle reader →', '데일리 뷰글 리더로 열기 →')}</span>}
              </button>
            )
          })}
          <div className="mt-2 rounded px-2 py-1.5 text-[7.5px] leading-relaxed" style={{ background: is16 ? 'rgba(255,255,255,0.6)' : is30 ? 'rgba(90,169,255,0.03)' : '#fff', color: is30 ? '#7d8697' : '#8a8a8e' }}>
            {L(lang, 'Results are a snapshot of the web archive for this era.', '이 시대의 웹 아카이브 스냅샷입니다.')}
          </div>
        </div>
      </Screen>
    )
  }

  return (
    <Screen era={era} showLang title="Safari" sub={is30 ? 'BROWSER // TOR' : undefined} onBack={onBack} bg={is16 ? '#dfe4ea' : is30 ? theme.bg : '#f2f2f7'}>
      <div className="px-2 pb-2">
        <div className="flex items-center gap-2 rounded-md px-2 py-1.5" style={{ background: is16 ? 'linear-gradient(180deg,#fff,#dfe5ec)' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #aab5c1' : is30 ? '1px solid rgba(90,169,255,0.2)' : '0.5px solid #dcdce2' }}>
          <span className="text-[8px] opacity-40">🔒</span>
          <span className="flex-1 truncate text-[9.5px]" style={{ color: is30 ? '#a8c8ff' : '#555' }}>{is30 ? 'dailybugle.net/2030/06/26' : is16 ? 'dailybugle.net' : 'dailybugle.net'}</span>
          <span className="text-[8px] opacity-40">↻</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4 thin-scroll">
        {(is16 || era === '2024') && (
          <button
            type="button"
            onClick={() => setBoard(true)}
            className="tap mb-2 flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left"
            style={{
              background: 'linear-gradient(120deg,#8a1c2b 0%,#4a0d18 100%)',
              color: '#fff',
              border: is16 ? '1px solid #5c1120' : '0.5px solid #5c1120',
              boxShadow: '0 4px 12px rgba(74,13,24,0.28)',
            }}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px]" style={{ background: 'rgba(255,255,255,0.16)' }}>🏫</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] tracking-[0.2em] opacity-70">MIDTOWN HIGH</span>
              <span className="block truncate text-[13px] font-semibold">{L(lang, 'Midtown High Community', '미드타운 고교 커뮤니티')}</span>
              <span className="block truncate text-[10.5px] opacity-75">{L(lang, 'Anonymous board · new posts every period', '익명 게시판 · 매 교시 새 글')}</span>
            </span>
            <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold" style={{ background: 'rgba(255,255,255,0.18)' }}>{midtownPosts(era).length}</span>
            <ChevronRight size={13} className="shrink-0 opacity-75" />
          </button>
        )}
        {/* 바로 아래, 방문자가 직접 쓰는 게시판 */}
        <button
          type="button"
          onClick={() => setCommunity(true)}
          className="tap mb-2 flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-white"
          style={{
            background: is30
              ? 'linear-gradient(120deg,#173a63 0%,#0d2038 100%)'
              : 'linear-gradient(120deg,#4b3fb5 0%,#2a2070 100%)',
            border: is30 ? '1px solid rgba(90,169,255,0.34)' : is16 ? '1px solid #3a3090' : '0.5px solid #3a3090',
            boxShadow: is30
              ? '0 4px 14px rgba(10,30,60,0.4), 0 0 16px rgba(90,169,255,0.12)'
              : '0 4px 12px rgba(36,28,110,0.28)',
          }}
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px]" style={{ background: 'rgba(255,255,255,0.16)' }}>🌐</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[9px] tracking-[0.2em] opacity-70">YOUR COMMUNITY</span>
            <span className="block truncate text-[13px] font-semibold">{L(lang, 'Your Community', '여러분의 커뮤니티')}</span>
            <span className="block truncate text-[10.5px] opacity-75">
              {L(lang, `Write as someone in ${era} · this timeline only`, `${era} 타임라인에만 쌓이는 글 · 댓글`)}
            </span>
          </span>
          {boardCount !== null && boardCount > 0 && (
            <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold" style={{ background: 'rgba(255,255,255,0.18)' }}>{boardCount}</span>
          )}
          <ChevronRight size={13} className="shrink-0 opacity-75" />
        </button>
        <div className="mb-2 rounded-md p-2" style={{ background: is16 ? '#fff' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea' }}>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] tracking-[0.14em] opacity-45">{L(lang, 'TRENDING NOW', '실시간 검색어')}</span>
            <span className="text-[7px] opacity-35">{is30 ? 'QUERY LOG' : '12:00'}</span>
          </div>
          {trending.map((t) => (
            <button key={t.rank} type="button" onClick={() => setQuery(t)} className="tap flex w-full items-center gap-1.5 py-[3px] text-left">
              <span className="w-3 shrink-0 text-[9px] font-bold tabular-nums" style={{ color: t.rank <= 2 ? (is30 ? '#ff9aa9' : '#c8102e') : is30 ? '#7d8697' : '#9aa3ad' }}>{t.rank}</span>
              <span className="min-w-0 flex-1 truncate text-[9.5px]" style={{ color: is30 ? '#f2f4f8' : '#1a1a1a' }}>{L(lang, t.en, t.ko)}</span>
              {t.change === 'new' ? (
                <span className="shrink-0 rounded px-1 text-[6px] font-bold" style={{ background: is30 ? 'rgba(255,45,120,0.18)' : '#ffe8ec', color: is30 ? '#ff9aa9' : '#c8102e' }}>NEW</span>
              ) : (
                <span className="shrink-0 text-[7px]" style={{ color: t.change === 'up' ? (is30 ? '#a8c8ff' : '#1f9e3a') : t.change === 'down' ? '#b0b6bd' : 'transparent' }}>{t.change === 'up' ? '▲' : t.change === 'down' ? '▼' : '·'}</span>
              )}
            </button>
          ))}
        </div>
        <div className="mb-2">
          <div className="mb-1 text-[8px] tracking-[0.14em] opacity-45">{L(lang, 'BOOKMARKS', '즐겨찾기')}</div>
          <div className="grid grid-cols-2 gap-1.5">
            {data.bookmarks.map((b) => (
              <div key={b.url} className="rounded-md px-2 py-1.5" style={{ background: is16 ? '#fff' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea' }}>
                <div className="truncate text-[9.5px] font-medium">{b.label}</div>
                <div className="truncate text-[7.5px] opacity-45">{b.url}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] tracking-[0.14em] opacity-45">{L(lang, 'DAILY BUGLE · LATEST', '데일리 뷰글 · 최신')}</span>
            <span className="text-[7px] opacity-35">DAILY BUGLE</span>
          </div>
          {list.map((a) => (
            <button key={a.id} type="button" onClick={() => setArticle(a)} className="tap mb-1.5 flex w-full gap-2 rounded-md p-1.5 text-left" style={{ background: is16 ? '#fff' : is30 ? '#0a1422' : '#fff', border: is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea' }}>
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded" style={{ background: a.accent }}>
                {a.thumb ? (
                  <img src={`${BASE}${a.thumb}`} alt="" className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <span className="grid h-full w-full place-items-center text-[12px] font-black text-white opacity-80">{a.ao3 ? 'AO3' : 'DB'}</span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[7px] tracking-wide" style={{ color: a.accent }}>{a.source}</span>
                <span className="mt-0.5 block line-clamp-2 text-[10px] font-semibold leading-tight">{tr(lang, a.headline, SAFARI_KO[a.id]?.headline)}</span>
                <span className="mt-0.5 block text-[7.5px] opacity-45">{a.date}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}

/* ---------------------------------------------------------- MIDTOWN BOARD */
function MidtownBoard({ era, onBack }) {
  const { lang } = useLang()
  const theme = T[era]
  const is16 = era === '2016'
  const is30 = era === '2030'
  const [openId, setOpenId] = useState(null)
  const [liked, setLiked] = useState({})
  const school = '#8a1c2b'
  const card = is16 ? '#fff' : is30 ? '#0a1422' : '#fff'
  const edge = is16 ? '1px solid #d5dde5' : is30 ? '1px solid rgba(90,169,255,0.14)' : '0.5px solid #e5e5ea'
  const ink = is30 ? '#f2f4f8' : '#1a1a1a'
  const sub = is30 ? 'rgba(168,200,255,0.62)' : 'rgba(60,60,67,0.55)'
  const para = is30 ? '#bfe8f4' : '#333'
  const bg = is16 ? '#e9edf1' : is30 ? theme.bg : '#f2f2f7'
  /* the board reads differently on the other side of the Blip */
  const posts = midtownPosts(era)
  const blipped = era === '2024'

  const Mark = ({ post, size = 22 }) => (
    <span
      className="grid shrink-0 place-items-center rounded-full font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.42, background: post.anon ? (is30 ? '#2b3442' : '#8a8f98') : post.hue }}
    >
      {post.anon ? '?' : post.author.replace('@', '').slice(0, 1).toUpperCase()}
    </span>
  )

  const post = openId ? posts.find((p) => p.id === openId) : null

  if (post) {
    return (
      <Screen
        era={era}
        showLang
        title={L(lang, 'Midtown Community', '미드타운 커뮤니티')}
        sub={L(lang, 'Student board', '학생 게시판')}
        onBack={() => setOpenId(null)}
        bg={bg}
      >
        <div className="flex-1 overflow-y-auto px-3 pb-4 thin-scroll">
          <div className="rounded-md p-2.5" style={{ background: card, border: edge }}>
            <div className="flex items-center gap-1.5">
              <span className="rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide" style={{ background: 'rgba(138,28,43,0.10)', color: school }}>{post.tag}</span>
              <Mark post={post} />
              <span className="truncate text-[11.5px] font-semibold" style={{ color: ink }}>
                {post.anon ? L(lang, 'Anonymous', '익명') : post.handle}
              </span>
              <span className="shrink-0 text-[10.5px]" style={{ color: sub }}>· {L(lang, post.agoEn, post.agoKo)}</span>
            </div>
            <h2 className="mt-1.5 text-[15px] font-bold leading-snug" style={{ color: ink }}>
              {L(lang, post.titleEn, post.titleKo)}
            </h2>
            {(lang === 'ko' ? post.bodyKo : post.bodyEn).map((p, i) => (
              <p key={i} className="mt-1.5 text-[13.5px] leading-[1.6]" style={{ color: para }}>{p}</p>
            ))}
            <div className="mt-2.5 flex items-center gap-3.5 text-[11.5px]" style={{ color: sub }}>
              <button
                type="button"
                onClick={() => setLiked((m) => ({ ...m, [post.id]: !m[post.id] }))}
                className="tap flex items-center gap-1"
                style={{ color: liked[post.id] ? school : sub }}
                aria-pressed={!!liked[post.id]}
                aria-label={L(lang, 'Like', '좋아요')}
              >
                <ThumbsUp size={13} />{post.likes + (liked[post.id] ? 1 : 0)}
              </button>
              <span className="flex items-center gap-1"><MessageSquare size={13} />{post.comments.length}</span>
              {!post.anon && <span className="ml-auto opacity-70">{post.role}</span>}
            </div>
          </div>

          <div className="mt-1">
            <CommentThread era={era} comments={post.comments} heading={L(lang, 'Comments', '댓글')} source="Midtown" />
          </div>
        </div>
      </Screen>
    )
  }

  return (
    <Screen
      era={era}
      showLang
      title="Safari"
      sub="midtownhigh.edu/community"
      onBack={onBack}
      bg={bg}
    >
      <div className="flex-1 overflow-y-auto px-3 pb-4 thin-scroll">
        <div className="mb-2 rounded-md px-2.5 py-2.5 text-white" style={{ background: `linear-gradient(135deg, ${school} 0%, #4a0d18 100%)`, boxShadow: '0 6px 16px rgba(74,13,24,0.22)' }}>
          <div className="text-[9px] tracking-[0.12em] opacity-70">MIDTOWN SCHOOL OF SCIENCE &amp; TECHNOLOGY</div>
          <div className="mt-0.5 text-[16px] font-bold leading-tight">🏫 {L(lang, 'Midtown Community', '미드타운 커뮤니티')}</div>
          <div className="mt-1 text-[11px] leading-[1.5] opacity-80">
            {blipped
              ? L(lang, 'Anonymous student board · 2,148 members · everyone who came back in October is on here', '익명 학생 게시판 · 2,148명 · 10월에 돌아온 사람은 다 여기 있음')
              : L(lang, 'Anonymous student board · 2,148 members · the faculty does not know this exists', '익명 학생 게시판 · 2,148명 · 선생님들은 이거 있는지 모름')}
          </div>
        </div>

        <div className="mb-1 flex items-center justify-between px-0.5">
          <span className="text-[10.5px] tracking-[0.14em]" style={{ color: sub }}>{L(lang, 'TODAY ON THE BOARD', '오늘의 게시판')}</span>
          <span className="text-[10.5px]" style={{ color: sub }}>HOT · {posts.length}</span>
        </div>

        {posts.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpenId(p.id)}
            className="tap mb-1.5 block w-full rounded-md p-2 text-left"
            style={{ background: card, border: edge }}
          >
            <span className="flex items-center gap-1.5">
              <Mark post={p} size={18} />
              <span className="rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide" style={{ background: 'rgba(138,28,43,0.10)', color: school }}>{p.tag}</span>
              <span className="truncate text-[11px] font-medium" style={{ color: ink }}>{p.anon ? L(lang, 'Anonymous', '익명') : p.handle}</span>
              <span className="shrink-0 text-[10.5px]" style={{ color: sub }}>· {L(lang, p.agoEn, p.agoKo)}</span>
            </span>
            <span className="mt-1 block text-[13.5px] font-semibold leading-snug" style={{ color: ink }}>{L(lang, p.titleEn, p.titleKo)}</span>
            <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-[1.5]" style={{ color: is30 ? 'rgba(191,232,244,0.7)' : 'rgba(60,60,67,0.5)' }}>
              {L(lang, p.bodyEn[0], p.bodyKo[0])}
            </span>
            <span className="mt-1.5 flex items-center gap-3 text-[11px]" style={{ color: sub }}>
              <span className="flex items-center gap-1"><ThumbsUp size={11} />{p.likes}</span>
              <span className="flex items-center gap-1"><MessageSquare size={11} />{p.comments.length}</span>
              {!p.anon && <span className="ml-auto opacity-70">{p.role}</span>}
            </span>
          </button>
        ))}

        <div className="mt-2 rounded px-2 py-1.5 text-[10.5px] leading-[1.5]" style={{ background: is16 ? 'rgba(255,255,255,0.7)' : is30 ? 'rgba(90,169,255,0.04)' : '#fff', color: sub, border: is16 ? '1px solid #d5dde5' : 'none' }}>
          {L(lang, 'Posts are anonymous unless you sign them. Screenshots travel faster than you think.', '글은 서명하지 않으면 익명입니다. 스크린샷은 생각보다 빨리 퍼집니다.')}
        </div>
      </div>
    </Screen>
  )
}

/* --------------------------------------------------------------- YOUTUBE */
const ART_FIX = { physics: 'web', starwars: 'city', mit: 'letter', ned: 'friends' }

export function YouTubeApp({ era, onBack }) {
  const theme = T[era]
  const { lang } = useLang()
  const videos = VIDEOS[era]
  const [sel, setSel] = useState(null)
  const [playing, setPlaying] = useState(true)
  const [prog, setProg] = useState(0)
  const [needTap, setNeedTap] = useState(false)
  const videoRef = useRef(null)
  const L = (en, ko) => (lang === 'ko' ? ko : en)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.volume = 0.85
    const p = el.play()
    if (p && p.catch) p.catch(() => { el.muted = true; el.play().catch(() => {}); setNeedTap(true) })
  }, [sel, era])
  const is16 = era === '2016'
  const is30 = era === '2030'
  const video = sel ? videos.find((v) => v.id === sel) : null

  useEffect(() => {
    if (!playing || !video) return undefined
    const t = setInterval(() => setProg((p) => (p >= 100 ? 0 : p + 0.6)), 300)
    return () => clearInterval(t)
  }, [playing, video])

  if (video) {
    const comments = VIDEO_COMMENTS[video.id] || []
    return (
      <Screen era={era} showLang title="YouTube" sub={is30 ? 'STREAM // LOW DATA' : undefined} onBack={() => { setSel(null); setProg(0); setPlaying(true) }} bg={is16 ? '#f4f4f4' : is30 ? theme.bg : '#fff'}>
        <div className="flex-1 overflow-y-auto thin-scroll">
          {video.video ? (
            <div className="relative w-full shrink-0 overflow-hidden bg-black" style={{ height: is16 ? 148 : 195 }}>
              <video
                ref={videoRef}
                src={`${BASE}${video.video}`}
                poster={video.poster ? `${BASE}${video.poster}` : undefined}
                controls
                playsInline
                autoPlay
                loop
                className="h-full w-full object-contain"
              />
              {needTap && (
                <button
                  type="button"
                  onClick={() => { const el = videoRef.current; if (el) { el.muted = false; el.play().catch(() => {}); } setNeedTap(false) }}
                  className="tap absolute bottom-2 left-2 rounded-full px-3 py-1.5 text-[10px] font-semibold"
                  style={{ background: 'rgba(0,0,0,0.7)', color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}
                >
                  {L('Tap for sound', '소리 켜기')} 🔊
                </button>
              )}
            </div>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <PhotoArt kind={ART_FIX[video.art] || video.art} id={video.id} />
              <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.25)' }} />
              <button type="button" onClick={() => setPlaying((p) => !p)} className="tap absolute inset-0 grid place-items-center" aria-label="play">
                <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: 'rgba(0,0,0,0.55)', color: '#fff' }}>
                  {playing ? <Pause size={22} /> : <Play size={24} style={{ marginLeft: 3 }} />}
                </span>
              </button>
              <div className="absolute inset-x-0 bottom-2 px-2">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                  <div style={{ width: `${prog}%`, height: '100%', background: '#ff0033' }} />
                </div>
                <div className="mt-1 flex justify-between text-[9px] text-white/80">
                  <span>{playing ? L('Playing', '재생 중') : L('Paused', '일시정지')} · {video.dur}</span>
                  <span>{Math.round((prog / 100) * 8)}:12</span>
                </div>
              </div>
            </div>
          )}
          <div className="px-3 pb-2 pt-1.5">
            <div className="text-[13px] font-semibold leading-snug">{tr(lang, video.title, VIDEOS_KO[video.id]?.title)}</div>
            <div className="mt-1 text-[10.5px] opacity-55">
              {L(video.channelEn || video.channel, video.channelKo || video.channel)} · {L('Views', '조회수')} {video.views}
            </div>
            <div className="mt-2 flex gap-1.5">
              {[L('Like', '좋아요'), L('Share', '공유'), L('Save', '저장')].map((label) => (
                <span key={label} className="rounded-full px-2.5 py-0.5 text-[10px]" style={{ background: is30 ? 'rgba(90,169,255,0.08)' : '#f0f0f2' }}>{label}</span>
              ))}
            </div>
            <div className="mt-2 rounded-md p-2 text-[11px] leading-[1.5]" style={{ background: is30 ? '#0a1422' : '#f5f5f7' }}>
              <div className="mb-0.5 text-[10px] font-semibold opacity-60">{L('Description', '설명')}</div>
              {tr(lang, video.desc, VIDEOS_KO[video.id]?.desc)}
            </div>
          </div>

          <div className="mt-0.5">
            <CommentThread era={era} comments={comments} />
          </div>

          <div className="px-3 pb-4 pt-2">
            <div className="mb-1.5 text-[11px] font-semibold opacity-60">{L('Up next', '다음 영상')}</div>
            {videos.filter((v) => v.id !== video.id).map((v) => (
              <button key={v.id} type="button" onClick={() => { setSel(v.id); setProg(0); setPlaying(true) }} className="tap mb-2 flex w-full gap-2 text-left">
                <span className="h-12 w-20 shrink-0 overflow-hidden rounded" style={{ background: '#111' }}>
                  {v.poster ? <img src={`${BASE}${v.poster}`} alt="" className="h-full w-full object-cover" /> : <PhotoArt kind={ART_FIX[v.art] || v.art} id={v.id} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[11.5px] font-medium leading-snug">{tr(lang, v.title, VIDEOS_KO[v.id]?.title)}</span>
                  <span className="block text-[10px] opacity-45">{v.channel} · {v.views}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </Screen>
    )
  }

  return (
    <Screen era={era} showLang title="YouTube" sub={is30 ? 'STREAM // LOW DATA' : undefined} onBack={onBack} bg={is16 ? '#f4f4f4' : is30 ? theme.bg : '#fff'}>
      <div className="flex items-center gap-2 px-3 pb-2">
        <div className="flex flex-1 items-center gap-1.5 rounded-full px-2 py-1" style={{ background: is30 ? '#0a1422' : '#f0f0f2', border: is30 ? '1px solid rgba(90,169,255,0.16)' : 'none' }}>
          <Search size={11} className="opacity-45" />
          <span className="text-[9px] opacity-45">{lang === 'ko' ? '검색' : 'Search'}</span>
        </div>
        <span className="text-[15px] text-[#ff0033]">▶</span>
      </div>
      <div className="flex-1 overflow-y-auto pb-3 thin-scroll">
        {videos.map((v) => (
          <button key={v.id} type="button" onClick={() => setSel(v.id)} className="tap mb-3 block w-full text-left">
            <div className="relative aspect-video w-full overflow-hidden" style={{ borderRadius: is16 ? 0 : 8 }}>
              {v.poster ? (
                <img src={`${BASE}${v.poster}`} alt="" className="h-full w-full object-cover" />
              ) : (
                <PhotoArt kind={ART_FIX[v.art] || v.art} id={v.id} />
              )}
              <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1 py-0.5 text-[7px] text-white">{v.dur}</span>
            </div>
            <div className="flex gap-2 px-2 pt-1.5">
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: '#ff0033', color: '#fff', fontSize: 10, fontWeight: 700 }}>{v.channel[0]}</div>
              <div className="min-w-0">
                <div className="line-clamp-2 text-[10.5px] font-semibold leading-tight">{tr(lang, v.title, VIDEOS_KO[v.id]?.title)}</div>
                <div className="mt-0.5 text-[8px] opacity-45">{lang === 'ko' ? v.channelKo || v.channel : v.channel} · {lang === 'ko' ? '조회수' : 'views'} {v.views}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </Screen>
  )
}

/* ------------------------------------------------------------ CALCULATOR */
export function CalculatorApp({ era, onBack }) {
  const { lang } = useLang()
  const theme = T[era]
  const is16 = era === '2016'
  const is30 = era === '2030'
  const [display, setDisplay] = useState('0')
  const [acc, setAcc] = useState(null)
  const [op, setOp] = useState(null)
  const [fresh, setFresh] = useState(true)

  const calc = (a, b, o) => {
    if (o === '+') return a + b
    if (o === '−') return a - b
    if (o === '×') return a * b
    if (o === '÷') return b === 0 ? NaN : a / b
    return b
  }

  const press = (k) => {
    if (/^[0-9]$/.test(k)) {
      setDisplay((d) => (fresh || d === '0' ? k : (d + k).slice(0, 10)))
      setFresh(false)
      return
    }
    if (k === '.') {
      if (fresh) { setDisplay('0.'); setFresh(false); return }
      if (!display.includes('.')) setDisplay((d) => d + '.')
      return
    }
    if (k === 'C') { setDisplay('0'); setAcc(null); setOp(null); setFresh(true); return }
    if (k === '±') { setDisplay((d) => (d.startsWith('-') ? d.slice(1) : d === '0' ? d : `-${d}`)); return }
    if (k === '%') { setDisplay((d) => String(parseFloat(d) / 100)); return }
    if (['+', '−', '×', '÷'].includes(k)) {
      const v = parseFloat(display)
      if (acc !== null && op && !fresh) {
        const r = calc(acc, v, op)
        setAcc(r)
        setDisplay(String(Number.isFinite(r) ? Number(r.toFixed(8)) : 'Error'))
      } else setAcc(v)
      setOp(k)
      setFresh(true)
      return
    }
    if (k === '=') {
      if (acc !== null && op) {
        const r = calc(acc, parseFloat(display), op)
        setDisplay(String(Number.isFinite(r) ? Number(r.toFixed(8)) : 'Error'))
        setAcc(null)
        setOp(null)
        setFresh(true)
      }
    }
  }

  const keys = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ]

  return (
    <Screen era={era} title={lang === 'ko' ? '계산기' : 'Calculator'} sub={is30 ? 'UTILITY' : undefined} onBack={onBack} bg={is16 ? '#3a3f46' : is30 ? '#0a0b0e' : '#000'}>
      <div className="flex flex-1 flex-col px-3 pb-4 pt-2">
        <div
          className="mb-2 rounded-md px-3 py-2 text-right"
          style={{
            background: is16 ? 'linear-gradient(180deg,#c8d6a8,#9fb277)' : is30 ? '#061018' : '#111',
            border: is16 ? '2px solid #6f7c56' : is30 ? '1px solid rgba(90,169,255,0.3)' : 'none',
            boxShadow: is16 ? 'inset 0 2px 6px rgba(0,0,0,0.45)' : is30 ? '0 0 20px rgba(90,169,255,0.12)' : 'none',
          }}
        >
          <div className="h-3 text-[9px] opacity-50">{acc !== null ? `${acc} ${op || ''}` : ''}</div>
          <div className="truncate font-mono text-[30px] font-light tabular-nums" style={{ color: is16 ? '#26301a' : is30 ? '#a8c8ff' : '#fff', textShadow: is30 ? '0 0 10px rgba(90,169,255,0.5)' : 'none' }}>{display}</div>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-1.5">
          {keys.flat().map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              className={`tap grid place-items-center rounded-md text-[16px] font-medium active:scale-95 ${k === '0' ? 'col-span-2' : ''}`}
              style={{
                background: ['÷', '×', '−', '+', '='].includes(k)
                  ? is16 ? 'linear-gradient(180deg,#f0a340,#c97a1a)' : is30 ? 'rgba(90,169,255,0.14)' : '#ff9f0a'
                  : ['C', '±', '%'].includes(k)
                    ? is16 ? 'linear-gradient(180deg,#8b929c,#5b626c)' : is30 ? 'rgba(255,255,255,0.06)' : '#a5a5a5'
                    : is16 ? 'linear-gradient(180deg,#6a7078,#3b4047)' : is30 ? 'rgba(90,169,255,0.04)' : '#333',
                color: is16 ? '#fff' : is30 ? (['÷', '×', '−', '+', '='].includes(k) ? '#a8c8ff' : '#f2f4f8') : '#fff',
                border: is16 ? '1px solid rgba(0,0,0,0.35)' : is30 ? '1px solid rgba(90,169,255,0.14)' : 'none',
                boxShadow: is16 ? 'inset 0 1px 0 rgba(255,255,255,0.3)' : 'none',
                fontFamily: is30 ? T['2030'].font : undefined,
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}

/* ------------------------------------------------------------------ MAPS */
function MapCanvas({ era }) {
  const is30 = era === '2030'
  return (
    <svg viewBox="0 0 404 620" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`water-${era}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={is30 ? '#03222c' : '#a8cfe0'} />
          <stop offset="100%" stopColor={is30 ? '#01141c' : '#7fb4cc'} />
        </linearGradient>
      </defs>
      <rect width="404" height="620" fill={is30 ? '#040a12' : '#e9e4d6'} />
      {is30 && <g stroke="rgba(90,169,255,0.07)" strokeWidth="0.6">{Array.from({ length: 22 }).map((_, i) => <path key={`h${i}`} d={`M0 ${i * 30} L404 ${i * 30}`} />)}{Array.from({ length: 15 }).map((_, i) => <path key={`v${i}`} d={`M${i * 30} 0 L${i * 30} 620`} />)}</g>}
      <rect x="0" y="380" width="404" height="240" fill={is30 ? '#061018' : '#dfe5d8'} opacity="0.8" />
      <path d="M404 0 L404 620 L300 620 C330 520 300 420 330 320 C356 220 330 120 360 0 Z" fill={`url(#water-${era})`} opacity="0.9" />
      <path d="M404 0 L404 620 L300 620 C330 520 300 420 330 320 C356 220 330 120 360 0 Z" fill="none" stroke={is30 ? '#0a4a5a' : '#7fb4cc'} strokeWidth="2" />
      <g stroke={is30 ? 'rgba(90,169,255,0.22)' : '#c9c2ae'} strokeWidth={is30 ? 1.4 : 5} fill="none">
        <path d="M0 180 C90 176 150 200 240 190" />
        <path d="M0 300 C100 296 170 320 290 306" />
        <path d="M0 440 C110 430 180 452 296 440" />
        <path d="M70 0 L70 620" />
        <path d="M150 0 C160 120 140 260 170 380 C190 470 180 540 190 620" />
        <path d="M240 20 C250 140 230 280 260 400" />
      </g>
      <g fill={is30 ? '#0a1826' : '#d6dccb'} stroke={is30 ? 'rgba(90,169,255,0.12)' : '#c2c8b6'} strokeWidth="0.6">
        <rect x="80" y="80" width="52" height="70" />
        <rect x="92" y="212" width="42" height="60" />
        <rect x="196" y="120" width="58" height="54" />
        <rect x="190" y="330" width="70" height="80" />
        <rect x="88" y="470" width="60" height="70" />
      </g>
      {is30 && <g fill="none" stroke="rgba(90,169,255,0.18)" strokeWidth="1"><path d="M20 520 L130 520 L130 580" /><path d="M300 60 L300 200 L260 200" /></g>}
    </svg>
  )
}

export function MapsApp({ era, onBack }) {
  const { lang } = useLang()
  const theme = T[era]
  const data = MAPS[era]
  const [sel, setSel] = useState(null)
  const is16 = era === '2016'
  const is30 = era === '2030'
  const pin = sel ? data.pins.find((p) => p.id === sel) : null
  return (
    <Screen era={era} showLang title={lang === 'ko' ? '지도' : 'Maps'} sub={is16 ? 'Maps' : is30 ? 'TACTICAL MAP // OFFLINE' : undefined} onBack={onBack} bg={is30 ? '#040a12' : '#e9e4d6'}>
      <div className="relative flex-1 overflow-hidden">
        <MapCanvas era={era} />
        {is30 && <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />}
        {data.pins.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSel(p.id)}
            className="tap absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            aria-label={p.label}
          >
            <span className="relative block">
              <span className="absolute -inset-3 rounded-full" style={{ border: is30 ? '1px solid rgba(90,169,255,0.35)' : '1px solid rgba(10,132,255,0.25)' }} />
              <MapPin size={is30 ? 20 : 22} color={sel === p.id ? '#ff6b81' : is30 ? '#5aa9ff' : '#e0384a'} fill={is30 ? 'rgba(90,169,255,0.25)' : '#fff'} style={{ filter: is30 ? 'drop-shadow(0 0 6px rgba(90,169,255,0.8))' : 'drop-shadow(0 2px 3px rgba(0,0,0,0.4))' }} />
            </span>
            <span className="mt-0.5 block whitespace-nowrap rounded px-1 text-[7px]" style={{ background: is30 ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)', color: is30 ? '#a8c8ff' : '#444' }}>{L(lang, p.sub, p.subKo)}</span>
          </button>
        ))}
        <div className="absolute right-2 top-2 flex flex-col gap-1">
          <span className="grid h-6 w-6 place-items-center rounded" style={{ background: is30 ? 'rgba(90,169,255,0.1)' : 'rgba(255,255,255,0.9)', border: is30 ? '1px solid rgba(90,169,255,0.3)' : '1px solid #ccc', color: is30 ? '#a8c8ff' : '#333' }}><Plus size={12} /></span>
          <span className="grid h-6 w-6 place-items-center rounded" style={{ background: is30 ? 'rgba(90,169,255,0.1)' : 'rgba(255,255,255,0.9)', border: is30 ? '1px solid rgba(90,169,255,0.3)' : '1px solid #ccc', color: is30 ? '#a8c8ff' : '#333' }}><Minus size={12} /></span>
        </div>
        {is30 && (
          <div className="absolute left-2 top-2 rounded px-1.5 py-0.5 text-[7px] tracking-[0.16em]" style={{ background: 'rgba(0,0,0,0.5)', color: '#ff9aa9', border: '1px solid rgba(255,45,120,0.3)' }}>LIVE · 5 TARGETS</div>
        )}
      </div>

      <div className="relative shrink-0 px-2 pb-2" style={{ background: is30 ? '#050a12' : '#f7f4ea', borderTop: is30 ? '1px solid rgba(90,169,255,0.2)' : '1px solid #cfc9b8' }}>
        {pin ? (
          <div className="anim-fade-up py-1.5">
            <div className="flex items-center gap-1.5">
              <MapPin size={12} color={is30 ? '#ff6b81' : '#c8102e'} />
              <span className="text-[11px] font-semibold">{pin.label}</span>
              <span className="text-[8px] opacity-45">{pin.sub}</span>
              <button type="button" onClick={() => setSel(null)} className="tap ml-auto text-[9px] opacity-40">{L(lang, 'Close', '닫기')}</button>
            </div>
            <div className="mt-1 text-[9px] leading-relaxed opacity-70">{L(lang, pin.desc, pin.descKo)}</div>
          </div>
        ) : (
          <div className="py-1.5 text-center text-[8.5px] opacity-45">{L(lang, 'Tap a pin to see place details', '핀을 탭하면 장소 정보가 표시됩니다')}</div>
        )}
      </div>
    </Screen>
  )
}

/* ----------------------------------------------------------------- MUSIC */
export function MusicApp({ era, onBack, player, setPlayer }) {
  const { lang } = useLang()
  const theme = T[era]
  const data = MUSIC[era]
  const is30 = era === '2030'
  const tracks = data.tracks
  const current = tracks.find((t) => t.id === player.id) || tracks[0] || null
  const playing = !!current && player.playing && player.id === current.id
  const dur = player.dur || (current ? current.dur : 0)
  const pct = current ? Math.min(100, (player.t / dur) * 100) : 0

  const select = (t) => setPlayer({ id: t.id, playing: true, t: 0 })
  const toggle = () => {
    if (!current) return undefined
    if (player.id !== current.id) return setPlayer({ id: current.id, playing: true, t: 0 })
    setPlayer((p) => ({ ...p, playing: !p.playing }))
    return undefined
  }
  const skip = (dir) => {
    if (!current) return
    const i = tracks.findIndex((t) => t.id === current.id)
    const n = tracks[(i + dir + tracks.length) % tracks.length]
    setPlayer({ id: n.id, playing: true, t: 0 })
  }

  /* no audio on this phone — a clean empty playlist instead of a crash */
  if (!tracks.length) {
    return (
      <Screen era={era} showLang title={lang === 'ko' ? '음악' : 'Music'} sub={is30 ? '음원 없음' : undefined} onBack={onBack} bg={is30 ? '#0c0e13' : '#f7f7fa'}>
        <div className="flex flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
          <div
            className="grid h-20 w-20 place-items-center rounded-[28px]"
            style={{
              background: is30 ? 'linear-gradient(150deg,#3a3f52,#191c26)' : 'linear-gradient(150deg,#ffe3ef,#e9ecfa)',
              boxShadow: is30 ? '0 10px 24px rgba(0,0,0,0.45)' : '0 8px 20px rgba(0,0,0,0.10)',
              border: is30 ? '1px solid rgba(255,255,255,0.10)' : '0.5px solid #e3e3ec',
            }}
          >
            <Music2 size={30} style={{ color: is30 ? '#a8b4cc' : '#c2185b' }} />
          </div>
          <div className="mt-4 text-[14px] font-semibold">{L(lang, 'No tracks with audio', '저장된 음악 없음')}</div>
          <div className="mt-1.5 max-w-[240px] text-[10.5px] leading-relaxed opacity-55">
            {L(
              lang,
              'This phone kept the playlist names, but the audio files are gone.',
              '이 기기에는 플레이리스트 이름만 남아 있고, 실제 음원 파일은 없어요.',
            )}
          </div>
          <div className="mt-5 rounded-full px-3 py-1 text-[9px] tracking-[0.06em] opacity-45" style={{ border: is30 ? '1px solid rgba(255,255,255,0.14)' : '0.5px solid #dedee6' }}>
            {data.playlist} · 0
          </div>
        </div>
      </Screen>
    )
  }

  return (
    <Screen era={era} showLang title={lang === 'ko' ? '음악' : 'Music'} sub={is30 ? 'AUDIO // LOCAL' : undefined} onBack={onBack} bg={is30 ? '#0a0b0e' : '#f7f7fa'}>
      <div className="flex-1 overflow-y-auto px-3 pb-3 thin-scroll">
        <div className="mb-3 rounded-xl p-3" style={{ background: is30 ? 'linear-gradient(160deg,#0a1c28,#0b1422)' : 'linear-gradient(160deg,#fdf1f6,#eef1fb)', border: is30 ? '1px solid rgba(90,169,255,0.18)' : '0.5px solid #e6e6ee' }}>
          <div className="flex items-center gap-2.5">
            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-md text-[24px]" style={{ background: `linear-gradient(150deg,${current.color},#14141c)`, boxShadow: '0 6px 18px rgba(0,0,0,0.3)' }}>
              {current.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[8px] tracking-[0.18em] opacity-45">{data.playlist}</div>
              <div className="mt-0.5 truncate text-[12px] font-semibold">{current.title}</div>
              <div className="truncate text-[9px] opacity-55">{current.artist}</div>
              <div className="mt-1.5 flex items-center gap-2">
                <button type="button" onClick={toggle} className="tap grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: is30 ? 'rgba(90,169,255,0.18)' : '#d6336c' }} aria-label={L(lang, 'Play', '재생')}>
                  {playing ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: 1 }} />}
                </button>
                <div
                  className="h-[3px] flex-1 overflow-hidden rounded-full"
                  style={{ background: is30 ? 'rgba(90,169,255,0.15)' : '#dcdce4' }}
                >
                  <div style={{ width: `${pct}%`, height: '100%', background: is30 ? '#5aa9ff' : '#d6336c' }} />
                </div>
                <span className="text-[7.5px] tabular-nums opacity-50">{fmtDuration(player.t)} / {fmtDuration(dur)}</span>
              </div>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-center gap-8">
            <button type="button" onClick={() => skip(-1)} className="tap opacity-60"><SkipBack size={16} /></button>
            <button type="button" onClick={toggle} className="tap grid h-10 w-10 place-items-center rounded-full" style={{ background: is30 ? '#5aa9ff' : '#111', color: is30 ? '#00151b' : '#fff' }}>
              {playing ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
            </button>
            <button type="button" onClick={() => skip(1)} className="tap opacity-60"><SkipForward size={16} /></button>
          </div>
        </div>

        <div className="mb-1 flex items-center justify-between px-1">
          <span className="text-[9px] font-semibold opacity-60">{L(lang, `Playlist · ${tracks.length}`, `재생 목록 · ${tracks.length}`)}</span>
          <span className="text-[7.5px] opacity-40">{is30 ? 'DOWNLOADED' : '2016 MIX'}</span>
        </div>
        {tracks.map((t, i) => {
          const active = t.id === current.id
          return (
            <button key={t.id} type="button" onClick={() => select(t)} className="tap mb-1 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left" style={{ background: active ? (is30 ? 'rgba(90,169,255,0.06)' : '#fff') : 'transparent', border: active ? (is30 ? '1px solid rgba(90,169,255,0.22)' : '0.5px solid #e2e2e8') : '1px solid transparent' }}>
              <span className="w-3 text-[8px] tabular-nums opacity-40">{i + 1}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded text-[13px]" style={{ background: `linear-gradient(150deg,${t.color},#111)`, color: '#fff' }}>{t.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[10px] font-medium" style={{ color: active ? (is30 ? '#a8c8ff' : '#c2185b') : undefined }}>{t.title}</span>
                <span className="block truncate text-[8px] opacity-45">{t.artist}{t.note ? ` · ${L(lang, t.note, t.noteKo)}` : ''}</span>
              </span>
              <span className="text-[7.5px] tabular-nums opacity-40">{fmtDuration(t.dur)}</span>
            </button>
          )
        })}
      </div>
    </Screen>
  )
}
