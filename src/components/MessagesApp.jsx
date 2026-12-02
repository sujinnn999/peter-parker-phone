import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Search, Mic, Phone, PhoneMissed } from 'lucide-react'
import { AppHeader, StatusBar } from '../components/Chrome'
import { Avatar, PhotoArt } from '../components/Art'
import { CHATS, CONTACTS, chatLastTs, chatPreview, getCall, extraMessagesFor } from '../data/master'
import { CHAT_EN } from '../data/translations'
import { L } from './Lang'
import { T, dateLabel, fmtDuration } from '../components/theme'

function LangToggle({ era, lang, setLang }) {
  const is16 = era === '2016'
  return (
    <div
      className="flex items-center overflow-hidden"
      style={{
        borderRadius: is16 ? 5 : 8,
        border: is16 ? '1px solid #6d7b8a' : '0.5px solid rgba(0,0,0,0.12)',
        background: is16 ? 'linear-gradient(180deg,#fdfefe,#cfd7df)' : 'rgba(120,120,128,0.12)',
        boxShadow: is16 ? 'inset 0 1px 0 #fff' : 'none',
        height: is16 ? 23 : 28,
      }}
    >
      {[
        { k: 'en', l: 'A' },
        { k: 'ko', l: '가' },
      ].map(({ k, l }) => (
        <button
          key={k}
          type="button"
          onClick={() => setLang(k)}
          className="tap px-2 text-[11px] font-semibold"
          style={{
            height: '100%',
            background: lang === k ? (is16 ? 'linear-gradient(180deg,#ffffff,#b8c4d0)' : '#fff') : 'transparent',
            color: lang === k ? '#1d3b5c' : is16 ? '#42566b' : '#666',
            boxShadow: lang === k ? (is16 ? 'inset 0 1px 0 #fff, 0 0 2px rgba(0,0,0,0.3)' : '0 1px 2px rgba(0,0,0,0.12)') : 'none',
            borderRadius: is16 ? 4 : 7,
          }}
          aria-pressed={lang === k}
          title={k === 'en' ? L(lang, 'English original', '영어 원문') : L(lang, 'Korean translation', '한국어 번역')}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

function UnreadDot({ visible }) {
  return (
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: 99,
        background: '#2f8cff',
        boxShadow: '0 0 0 2px rgba(47,140,255,0.15)',
        opacity: visible ? 1 : 0,
        transition: 'opacity 600ms ease',
      }}
    />
  )
}

function VoiceCard({ era, callId, onPlay, missed = false, lang = 'en' }) {
  const call = getCall(callId)
  if (!call) return null
  const c = CONTACTS[call.person]
  const is16 = era === '2016'
  const is30 = era === '2030'
  return (
    <button
      type="button"
      onClick={() => onPlay(callId)}
      className="tap mx-auto my-1.5 flex w-[88%] items-center gap-2 rounded-md px-3 py-2 text-left"
      style={{
        background: missed ? (is30 ? 'rgba(255,45,120,0.08)' : '#fdeceb') : is16 ? 'linear-gradient(180deg,#fbfcfd,#e5eaf0)' : is30 ? '#0d1a28' : '#fff',
        border: missed ? '1px solid rgba(255,60,60,0.34)' : is16 ? '1px solid #b3bec9' : is30 ? '1px solid rgba(90,169,255,0.18)' : '0.5px solid #dcdce2',
        color: is16 ? '#243244' : is30 ? '#c9d3e3' : '#222',
        boxShadow: is16 ? 'inset 0 1px 0 #fff' : 'none',
      }}
    >
      <span className="relative shrink-0">
        <Avatar contact={c} size={34} era={era} />
        <span
          className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full"
          style={{ background: missed ? '#ff3b30' : is30 ? '#3d8bfd' : '#0a84ff', color: '#fff', border: '1.5px solid #fff' }}
        >
          {missed ? <PhoneMissed size={9} /> : <Mic size={9} />}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold">
          {missed ? L(lang, 'Missed call', '부재중 전화') : L(lang, 'Voicemail', '음성사서함')} · {c.name}
        </span>
        <span className="block truncate text-[11.5px] opacity-70">{L(lang, call.noteEn || call.note, call.note)}</span>
      </span>
      {!missed && <span className="shrink-0 text-[9px] tabular-nums opacity-70">{fmtDuration(call.duration)}</span>}
      <span className="ml-1 grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ background: missed ? '#ff3b30' : is30 ? 'rgba(90,169,255,0.15)' : '#0a84ff', color: missed ? '#fff' : '#fff' }}>
        <Phone size={11} />
      </span>
    </button>
  )
}

function MessageBubble({ era, msg, lang, hearted, onHeart, onTrigger, keyId }) {
  const is16 = era === '2016'
  const is30 = era === '2030'
  const mine = msg.from === 'me'
  const text = lang !== 'ko' && msg.en ? msg.en : msg.ko
  const lastTap = useRef(0)

  const handleTap = () => {
    const now = Date.now()
    if (now - lastTap.current < 320) onHeart(keyId)
    lastTap.current = now
    if (msg.callTrigger) onTrigger(msg.callTrigger)
  }

  const bubbleStyle = is16
    ? mine
      ? { background: 'linear-gradient(180deg,#1fb7a6,#128d80)', border: '1px solid #0b6f66', color: '#fff', borderRadius: 3 }
      : { background: 'linear-gradient(180deg,#4b5158,#3a3f45)', border: '1px solid #26292d', color: '#fff', borderRadius: 3 }
    : is30
      ? mine
        ? { background: 'linear-gradient(180deg,#0d4653,#0a2f3a)', border: '1px solid rgba(90,169,255,0.35)', color: '#eafcff', borderRadius: 14 }
        : { background: '#101d2d', border: '1px solid rgba(90,169,255,0.14)', color: '#cfeeff', borderRadius: 14 }
      : mine
        ? { background: '#0a84ff', color: '#fff', borderRadius: 18 }
        : { background: '#e9e9eb', color: '#111', borderRadius: 18 }

  return (
    <div className={`relative flex ${mine ? 'justify-end' : 'justify-start'} px-3`} style={{ marginTop: 5 }}>
      <div className="relative" style={{ maxWidth: '82%' }}>
        <button
          type="button"
          onClick={handleTap}
          className={`tap block text-left ${msg.callTrigger ? 'cursor-pointer' : ''}`}
          style={{
            ...bubbleStyle,
            padding: msg.image ? 3 : is16 ? '6px 9px' : '7px 11px',
            fontSize: is16 ? 14.5 : 15.5,
            lineHeight: 1.45,
            fontWeight: msg.bold ? 800 : 400,
            fontFamily: is30 ? T['2030'].font : undefined,
            textDecoration: msg.callTrigger ? 'underline dotted rgba(255,255,255,0.55)' : 'none',
            textUnderlineOffset: 3,
            boxShadow: msg.bold ? '0 0 0 1.5px rgba(255,210,80,0.8), 0 0 14px rgba(255,210,80,0.25)' : undefined,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {msg.image && (
            <span className="mb-1 block overflow-hidden rounded" style={{ width: 170, height: 120 }}>
              <PhotoArt kind={msg.image} id={`${keyId}`} />
            </span>
          )}
          <span style={{ whiteSpace: 'pre-wrap' }}>{text}</span>
          {lang !== 'ko' && !msg.en && <span className="ml-0.5 align-top text-[8px] opacity-50" title="원문 미수록">*</span>}
          <span className="ml-1.5 align-bottom text-[10px] tabular-nums opacity-55" style={{ whiteSpace: 'nowrap' }}>{msg.t}</span>
        </button>
        {hearted && (
          <span
            className="anim-pop absolute -right-1.5 -top-2 z-10 grid place-items-center rounded-full"
            style={{ background: '#fff', width: 18, height: 18, boxShadow: '0 2px 6px rgba(0,0,0,0.3)', fontSize: 10 }}
          >
            ❤️
          </span>
        )}
        {msg.bold && msg.hint && (
          <div className="mt-1 text-center text-[8px] tracking-wide" style={{ color: is30 ? '#ffb0c8' : '#9a6b00' }}>
            ✦ {msg.hint}
          </div>
        )}
      </div>
    </div>
  )
}

function BlipDivider({ lang = 'en' }) {
  return (
    <div className="my-5 px-4">
      <div className="flex items-center gap-2">
        <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg,transparent,#9aa3ad)' }} />
        <span className="text-[8px] tracking-[0.24em] text-[#8b939d]">THE BLIP</span>
        <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg,#9aa3ad,transparent)' }} />
      </div>
      <div className="mt-2 overflow-hidden rounded-lg px-4 py-3 text-center" style={{ background: 'linear-gradient(180deg,#f3f1ea,#e5e1d6)', border: '1px solid #d3cec0' }}>
        <div className="text-[9px] tracking-[0.2em] text-[#8a7f68]">2018 — 2023</div>
        <div className="mt-0.5 text-[14px] font-semibold text-[#4a433a]">{L(lang, 'The Five-Year Gap', '5년의 공백')}</div>
        <div className="mt-1 text-[11px] leading-relaxed text-[#7c7466]">
          {L(lang, 'Thanos’s snap. Peter, Ned, MJ, May — and half the world turned to dust.', '타노스의 핑거 스냅. 피터, 네드, MJ, 메이 — 그리고 세상의 절반이 사라졌다.')}
        </div>
        <div className="mt-2 flex justify-center gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-full" style={{ background: `rgba(120,105,80,${0.2 + (i % 3) * 0.16})` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ChoiceCard({ era, onPick, picked, reset, lang = 'en' }) {
  const is16 = era === '2016'
  const options = [
    { text: 'Can’t make decathlon practice… Internship with Mr. Stark', reply: 'I’m sure it’s not normal for interns to be working around the clock' },
    { text: 'i told you. this internship is killing me', reply: 'fine' },
    { text: 'you guys will do fine without me', reply: 'fine' },
  ]
  return (
    <div className="mx-3 mb-3 mt-4 rounded-lg p-3" style={{ background: is16 ? 'linear-gradient(180deg,#f7f9fb,#e8edf2)' : '#fff', border: is16 ? '1px solid #b9c3ce' : '0.5px solid #dcdce2' }}>
      <div className="text-[10px] font-semibold tracking-[0.14em]" style={{ color: '#7c8794' }}>{L(lang, 'MJ’S QUESTION', 'MJ의 질문')}</div>
      <div className="mt-1 text-[13px] font-semibold" style={{ color: '#2a3440' }}>“You’ve been MIA a lot lately. What’s going on?”</div>
      <div className="mt-2 text-[10.5px]" style={{ color: '#8b939d' }}>{L(lang, 'Pick one of Peter’s replies from the document.', '문서 속 피터의 대사로 답장을 골라보세요.')}</div>
      <div className="mt-2 space-y-1.5">
        {options.map((o, i) => (
          <button
            key={i}
            type="button"
            disabled={!!picked}
            onClick={() => onPick(o)}
            className="tap block w-full rounded-md px-2.5 py-2 text-left text-[10.5px] transition-colors disabled:opacity-40"
            style={{ background: is16 ? 'linear-gradient(180deg,#fff,#dde4ea)' : '#f2f2f7', border: is16 ? '1px solid #aab5c1' : 'none', color: '#243244' }}
          >
            {o.text}
          </button>
        ))}
      </div>
      {picked && (
        <button type="button" onClick={reset} className="mt-2 text-[10.5px] underline" style={{ color: '#4a6a8a' }}>
          {L(lang, 'Choose again', '다시 선택')}
        </button>
      )}
    </div>
  )
}

function Keyboard2016() {
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
  return (
    <div className="relative z-20 shrink-0 select-none pt-1.5" style={{ background: 'linear-gradient(180deg,#3a3d42,#24262a)', borderTop: '1px solid #111318' }}>
      <div className="space-y-1 px-1 pb-1">
        {rows.map((r, i) => (
          <div key={r} className="flex justify-center gap-[3px]" style={{ paddingLeft: i * 8, paddingRight: i * 8 }}>
            {r.split('').map((k) => (
              <span key={k} className="grid place-items-center rounded-[3px] text-[10px] text-white" style={{ width: 26, height: 27, background: 'linear-gradient(180deg,#6b7078,#3f434a)', boxShadow: '0 1px 0 #111, inset 0 1px 0 rgba(255,255,255,0.25)' }}>
                {k}
              </span>
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-1">
          <span className="grid place-items-center rounded-[3px] text-[8px] text-white/80" style={{ width: 34, height: 27, background: 'linear-gradient(180deg,#5a5f66,#33373d)' }}>⇧</span>
          <span className="grid place-items-center rounded-[3px] text-[8px] text-white/70" style={{ width: 142, height: 27, background: 'linear-gradient(180deg,#6b7078,#3f434a)' }}>space</span>
          <span className="grid place-items-center rounded-[3px] text-[8px] text-white/80" style={{ width: 46, height: 27, background: 'linear-gradient(180deg,#5a5f66,#33373d)' }}>return</span>
        </div>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 text-[8px] text-white/40">
        <span>123</span><span>🌐</span><span>🎤</span>
      </div>
    </div>
  )
}

const groupTime = (g) => {
  const ts = g.items.filter((i) => i.t).map((i) => i.t)
  if (!ts.length) return ''
  const first = ts[0]
  const last = ts[ts.length - 1]
  return first === last ? first : `${first} – ${last}`
}

export default function MessagesApp({ era, onCall, onBack, onRead, unread = {}, onJump2024 }) {
  const theme = T[era]
  const is16 = era === '2016'
  const is30 = era === '2030'
  const [lang, setLang] = useState('en')
  const [activeId, setActiveId] = useState(null)
  const [hearts, setHearts] = useState({})
  const [dotVisible, setDotVisible] = useState(false)
  const [seq, setSeq] = useState(0)
  const [choice, setChoice] = useState(null)
  const [choiceReply, setChoiceReply] = useState(null)
  const [toast, setToast] = useState('')
  const [extraRev, setExtraRev] = useState(0)
  const scrollRef = useRef(null)
  const timers = useRef([])

  useEffect(() => {
    const bump = () => setExtraRev((n) => n + 1)
    window.addEventListener('pp:extra-message', bump)
    return () => window.removeEventListener('pp:extra-message', bump)
  }, [])

  const chatList = useMemo(() => {
    const list = CHATS.filter((c) => c.contact !== 'dewolff' && c.sections.some((s) => (era === '2024' ? s.era === '2016' || s.era === '2024' : s.era === era)))
    if (era === '2030') return []
    return list.sort((a, b) => (chatLastTs(b, era) > chatLastTs(a, era) ? 1 : -1))
  }, [era])

  const chat = activeId ? CHATS.find((c) => c.id === activeId) : null
  const contact = chat ? CONTACTS[chat.contact] : null

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }

  useEffect(() => () => clearTimers(), [])

  const openChat = (id) => {
    clearTimers()
    setActiveId(id)
    setSeq(0)
    setChoice(null)
    setChoiceReply(null)
    const wasUnread = !!unread[id]
    setDotVisible(wasUnread)
    if (wasUnread) {
      timers.current.push(setTimeout(() => onRead?.(id), 500))
      timers.current.push(setTimeout(() => setDotVisible(false), 500))
    }
    if (id === 'happy' && era === '2016') {
      timers.current.push(setTimeout(() => setSeq(1), 1000))
      timers.current.push(setTimeout(() => setSeq(2), 2400))
    }
  }

  const closeChat = () => {
    clearTimers()
    setActiveId(null)
    setSeq(0)
  }

  useEffect(() => {
    if (!scrollRef.current) return
    const el = scrollRef.current
    el.scrollTop = el.scrollHeight
  }, [activeId, seq, choiceReply])

  const toggleHeart = (key) => setHearts((h) => ({ ...h, [key]: !h[key] }))

  const showToast = (msg) => {
    setToast(msg)
    timers.current.push(setTimeout(() => setToast(''), 2200))
  }

  /* ------------------------------------------------------------ 2030 empty */
  if (era === '2030') {
    return (
      <div className="absolute inset-0 flex flex-col" style={{ background: theme.bg, color: theme.ink, fontFamily: theme.font }}>
        <StatusBar era={era} />
        <AppHeader era={era} title={L(lang, 'Messages', '메시지')} onBack={onBack} />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="mb-4 grid h-16 w-16 place-items-center rounded-full" style={{ border: '1px solid rgba(90,169,255,0.25)', background: 'rgba(90,169,255,0.04)' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#a8c8ff" strokeWidth="1.4" aria-hidden>
              <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4.2-1L3 20l1.2-4.6A8.4 8.4 0 0 1 3 11.5 8.4 8.4 0 0 1 11.5 3 8.4 8.4 0 0 1 21 11.5Z" opacity="0.6" />
              <path d="M9 11h6" opacity="0.4" />
            </svg>
          </div>
          <div className="text-[14px] tracking-[0.08em]" style={{ color: '#f2f4f8' }}>{L(lang, 'No messages', '메시지 없음')}</div>
          <div className="mt-2 text-[11.5px] leading-relaxed" style={{ color: '#8b93a1' }}>
            {L(lang, 'Nobody knows this number.', '이 번호를 아는 사람이 없습니다.')}
            <br />
            {L(lang, '1 unidentified spam message was blocked.', '발신자 표시 없는 스팸 1건이 차단되었습니다.')}
          </div>
          {onJump2024 && (
            <button type="button" onClick={onJump2024} className="tap mt-6 rounded-full px-4 py-2 text-[10px]" style={{ border: '1px solid rgba(90,169,255,0.3)', color: '#a8c8ff' }}>
              {L(lang, '← View messages on the 2024 phone', '← 2024년 기기 대화 보기')}
            </button>
          )}
          <div className="mt-8 text-[8px] tracking-[0.2em]" style={{ color: '#6b7382' }}>0 messages</div>
        </div>
      </div>
    )
  }

  /* -------------------------------------------------------------- thread */
  if (chat) {
    const sections = era === '2024' ? chat.sections : chat.sections.filter((s) => s.era === era)
    return (
      <div className="absolute inset-0 flex flex-col" style={{ background: is16 ? '#d8dde4' : theme.bg, color: theme.ink, fontFamily: theme.font }}>
        <StatusBar era={era} />
        <AppHeader
          era={era}
          title={contact.name}
          titleSize={17}
          sub={is16 ? 'Messages' : undefined}
          onBack={closeChat}
          right={
            <div className="flex items-center gap-2">
              <UnreadDot visible={dotVisible} />
              <LangToggle era={era} lang={lang} setLang={setLang} />
            </div>
          }
        />

        <div ref={scrollRef} className="relative flex-1 overflow-y-auto thin-scroll" style={{ background: is16 ? 'linear-gradient(180deg,#e3e7ec,#d5dae1)' : theme.bg }}>
          {is16 && (
            <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.55) 0px, rgba(255,255,255,0.55) 1px, transparent 1px, transparent 34px)' }} />
          )}
          <div className="relative pb-4">
            {sections.map((section, si) => (
              <React.Fragment key={`${section.era}-${si}`}>
                {era === '2024' && section.era === '2024' && si > 0 && <BlipDivider lang={lang} />}
                {era === '2024' && (
                  <div className="px-4 pt-3 text-center">
                    <span className="rounded-full px-2.5 py-1 text-[10.5px]" style={{ background: is16 ? 'linear-gradient(180deg,#f7f9fb,#dfe4ea)' : 'rgba(120,120,128,0.10)', color: is16 ? '#4f5b68' : '#777', border: is16 ? '1px solid #b9c3ce' : 'none' }}>
                      {L(lang, CHAT_EN[section.label] || section.label, section.label)}
                    </span>
                  </div>
                )}
                {section.groups.map((g) => (
                  <div key={g.date}>
                    <div className="relative z-10 flex flex-col items-center py-2">
                      <span className="rounded-full px-2.5 py-1 text-[11.5px]" style={{ background: is16 ? 'linear-gradient(180deg,#f7f9fb,#dfe4ea)' : 'rgba(120,120,128,0.10)', color: is16 ? '#4f5b68' : '#777', border: is16 ? '1px solid #b9c3ce' : 'none' }}>
                        {dateLabel(g.date, true, lang)} {g.note ? `· ${L(lang, CHAT_EN[g.note] || g.note, g.note)}` : ''} {groupTime(g) ? `· ${groupTime(g)}` : ''}
                      </span>
                    </div>
                    {g.summary && (
                      <div className="mx-6 mb-2 rounded px-2.5 py-2 text-[11.5px] leading-relaxed" style={{ background: is16 ? 'rgba(255,255,255,0.55)' : 'rgba(120,120,128,0.08)', color: is16 ? '#4f5b68' : '#777', border: is16 ? '1px solid rgba(0,0,0,0.08)' : 'none' }}>
                        <span className="mr-1 font-semibold">{L(lang, 'Summary', '요약')}</span>
                        {g.summary.join(' ')}
                      </div>
                    )}
                    {g.items.map((item, ii) => {
                      const key = `${g.date}-${ii}`
                      if (item.kind === 'vm') return <VoiceCard key={key} era={era} lang={lang} callId={item.call} onPlay={(id) => onCall(id, 'play')} />
                      if (item.kind === 'missed') return <VoiceCard key={key} era={era} lang={lang} callId={item.call} missed onPlay={(id) => onCall(id, 'missed')} />
                      if (item.kind === 'summary')
                        return (
                          <div key={key} className="mx-6 my-2 rounded px-2.5 py-2 text-[11.5px] leading-relaxed" style={{ background: is16 ? 'rgba(255,255,255,0.55)' : 'rgba(120,120,128,0.08)', color: '#5d6976' }}>
                            {item.text}
                          </div>
                        )
                      return (
                        <MessageBubble
                          key={key}
                          era={era}
                          msg={item}
                          lang={lang}
                          keyId={`${chat.id}:${g.date}:${ii}`}
                          hearted={!!hearts[`${chat.id}:${g.date}:${ii}`]}
                          onHeart={toggleHeart}
                          onTrigger={(id) => onCall(id, item.triggerMode || 'incoming')}
                        />
                      )
                    })}
                    {g.summaryAfter && (
                      <div className="mx-6 mt-2 rounded px-2.5 py-2 text-[11.5px] leading-relaxed" style={{ background: is16 ? 'rgba(255,255,255,0.55)' : 'rgba(120,120,128,0.08)', color: is16 ? '#4f5b68' : '#777' }}>
                        {g.summaryAfter.join(' ')}
                      </div>
                    )}
                  </div>
                ))}
              </React.Fragment>
            ))}

            {chat.id === 'mj' && era === '2016' && (
              <>
                <ChoiceCard
                  era={era}
                  lang={lang}
                  picked={choice}
                  onPick={(o) => {
                    setChoice(o)
                    setTimeout(() => setChoiceReply({ pick: o.text, reply: o.reply }), 650)
                  }}
                  reset={() => {
                    setChoice(null)
                    setChoiceReply(null)
                  }}
                />
                {choiceReply && (
                  <>
                    <div className="mt-1 flex justify-end px-3">
                      <div className="max-w-[82%] rounded-[3px] px-2.5 py-1.5 text-[11.5px] text-white" style={{ background: 'linear-gradient(180deg,#1fb7a6,#128d80)', border: '1px solid #0b6f66' }}>
                        {choiceReply.pick}
                      </div>
                    </div>
                    <div className="mt-1.5 flex justify-start px-3">
                      <div className="max-w-[82%] rounded-[3px] px-2.5 py-1.5 text-[11.5px] text-white" style={{ background: 'linear-gradient(180deg,#4b5158,#3a3f45)', border: '1px solid #26292d' }}>
                        {choiceReply.reply}
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {chat.id === 'happy' && era === '2016' && (
              <div className="mt-3 px-3">
                {seq >= 1 && (
                  <div className="anim-fade-up mb-2 flex items-center gap-2 rounded-md px-3 py-2" style={{ background: 'rgba(255,59,48,0.10)', border: '1px solid rgba(255,59,48,0.3)', color: '#7a1d18' }}>
                    <PhoneMissed size={14} />
                    <div className="flex-1 text-[12px]">
                      <div className="font-semibold">{L(lang, 'Missed call', '부재중 전화')} · Happy Hogan</div>
                      <div className="opacity-70">{L(lang, 'Today 16:32 · 5 rings', '오늘 16:32 · 벨 5회')}</div>
                    </div>
                    <button type="button" onClick={() => onCall('happy-noanswer', 'outgoing')} className="tap rounded px-2 py-1 text-[10.5px] font-semibold text-white" style={{ background: '#ff3b30' }}>
                      {L(lang, 'Call back', '다시 걸기')}
                    </button>
                  </div>
                )}
                {seq >= 2 && (
                  <div className="anim-fade-up rounded-md px-3 py-2" style={{ background: 'rgba(255,255,255,0.65)', border: '1px dashed #b0b8c2', color: '#3f4a56' }}>
                    <div className="text-[10px] tracking-[0.14em] text-[#7c8794]">{L(lang, 'AUTO REPLY · SYSTEM', '자동 응답 · 시스템')}</div>
                    <div className="mt-1 text-[12px] leading-relaxed">{L(lang, 'Can’t take your call right now. Please text me.', '지금은 통화할 수 없습니다. 문자로 연락 주세요.')}</div>
                    <div className="mt-1 text-[10px] text-[#9aa3ad]">{L(lang, 'Carrier auto-reply. (Happy Hogan’s number)', '통신사 자동 응답입니다. (Happy Hogan의 번호)')}</div>
                  </div>
                )}
                {seq === 0 && <div className="py-2 text-center text-[11px] text-[#8b939d]">{L(lang, 'Reading…', '읽는 중…')}</div>}
              </div>
            )}
            {extraMessagesFor(chat.id, era).map((m, xi) => (
              <React.Fragment key={`extra-${xi}`}>
                <div className="px-4 pt-3 text-center">
                  <span className="rounded-full px-2.5 py-1 text-[10.5px]" style={{ background: is16 ? 'linear-gradient(180deg,#f7f9fb,#dfe4ea)' : 'rgba(120,120,128,0.10)', color: is16 ? '#4f5b68' : '#777', border: is16 ? '1px solid #b9c3ce' : 'none' }}>
                    {dateLabel(new Date(m.at).toISOString().slice(0, 10), true, lang)}
                  </span>
                </div>
                <MessageBubble
                  era={era}
                  msg={m.item}
                  lang={lang}
                  keyId={`extra:${chat.id}:${xi}:${extraRev}`}
                  hearted={!!hearts[`extra:${chat.id}:${xi}`]}
                  onHeart={() => toggleHeart(`extra:${chat.id}:${xi}`)}
                  onTrigger={(id) => onCall(id, m.item.triggerMode || 'incoming')}
                />
              </React.Fragment>
            ))}
            <div className="h-4" />
          </div>
        </div>

        {is16 && <Keyboard2016 />}
        {toast && (
          <div className="pointer-events-none absolute bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/80 px-3 py-1.5 text-[9px] text-white">{toast}</div>
        )}
      </div>
    )
  }

  /* ---------------------------------------------------------------- list */
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: is16 ? '#e9edf1' : theme.bg, color: theme.ink, fontFamily: theme.font }}>
      <StatusBar era={era} />
      <AppHeader era={era} title={L(lang, 'Messages', '메시지')} sub={is16 ? 'Messages' : undefined} onBack={onBack} right={<LangToggle era={era} lang={lang} setLang={setLang} />} />

      <div className="px-3 pb-2 pt-2">
        <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5" style={{ background: is16 ? 'linear-gradient(180deg,#fff,#e3e8ee)' : 'rgba(120,120,128,0.12)', border: is16 ? '1px solid #b9c3ce' : 'none', color: is16 ? '#7d8894' : '#8a8a8f' }}>
          <Search size={13} />
          <span className="text-[13px]">{L(lang, 'Search', '검색')}</span>
          <span className="ml-auto text-[11px] opacity-60">{L(lang, `${chatList.length} chats`, `${chatList.length}개 대화`)}</span>
        </div>
      </div>

      <div className="relative flex-1 overflow-y-auto thin-scroll">
        {is16 && <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.7) 0px, rgba(255,255,255,0.7) 1px, transparent 1px, transparent 52px)' }} />}
        <div className="relative">
          {chatList.map((c) => {
            const ct = CONTACTS[c.contact]
            const preview = chatPreview(c, era, lang)
            const lastTs = chatLastTs(c, era)
            const isUnread = !!unread[c.id]
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => openChat(c.id)}
                className="tap flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors"
                style={{
                  borderBottom: is16 ? '1px solid #b9c3ce' : '0.5px solid #d8d8dd',
                  background: is16 ? 'linear-gradient(180deg, rgba(255,255,255,0.86), rgba(233,237,242,0.9))' : '#fff',
                }}
              >
                {is16 && <span className="absolute left-0 top-0 h-full w-1" style={{ background: 'rgba(255,255,255,0.55)' }} />}
                <Avatar contact={ct} size={38} era={era} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[16.5px] font-semibold">{ct.name}</span>
                    <span className="truncate text-[11.5px] opacity-50">{ct.full}</span>
                    {isUnread && <span className="ml-auto h-2 w-2 shrink-0 rounded-full" style={{ background: '#2f8cff' }} />}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1">
                    {c.id === 'ned' && <span className="text-[8px]">🕷</span>}
                    <span className="truncate text-[14.5px] opacity-65">{preview}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[12px] opacity-45">{lastTs ? lastTs.slice(5, 10) : ''}</div>
                  <div className="text-[10.5px] opacity-35">{lastTs ? lastTs.slice(11) : ''}</div>
                </div>
                {is16 ? (
                  <span className="ml-0.5 grid h-5 w-4 place-items-center rounded-sm" style={{ background: 'linear-gradient(90deg,#e6ebf0,#b9c3ce)', border: '1px solid #9aa6b3' }}>
                    <span style={{ width: 0, height: 0, borderTop: '3px solid transparent', borderBottom: '3px solid transparent', borderLeft: '3px solid #5a6a7a' }} />
                  </span>
                ) : (
                  <ChevronRight />
                )}
              </button>
            )
          })}
          <div className="px-4 py-4 text-center text-[8px] tracking-[0.12em]" style={{ color: is16 ? '#9aa3ad' : '#a0a0a6' }}>
            {is16 ? 'MAY’S OLD PHONE · ARCHIVE 2016' : 'MASTER ARCHIVE · 5 CHATS · 283 MESSAGES'}
          </div>
          {is16 && (
            <div className="mx-4 mb-4 rounded-lg p-3 text-[9px] leading-relaxed" style={{ background: 'rgba(255,255,255,0.6)', border: '1px solid #c3ccd6', color: '#5d6976' }}>
              <div className="mb-1 font-semibold">A ⇄ 가</div>
              {L(lang, 'Use the toggle above to switch between the English original and the Korean translation. Double-tap a bubble to leave a ❤️.', '상단 토글로 영어 원문과 한국어 번역을 바꿀 수 있어요. 말풍선을 두 번 탭하면 ❤️ 반응이 남습니다.')}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ChevronRight() {
  return (
    <span className="ml-1 shrink-0" style={{ color: '#b0b0b6' }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
        <path d="M9 6l6 6-6 6" />
      </svg>
    </span>
  )
}
