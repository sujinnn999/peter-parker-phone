import React, { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight,
  MessageSquare,
  PenLine,
  Send,
  Loader2,
  Check,
  Sparkles,
  RotateCw,
  ArrowLeft,
} from 'lucide-react'
import { AppHeader, StatusBar } from './Chrome'
import { LangToggle, useLang, L } from './Lang'
import { T } from './theme'
import { addComment, addPost, cachedCommunity, fetchCommunity, friendlyError } from '../lib/supabase'
import { isOwn, loadNickname, rememberOwn, saveNickname } from '../lib/visitor'
import { LIMIT, trimText, used, validate } from '../lib/validate'
import { timeAgo } from '../lib/time'
import Translatable from './Translate'

const ERA_META = {
  2016: { color: '#8a1c2b', soft: 'rgba(138,28,43,0.09)', ko: '2016 · 10학년', en: '2016 · Sophomore' },
  2024: { color: '#0a6bd6', soft: 'rgba(10,107,214,0.09)', ko: '2024 · 블립 이후', en: '2024 · After the Blip' },
  2030: { color: '#3d8bfd', soft: 'rgba(61,139,253,0.14)', ko: '2030 · 스파이디', en: '2030 · Spider-Man' },
}
const POST_ERAS = ['2016', '2024', '2030']
/* a row written before the era column was used belongs to 2016, like addPost’s default */
const postEra = (p) => (POST_ERAS.includes(p && p.era) ? p.era : '2016')

/* the board is split by timeline: every phone reads and writes only its own era */
const ERA_GUIDE = {
  2016: {
    introKo:
      '이 2016년 폰을 구경한 사람들이 피터의 세계 속에서 직접 쓴 글과 댓글이에요. 스파이더맨을 봤든, 스타크 인턴십에 붙었든, 그냥 퀸즈에 살든 — 10학년 사람처럼 남겨 보세요. 여기 쓴 글은 2016 타임라인에만 남습니다.',
    introEn:
      'Everything here was written by people who peeked at this phone in 2016, posted as if they live in Peter’s world. Saw Spider-Man? Got the Stark Internship? Just live in Queens? Write as a sophomore — your post stays on the 2016 timeline only.',
    exKo: '예) “방금 퀸즈에서 스파이더맨 지나가는 거 봤는데 진짜 맞냐?” / “스타크 인턴십 합격한 사람 후기 좀”',
    exEn: 'e.g. “Just saw Spider-Man swinging past Queens — anyone else?” / “Anyone hear back from the Stark Internship?”',
    emptyKo: '10학년 가을의 퀸즈에서 온 첫 글의 주인공이 되어 보세요. 스타크 인턴십에 붙었다거나, 방금 스파이더맨을 봤다거나 — 뭐든 좋아요.',
    emptyEn: 'Be the first voice from sophomore year in Queens. Landed the Stark Internship? Saw Spider-Man? Anything goes.',
    writeKo: '이 글은 지금 열려 있는 2016 타임라인에 올라가고, 2016 폰에서만 보여요.',
    writeEn: 'This post goes to the 2016 timeline and shows up only on the 2016 phone.',
  },
  2024: {
    introKo:
      '이 2024년 폰을 구경한 사람들이 피터의 세계 속에서 직접 쓴 글과 댓글이에요. 5년 만에 돌아온 사람, 이름이 뉴스에 뜬 사람 — 블립 이후 뉴욕 사람처럼 남겨 보세요. 여기 쓴 글은 2024 타임라인에만 남습니다.',
    introEn:
      'Everything here was written by people who peeked at this phone in 2024, posted as if they live in Peter’s world. Just back from five years away? Saw a neighbor’s name on the news? Write as someone in post-Blip New York — your post stays on the 2024 timeline only.',
    exKo: '예) “블립 때 5년 순간이동한 기분인 사람 나뿐인가” / “10월에 돌아온 애들이랑 반이 반반임”',
    exEn: 'e.g. “Anyone else still feel like they skipped five years?” / “Half my class came back in October and I know nobody.”',
    emptyKo: '블립에서 돌아온 2024년 여름의 첫 글을 남겨 보세요. 5년 동안 어디 있었는지, 돌아와 보니 뭐가 달라졌는지 — 뭐든 좋아요.',
    emptyEn: 'Be the first voice from the summer everyone came back. Where were you for five years? Anything goes.',
    writeKo: '이 글은 지금 열려 있는 2024 타임라인에 올라가고, 2024 폰에서만 보여요.',
    writeEn: 'This post goes to the 2024 timeline and shows up only on the 2024 phone.',
  },
  2030: {
    introKo:
      '이 2030년 폰을 구경한 사람들이 피터의 세계 속에서 직접 쓴 글과 댓글이에요. 새벽의 트래커 알림도, 데일리 뷰글 기사도 — 스파이디가 있는 뉴욕 사람처럼 남겨 보세요. 여기 쓴 글은 2030 타임라인에만 남습니다.',
    introEn:
      'Everything here was written by people who peeked at this phone in 2030, posted as if they live in Peter’s world. Tracker alerts at 3 a.m., the Bugle’s latest — write as someone in Spider-Man’s New York. Your post stays on the 2030 timeline only.',
    exKo: '예) “스파이디 트래커 새벽 3시에 울려서 잠 깼음” / “데일리 뷰글 또 스파이디 기사 냈는데 댓글창 난리남”',
    exEn: 'e.g. “Spidey tracker went off at 3 a.m. and woke my whole floor” / “The Bugle’s new Spidey piece — the comments are a war zone.”',
    emptyKo: '스파이디가 뉴욕을 뛰어다니는 2030년 여름의 첫 글을 남겨 보세요. 트래커 알림이 울렸다거나, 뷰글 기사가 터졌다거나 — 뭐든 좋아요.',
    emptyEn: 'Be the first voice from the summer Spider-Man owns the city. Tracker went off? Bugle story blew up? Anything goes.',
    writeKo: '이 글은 지금 열려 있는 2030 타임라인에 올라가고, 2030 폰에서만 보여요.',
    writeEn: 'This post goes to the 2030 timeline and shows up only on the 2030 phone.',
  },
}

