/* Visitor-written notes arrive in whichever language the writer used, so every
   note, post and comment carries its own translate toggle. With no backend the
   work happens in the browser: a free public endpoint first, a second one as a
   fallback, and the result kept so the toggle is instant the second time.

   The direction is decided by the text itself — Korean in it → English out;
   no Korean → Korean out. */

const CACHE_KEY = 'pp_translate_cache_v1'
const MAX_ENTRIES = 120
const TIMEOUT_MS = 9000

const memory = new Map()
let disk = null

const loadDisk = () => {
  if (disk) return disk
  disk = {}
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    if (parsed && typeof parsed === 'object') disk = parsed
  } catch {
    disk = {}
  }
  return disk
}

const saveDisk = () => {
  try {
    const keys = Object.keys(disk)
    if (keys.length > MAX_ENTRIES) keys.slice(0, keys.length - MAX_ENTRIES).forEach((k) => delete disk[k])
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(disk))
  } catch {
    /* a full quota only costs a repeated request later */
  }
}

const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7A3]/
export const hasHangul = (text) => HANGUL.test(String(text || ''))
export const detectTarget = (text) => (hasHangul(text) ? 'en' : 'ko')

export class TranslateError extends Error {}

const withTimeout = async (url) => {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = ctrl ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : null
  try {
    return await fetch(url, {
      signal: ctrl ? ctrl.signal : undefined,
      headers: { Accept: 'application/json' },
    })
  } finally {
    if (timer) clearTimeout(timer)
  }
}

/* Google's public gtx endpoint — best quality when it answers at all */
const viaGoogle = async (text, target) => {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${target}&dt=t&q=${encodeURIComponent(text)}`
  const res = await withTimeout(url)
  if (!res.ok) throw new Error(`google ${res.status}`)
  const data = await res.json()
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('google shape')
  const out = data[0]
    .map((seg) => (Array.isArray(seg) ? seg[0] || '' : ''))
    .join('')
    .trim()
  if (!out) throw new Error('google empty')
  return out
}

/* MyMemory — no key, CORS-friendly; a shorter allowance per day */
const viaMyMemory = async (text, target) => {
  const source = hasHangul(text) ? 'ko' : 'en'
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(`${source}|${target}`)}`
  const res = await withTimeout(url)
  if (!res.ok) throw new Error(`mymemory ${res.status}`)
  const data = await res.json()
  if (Number(data && data.responseStatus) !== 200) throw new Error('mymemory status')
  const out = String((data.responseData && data.responseData.translatedText) || '').trim()
  if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID (LANGUAGE|SOURCE)/i.test(out)) {
    throw new Error('mymemory refused')
  }
  return out
}

/**
 * Translate `text` into the language opposite to the one it is written in.
 * Cached in memory and on the device; throws TranslateError when both
 * services are unreachable so the caller can say so in a polite sentence.
 */
export async function translateText(text, target) {
  const source = String(text || '').trim()
  if (!source) return ''
  const to = target || detectTarget(source)
  const key = `${to}::${source}`

  if (memory.has(key)) return memory.get(key)
  const d = loadDisk()
  if (typeof d[key] === 'string' && d[key]) {
    memory.set(key, d[key])
    return d[key]
  }

  let out = ''
  let last = null
  try {
    out = await viaGoogle(source, to)
  } catch (err) {
    last = err
  }
  if (!out) {
    try {
      out = await viaMyMemory(source, to)
    } catch (err) {
      last = err
    }
  }
  if (!out) throw new TranslateError((last && last.message) || 'translation failed')

  memory.set(key, out)
  d[key] = out
  saveDisk()
  return out
}
