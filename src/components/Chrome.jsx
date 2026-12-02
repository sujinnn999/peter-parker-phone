import React from 'react'
import { ChevronLeft } from 'lucide-react'
import { T } from './theme'
import { useLang, L } from './Lang'

export function Battery({ pct = 60, color = '#111', w = 20, h = 9, charging = false }) {
  return (
    <span className="inline-flex items-center" style={{ gap: 1 }}>
      <span
        style={{
          width: w,
          height: h,
          border: `1px solid ${color}`,
          borderRadius: 2,
          padding: 1,
          display: 'inline-block',
          opacity: 0.9,
        }}
      >
        <span style={{ display: 'block', width: `${Math.max(6, Math.min(100, pct))}%`, height: '100%', background: color, borderRadius: 1 }} />
      </span>
      <span style={{ width: 2, height: h * 0.45, background: color, borderRadius: 1, opacity: 0.9 }} />
      {charging && <span style={{ fontSize: h - 2, color, marginLeft: 1 }}>⚡</span>}
    </span>
  )
}

function SignalBars({ n = 3, color = '#111' }) {
  return (
    <span className="inline-flex items-end" style={{ gap: 1.5, height: 9 }}>
      {[3, 5, 7, 9].map((h, i) => (
        <span key={h} style={{ width: 2.5, height: h, background: color, opacity: i < n ? 1 : 0.3, borderRadius: 1 }} />
      ))}
    </span>
  )
}