const hueOf = (text) => {
  let h = 0
  for (const ch of String(text || '?')) h = (h * 31 + ch.codePointAt(0)) % 360
  return h
}

function Shell({ era, title, sub, onBack, bg, children }) {
  const theme = T[era]
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: bg, color: theme.ink, fontFamily: theme.font }}
    >
      <StatusBar era={era} />
      <AppHeader
        era={era}
        title={title}
        sub={sub}
        onBack={onBack}
        right={<LangToggle era={era} />}
      />
      {children}
    </div>
  )
}

function EraBadge({ value, dark }) {
  const meta = ERA_META[value] || ERA_META[2016]
  return (
    <span
      className="shrink-0 rounded px-1 py-[1px] text-[8.5px] font-bold tracking-wide"
      style={{
        background: dark ? 'rgba(255,255,255,0.08)' : meta.soft,
        color: dark ? '#a8c8ff' : meta.color,
      }}
    >
      {value || '—'}
    </span>
  )
}

function Avatar({ name, size = 18, dark }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-bold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        background: dark ? '#26303f' : `hsl(${hueOf(name)} 36% 42%)`,
      }}
      aria-hidden
    >
      {String(name || '?').slice(0, 1).toUpperCase()}
    </span>
  )
}

/**
 * 여러분의 커뮤니티 — the board right under the school's. Visitors write as if
 * they live in Peter's world, reply to each other, and everything stays for the
 * next person who opens the phone.
 */
