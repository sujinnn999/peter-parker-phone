import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, Mic, Phone, PhoneMissed, Play } from 'lucide-react'
import { AppHeader, StatusBar } from './Chrome'
import { Avatar } from './Art'
import { CHATS, CONTACTS, chatLastTs, getCall, extraMessagesFor } from '../data/master'
import { CHAT_EN } from '../data/translations'
import { T, fmtDuration } from './theme'
import { L } from './Lang'

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const enDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MON[m - 1]} ${d}, ${y}`
}
const enWeekday = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return DOW[new Date(y, m - 1, d).getDay()]
}

function LangToggle({ lang, setLang }) {
  const modes = ['both', 'en', 'ko']
  const label = lang === 'both' ? 'A ⇄ 가' : lang === 'en' ? 'A only' : '가 only'
  return (
    <button
      type="button"
      onClick={() => setLang(modes[(modes.indexOf(lang) + 1) % modes.length])}
      className="tap grid place-items-center font-semibold"
      style={{
        height: 26,
        minWidth: 58,
        padding: '0 7px',
        borderRadius: 5,
        border: '1px solid #1a4e6c',
        background: 'linear-gradient(180deg,#ffffff,#eef4f3)',
        color: '#1a4e6c',
        fontSize: lang === 'both' ? 12 : 10,
        letterSpacing: '0.02em',
        boxShadow: 'inset 0 1px 0 #fff, 0 1px 1px rgba(0,0,0,0.12)',
      }}
      title={lang === 'both' ? L(lang, 'Original + translation', '원문 + 번역') : lang === 'en' ? L(lang, 'Original only', '원문만') : L(lang, 'Translation only', '번역만')}
    >
      {label}
    </button>
  )
}

function ComposeIcon() {
  return (
    <svg width="21" height="19" viewBox="0 0 24 22" fill="none" stroke="#1a4e6c" strokeWidth="1.7" aria-hidden>
      <rect x="1.5" y="3.5" width="18" height="16" rx="2.5" />
      <path d="M13.5 7.6l3.2 3.2M9.2 15.6l1.6-.3 6.4-6.4-1.3-1.3-6.4 6.4-.3 1.6Z" strokeLinejoin="round" />
    </svg>
  )
}

/* ------------------------------------------------------------ voicemail */
function VoiceRow({ callId, missed, onPlay, lang = 'ko' }) {
  const call = getCall(callId)
  if (!call) return null
  const c = CONTACTS[call.person]
  return (
    <button
      type="button"
      onClick={() => onPlay(callId, missed ? 'missed' : 'play')}
      className="tap mx-auto my-2 flex w-[86%] items-center gap-2 px-2.5 py-2 text-left"
      style={{
        borderRadius: 5,
        border: '1px solid #b7b7b7',
        background: missed ? 'linear-gradient(180deg,#fbeeee,#f4dddd)' : 'linear-gradient(180deg,#fdfdfd,#eaeaea)',
        boxShadow: 'inset 0 1px 0 #fff, 0 1px 1px rgba(0,0,0,0.08)',
      }}
    >
      <span className="relative shrink-0">
        <Avatar contact={c} size={30} era="2016" />
        <span
          className="absolute -bottom-1 -right-1 grid h-3.5 w-3.5 place-items-center rounded-full"
          style={{ background: missed ? '#c8413a' : '#1a4e6c', color: '#fff', border: '1px solid #f7f7f7' }}
        >
          {missed ? <PhoneMissed size={8} /> : <Mic size={8} />}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold" style={{ color: missed ? '#8c2a25' : '#2a2a2a' }}>
          {missed ? L(lang, 'Missed call', '부재중 전화') : L(lang, 'Voicemail', '음성사서함')} · {c.name}
        </span>
        <span className="block truncate text-[9px]" style={{ color: missed ? '#a4635e' : '#7c7c7c' }}>{L(lang, call.noteEn || call.note, call.note)}</span>
      </span>
      {!missed && <span className="shrink-0 text-[9px] tabular-nums text-black/40">{fmtDuration(call.duration)}</span>}
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ background: missed ? '#c8413a' : '#1a4e6c', color: '#fff' }}>
        {missed ? <Phone size={10} /> : <Play size={10} fill="#fff" />}
      </span>
    </button>
  )
}

/* --------------------------------------------------------------- bubble */
function Bubble({ msg, lang, hearted, onHeart, onTrigger }) {
  const mine = msg.from === 'me'
  const clean = (t) => (t || '').replace(/^["“]|["”]$/g, '')
  const text = clean(lang === 'ko' ? msg.ko : msg.en || msg.ko)
  const translation = lang === 'both' && msg.ko && msg.en && msg.ko !== msg.en ? clean(msg.ko) : null
  const lastTap = useRef(0)
  const tap = () => {
    const now = Date.now()
    if (now - lastTap.current < 320) onHeart()
    lastTap.current = now
    if (msg.callTrigger) onTrigger(msg.callTrigger)
  }
  return (
    <div className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`} style={{ marginTop: 5 }}>
      <button
        type="button"
        onClick={tap}
        className="tap block text-left"
        style={{
          maxWidth: '78%',
          background: mine ? '#1a4e6c' : '#ebebeb',
          color: mine ? '#ffffff' : '#1a1a1a',
          borderRadius: 2,
          padding: '7px 10px',
          fontSize: 15,
          lineHeight: 1.35,
          fontWeight: msg.bold ? 800 : 400,
          letterSpacing: '-0.005em',
          boxShadow: msg.bold ? '0 0 0 1.5px rgba(255,190,60,0.85)' : '0 1px 0 rgba(0,0,0,0.07)',
          overflow: 'hidden',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          textDecoration: msg.callTrigger ? 'underline dotted rgba(255,255,255,0.5)' : 'none',
        }}
      >
        {msg.image && (
          <span className="mb-1 block overflow-hidden rounded-[2px]" style={{ width: 168, height: 118 }}>
            <span className="block h-full w-full" style={{ background: '#cfd6dc' }} />
          </span>
        )}
        {text}
        {lang !== 'ko' && !msg.en && <span className="ml-0.5 text-[8px] opacity-50">*</span>}
      </button>
      {translation && (
        <div
          style={{
            maxWidth: '78%',
            marginTop: 2,
            padding: '0 3px',
            fontSize: 10.5,
            lineHeight: 1.34,
            color: '#8b8b90',
            textAlign: mine ? 'right' : 'left',
            whiteSpace: 'pre-wrap',
          }}
        >
          {lang === 'both' ? translation : ''}
        </div>
      )}
      {hearted && (
        <span className="anim-pop mt-0.5 text-[10px]">❤️</span>
      )}
    </div>
  )
}

