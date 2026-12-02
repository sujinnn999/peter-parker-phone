import React, { useEffect, useRef, useState } from 'react'
import { ThumbsUp, ThumbsDown, MessageSquare, Send } from 'lucide-react'
import { useLang, L } from './Lang'

/* ---------------------------------------------------------------- helpers */
const parseLikes = (v) => {
  if (typeof v === 'number') return v
  const s = String(v || '0').toUpperCase().replace(/,/g, '')
  const mult = s.endsWith('K') ? 1000 : s.endsWith('M') ? 1000000 : 1
  const n = parseFloat(s)
  return Number.isFinite(n) ? Math.round(n * mult) : 0
}
const fmtLikes = (n) => (n >= 1000000 ? `${(n / 1e6).toFixed(1)}M` : n.toLocaleString('en-US'))

let seq = 0
const nextId = () => {
  seq += 1
  return `own-${seq}`
}

/* -------------------------------------------------- the crowd behind a new post
   A fresh comment does not sit alone for long: a few strangers drift in to
   leave hearts, then one of them answers it out loud. */
const CROWD = [
  { user: '@queens_local', hue: '#3b5b8c' },
  { user: '@ny_commuter99', hue: '#2f7a6a' },
  { user: '@spidey_stan', hue: '#8c3a3a' },
  { user: '@midtown_anon', hue: '#4b3f7a' },
  { user: '@foresthills_finn', hue: '#7a5a2a' },
  { user: '@bugle_reader', hue: '#6a2a2a' },
  { user: '@7train_ghost', hue: '#5a3a6a' },
  { user: '@peterp_is_my_guy', hue: '#2f5a3a' },
]
const CROWD_LINES = [
  { en: 'W take lol', ko: '개추 ㅋㅋㅋ' },
  { en: 'literally what I was thinking', ko: 'ㄹㅇ 내가 하려던 말 ㅋㅋ' },
  { en: 'facts tbh', ko: '이건 진짜 맞말이지' },
  { en: 'bro cooked', ko: '폼 미쳤다 ㅋㅋ' },
  { en: 'real', ko: 'ㅇㅈㅋㅋㅋ' },
]
const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)]
const between = (a, b) => a + Math.random() * (b - a)

/**
 * Reusable comment area for YouTube videos and Safari articles.
 * - per-comment (and per-reply) 한국어로 번역 / Translate to English
 * - like toggle with a real +1
 * - threaded replies with fold / unfold
 * - comment box and reply box that append to the visible thread
 */
