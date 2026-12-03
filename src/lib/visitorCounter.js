/* Quiet visitor counting with Abacus (https://abacus.jasoncameron.dev) — free,
   no sign-up. Nothing is ever drawn on screen from here; the numbers only show
   up when the page is opened with ?stats=1 (see StatsOverlay). */

const BASE = 'https://abacus.jasoncameron.dev'
const NS = 'sujinnn999-peter-parker-phone'

const url = (kind, key) => `${BASE}/${kind}/${NS}/${key}`

/* Fire-and-forget: a blocked/offline request must never touch the app. */
const ping = (target) => {
  try {
    return fetch(target, { mode: 'cors', keepalive: true }).catch(() => {})
  } catch {
    return Promise.resolve()
  }
}

/* Mark a flag in storage and report whether this is the first time.
   Without storage access we fall back to once per page load. */
const claim = (area, key) => {
  let store = null
  try {
    store = area === 'session' ? window.sessionStorage : window.localStorage
  } catch {
    store = null
  }
  if (!store) return true
  try {
    if (store.getItem(key)) return false
    store.setItem(key, '1')
    return true
  } catch {
    return true
  }
}

let fired = false

/* Call once on mount. Total visits count once per tab session (so a refresh or
   StrictMode's double effect does not inflate it); unique visitors count once
   per browser. */
export function countVisit() {
  if (fired || typeof window === 'undefined') return
  fired = true

  if (claim('session', 'pp_counted_visit')) ping(url('hit', 'visits'))
  if (claim('local', 'pp_counted_unique')) ping(url('hit', 'unique'))
}

const readOne = async (key) => {
  try {
    const res = await fetch(url('get', key), { mode: 'cors', cache: 'no-store' })
    if (!res.ok) return null
    const body = await res.json()
    return typeof body?.value === 'number' ? body.value : null
  } catch {
    return null
  }
}

/* Current totals for the ?stats=1 overlay. */
export async function readStats() {
  const [visits, unique] = await Promise.all([readOne('visits'), readOne('unique')])
  return { visits, unique }
}

export function statsRequested() {
  if (typeof window === 'undefined') return false
  try {
    return new URLSearchParams(window.location.search).get('stats') === '1'
  } catch {
    return false
  }
}