/* ----------------------------------------------------------- keyboard */
function Keyboard16({ onKey, onDelete, onSend }) {
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
  return (
    <div className="relative z-20 shrink-0 select-none" style={{ background: 'linear-gradient(180deg,#2b2d31,#141517)', borderTop: '1px solid #6a6f76', paddingTop: 6 }}>
      <div className="space-y-[5px] px-1">
        {rows.map((r, i) => (
          <div key={r} className="flex justify-center gap-[4px]" style={{ paddingLeft: 12 + i * 12, paddingRight: 12 + i * 12 }}>
            {i === 2 && (
              <span className="m16-key grid place-items-center rounded-[3px] text-[9px]" style={{ width: 34, height: 30 }} onClick={onDelete}>⌫</span>
            )}
            {r.split('').map((k) => (
              <button key={k} type="button" onClick={() => onKey(k.toLowerCase())} className="m16-key grid place-items-center rounded-[3px] text-[11px]" style={{ width: 29, height: 30 }}>
                {k}
              </button>
            ))}
            {i === 2 && (
              <span className="m16-key grid place-items-center rounded-[3px] text-[10px]" style={{ width: 34, height: 30 }} onClick={onSend}>⏎</span>
            )}
          </div>
        ))}
        <div className="flex justify-center gap-[4px] pb-1">
          <span className="m16-key grid place-items-center rounded-[3px] text-[8px]" style={{ width: 46, height: 30 }}>123</span>
          <button type="button" onClick={() => onKey(' ')} className="m16-key grid place-items-center rounded-[3px] text-[8px]" style={{ width: 150, height: 30 }}>space</button>
          <button type="button" onClick={onSend} className="m16-teal-btn grid place-items-center rounded-[3px] text-[9px] font-bold" style={{ width: 52, height: 30 }}>return</button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- list view */
export default function Messages2016({ unread = {}, onRead, onCall, onBack, onJump }) {
  const theme = T['2016']
  const [lang, setLang] = useState('both')
  const [activeId, setActiveId] = useState(null)
  const [hearts, setHearts] = useState({})
  const [toast, setToast] = useState('')
  const [draft, setDraft] = useState('')
  const [extra, setExtra] = useState([])
  const [extraRev, setExtraRev] = useState(0)
  const [kbd, setKbd] = useState(false)
  const [dot, setDot] = useState(false)
  const [seq, setSeq] = useState(0)
  const scrollRef = useRef(null)
  const timers = useRef([])

  const chatList = useMemo(() => {
    const list = CHATS.filter((c) => c.contact !== 'dewolff' && c.sections.some((s) => s.era === '2016'))
    return list.sort((a, b) => (chatLastTs(b, '2016') > chatLastTs(a, '2016') ? 1 : -1))
  }, [])

  const listPreview = (c) => {
    const items = c.sections
      .filter((s) => s.era === '2016')
      .flatMap((s) => s.groups.flatMap((g) => g.items))
      .filter((i) => i.kind === 'msg')
    const last = items[items.length - 1]
    if (!last) return ''
    const t = (lang === 'ko' ? last.ko : last.en || last.ko) || ''
    return t.replace(/^"|"$/g, '')
  }

  const chat = activeId ? CHATS.find((c) => c.id === activeId) : null
  const contact = chat ? CONTACTS[chat.contact] : null

  const showToast = (m) => {
    setToast(m)
    timers.current.push(setTimeout(() => setToast(''), 1800))
  }
  useEffect(() => {
    const bump = () => setExtraRev((n) => n + 1)
    window.addEventListener('pp:extra-message', bump)
    return () => window.removeEventListener('pp:extra-message', bump)
  }, [])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const openChat = (id) => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setActiveId(id)
    setDraft('')
    setExtra([])
    setKbd(false)
    setSeq(0)
    setDot(!!unread[id])
    if (unread[id]) {
      timers.current.push(setTimeout(() => onRead?.(id), 600))
      timers.current.push(setTimeout(() => setDot(false), 900))
    }
    if (era2016Playback(id)) {
      timers.current.push(setTimeout(() => setSeq(1), 1100))
      timers.current.push(setTimeout(() => setSeq(2), 2500))
    }
  }

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [activeId, seq, extra.length, kbd])

  const clock = () => {
    const d = new Date()
    const h = d.getHours()
    const am = h < 12
    const hh = h % 12 === 0 ? 12 : h % 12
    return `${am ? L(lang, 'AM', '오전') : L(lang, 'PM', '오후')} ${hh}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setExtra((x) => [...x, { id: `local-${Date.now()}`, from: 'me', en: text, ko: '', t: clock() }])
    setDraft('')
    setKbd(false)
  }

  if (activeId && chat) {
    const sections = chat.sections.filter((s) => s.era === '2016')
    return (
      <div className="absolute inset-0 flex flex-col" style={{ background: '#fff', color: '#111', fontFamily: theme.font }}>
        <StatusBar era="2016" />
        <AppHeader
          era="2016"
          variant="thread"
          title={contact.name}
          onBack={() => setActiveId(null)}
          avatar={<Avatar contact={contact} size={30} era="2016" square />}
          right={
            <div className="flex items-center gap-1.5">
              {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#2f8cff' }} />}
              <LangToggle lang={lang} setLang={setLang} />
            </div>
          }
        />

        <div ref={scrollRef} className="thin-scroll relative flex-1 overflow-y-auto" style={{ background: '#fff' }}>
          <div className="pb-3 pt-2">
            {sections.map((section, si) => (
              <React.Fragment key={`${section.era}-${si}`}>
                {section.groups.map((g) => (
                  <div key={g.date}>
                    <div className="flex flex-col items-center pb-1.5 pt-2.5">
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: '#8a8a8e' }}>
                        {enDate(g.date)} · {enWeekday(g.date)}
                      </span>
                      {g.note && !['음성사서함', '부재중 전화'].includes(g.note) && <span style={{ fontSize: 9, color: '#b1b1b5', marginTop: 1 }}>{L(lang, CHAT_EN[g.note] || g.note, g.note)}</span>}
                    </div>
                    <div className="px-3">
                      {g.items.map((item, ii) => {
                        const key = `${g.date}-${ii}`
                        if (item.kind === 'vm') return <VoiceRow key={key} callId={item.call} lang={lang} onPlay={onCall} />
                        if (item.kind === 'missed') return <VoiceRow key={key} callId={item.call} lang={lang} missed onPlay={onCall} />
                        if (item.kind === 'summary')
                          return (
                            <div key={key} className="mx-2 my-2 px-2.5 py-2 text-center" style={{ fontSize: 9, lineHeight: 1.5, color: '#8a8a8e', background: '#f4f4f4', borderRadius: 4 }}>
                              {item.text}
                            </div>
                          )
                        return (
                          <Bubble
                            key={key}
                            msg={item}
                            lang={lang}
                            hearted={!!hearts[key]}
                            onHeart={() => setHearts((h) => ({ ...h, [key]: !h[key] }))}
                            onTrigger={(id) => onCall(id, item.triggerMode || 'incoming')}
                          />
                        )
                      })}
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))}

            {chat.id === 'happy' && (
              <div className="mt-2 px-3">
                {seq >= 1 && (
                  <div className="anim-fade-up mb-2 flex items-center gap-2 px-2.5 py-2" style={{ background: '#fdeceb', border: '1px solid #e0b3af', borderRadius: 4 }}>
                    <PhoneMissed size={14} color="#b8332c" />
                    <div className="flex-1" style={{ fontSize: 10, color: '#8c2a25' }}>
                      <div className="font-bold">{L(lang, 'Missed call', '부재중 전화')} · Happy Hogan</div>
                      <div style={{ opacity: 0.7 }}>{L(lang, 'Today 16:32 · 5 rings', '오늘 16:32 · 벨 5회')}</div>
                    </div>
                    <button type="button" onClick={() => onCall('happy-noanswer', 'outgoing')} className="tap px-2 py-1 text-[9px] font-bold text-white" style={{ background: '#b8332c', borderRadius: 3 }}>
                      {L(lang, 'Call back', '다시 걸기')}
                    </button>
                  </div>
                )}
                {seq >= 2 && (
                  <div className="anim-fade-up px-2.5 py-2" style={{ background: '#f7f7f7', border: '1px dashed #c3c3c3', borderRadius: 4, fontSize: 10, color: '#555' }}>
                    <div style={{ fontSize: 8, letterSpacing: '0.12em', color: '#9a9a9a' }}>{L(lang, 'AUTO REPLY · SYSTEM', '자동 응답 · 시스템')}</div>
                    <div className="mt-1">{L(lang, 'Can’t take your call right now. Please text me.', '지금은 통화할 수 없습니다. 문자로 연락 주세요.')}</div>
                  </div>
                )}
              </div>
            )}

            {extra.map((m) => (
              <div key={m.id} className="px-3">
                <Bubble msg={m} lang="en" hearted={false} onHeart={() => {}} onTrigger={() => {}} />
              </div>
            ))}
            {extraMessagesFor(chat.id, '2016').map((m, xi) => (
              <div key={`x-${xi}`} className="px-3 pt-1">
                <Bubble msg={m.item} lang={lang === 'both' ? 'ko' : lang} hearted={false} onHeart={() => {}} onTrigger={() => {}} />
              </div>
            ))}
            <div className="h-4" />
          </div>
        </div>

        <div className="m16-inputbar flex shrink-0 items-center gap-1.5 px-2 py-1.5">
          <div className="m16-field flex flex-1 items-center" style={{ height: 30, borderRadius: 2 }}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={() => setKbd(true)}
              onKeyDown={(e) => { if (e.key === 'Enter') send() }}
              placeholder="Text Message"
              className="h-full w-full bg-transparent px-2 text-[13px] text-black placeholder:text-[#a8a8a8] focus:outline-none"
            />
          </div>
          <button type="button" onClick={send} className="m16-teal-btn grid place-items-center" style={{ width: 40, height: 30, borderRadius: 3 }} aria-label={L(lang, 'Send', '전송')}>
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M2 1.5L8 7l-6 5.5" />
            </svg>
          </button>
        </div>

        {kbd && <Keyboard16 onKey={(c) => setDraft((d) => d + c)} onDelete={() => setDraft((d) => d.slice(0, -1))} onSend={send} />}

        {toast && (
          <div className="pointer-events-none absolute bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/80 px-3 py-1.5 text-[9px] text-white">{toast}</div>
        )}
      </div>
    )
  }

  /* ------------------------------------------------------------- list */
  const markAll = () => {
    chatList.forEach((c) => { if (unread[c.id]) onRead?.(c.id) })
    showToast(L(lang, 'Marked everything as read', '모두 읽음으로 표시했어요'))
  }

  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: '#fff', color: '#111', fontFamily: theme.font }}>
      <StatusBar era="2016" />
      <AppHeader
        era="2016"
        variant="list"
        title="Messages"
        left={{ label: 'Edit', onClick: markAll }}
        right={<button type="button" onClick={() => openChat('happy')} className="tap grid h-7 w-8 place-items-center" aria-label={L(lang, 'New message', '새 메시지')}><ComposeIcon /></button>}
      />

      <div className="relative flex-1 overflow-y-auto thin-scroll">
        {chatList.map((c) => {
          const ct = CONTACTS[c.contact]
          const preview = listPreview(c)
          const lastTs = chatLastTs(c, '2016')
          const isUnread = !!unread[c.id]
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => openChat(c.id)}
              className="tap relative flex w-full items-center gap-2 px-2 py-2 text-left"
              style={{ borderBottom: '1px solid #cfcfcf', background: '#fff', minHeight: 72 }}
            >
              <Avatar contact={ct} size={48} era="2016" square />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="truncate" style={{ fontSize: 16.5, fontWeight: 700, letterSpacing: '-0.01em', color: '#111' }}>{ct.name}</span>
                  {c.id === 'ned' && <span style={{ fontSize: 9 }}>🕷</span>}
                </div>
                <div className="truncate" style={{ fontSize: 13.5, color: '#8a8a8e', lineHeight: '18px' }}>{preview}</div>
              </div>
              <div className="flex shrink-0 flex-col items-end justify-center gap-1" style={{ minWidth: 64 }}>
                <span style={{ fontSize: 11.5, color: '#8a8a8e' }}>{lastTs ? enDate(lastTs.slice(0, 10)) : ''}</span>
                {isUnread ? (
                  <span className="grid place-items-center rounded-full font-bold text-white" style={{ minWidth: 21, height: 21, background: '#ff9500', fontSize: 11, boxShadow: '0 1px 1px rgba(0,0,0,0.15)' }}>
                    1
                  </span>
                ) : (
                  <span style={{ height: 21 }} />
                )}
              </div>
              <span className="grid h-7 w-4 shrink-0 place-items-center" style={{ color: '#b9b9b9' }}>
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                  <path d="M1 1.5L6.5 6.5 1 11.5" />
                </svg>
              </span>
            </button>
          )
        })}
        <div className="py-4 text-center" style={{ fontSize: 8, letterSpacing: '0.16em', color: '#c0c0c0' }}>
          MAY’S OLD PHONE · ARCHIVE 2016
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/80 px-3 py-1.5 text-[9px] text-white">{toast}</div>
      )}
    </div>
  )
}

function era2016Playback(id) {
  return id === 'happy'
}
