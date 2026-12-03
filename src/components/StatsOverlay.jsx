import React, { useEffect, useState } from 'react'
import { RotateCw, X } from 'lucide-react'
import { readStats } from '../lib/visitorCounter'

/* Only rendered when the page is opened with ?stats=1 — the counter itself is
   invisible everywhere else. */
export default function StatsOverlay({ lang = 'orig' }) {
  const ko = lang === 'ko'
  const [stats, setStats] = useState(null)
  const [busy, setBusy] = useState(true)
  const [closed, setClosed] = useState(false)

  const load = async () => {
    setBusy(true)
    const next = await readStats()
    setStats(next)
    setBusy(false)
  }

  useEffect(() => {
    /* let the page's own hit land before reading, so a first visit shows itself */
    const t = setTimeout(load, 800)
    return () => clearTimeout(t)
  }, [])

  if (closed) return null

  const shown = (v) => (v == null ? '—' : v.toLocaleString(ko ? 'ko-KR' : 'en-US'))

  return (
    <div
      className="fixed z-[130] select-none"
      style={{
        left: 12,
        bottom: 34,
        borderRadius: 12,
        padding: '9px 10px 8px',
        background: 'rgba(6,8,13,0.82)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        color: '#eef3ff',
        minWidth: 148,
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span style={{ fontSize: 7.5, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.4)' }}>
          {ko ? '방문 기록' : 'VISITS'}
        </span>
        <span className="flex items-center gap-1">
          <button
            type="button"
            onClick={load}
            aria-label={ko ? '새로고침' : 'Refresh'}
            className="tap grid h-5 w-5 place-items-center rounded-full"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            <RotateCw size={10} className={busy ? 'animate-spin' : ''} />
          </button>
          <button
            type="button"
            onClick={() => setClosed(true)}
            aria-label={ko ? '닫기' : 'Close'}
            className="tap grid h-5 w-5 place-items-center rounded-full"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            <X size={11} />
          </button>
        </span>
      </div>

      <div className="mt-1.5 flex items-end gap-3" style={{ fontVariantNumeric: 'tabular-nums' }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 650, lineHeight: 1.1, letterSpacing: '-0.01em' }}>
            {shown(stats?.visits)}
          </div>
          <div style={{ fontSize: 8, marginTop: 2, color: 'rgba(255,255,255,0.45)' }}>{ko ? '총 방문' : 'total visits'}</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 650, lineHeight: 1.1, letterSpacing: '-0.01em' }}>
            {shown(stats?.unique)}
          </div>
          <div style={{ fontSize: 8, marginTop: 2, color: 'rgba(255,255,255,0.45)' }}>{ko ? '고유 방문 추정' : 'unique (est.)'}</div>
        </div>
      </div>
    </div>
  )
}