export function StatusBar({ era, light = false, tone }) {
  const { lang } = useLang()
  if (era === '2016') {
    return (
      <div
        className="m16-status relative z-40 flex shrink-0 items-center justify-between px-2"
        style={{ height: 22, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.01em' }}
      >
        <div className="flex items-center gap-1.5">
          <SignalBars n={4} color="#ffffff" />
          <span style={{ opacity: 0.95 }}>SKT</span>
          <span style={{ opacity: 0.8 }}>3G</span>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2" style={{ opacity: 0.95 }}>{L(lang, '11:42 AM', '오전 11:42')}</div>
        <div className="flex items-center gap-1">
          <span style={{ opacity: 0.9, fontSize: 10 }}>62%</span>
          <Battery pct={62} color="#ffffff" w={20} h={9} />
        </div>
      </div>
    )
  }
  if (era === '2030') {
    return (
      <div className="relative z-40 flex shrink-0 items-center justify-between px-4" style={{ height: 32, color: tone || '#ffffff', fontFamily: T['2030'].font, fontSize: 12 }}>
        <div className="flex items-center gap-1.5">
          <span style={{ fontWeight: 600, letterSpacing: '0.01em' }}>00:03</span>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.38)', letterSpacing: '0.02em' }}>{L(lang, 'NO SERVICE', '서비스 없음')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <SignalBars n={1} color={tone || '#ffffff'} />
          <span style={{ opacity: 0.55, fontSize: 10 }}>18%</span>
          <Battery pct={18} color={tone || '#ffffff'} w={18} h={9} />
        </div>
      </div>
    )
  }
  const c = light ? '#ffffff' : '#0b0b0d'
  return (
    <div className="relative z-40 flex shrink-0 items-center justify-between px-6" style={{ height: 44, color: c, fontSize: 12.5, fontWeight: 600 }}>
      <span style={{ letterSpacing: 0.2 }}>23:41</span>
      <div className="flex items-center gap-1.5">
        <SignalBars n={4} color={c} />
        <svg width="14" height="11" viewBox="0 0 16 12" fill={c} aria-hidden>
          <path d="M8 10.2 10.4 7.6a3.4 3.4 0 0 0-4.8 0L8 10.2Zm0-4.4 2.4 2.6a6.8 6.8 0 0 0-4.8 0L8 5.8Zm0-4.4 2.4 2.6a10.2 10.2 0 0 0-4.8 0L8 1.4Z" />
        </svg>
        <Battery pct={34} color={c} w={19} h={9} />
      </div>
    </div>
  )
}

export function AppHeader({ era, title, onBack, right, sub, variant, avatar, left, titleSize }) {
  const { lang } = useLang()
  if (era === '2016') {
    /* messages list: Edit / Messages / compose */
    if (variant === 'list') {
      return (
        <div className="m16-nav relative z-30 flex shrink-0 items-center px-2.5" style={{ height: 42 }}>
          <button type="button" onClick={left?.onClick} className="tap relative z-10 text-[13px] font-semibold" style={{ color: '#1a4e6c' }}>
            {left?.label || 'Edit'}
          </button>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span style={{ fontSize: 18, fontWeight: 700, color: '#111', letterSpacing: '-0.01em' }}>{title}</span>
          </div>
          <div className="relative z-10 ml-auto flex items-center gap-1">{right}</div>
        </div>
      )
    }
    /* messages thread: < Messages / square avatar + name / A⇄가 */
    if (variant === 'thread') {
      return (
        <div className="m16-nav relative z-30 flex shrink-0 items-center px-2" style={{ height: 56 }}>
          <button type="button" onClick={onBack} aria-label="뒤로" className="tap relative z-10 flex items-center gap-0.5 text-[13px] font-semibold" style={{ color: '#1a4e6c' }}>
            <ChevronLeft size={17} strokeWidth={3.2} />
            <span style={{ marginLeft: -2 }}>Messages</span>
          </button>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1">
            <span className="overflow-hidden" style={{ width: 30, height: 30, border: '1px solid #9b9b9b', borderRadius: 2, boxShadow: '0 1px 1px rgba(0,0,0,0.15)' }}>
              {avatar}
            </span>
            <span className="max-w-[150px] truncate" style={{ fontSize: titleSize || 12, fontWeight: 700, color: '#111', lineHeight: '15px' }}>{title}</span>
          </div>
          <div className="relative z-10 ml-auto flex items-center gap-1.5">{right}</div>
        </div>
      )
    }
    /* generic app bar, still iOS6 light */
    return (
      <div className="m16-nav relative z-30 flex shrink-0 items-center px-2" style={{ height: 42 }}>
        <button type="button" onClick={onBack} className="tap flex items-center gap-0.5 text-[13px] font-semibold" style={{ color: '#1a4e6c' }}>
          <ChevronLeft size={17} strokeWidth={3} />
          <span style={{ marginLeft: -2 }}>{title}</span>
        </button>
        {sub && <span className="ml-2 text-[9px] text-black/35">{sub}</span>}
        <div className="ml-auto flex items-center gap-1">{right}</div>
      </div>
    )
  }

  if (era === '2030') {
    return (
      <div className="relative z-30 flex shrink-0 items-center gap-1.5 px-2.5" style={{ height: 54, background: 'rgba(10,11,14,0.92)', borderBottom: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(16px)' }}>
        <button type="button" onClick={onBack} className="tap grid place-items-center rounded-full" style={{ width: 34, height: 34, color: '#f2f4f8' }} aria-label={L(lang, 'Back', '뒤로')}>
          <ChevronLeft size={22} strokeWidth={2.2} />
        </button>
        <div className="min-w-0 flex-1">
          {sub && <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.42)' }}>{sub}</div>}
          <div className="truncate" style={{ fontSize: titleSize || 17, fontWeight: 600, color: '#f2f4f8', letterSpacing: '-0.01em' }}>{title}</div>
        </div>
        <div className="flex items-center gap-2">{right}</div>
      </div>
    )
  }

  return (
    <div className="relative z-30 flex shrink-0 items-center px-2" style={{ height: 50, background: 'rgba(250,250,252,0.92)', backdropFilter: 'blur(18px)', borderBottom: '0.5px solid #dcdce1' }}>
      <button type="button" onClick={onBack} className="tap flex items-center gap-0.5" style={{ color: '#0a84ff', fontSize: 15 }} aria-label={L('Back', '뒤로')}>
        <ChevronLeft size={22} strokeWidth={2.4} />
        <span style={{ marginLeft: -4, fontSize: titleSize || 15 }}>{title}</span>
      </button>
      <div className="ml-auto flex items-center">{right}</div>
    </div>
  )
}

export function HomeIndicator({ era }) {
  if (era === '2016' || era === '2030') return null
  return (
    <div className="pointer-events-none absolute bottom-1.5 left-0 right-0 z-[45] flex justify-center">
      <span
        style={{
          width: era === '2030' ? 96 : 128,
          height: era === '2030' ? 3 : 5,
          borderRadius: 99,
          background: 'rgba(0,0,0,0.28)',
          boxShadow: 'none',
        }}
      />
    </div>
  )
}

/* One UI 6 three-button navigation — recents | home | back */
export function SamsungNavBar({ tone = 'rgba(255,255,255,0.72)' }) {
  return (
    <div className="relative z-30 flex shrink-0 items-center justify-around px-10" style={{ height: 26, color: tone }} aria-hidden>
      <span className="flex items-end gap-[3px]">
        <span style={{ width: 1.7, height: 9, borderRadius: 1, background: 'currentColor' }} />
        <span style={{ width: 1.7, height: 11.5, borderRadius: 1, background: 'currentColor' }} />
        <span style={{ width: 1.7, height: 9, borderRadius: 1, background: 'currentColor' }} />
      </span>
      <span style={{ width: 11.5, height: 11.5, borderRadius: 99, border: '1.6px solid currentColor' }} />
      <svg width="8.5" height="13" viewBox="0 0 9 13">
        <path d="M7 1.2 2.2 6.5 7 11.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export function Toast({ text }) {
  if (!text) return null
  return (
    <div className="pointer-events-none absolute bottom-16 left-1/2 z-[70] -translate-x-1/2">
      <div
        className="anim-fade-up rounded-full px-4 py-2 text-[11px]"
        style={{ background: 'rgba(10,10,14,0.86)', color: '#fff', boxShadow: '0 8px 22px rgba(0,0,0,0.45)', maxWidth: 320, textAlign: 'center' }}
      >
        {text}
      </div>
    </div>
  )
}