export default function CommentThread({ era, comments = [], heading, source = 'YouTube', count }) {
  const { lang } = useLang()
  const dark = era === '2030'
  const is16 = era === '2016'

  const [state, setState] = useState({}) // key -> { shown, liked, open }
  const [replyLiked, setReplyLiked] = useState({})
  const [replyTo, setReplyTo] = useState(null) // key with the open reply field
  const [replyDraft, setReplyDraft] = useState('')
  const [mine, setMine] = useState([]) // [{ id, text, replies: [{id,text}] }]
  const [ownReplies, setOwnReplies] = useState({}) // key -> [{ id, text }]
  const [inbox, setInbox] = useState('') // pending text for new top-level comment
  const [ownLikes, setOwnLikes] = useState({}) // my comment/reply id -> hearts
  const [crowd, setCrowd] = useState({}) // my comment/reply id -> auto replies
  const timers = useRef([])

  /* drop every pending heart / reply when the thread goes away */
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    },
    []
  )

  /* after I post: a few hearts trickle in, then somebody answers */
  const callTheCrowd = (id) => {
    const bumps = 1 + Math.floor(Math.random() * 3) // 1–3 separate heart taps
    for (let i = 0; i < bumps; i += 1) {
      timers.current.push(
        setTimeout(() => {
          setOwnLikes((l) => ({ ...l, [id]: (l[id] || 0) + 1 + Math.floor(Math.random() * 5) }))
        }, between(1500, 3500))
      )
    }
    timers.current.push(
      setTimeout(() => {
        const who = pickOne(CROWD)
        const line = pickOne(CROWD_LINES)
        setCrowd((r) => ({ ...r, [id]: [...(r[id] || []), { id: nextId(), user: who.user, hue: who.hue, en: line.en, ko: line.ko }] }))
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('pp:comment-push', { detail: { source, user: who.user, en: line.en, ko: line.ko } }))
        }
      }, between(2500, 4000))
    )
  }

  const c = dark
    ? { body: '#f2f4f8', sub: '#8b93a1', faint: '#7d8697', line: 'rgba(90,169,255,0.16)', field: '#0a1422', chip: 'rgba(90,169,255,0.07)', btn: '#a8c8ff' }
    : { body: '#1f1f22', sub: 'rgba(60,60,67,0.55)', faint: 'rgba(60,60,67,0.4)', line: is16 ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.07)', field: is16 ? '#fff' : '#f2f2f5', chip: is16 ? '#f0f2f4' : '#f5f5f7', btn: '#0a84ff' }

  /* 읽기 편한 크기로 한 단계 이상 키웠다: 본문 13.5, 대댓글 12.75, 작성자 12, 버튼 11.5 */
  const size = { body: 13.5, reply: 12.75, meta: 12, btn: 11.5, act: 11.5 }
  const LH = 1.5

  const get = (key) => state[key] || {}
  /* some threads carry only a handful of visible comments but a very large
     real count (a breaking-news article with tens of thousands of replies) */
  const totalCount = (typeof count === 'number' ? count : comments.length) + mine.length
  const totalCountLabel = totalCount >= 1000 ? totalCount.toLocaleString('en-US') : String(totalCount)
  const isKo = (key) => (get(key).shown === undefined ? lang === 'ko' : get(key).shown === 'ko')
  const toggleShown = (key) => {
    const cur = get(key)
    const now = cur.shown === undefined ? lang : cur.shown
    setState((s) => ({ ...s, [key]: { ...cur, shown: now === 'ko' ? 'en' : 'ko' } }))
  }
  const toggleLike = (key) => {
    const cur = get(key)
    setState((s) => ({ ...s, [key]: { ...cur, liked: !cur.liked } }))
  }
  const toggleOpen = (key) => {
    const cur = get(key)
    setState((s) => ({ ...s, [key]: { ...cur, open: !cur.open } }))
  }

  const submit = () => {
    const t = inbox.trim()
    if (!t) return
    const id = nextId()
    setMine((m) => [{ id, text: t, replies: [] }, ...m])
    setInbox('')
    callTheCrowd(id)
  }
  const submitReply = (key) => {
    const t = replyDraft.trim()
    if (!t) return
    const id = nextId()
    if (key.startsWith('own:')) {
      const oid = key.slice(4)
      setMine((m) => m.map((x) => (x.id === oid ? { ...x, replies: [...x.replies, { id, text: t }] } : x)))
    } else {
      setOwnReplies((r) => ({ ...r, [key]: [...(r[key] || []), { id, text: t }] }))
    }
    setReplyDraft('')
    setReplyTo(null)
    setState((s) => ({ ...s, [key]: { ...s[key], open: true } }))
    callTheCrowd(id)
  }

  const MineAvatar = ({ small }) => (
    <span
      className="grid shrink-0 place-items-center rounded-full font-bold text-white"
      style={{ width: small ? 16 : 24, height: small ? 16 : 24, fontSize: small ? 7 : 9, background: 'linear-gradient(135deg,#5b8def,#7b5cff)' }}
    >
      {L(lang, 'Y', '나')}
    </span>
  )

  const renderReply = (key, r, i) => {
    const rk = `${key}:r${i}`
    const ko = isKo(rk)
    return (
      <div key={rk} className="mt-1.5 flex gap-1.5">
        <span
          className="grid shrink-0 place-items-center rounded-full font-bold text-white"
          style={{ width: 16, height: 16, fontSize: 7, background: r.hue || '#6a6a72' }}
        >
          {r.user.replace('@', '').slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1">
            <span className="truncate font-medium opacity-70" style={{ fontSize: size.meta }}>{r.user}</span>
            <span className="shrink-0 opacity-45" style={{ fontSize: size.meta - 0.5 }}>· {lang === 'ko' ? r.agoKo : r.agoEn}</span>
          </div>
          <div className="mt-0.5" style={{ fontSize: size.reply, lineHeight: LH, color: c.body, wordBreak: 'break-word' }}>{ko ? r.ko : r.en}</div>
          <div className="mt-1 flex items-center gap-3" style={{ fontSize: size.act, color: c.sub }}>
            <button
              type="button"
              onClick={() => setReplyLiked((m) => ({ ...m, [rk]: !m[rk] }))}
              className="tap flex items-center gap-1"
              style={{ color: replyLiked[rk] ? c.btn : c.sub }}
              aria-pressed={!!replyLiked[rk]}
            >
              <ThumbsUp size={12} />{fmtLikes(parseLikes(r.likes) + (replyLiked[rk] ? 1 : 0))}
            </button>
            <button type="button" onClick={() => toggleShown(rk)} className="tap font-medium" style={{ color: c.btn, opacity: 0.85 }}>
              {ko ? L(lang, 'Translate to English', '영어로 번역') : L(lang, '한국어로 번역', '한국어로 번역')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* a stranger's reply under my comment — same translate / like controls */
  const renderAuto = (rk, r) => {
    const ko = isKo(rk)
    return (
      <div key={rk} className="anim-fade-up mt-1.5 flex gap-1.5">
        <span
          className="grid shrink-0 place-items-center rounded-full font-bold text-white"
          style={{ width: 16, height: 16, fontSize: 7, background: r.hue || '#6a6a72' }}
        >
          {r.user.replace('@', '').slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1">
            <span className="truncate font-medium opacity-70" style={{ fontSize: size.meta }}>{r.user}</span>
            <span className="shrink-0 opacity-45" style={{ fontSize: size.meta - 0.5 }}>· {L(lang, 'just now', '방금')}</span>
          </div>
          <div className="mt-0.5" style={{ fontSize: size.reply, lineHeight: LH, color: c.body, wordBreak: 'break-word' }}>{ko ? r.ko : r.en}</div>
          <div className="mt-1 flex items-center gap-3" style={{ fontSize: size.act, color: c.sub }}>
            <button
              type="button"
              onClick={() => setReplyLiked((m) => ({ ...m, [rk]: !m[rk] }))}
              className="tap flex items-center gap-1"
              style={{ color: replyLiked[rk] ? c.btn : c.sub }}
              aria-pressed={!!replyLiked[rk]}
              aria-label={L(lang, 'Like', '좋아요')}
            >
              <ThumbsUp size={12} />{fmtLikes(replyLiked[rk] ? 1 : 0)}
            </button>
            <button type="button" onClick={() => toggleShown(rk)} className="tap font-medium" style={{ color: c.btn, opacity: 0.85 }}>
              {ko ? L(lang, 'Translate to English', '영어로 번역') : L(lang, '한국어로 번역', '한국어로 번역')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* number of hearts on my own post, re-popped whenever it grows */
  const myLikes = (id) => {
    const n = ownLikes[id] || 0
    return (
      <span key={n} className={`inline-flex items-center gap-1 ${n ? 'anim-pop' : ''}`} style={{ color: n ? c.btn : c.sub }}>
        <ThumbsUp size={13} />{fmtLikes(n)}
      </span>
    )
  }

  const renderReplyBox = (key) => {
    if (replyTo !== key) return null
    return (
      <div className="mt-2 flex items-center gap-1.5">
        <input
          value={replyDraft}
          onChange={(e) => setReplyDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') submitReply(key) }}
          placeholder={L(lang, 'Reply…', '답글 달기…')}
          className="min-w-0 flex-1 rounded-full px-2.5 py-1 outline-none"
          style={{ fontSize: size.body - 0.5, background: c.field, color: c.body, border: `1px solid ${c.line}` }}
        />
        <button
          type="button"
          onClick={() => submitReply(key)}
          disabled={!replyDraft.trim()}
          className="tap grid h-6 w-6 shrink-0 place-items-center rounded-full"
          style={{ background: replyDraft.trim() ? c.btn : c.chip, color: replyDraft.trim() ? (dark ? '#00151b' : '#fff') : c.faint }}
          aria-label={L(lang, 'Send reply', '답글 등록')}
        >
          <Send size={13} />
        </button>
      </div>
    )
  }

  return (
    <div className="px-3 pb-3">
      <div className="flex items-center justify-between border-t pt-2" style={{ borderColor: c.line }}>
        <div className="font-semibold" style={{ fontSize: is16 ? 13 : 14, color: c.body }}>
          {heading || L(lang, 'Comments', '댓글')}
          <span className="ml-1 font-normal opacity-45">{totalCountLabel}</span>
        </div>
        <div className="flex items-center gap-2.5 opacity-45" style={{ color: c.body }}>
          <span className="leading-none" style={{ fontSize: 13 }}>≡</span>
          <span className="leading-none" style={{ fontSize: 12 }}>✕</span>
        </div>
      </div>

      {/* new comment box */}
      <div className="mt-2 flex items-center gap-2">
        <MineAvatar />
        <input
          value={inbox}
          onChange={(e) => setInbox(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
          placeholder={L(lang, 'Add a comment…', '댓글 추가…')}
          className="min-w-0 flex-1 rounded-full px-2.5 py-1.5 outline-none"
          style={{ fontSize: size.body - 0.5, background: c.field, color: c.body, border: `1px solid ${c.line}` }}
        />
        <button
          type="button"
          onClick={submit}
          disabled={!inbox.trim()}
          className="tap shrink-0 rounded-full px-2 py-1 font-semibold"
          style={{ fontSize: size.btn, background: inbox.trim() ? c.btn : c.chip, color: inbox.trim() ? (dark ? '#00151b' : '#fff') : c.faint }}
        >
          {L(lang, 'Comment', '등록')}
        </button>
      </div>

      {/* my comments first */}
      {mine.map((m) => {
        const key = `own:${m.id}`
        return (
          <div key={key} className="mt-3 flex gap-2">
            <MineAvatar />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="font-medium" style={{ fontSize: size.meta, color: c.body }}>{L(lang, 'You', '나')}</span>
                <span className="opacity-45" style={{ fontSize: size.meta - 0.5, color: c.sub }}>· {L(lang, 'just now', '방금')}</span>
              </div>
              <div className="mt-1" style={{ fontSize: size.body, lineHeight: LH, color: c.body, wordBreak: 'break-word' }}>{m.text}</div>
              <div className="mt-1.5 flex items-center gap-3.5" style={{ fontSize: size.act, color: c.sub }}>
                {myLikes(m.id)}
                <button type="button" onClick={() => { setReplyTo(key); setReplyDraft('') }} className="tap flex items-center gap-1">
                  <MessageSquare size={13} />{L(lang, 'Reply', '답글')}
                </button>
              </div>
              {renderReplyBox(key)}
              {m.replies.map((r) => (
                <div key={r.id} className="ml-1">
                  <div className="mt-1.5 flex gap-1.5">
                    <MineAvatar small />
                    <div className="min-w-0 flex-1">
                      <div className="font-medium" style={{ fontSize: size.meta, color: c.body, opacity: 0.75 }}>{L(lang, 'You', '나')} <span className="opacity-50">· {L(lang, 'just now', '방금')}</span></div>
                      <div className="mt-0.5" style={{ fontSize: size.reply, lineHeight: LH, color: c.body, wordBreak: 'break-word' }}>{r.text}</div>
                      <div className="mt-1 flex items-center" style={{ fontSize: size.act, color: c.sub }}>{myLikes(r.id)}</div>
                    </div>
                  </div>
                  {(crowd[r.id] || []).map((a) => renderAuto(`${r.id}:${a.id}`, a))}
                </div>
              ))}
              {(crowd[m.id] || []).map((a) => renderAuto(`${m.id}:${a.id}`, a))}
            </div>
          </div>
        )
      })}

      {/* existing thread */}
      {comments.map((cm, i) => {
        const key = `${cm.user}-${i}`
        const st = get(key)
        const ko = isKo(key)
        const replies = cm.replies || []
        const extra = ownReplies[key] || []
        const crowdFor = extra.reduce((n, r) => n + (crowd[r.id] || []).length, 0)
        const open = !!st.open
        const likes = parseLikes(cm.likes) + (st.liked ? 1 : 0)
        return (
          <div key={key} className="mt-3 flex gap-2">
            <span
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full font-bold text-white"
              style={{ background: cm.hue || '#6a6a72', fontSize: 9 }}
            >
              {cm.user.replace('@', '').slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="truncate font-medium opacity-70" style={{ fontSize: size.meta, color: c.body }}>{cm.user}</span>
                <span className="shrink-0 opacity-45" style={{ fontSize: size.meta - 0.5, color: c.sub }}>· {lang === 'ko' ? cm.agoKo : cm.agoEn}</span>
              </div>
              <div className="mt-1" style={{ fontSize: size.body, lineHeight: LH, color: c.body, wordBreak: 'break-word' }}>{ko ? cm.ko : cm.en}</div>
              <button
                type="button"
                onClick={() => toggleShown(key)}
                className="tap mt-1 block font-medium"
                style={{ fontSize: size.btn, color: c.btn, opacity: 0.9 }}
              >
                {ko ? L(lang, 'Translate to English', '영어로 번역') : L(lang, '한국어로 번역', '한국어로 번역')}
              </button>
              <div className="mt-1.5 flex items-center gap-3.5" style={{ fontSize: size.act, color: c.sub }}>
                <button
                  type="button"
                  onClick={() => toggleLike(key)}
                  className="tap flex items-center gap-1"
                  style={{ color: st.liked ? c.btn : c.sub }}
                  aria-pressed={!!st.liked}
                  aria-label={L(lang, 'Like', '좋아요')}
                >
                  <ThumbsUp size={13} />{fmtLikes(likes)}
                </button>
                <ThumbsDown size={13} />
                <button
                  type="button"
                  onClick={() => { setReplyTo(replyTo === key ? null : key); setReplyDraft('') }}
                  className="tap flex items-center gap-1"
                  style={{ color: replyTo === key ? c.btn : c.sub }}
                >
                  <MessageSquare size={13} />{L(lang, 'Reply', '답글')}
                </button>
              </div>

              {renderReplyBox(key)}

              {(replies.length > 0 || extra.length > 0) && (
                <button
                  type="button"
                  onClick={() => toggleOpen(key)}
                  className="tap mt-1.5 flex items-center gap-1 font-semibold"
                  style={{ fontSize: size.btn, color: c.btn, opacity: 0.9 }}
                >
                  <span style={{ display: 'inline-block', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}>▸</span>
                  {open ? L(lang, 'Hide replies', '답글 숨기기') : L(lang, `View ${replies.length + extra.length + crowdFor} ${replies.length + extra.length + crowdFor === 1 ? 'reply' : 'replies'}`, `답글 ${replies.length + extra.length + crowdFor}개 보기`)}
                </button>
              )}
              {open && (
                <div className="mt-1 border-l pl-2.5" style={{ borderColor: c.line }}>
                  {replies.map((r, j) => renderReply(key, r, j))}
                  {extra.map((r) => (
                    <div key={r.id}>
                      <div className="mt-1.5 flex gap-1.5">
                        <MineAvatar small />
                        <div className="min-w-0 flex-1">
                          <div className="font-medium" style={{ fontSize: size.meta, color: c.body, opacity: 0.75 }}>{L(lang, 'You', '나')} <span className="opacity-50">· {L(lang, 'just now', '방금')}</span></div>
                          <div className="mt-0.5" style={{ fontSize: size.reply, lineHeight: LH, color: c.body }}>{r.text}</div>
                          <div className="mt-1 flex items-center" style={{ fontSize: size.act, color: c.sub }}>{myLikes(r.id)}</div>
                        </div>
                      </div>
                      {(crowd[r.id] || []).map((a) => renderAuto(`${r.id}:${a.id}`, a))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
