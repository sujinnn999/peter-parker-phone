/* "3분 전" / "3m ago" — relative for a week, then the calendar date. */

export function timeAgo(iso, lang) {
  const then = new Date(iso).getTime()
  if (!Number.isFinite(then)) return ''
  const sec = Math.max(0, Math.round((Date.now() - then) / 1000))
  const ko = lang === 'ko'
  if (sec < 60) return ko ? '방금 전' : 'just now'
  const min = Math.floor(sec / 60)
  if (min < 60) return ko ? `${min}분 전` : `${min}m ago`
  const hour = Math.floor(min / 60)
  if (hour < 24) return ko ? `${hour}시간 전` : `${hour}h ago`
  const day = Math.floor(hour / 24)
  if (day < 7) return ko ? `${day}일 전` : `${day}d ago`
  const d = new Date(then)
  const sameYear = d.getFullYear() === new Date().getFullYear()
  return d.toLocaleDateString(ko ? 'ko-KR' : 'en-US', {
    year: sameYear ? undefined : 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
