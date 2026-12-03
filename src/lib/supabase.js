/* Supabase REST — the guestbook (방명록) and the reader community (여러분의 커뮤니티).
   No SDK: a handful of fetch calls against /rest/v1/ keep the bundle small.

   The key below is the project's *publishable* key. It is meant to sit in a
   browser bundle; what an anonymous visitor may do is decided by RLS + GRANT on
   the three tables (select + insert only). The secret key is never used here.

   Reads fall back to the last good copy kept in localStorage, so a dropped
   connection shows the notes already seen instead of an empty board. */

const BASE = (
  (import.meta.env && import.meta.env.VITE_SUPABASE_URL) ||
  'https://kplxmmmqnmqgkdvdgqme.supabase.co'
).replace(/\/+$/, '')

const KEY =
  (import.meta.env && import.meta.env.VITE_SUPABASE_KEY) ||
  'sb_publishable_1ab0ctpfzZCyCXIAE2i_KQ_znnLw6j7'

const TIMEOUT_MS = 9000
const GB_CACHE = 'pp_guestbook_cache_v1'
const CM_CACHE = 'pp_community_cache_v1'

export class ApiError extends Error {
  constructor(message, { kind = 'unknown', status = 0, detail = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind // offline | unavailable | permission | validation | unknown
    this.status = status
    this.detail = detail
  }
}

const headersFor = (prefer) => {
  const h = {
    apikey: KEY,
    Authorization: `Bearer ${KEY}`,
    Accept: 'application/json',
  }
  if (prefer) h.Prefer = prefer
  return h
}

async function call(path, { method = 'GET', body, prefer } = {}) {
  const headers = headersFor(prefer)
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : null

  let res
  try {
    res = await fetch(`${BASE}/rest/v1/${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined,
    })
  } catch (err) {
    if (timer) clearTimeout(timer)
    const timedOut = err && err.name === 'AbortError'
    throw new ApiError(timedOut ? 'timeout' : 'network', {
      kind: timedOut ? 'unavailable' : 'offline',
    })
  }
  if (timer) clearTimeout(timer)

  if (!res.ok) {
    let detail = null
    try {
      detail = await res.json()
    } catch {
      /* an error page without JSON is fine */
    }
    const kind =
      res.status === 401 || res.status === 403
        ? 'permission'
        : res.status >= 500
          ? 'unavailable'
          : res.status === 400 || res.status === 409 || res.status === 422
            ? 'validation'
            : 'unknown'
    throw new ApiError((detail && detail.message) || `HTTP ${res.status}`, {
      kind,
      status: res.status,
      detail,
    })
  }

  if (res.status === 204) return null
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

/* --------------------------------------------------------------- local copy */
const readCache = (key) => {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
const writeCache = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* private mode or a full quota — the live data is still on screen */
  }
}

export const cachedGuestbook = () => {
  const v = readCache(GB_CACHE)
  return Array.isArray(v) ? v : null
}
export const cachedCommunity = () => {
  const v = readCache(CM_CACHE)
  if (!v || !Array.isArray(v.posts) || !Array.isArray(v.comments)) return null
  return v
}

/* ------------------------------------------------------------------ guestbook */
export async function fetchGuestbook() {
  const rows = await call('guestbook?select=id,author,message,era,created_at&order=created_at.desc&limit=200')
  const list = Array.isArray(rows) ? rows : []
  writeCache(GB_CACHE, list)
  return list
}

export async function addGuestbook({ author, message, era }) {
  const rows = await call('guestbook?select=id,author,message,era,created_at', {
    method: 'POST',
    body: { author, message, era: era || null },
    prefer: 'return=representation',
  })
  const row = Array.isArray(rows) ? rows[0] : rows
  if (!row) throw new ApiError('empty response', { kind: 'unknown' })
  return row
}

/* ------------------------------------------------------------------ community */
export async function fetchCommunity() {
  const [posts, comments] = await Promise.all([
    call('community_posts?select=id,author,title,body,era,created_at&order=created_at.desc&limit=200'),
    call('community_comments?select=id,post_id,author,body,created_at&order=created_at.asc&limit=2000'),
  ])
  const data = {
    posts: Array.isArray(posts) ? posts : [],
    comments: Array.isArray(comments) ? comments : [],
  }
  writeCache(CM_CACHE, data)
  return data
}

export async function addPost({ author, title, body, era }) {
  const rows = await call('community_posts?select=id,author,title,body,era,created_at', {
    method: 'POST',
    body: { author, title, body, era: era || '2016' },
    prefer: 'return=representation',
  })
  const row = Array.isArray(rows) ? rows[0] : rows
  if (!row) throw new ApiError('empty response', { kind: 'unknown' })
  return row
}

export async function addComment({ postId, author, body }) {
  const rows = await call('community_comments?select=id,post_id,author,body,created_at', {
    method: 'POST',
    body: { post_id: postId, author, body },
    prefer: 'return=representation',
  })
  const row = Array.isArray(rows) ? rows[0] : rows
  if (!row) throw new ApiError('empty response', { kind: 'unknown' })
  return row
}

/* a light post count for the Safari home card — cached for a minute.
   Pass an era to count only that timeline's posts (the board is split by era). */
const countCache = new Map()
export async function countCommunityPosts(era, force = false) {
  const tag = era === '2016' || era === '2024' || era === '2030' ? era : 'all'
  const hit = countCache.get(tag)
  if (!force && hit && hit.n !== null && Date.now() - hit.at < 60000) return hit.n
  /* rows written before the era column was used count as 2016, like addPost does */
  const filter = tag === 'all' ? '' : tag === '2016' ? '&or=(era.eq.2016,era.is.null)' : `&era=eq.${tag}`
  try {
    const res = await fetch(`${BASE}/rest/v1/community_posts?select=id${filter}&limit=1`, {
      headers: headersFor('count=exact'),
    })
    if (!res.ok) return null
    const range = res.headers.get('content-range') || ''
    const m = /\/\s*(\d+)\s*$/.exec(range)
    const n = m ? Number(m[1]) : NaN
    if (Number.isFinite(n)) {
      countCache.set(tag, { at: Date.now(), n })
      return n
    }
    return null
  } catch {
    return null
  }
}

/* ------------------------------------------------------------- error copy */
export function friendlyError(err, lang = 'orig') {
  const ko = lang === 'ko'
  const kind = (err && err.kind) || 'unknown'
  if (kind === 'offline')
    return ko
      ? '인터넷 연결이 끊긴 것 같아요. 연결을 확인하고 다시 시도해 주세요.'
      : 'Looks like the connection dropped. Check your network and try again.'
  if (kind === 'permission' || kind === 'unavailable')
    return ko
      ? '게시판 서버가 잠시 응답하지 않아요. 조금 뒤 다시 시도해 주세요.'
      : 'The board server is not answering right now. Try again in a moment.'
  if (kind === 'validation')
    return ko ? '입력한 내용을 다시 확인해 주세요.' : 'Please check what you entered.'
  return ko ? '문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.' : 'Something went wrong. Try again in a moment.'
}
