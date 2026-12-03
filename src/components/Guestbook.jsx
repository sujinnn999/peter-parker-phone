import React, { useEffect, useRef, useState } from 'react'
import { X, Send, RotateCw, Loader2, BookOpen, Check } from 'lucide-react'
import { LangToggle, useLang } from './Lang'
import { addGuestbook, cachedGuestbook, fetchGuestbook, friendlyError } from '../lib/supabase'
import { isOwn, loadNickname, rememberOwn, saveNickname } from '../lib/visitor'
import { LIMIT, trimText, used, validate } from '../lib/validate'
import { timeAgo } from '../lib/time'
import Translatable from './Translate'

const ERA_TAGS = [null, '2016', '2024', '2030']
const ERA_COLOR = { 2016: '#c0495a', 2024: '#4a8dff', 2030: '#4fc3f7' }

const hueOf = (text) => {
  let h = 0
  for (const ch of String(text || '?')) h = (h * 31 + ch.codePointAt(0)) % 360
  return h
}

/**
 * 방명록 — a drawer over the gallery. Visitors read every note left before them
 * and add their own; each note carries its own translate toggle because the
 * next visitor may not read the language it was written in.
 */
export default function Guestbook({ open, onClose, era: phoneEra }) {
  const { lang } = useLang()
  const ko = lang === 'ko'

  const [entries, setEntries] = useState(null)
  const [loadErr, setLoadErr] = useState(null) // the ApiError itself
  const [stale, setStale] = useState(false)
  const [loading, setLoading] = useState(false)
  const [reload, setReload] = useState(0)

  const [nick, setNick] = useState('')
  const [message, setMessage] = useState('')
  const [era, setEra] = useState(null)

  const [fieldErr, setFieldErr] = useState({ author: '', message: '' })
  const [submitErr, setSubmitErr] = useState('')
  const [sending, setSending] = useState(false)
  const [thanks, setThanks] = useState(false)

  const listRef = useRef(null)
  const nickRef = useRef(null)

  /* the drawer owns the screen while it is open */
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  /* opening the drawer: remember the nickname, start from a clean form */
  useEffect(() => {
    if (!open) return
    setThanks(false)
    setSubmitErr('')
    setFieldErr({ author: '', message: '' })
    const saved = loadNickname()
    setNick((n) => n || saved)
    const t = setTimeout(() => {
      if (!saved && nickRef.current) nickRef.current.focus()
    }, 260)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    let alive = true
    setLoading(true)
    setLoadErr(null)
    fetchGuestbook()
      .then((list) => {
        if (!alive) return
        setEntries(list)
        setStale(false)
      })
      .catch((err) => {
        if (!alive) return
        const cached = cachedGuestbook()
        if (cached) {
          setEntries(cached)
          setStale(true)
        }
        setLoadErr(err)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [open, reload])

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    const errs = {
      author: validate(nick, 'author', lang),
      message: validate(message, 'message', lang),
    }
    setFieldErr(errs)
    setSubmitErr('')
    setThanks(false)
    if (errs.author || errs.message) return
    setSending(true)
    const payload = { author: trimText(nick), message: trimText(message), era }
    try {
      const row = await addGuestbook(payload)
      setEntries((list) => [row, ...(list || []).filter((x) => x.id !== row.id)])
      rememberOwn('guestbook', row.id)
      saveNickname(payload.author)
      setMessage('')
      setEra(null)
      setThanks(true)
      if (listRef.current) listRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setSubmitErr(friendlyError(err, lang))
    } finally {
      setSending(false)
    }
  }

  if (!open) return null

  const count = entries ? entries.length : null

  return (
    <div
      className="fixed inset-0 z-[260] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gb-title"
    >
      <div
        className="absolute inset-0 bg-[#04070c]/[0.82] backdrop-blur-[6px]"
        onClick={onClose}
        aria-hidden
      />

      <div className="anim-fade-up relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[22px] border border-white/10 bg-[#0b1018] text-white shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:max-h-[86vh] sm:rounded-2xl">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,209,122,0.85), transparent)' }}
        />

        <header className="flex items-start justify-between gap-2 px-4 pb-2.5 pt-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[8.5px] tracking-[0.24em] text-white/35">
              <BookOpen size={10} />
              GUESTBOOK
            </div>
            <h2 id="gb-title" className="mt-1 flex items-baseline gap-1.5 text-[17px] font-semibold leading-none">
              📝 {ko ? '방명록' : 'Guestbook'}
              {count !== null && (
                <span className="rounded-full bg-white/10 px-1.5 py-[1px] text-[9px] font-medium tracking-normal text-white/55">
                  {count}
                </span>
              )}
            </h2>
            <p className="mt-1.5 text-[10px] leading-relaxed text-white/40">
              {ko
                ? '피터의 폰을 구경하고 가는 길에 한마디 남겨 주세요.'
                : 'Leaving Peter’s phone behind? Leave a note on your way out.'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <LangToggle era={phoneEra || '2016'} />
            <button
              type="button"
              onClick={onClose}
              className="tap grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80"
              aria-label={ko ? '닫기' : 'Close'}
            >
              <X size={15} />
            </button>
          </div>
        </header>

        <div ref={listRef} className="thin-scroll flex-1 overflow-y-auto px-4 pb-6 pt-1">
          {/* ------------------------------------------------------------ form */}
          <form
            onSubmit={submit}
            noValidate
            className="rounded-xl border border-white/10 bg-white/[0.045] p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] tracking-[0.18em] text-white/35">
                {ko ? '한마디 남기기' : 'LEAVE A NOTE'}
              </span>
              <span className="text-[8.5px] text-white/25">
                {ko ? '로그인 없이 바로' : 'no sign-up'}
              </span>
            </div>

            <label className="block">
              <span className="sr-only">{ko ? '닉네임' : 'Nickname'}</span>
              <input
                ref={nickRef}
                value={nick}
                onChange={(e) => {
                  setNick(e.target.value.slice(0, LIMIT.author))
                  if (fieldErr.author) setFieldErr((f) => ({ ...f, author: '' }))
                }}
                maxLength={LIMIT.author}
                placeholder={ko ? '닉네임 (최대 30자)' : 'Nickname (up to 30)'}
                aria-invalid={!!fieldErr.author}
                className="w-full rounded-lg border border-white/[0.12] bg-[#070b11] px-2.5 py-2 text-[12px] text-white placeholder:text-white/25 focus:border-white/30 focus:outline-none"
              />
            </label>
            {fieldErr.author && (
              <p className="mt-1 text-[9.5px] text-rose-300/90">{fieldErr.author}</p>
            )}

            <label className="mt-2 block">
              <span className="sr-only">{ko ? '남길 한마디' : 'Your note'}</span>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value.slice(0, LIMIT.message))
                  if (fieldErr.message) setFieldErr((f) => ({ ...f, message: '' }))
                }}
                maxLength={LIMIT.message}
                rows={3}
                placeholder={
                  ko
                    ? '피터의 폰을 구경한 소감은 어땠나요?'
                    : 'How was your look around Peter’s phone?'
                }
                aria-invalid={!!fieldErr.message}
                className="thin-scroll w-full resize-none rounded-lg border border-white/[0.12] bg-[#070b11] px-2.5 py-2 text-[12px] leading-relaxed text-white placeholder:text-white/25 focus:border-white/30 focus:outline-none"
              />
            </label>
            <div className="mt-0.5 flex items-start justify-between gap-2">
              <span className="min-w-0 flex-1 text-[9.5px] text-rose-300/90">{fieldErr.message}</span>
              <span className="shrink-0 text-[8.5px] tabular-nums text-white/25">
                {used(message)}/{LIMIT.message}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="mr-0.5 text-[9px] text-white/30">{ko ? '시대' : 'Era'}</span>
              {ERA_TAGS.map((tag) => {
                const on = era === tag
                return (
                  <button
                    key={tag || 'all'}
                    type="button"
                    onClick={() => setEra(tag)}
                    aria-pressed={on}
                    className="tap rounded-full px-2 py-[3px] text-[9.5px] font-medium transition-colors"
                    style={{
                      background: on ? 'rgba(255,255,255,0.14)' : 'transparent',
                      border: `1px solid ${on ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.14)'}`,
                      color: on ? '#fff' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {tag || (ko ? '전체' : 'All')}
                  </button>
                )
              })}
            </div>

            {submitErr && (
              <p className="mt-2 rounded-lg border border-rose-400/25 bg-rose-500/10 px-2 py-1.5 text-[9.5px] leading-snug text-rose-200/90">
                {submitErr}
              </p>
            )}
            {thanks && (
              <p className="mt-2 flex items-center gap-1 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2 py-1.5 text-[9.5px] leading-snug text-emerald-200/90">
                <Check size={11} /> {ko ? '남겨 주셔서 고마워요! 방명록에 올라갔어요.' : 'Thanks — your note is on the board!'}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="tap mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[11.5px] font-semibold text-[#10131a] transition-opacity disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#ffe2a8,#ffbf72)' }}
            >
              {sending ? <Loader2 size={12} className="animate-spin" /> : <Send size={12} />}
              {sending ? (ko ? '등록 중…' : 'Posting…') : ko ? '등록' : 'Post note'}
            </button>
          </form>

          {/* ------------------------------------------------------------ list */}
          <div className="mb-1.5 mt-4 flex items-center justify-between">
            <span className="text-[9px] tracking-[0.2em] text-white/35">
              {ko ? '최근 후기' : 'RECENT NOTES'}
            </span>
            <button
              type="button"
              onClick={() => setReload((n) => n + 1)}
              className="tap flex items-center gap-1 text-[9px] text-white/40 hover:text-white/70"
              aria-label={ko ? '새로고침' : 'Refresh'}
            >
              <RotateCw size={10} className={loading ? 'animate-spin' : undefined} />
              {ko ? '새로고침' : 'Refresh'}
            </button>
          </div>

          {loadErr && (
            <div
              className="mb-2 rounded-lg border px-2.5 py-2 text-[9.5px] leading-snug"
              style={{
                borderColor: 'rgba(255,196,110,0.3)',
                background: 'rgba(255,180,80,0.08)',
                color: 'rgba(255,225,180,0.9)',
              }}
            >
              {stale
                ? ko
                  ? '최신 후기를 불러오지 못했어요. 이 기기에 저장된 목록을 보여드려요.'
                  : 'Couldn’t reach the board. Showing the notes saved on this device.'
                : friendlyError(loadErr, lang)}
            </div>
          )}

          {loading && !entries && (
            <div className="space-y-1.5" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5">
                  <div className="h-2 w-24 rounded bg-white/10" />
                  <div className="mt-2 h-2 w-full rounded bg-white/[0.07]" />
                  <div className="mt-1.5 h-2 w-2/3 rounded bg-white/[0.06]" />
                </div>
              ))}
            </div>
          )}

          {!loading && entries && entries.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/[0.12] px-3 py-6 text-center">
              <div className="text-[18px]">📖</div>
              <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/45">
                {ko
                  ? '아직 아무도 한마디를 남기지 않았어요. 첫 번째 손님이 되어 주세요!'
                  : 'No notes yet — be the first visitor to sign.'}
              </p>
            </div>
          )}

          {entries && entries.length > 0 && (
            <ul className="space-y-1.5">
              {entries.map((entry) => {
                const mine = isOwn('guestbook', entry.id)
                return (
                  <li
                    key={entry.id}
                    className="rounded-xl border p-2.5"
                    style={{
                      borderColor: mine ? 'rgba(255,209,122,0.32)' : 'rgba(255,255,255,0.08)',
                      background: mine ? 'rgba(255,209,122,0.045)' : 'rgba(255,255,255,0.028)',
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[9px] font-bold text-white"
                        style={{ background: `hsl(${hueOf(entry.author)} 38% 40%)` }}
                        aria-hidden
                      >
                        {String(entry.author || '?').slice(0, 1).toUpperCase()}
                      </span>
                      <span className="truncate text-[11px] font-semibold text-white/85">{entry.author}</span>
                      {entry.era && (
                        <span
                          className="shrink-0 rounded px-1 py-[1px] text-[8px] font-bold tracking-wide"
                          style={{ background: 'rgba(255,255,255,0.08)', color: ERA_COLOR[entry.era] || '#c9d3e0' }}
                        >
                          {entry.era}
                        </span>
                      )}
                      {mine && (
                        <span className="shrink-0 rounded bg-[rgba(255,209,122,0.16)] px-1 py-[1px] text-[8px] font-semibold text-[#ffe2a8]">
                          {ko ? '내 글' : 'mine'}
                        </span>
                      )}
                      <span className="ml-auto shrink-0 text-[8.5px] text-white/30">
                        {timeAgo(entry.created_at, lang)}
                      </span>
                    </div>
                    <Translatable
                      text={entry.message}
                      dark
                      className="mt-1"
                      render={(shown) => (
                        <p className="whitespace-pre-wrap text-[11.5px] leading-relaxed text-white/80">{shown}</p>
                      )}
                    />
                  </li>
                )
              })}
            </ul>
          )}

          <p className="mt-4 text-center text-[8px] leading-relaxed text-white/20">
            {ko
              ? '남긴 글은 이 방명록을 찾는 모든 방문자에게 그대로 보입니다.'
              : 'Every note stays here for everyone who visits after you.'}
          </p>
        </div>
      </div>
    </div>
  )
}
