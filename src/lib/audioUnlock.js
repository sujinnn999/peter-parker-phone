/* iOS Safari only lets an <audio> element start from a user gesture.
   Unlock playback once, at the tap that opens a call, so later programmatic
   play() calls (after a Calling… delay) are allowed too. */
let el = null
const SILENT =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='

export function unlockAudio() {
  if (typeof window === 'undefined') return
  try {
    if (!el) {
      el = new Audio(SILENT)
      el.preload = 'auto'
      el.setAttribute('playsinline', 'true')
    }
    el.currentTime = 0
    const p = el.play()
    if (p && p.catch) p.catch(() => {})
  } catch {
    /* ignore */
  }
}
