/* Little bits the site remembers about this visitor, kept on their own device:
   the nickname they last used, and which notes they wrote, so their own posts
   can be marked on a return visit. Nothing here leaves the browser. */

const NICK = 'pp_nick_v1'
const OWN = {
  guestbook: 'pp_own_gb_v1',
  post: 'pp_own_posts_v1',
  comment: 'pp_own_comments_v1',
}

const get = (key) => {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}
const set = (key, value) => {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* private mode — nothing to remember, nothing broken */
  }
}

export const loadNickname = () => (get(NICK) || '').slice(0, 30)

export const saveNickname = (name) => {
  const n = String(name || '').trim().slice(0, 30)
  if (n) set(NICK, n)
}

const readOwn = (kind) => {
  try {
    const raw = get(OWN[kind])
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

export const rememberOwn = (kind, id) => {
  if (id === undefined || id === null) return
  const list = readOwn(kind)
  if (list.includes(id)) return
  set(OWN[kind], JSON.stringify([...list.slice(-199), id]))
}

export const isOwn = (kind, id) => readOwn(kind).includes(id)