export default function CommunityBoard({ era, onBack }) {
  const { lang } = useLang()
  const ko = lang === 'ko'
  const activeEra = POST_ERAS.includes(era) ? era : '2016'
  const guide = ERA_GUIDE[activeEra]
  const eraMeta = ERA_META[activeEra]
  const eraLabel = L(lang, eraMeta.en.split(' · ')[1], eraMeta.ko.split(' · ')[1])
  const is16 = era === '2016'
  const is30 = era === '2030'
  const theme = T[era]

  const accent = is30 ? '#7db8ff' : '#4b3fb5'
  const buttonBg = is30 ? '#2563eb' : is16 ? '#4b3fb5' : '#4b3fb5'
  const card = is30 ? '#0a1422' : '#fff'
  const edge = is30
    ? '1px solid rgba(90,169,255,0.16)'
    : is16
      ? '1px solid #d5dde5'
      : '0.5px solid #e5e5ea'
  const ink = is30 ? '#f2f4f8' : '#1a1a1a'
  const sub = is30 ? 'rgba(168,200,255,0.62)' : 'rgba(60,60,67,0.55)'
  const bodyInk = is30 ? '#bfe8f4' : '#333'
  const bg = is16 ? '#e9edf1' : is30 ? theme.bg : '#f2f2f7'
  const fieldBg = is30 ? '#070d16' : is16 ? '#fff' : '#f7f7fa'
  const fieldEdge = is30
    ? '1px solid rgba(90,169,255,0.22)'
    : is16
      ? '1px solid #c9c9c9'
      : '0.5px solid #d9d9e0'
  const bgGrad = is30
    ? 'linear-gradient(120deg,#173a63 0%,#0d2038 100%)'
    : 'linear-gradient(120deg,#4b3fb5 0%,#2a2070 100%)'

  const [posts, setPosts] = useState(null)
  const [comments, setComments] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stale, setStale] = useState(false)
  const [tick, setTick] = useState(0)

  const [view, setView] = useState('list') // list | write | post
  const [openId, setOpenId] = useState(null)
  const [flash, setFlash] = useState('')

  const [form, setForm] = useState({ author: '', title: '', body: '', era: activeEra })
  const [formErr, setFormErr] = useState({})
  const [posting, setPosting] = useState(false)
  const [postErr, setPostErr] = useState('')

  const [cForm, setCForm] = useState({ author: '', body: '' })
  const [cErr, setCErr] = useState({})
  const [cSending, setCSending] = useState(false)
  const [cPostErr, setCPostErr] = useState('')

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    fetchCommunity()
      .then((data) => {
        if (!alive) return
        setPosts(data.posts)
        setComments(data.comments)
        setStale(false)
      })
      .catch((err) => {
        if (!alive) return
        const cached = cachedCommunity()
        if (cached) {
          setPosts(cached.posts)
          setComments(cached.comments)
          setStale(true)
        }
        setError(err)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [tick])

  /* the write form always belongs to the phone’s own timeline */
  useEffect(() => {
    setForm((f) => (f.era === activeEra ? f : { ...f, era: activeEra }))
  }, [activeEra])

  /* the nickname used last time follows the visitor from note to comment */
  useEffect(() => {
    const saved = loadNickname()
    if (!saved) return
    setForm((f) => (f.author ? f : { ...f, author: saved }))
    setCForm((f) => (f.author ? f : { ...f, author: saved }))
  }, [view])

  useEffect(() => {
    if (!flash) return undefined
    const t = setTimeout(() => setFlash(''), 3600)
    return () => clearTimeout(t)
  }, [flash])

  const byPost = useMemo(() => {
    const map = new Map()
    ;(comments || []).forEach((c) => {
      if (!map.has(c.post_id)) map.set(c.post_id, [])
      map.get(c.post_id).push(c)
    })
    return map
  }, [comments])

  /* only this timeline’s posts are shown; comments stay attached by post id */
  const visiblePosts = useMemo(
    () => (posts || []).filter((p) => postEra(p) === activeEra),
    [posts, activeEra],
  )

  const post = useMemo(
    () => (visiblePosts && openId !== null ? visiblePosts.find((p) => p.id === openId) || null : null),
    [visiblePosts, openId],
  )

  const openPost = (id) => {
    setOpenId(id)
    setCErr({})
    setCPostErr('')
    setView('post')
  }

  const submitPost = async (e) => {
    e.preventDefault()
    if (posting) return
    const errs = {
      author: validate(form.author, 'author', lang),
      title: validate(form.title, 'title', lang),
      body: validate(form.body, 'body', lang),
    }
    setFormErr(errs)
    setPostErr('')
    if (errs.author || errs.title || errs.body) return
    setPosting(true)
    try {
      const row = await addPost({
        author: trimText(form.author),
        title: trimText(form.title),
        body: trimText(form.body),
        era: activeEra,
      })
      rememberOwn('post', row.id)
      saveNickname(trimText(form.author))
      setPosts((list) => [row, ...(list || []).filter((x) => x.id !== row.id)])
      setForm((f) => ({ ...f, title: '', body: '' }))
      setFlash('post')
      setView('list')
    } catch (err) {
      setPostErr(friendlyError(err, lang))
    } finally {
      setPosting(false)
    }
  }

  const submitComment = async (e) => {
    e.preventDefault()
    if (!post || cSending) return
    const errs = {
      author: validate(cForm.author, 'author', lang),
      body: validate(cForm.body, 'comment', lang),
    }
    setCErr(errs)
    setCPostErr('')
    if (errs.author || errs.body) return
    setCSending(true)
    try {
      const row = await addComment({
        postId: post.id,
        author: trimText(cForm.author),
        body: trimText(cForm.body),
      })
      rememberOwn('comment', row.id)
      saveNickname(trimText(cForm.author))
      setComments((list) => [...(list || []), row])
      setCForm((f) => ({ ...f, body: '' }))
      setFlash('comment')
    } catch (err) {
      setCPostErr(friendlyError(err, lang))
    } finally {
      setCSending(false)
    }
  }

  /* ------------------------------------------------------------ write view */
  if (view === 'write') {
    return (
      <Shell
        era={era}
        title={L(lang, 'Write', '글쓰기')}
        sub={is30 ? L(lang, 'in Peter’s world', '피터의 세계 속에서') : undefined}
        onBack={() => setView('list')}
        bg={bg}
      >
        <div className="thin-scroll flex-1 overflow-y-auto px-3 pb-5">
          <p className="mt-2 text-[11.5px] leading-[1.6]" style={{ color: sub }}>
            {ko ? guide.writeKo : guide.writeEn}
          </p>

          <form onSubmit={submitPost} noValidate className="mt-2 rounded-lg p-2.5" style={{ background: card, border: edge }}>
            <div className="text-[9px] tracking-[0.16em]" style={{ color: sub }}>
              {L(lang, 'TIMELINE', '타임라인')}
            </div>
            <div
              className="mt-1 flex items-center gap-1.5 rounded-md px-2 py-1.5"
              style={{
                background: is30 ? 'rgba(90,169,255,0.08)' : eraMeta.soft,
                border: `1px solid ${is30 ? 'rgba(90,169,255,0.32)' : eraMeta.color}`,
              }}
            >
              <span
                className="shrink-0 rounded px-1 py-[1px] text-[9px] font-bold"
                style={{
                  background: is30 ? 'rgba(255,255,255,0.08)' : '#fff',
                  color: is30 ? '#a8c8ff' : eraMeta.color,
                }}
              >
                {activeEra}
              </span>
              <span className="truncate text-[11px] font-semibold" style={{ color: ink }}>{eraLabel}</span>
              <span className="ml-auto shrink-0 text-[8.5px]" style={{ color: sub }}>
                {L(lang, 'this timeline', '이 타임라인')}
              </span>
            </div>

            <label className="mt-2.5 block">
              <span className="text-[9px] tracking-[0.16em]" style={{ color: sub }}>
                {L(lang, 'NICKNAME', '닉네임')}
              </span>
              <input
                value={form.author}
                onChange={(e) => {
                  setForm((f) => ({ ...f, author: e.target.value.slice(0, LIMIT.author) }))
                  if (formErr.author) setFormErr((x) => ({ ...x, author: '' }))
                }}
                maxLength={LIMIT.author}
                placeholder={ko ? '예) 퀸즈주민, @webhead' : 'e.g. queenslocal, @webhead'}
                aria-invalid={!!formErr.author}
                className="mt-1 w-full rounded-md px-2 py-1.5 text-[12px]"
                style={{ background: fieldBg, border: fieldEdge, color: ink }}
              />
              <span className="mt-0.5 flex justify-between text-[8.5px]">
                <span style={{ color: '#c0392b' }}>{formErr.author}</span>
                <span className="tabular-nums" style={{ color: sub }}>{used(form.author)}/{LIMIT.author}</span>
              </span>
            </label>

            <label className="mt-1.5 block">
              <span className="text-[9px] tracking-[0.16em]" style={{ color: sub }}>
                {L(lang, 'TITLE', '제목')}
              </span>
              <input
                value={form.title}
                onChange={(e) => {
                  setForm((f) => ({ ...f, title: e.target.value.slice(0, LIMIT.title) }))
                  if (formErr.title) setFormErr((x) => ({ ...x, title: '' }))
                }}
                maxLength={LIMIT.title}
                placeholder={ko ? '예) 방금 퀸즈에서 스파이더맨 봤는데' : 'e.g. Pretty sure I just saw Spider-Man'}
                aria-invalid={!!formErr.title}
                className="mt-1 w-full rounded-md px-2 py-1.5 text-[12px]"
                style={{ background: fieldBg, border: fieldEdge, color: ink }}
              />
              <span className="mt-0.5 flex justify-between text-[8.5px]">
                <span style={{ color: '#c0392b' }}>{formErr.title}</span>
                <span className="tabular-nums" style={{ color: sub }}>{used(form.title)}/{LIMIT.title}</span>
              </span>
            </label>

            <label className="mt-1.5 block">
              <span className="text-[9px] tracking-[0.16em]" style={{ color: sub }}>
                {L(lang, 'POST', '내용')}
              </span>
              <textarea
                value={form.body}
                onChange={(e) => {
                  setForm((f) => ({ ...f, body: e.target.value.slice(0, LIMIT.body) }))
                  if (formErr.body) setFormErr((x) => ({ ...x, body: '' }))
                }}
                maxLength={LIMIT.body}
                rows={7}
                placeholder={
                  ko
                    ? '세계관 속에서 하고 싶은 말을 적어 주세요. 댓글로 서로 답장할 수 있어요.'
                    : 'Say anything as someone living in this world. Other visitors can reply below.'
                }
                aria-invalid={!!formErr.body}
                className="thin-scroll mt-1 w-full resize-none rounded-md px-2 py-1.5 text-[12.5px] leading-[1.6]"
                style={{ background: fieldBg, border: fieldEdge, color: ink }}
              />
              <span className="mt-0.5 flex justify-between text-[8.5px]">
                <span style={{ color: '#c0392b' }}>{formErr.body}</span>
                <span className="tabular-nums" style={{ color: sub }}>{used(form.body)}/{LIMIT.body}</span>
              </span>
            </label>

            {postErr && (
              <p
                className="mt-1.5 rounded-md px-2 py-1.5 text-[10px] leading-snug"
                style={{
                  background: is30 ? 'rgba(255,90,110,0.12)' : '#fff0f0',
                  border: is30 ? '1px solid rgba(255,120,140,0.3)' : '1px solid #f3c9c9',
                  color: is30 ? '#ffb3bd' : '#a02b2b',
                }}
                role="alert"
              >
                {postErr}
              </p>
            )}

            <div className="mt-2 flex gap-1.5">
              <button
                type="button"
                onClick={() => setView('list')}
                className="tap flex-1 rounded-md py-2 text-[11.5px] font-semibold"
                style={{
                  background: 'transparent',
                  border: `1px solid ${is30 ? 'rgba(255,255,255,0.16)' : '#d5d5dc'}`,
                  color: sub,
                }}
              >
                {L(lang, 'Cancel', '취소')}
              </button>
              <button
                type="submit"
                disabled={posting}
                className="tap flex flex-[1.4] items-center justify-center gap-1.5 rounded-md py-2 text-[11.5px] font-semibold text-white disabled:opacity-60"
                style={{ background: buttonBg }}
              >
                {posting ? <Loader2 size={12} className="animate-spin" /> : <PenLine size={12} />}
                {posting ? L(lang, 'Posting…', '올리는 중…') : L(lang, 'Post', '등록')}
              </button>
            </div>
          </form>
        </div>
      </Shell>
    )
  }

  /* ------------------------------------------------------------- post view */
  if (view === 'post' && post) {
    const list = byPost.get(post.id) || []
    const mine = isOwn('post', post.id)
    return (
      <Shell
        era={era}
        title={L(lang, 'Your Community', '여러분의 커뮤니티')}
        sub={is30 ? L(lang, 'a visitor’s post', '방문자가 쓴 글') : undefined}
        onBack={() => setView('list')}
        bg={bg}
      >
        <div className="thin-scroll flex-1 overflow-y-auto px-3 pb-5">
          <div className="mt-2 rounded-lg p-2.5" style={{ background: card, border: edge }}>
            <div className="flex items-center gap-1.5">
              <EraBadge value={post.era} dark={is30} />
              <Avatar name={post.author} dark={is30} />
              <span className="truncate text-[11.5px] font-semibold" style={{ color: ink }}>{post.author}</span>
              {mine && (
                <span
                  className="shrink-0 rounded px-1 py-[1px] text-[8px] font-semibold"
                  style={{ background: is30 ? 'rgba(255,209,122,0.16)' : '#fff3d6', color: is30 ? '#ffe2a8' : '#8a5a00' }}
                >
                  {L(lang, 'mine', '내 글')}
                </span>
              )}
              <span className="ml-auto shrink-0 text-[9.5px]" style={{ color: sub }}>
                {timeAgo(post.created_at, lang)}
              </span>
            </div>

            <Translatable
              key={`${post.id}-title`}
              text={post.title}
              dark={is30}
              tint={accent}
              className="mt-1.5"
              render={(shown) => (
                <h2 className="text-[16px] font-bold leading-snug" style={{ color: ink }}>{shown}</h2>
              )}
            />
            <Translatable
              key={`${post.id}-body`}
              text={post.body}
              dark={is30}
              tint={accent}
              className="mt-1.5"
              render={(shown) => (
                <p className="whitespace-pre-wrap text-[12.5px] leading-[1.65]" style={{ color: bodyInk }}>{shown}</p>
              )}
            />

            <div className="mt-2 flex items-center gap-1 text-[10.5px]" style={{ color: sub }}>
              <MessageSquare size={11} />
              {ko ? `댓글 ${list.length}개` : `${list.length} ${list.length === 1 ? 'comment' : 'comments'}`}
            </div>
          </div>

          {flash === 'comment' && (
            <div
              className="anim-fade-up mt-1.5 flex items-center gap-1 rounded-md px-2 py-1.5 text-[10px]"
              style={{
                background: is30 ? 'rgba(60,200,140,0.12)' : '#eefaf1',
                border: is30 ? '1px solid rgba(80,220,160,0.28)' : '1px solid #cdebd8',
                color: is30 ? '#9ff0c6' : '#1f7a45',
              }}
            >
              <Check size={11} /> {L(lang, 'Your comment is up.', '댓글이 올라갔어요.')}
            </div>
          )}

          <div className="mt-2">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[10px] tracking-[0.14em]" style={{ color: sub }}>
                {L(lang, 'COMMENTS', '댓글')}
              </span>
            </div>

            {list.length === 0 ? (
              <div
                className="rounded-md px-2.5 py-3 text-center text-[10.5px] leading-relaxed"
                style={{
                  background: is30 ? 'rgba(90,169,255,0.04)' : 'rgba(255,255,255,0.6)',
                  border: is30 ? '1px dashed rgba(90,169,255,0.22)' : '1px dashed #d7d7de',
                  color: sub,
                }}
              >
                {ko ? '아직 댓글이 없어요. 첫 댓글을 남겨 보세요!' : 'No replies yet — be the first to answer.'}
              </div>
            ) : (
              <ul className="space-y-1.5">
                {list.map((c) => {
                  const cMine = isOwn('comment', c.id)
                  return (
                    <li key={c.id} className="rounded-md p-2" style={{ background: card, border: edge }}>
                      <div className="flex items-center gap-1.5">
                        <Avatar name={c.author} size={16} dark={is30} />
                        <span className="truncate text-[10.5px] font-semibold" style={{ color: ink }}>{c.author}</span>
                        {cMine && (
                          <span className="shrink-0 text-[7.5px] font-semibold" style={{ color: is30 ? '#ffe2a8' : '#8a5a00' }}>
                            {L(lang, 'mine', '내 댓글')}
                          </span>
                        )}
                        <span className="ml-auto shrink-0 text-[9px]" style={{ color: sub }}>
                          {timeAgo(c.created_at, lang)}
                        </span>
                      </div>
                      <Translatable
                        text={c.body}
                        dark={is30}
                        tint={accent}
                        className="mt-0.5"
                        render={(shown) => (
                          <p className="whitespace-pre-wrap text-[12px] leading-[1.55]" style={{ color: bodyInk }}>{shown}</p>
                        )}
                      />
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <form onSubmit={submitComment} noValidate className="mt-2 rounded-lg p-2.5" style={{ background: card, border: edge }}>
            <div className="text-[9px] tracking-[0.16em]" style={{ color: sub }}>
              {L(lang, 'ADD A COMMENT', '댓글 남기기')}
            </div>
            <input
              value={cForm.author}
              onChange={(e) => {
                setCForm((f) => ({ ...f, author: e.target.value.slice(0, LIMIT.author) }))
                if (cErr.author) setCErr((x) => ({ ...x, author: '' }))
              }}
              maxLength={LIMIT.author}
              placeholder={ko ? '닉네임' : 'Nickname'}
              aria-invalid={!!cErr.author}
              className="mt-1 w-full rounded-md px-2 py-1.5 text-[11.5px]"
              style={{ background: fieldBg, border: fieldEdge, color: ink }}
            />
            {cErr.author && <p className="mt-0.5 text-[8.5px]" style={{ color: '#c0392b' }}>{cErr.author}</p>}

            <textarea
              value={cForm.body}
              onChange={(e) => {
                setCForm((f) => ({ ...f, body: e.target.value.slice(0, LIMIT.comment) }))
                if (cErr.body) setCErr((x) => ({ ...x, body: '' }))
              }}
              maxLength={LIMIT.comment}
              rows={2}
              placeholder={ko ? '댓글로 답장해 주세요.' : 'Write a reply.'}
              aria-invalid={!!cErr.body}
              className="thin-scroll mt-1 w-full resize-none rounded-md px-2 py-1.5 text-[11.5px] leading-relaxed"
              style={{ background: fieldBg, border: fieldEdge, color: ink }}
            />
            <div className="mt-0.5 flex items-start justify-between gap-2">
              <span className="min-w-0 flex-1 text-[8.5px]" style={{ color: '#c0392b' }}>{cErr.body}</span>
              <span className="shrink-0 text-[8px] tabular-nums" style={{ color: sub }}>{used(cForm.body)}/{LIMIT.comment}</span>
            </div>

            {cPostErr && (
              <p
                className="mt-1 rounded-md px-2 py-1.5 text-[9.5px] leading-snug"
                style={{
                  background: is30 ? 'rgba(255,90,110,0.12)' : '#fff0f0',
                  border: is30 ? '1px solid rgba(255,120,140,0.3)' : '1px solid #f3c9c9',
                  color: is30 ? '#ffb3bd' : '#a02b2b',
                }}
                role="alert"
              >
                {cPostErr}
              </p>
            )}

            <button
              type="submit"
              disabled={cSending}
              className="tap mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-semibold text-white disabled:opacity-60"
              style={{ background: buttonBg }}
            >
              {cSending ? <Loader2 size={11} className="animate-spin" /> : <Send size={11} />}
              {cSending ? L(lang, 'Sending…', '등록 중…') : L(lang, 'Add comment', '댓글 등록')}
            </button>
          </form>

          <p className="mt-2 text-center text-[9px] leading-relaxed" style={{ color: sub, opacity: 0.7 }}>
            {ko
              ? '댓글도 이 글과 함께 남아서 다음 방문자가 봅니다.'
              : 'Replies stay with the post for everyone who visits next.'}
          </p>
        </div>
      </Shell>
    )
  }

  /* ------------------------------------------------------------- list view */
  const postCount = posts ? visiblePosts.length : null
  const commentCount = (p) => (byPost.get(p.id) || []).length

  return (
    <Shell
      era={era}
      title={L(lang, 'Your Community', '여러분의 커뮤니티')}
      sub={is30 ? L(lang, 'written by visitors', '방문자들이 직접 쓴 글') : undefined}
      onBack={onBack}
      bg={bg}
    >
      <div className="thin-scroll flex-1 overflow-y-auto px-3 pb-5">
        {/* intro: what this board is, and a taste of what to write */}
        <div
          className="mt-2 rounded-lg p-3 text-white"
          style={{ background: bgGrad, boxShadow: '0 6px 18px rgba(24,16,72,0.28)' }}
        >
          <div className="flex items-center justify-between text-[8.5px] tracking-[0.22em] opacity-70">
            <span>YOUR COMMUNITY</span>
            <span
              className="rounded px-1 py-[1px] text-[9px] font-bold tracking-normal"
              style={{ background: 'rgba(255,255,255,0.18)' }}
            >
              {activeEra}
            </span>
          </div>
          <div className="mt-0.5 text-[16px] font-bold leading-tight">
            🌐 {L(lang, 'Your Community', '여러분의 커뮤니티')}
          </div>
          <p className="mt-1.5 text-[11px] leading-[1.6] opacity-85">
            {ko ? guide.introKo : guide.introEn}
          </p>
        </div>

        {/* which timeline this board is reading and writing */}
        <div
          className="mt-1.5 flex items-center gap-1.5 rounded-md px-2.5 py-1.5"
          style={{
            background: is30 ? 'rgba(90,169,255,0.08)' : eraMeta.soft,
            border: is30 ? '1px solid rgba(90,169,255,0.30)' : `1px solid ${eraMeta.color}`,
          }}
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ background: is30 ? '#5aa9ff' : eraMeta.color }}
            aria-hidden
          />
          <span
            className="truncate text-[10px] font-bold tracking-wide"
            style={{ color: is30 ? '#a8c8ff' : eraMeta.color }}
          >
            {activeEra} · {eraLabel}
          </span>
          <span className="ml-auto shrink-0 text-[8.5px]" style={{ color: sub }}>
            {L(lang, 'this timeline only', '이 타임라인 글만')}
          </span>
        </div>

        <div
          className="mt-1.5 rounded-md px-2.5 py-2"
          style={{
            background: is30 ? 'rgba(90,169,255,0.06)' : 'rgba(75,63,181,0.06)',
            border: is30 ? '1px solid rgba(90,169,255,0.18)' : '1px solid rgba(75,63,181,0.14)',
          }}
        >
          <div className="flex items-center gap-1 text-[8.5px] font-semibold tracking-[0.14em]" style={{ color: accent }}>
            <Sparkles size={10} /> {L(lang, 'EXAMPLES', '이렇게 써 보세요')} · {activeEra}
          </div>
          <p className="mt-1 text-[10.5px] leading-[1.6]" style={{ color: is30 ? '#bfe8f4' : '#3c3c43' }}>
            {ko ? guide.exKo : guide.exEn}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[10.5px]" style={{ color: sub }}>
            {loading && postCount === null
              ? L(lang, 'Loading…', '불러오는 중…')
              : ko
                ? `${activeEra} 글 ${postCount ?? 0}개`
                : `${postCount ?? 0} ${postCount === 1 ? 'post' : 'posts'} in ${activeEra}`}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTick((n) => n + 1)}
              className="tap grid h-7 w-7 place-items-center rounded-full"
              style={{ background: is30 ? 'rgba(90,169,255,0.10)' : 'rgba(0,0,0,0.04)', color: sub }}
              aria-label={L(lang, 'Refresh', '새로고침')}
            >
              <RotateCw size={11} className={loading ? 'animate-spin' : undefined} />
            </button>
            <button
              type="button"
              onClick={() => setView('write')}
              className="tap flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white"
              style={{ background: buttonBg, boxShadow: '0 4px 12px rgba(40,30,120,0.22)' }}
            >
              <PenLine size={11} /> {L(lang, 'Write', '작성하기')}
            </button>
          </div>
        </div>

        {flash === 'post' && (
          <div
            className="anim-fade-up mt-1.5 flex items-center gap-1 rounded-md px-2 py-1.5 text-[10px]"
            style={{
              background: is30 ? 'rgba(60,200,140,0.12)' : '#eefaf1',
              border: is30 ? '1px solid rgba(80,220,160,0.28)' : '1px solid #cdebd8',
              color: is30 ? '#9ff0c6' : '#1f7a45',
            }}
          >
            <Check size={11} /> {L(lang, 'Your post is up. Replies can be left below it.', '글이 올라갔어요. 아래에서 댓글로 답장할 수 있어요.')}
          </div>
        )}

        {error && (
          <div
            className="mt-1.5 flex items-start gap-1.5 rounded-md px-2 py-1.5 text-[9.5px] leading-snug"
            style={{
              background: is30 ? 'rgba(255,180,80,0.08)' : '#fff8e6',
              border: is30 ? '1px solid rgba(255,196,110,0.3)' : '1px solid #f0dcae',
              color: is30 ? 'rgba(255,225,180,0.9)' : '#8a6414',
            }}
          >
            <span className="min-w-0 flex-1">
              {stale
                ? ko
                  ? '최신 글을 불러오지 못했어요. 이 기기에 저장된 글을 보여드려요.'
                  : 'Couldn’t reach the board. Showing the posts saved on this device.'
                : friendlyError(error, lang)}
            </span>
            <button
              type="button"
              onClick={() => setTick((n) => n + 1)}
              className="tap shrink-0 font-semibold underline"
            >
              {L(lang, 'Retry', '다시 시도')}
            </button>
          </div>
        )}

        {loading && postCount === null && (
          <div className="mt-2 space-y-1.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-md p-2.5"
                style={{ background: card, border: edge }}
              >
                <div className="h-2 w-24 rounded" style={{ background: is30 ? 'rgba(255,255,255,0.10)' : '#e8e8ee' }} />
                <div className="mt-2 h-2.5 w-3/4 rounded" style={{ background: is30 ? 'rgba(255,255,255,0.08)' : '#eeeeF3' }} />
                <div className="mt-1.5 h-2 w-full rounded" style={{ background: is30 ? 'rgba(255,255,255,0.06)' : '#f1f1f5' }} />
              </div>
            ))}
          </div>
        )}

        {!loading && posts && visiblePosts.length === 0 && (
          <div
            className="mt-2 rounded-lg px-3 py-6 text-center"
            style={{ background: card, border: is30 ? '1px dashed rgba(90,169,255,0.25)' : '1px dashed #d0d0d8' }}
          >
            <div className="text-[20px]">📝</div>
            <h3 className="mt-1 text-[13px] font-bold" style={{ color: ink }}>
              {ko ? `${activeEra} 타임라인엔 아직 글이 없어요` : `No ${activeEra} posts yet`}
            </h3>
            <p className="mt-1 text-[11px] leading-[1.6]" style={{ color: sub }}>
              {ko ? guide.emptyKo : guide.emptyEn}
            </p>
            <button
              type="button"
              onClick={() => setView('write')}
              className="tap mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white"
              style={{ background: buttonBg }}
            >
              <PenLine size={11} /> {L(lang, 'Write the first post', '첫 글 쓰기')}
            </button>
          </div>
        )}

        {visiblePosts.length > 0 && (
          <ul className="mt-2 space-y-1.5">
            {visiblePosts.map((p) => {
              const mine = isOwn('post', p.id)
              const n = commentCount(p)
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => openPost(p.id)}
                    className="tap block w-full rounded-md p-2.5 text-left"
                    style={{
                      background: card,
                      border: mine
                        ? is30
                          ? '1px solid rgba(255,209,122,0.32)'
                          : '1px solid #e8c98a'
                        : edge,
                    }}
                  >
                    <span className="flex items-center gap-1.5">
                      <EraBadge value={p.era} dark={is30} />
                      <Avatar name={p.author} size={16} dark={is30} />
                      <span className="truncate text-[10.5px] font-medium" style={{ color: ink }}>
                        {p.author}
                      </span>
                      {mine && (
                        <span
                          className="shrink-0 rounded px-1 py-[1px] text-[7.5px] font-semibold"
                          style={{ background: is30 ? 'rgba(255,209,122,0.16)' : '#fff3d6', color: is30 ? '#ffe2a8' : '#8a5a00' }}
                        >
                          {L(lang, 'mine', '내 글')}
                        </span>
                      )}
                      <span className="ml-auto shrink-0 text-[9px]" style={{ color: sub }}>
                        {timeAgo(p.created_at, lang)}
                      </span>
                    </span>
                    <span className="mt-1 block text-[13px] font-semibold leading-snug" style={{ color: ink }}>
                      {p.title}
                    </span>
                    <span
                      className="mt-0.5 line-clamp-2 block text-[11.5px] leading-[1.5]"
                      style={{ color: is30 ? 'rgba(191,232,244,0.65)' : 'rgba(60,60,67,0.5)' }}
                    >
                      {p.body}
                    </span>
                    <span className="mt-1.5 flex items-center gap-2.5 text-[10px]" style={{ color: sub }}>
                      <span className="flex items-center gap-1">
                        <MessageSquare size={10.5} /> {n}
                      </span>
                      <span className="ml-auto flex items-center gap-0.5">
                        {L(lang, 'Read & reply', '읽고 댓글 달기')}
                        <ChevronRight size={11} />
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        <p className="mt-3 flex items-start justify-center gap-1 text-center text-[9px] leading-relaxed" style={{ color: sub, opacity: 0.75 }}>
          <ArrowLeft size={9} className="mt-[2px] shrink-0" />
          {ko
            ? 'Safari로 돌아가면 학교 커뮤니티도 그대로 볼 수 있어요.'
            : 'Back in Safari you can still read the school’s own board.'}
        </p>
      </div>
    </Shell>
  )
}
