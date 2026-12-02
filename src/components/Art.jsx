import React from 'react'

/* ------------------------------------------------------------ app icons */
import {
  MessageSquare,
  Phone,
  Image as ImageIcon,
  StickyNote,
  Calendar,
  Compass,
  Youtube,
  Calculator,
  Map as MapIcon,
  Music,
  Radar,
  Instagram,
  Siren,
} from 'lucide-react'
import Icon2016, { HAS_ICON2016 } from './Icons2016'
import { useLang } from './Lang'

const BASE = import.meta.env.BASE_URL || './'
export const PERSON_PHOTO = { ned: 'ned.jpg', may: 'may.jpg', happy: 'happy.jpg', mj: 'mj.jpg' }
const PHOTO_POS = { happy: '50% 30%', ned: '50% 32%', mj: '52% 30%', may: '50% 26%' }
export const photoSrc = (id) => (id && PERSON_PHOTO[id] ? `${BASE}assets/people/${PERSON_PHOTO[id]}` : null)

/* One UI (Samsung) 2030 — flat, solid squircle, one plain white glyph.
   No gloss, no gradients, no glow: the look of the real Galaxy Z Flip home screen. */
export const ONEUI_ICONS = {
  phone: { c: '#10b942' },
  messages: { c: '#1a73e8' },
  photos: { c: '#e03e52' },
  notes: { c: '#d94b38' },
  calendar: { c: '#eef1f7', ink: '#e5342b' },
  safari: { c: '#5e4ae3' },
  youtube: { c: '#e8352e' },
  calculator: { c: '#5b6472' },
  maps: { c: '#0f9d8a' },
  music: { c: '#b23bd6' },
  tracker: { c: '#14508f' },
  instagram: { c: '#c13584', grad: true },
  dispatch: { c: '#d81f2f' },
}

/* Solid white glyphs drawn on the 48-unit grid, the way One UI stacks them. */
function OneUIGlyph({ app, bg, size = 50 }) {
  const W = '#ffffff'
  const cut = bg
  const svg = (children, bgOverride) => (
    <svg
      width={Math.round(size * 0.6)}
      height={Math.round(size * 0.6)}
      viewBox="0 0 48 48"
      aria-hidden
      style={{ display: 'block', position: 'relative' }}
    >
      {children}
    </svg>
  )

  switch (app) {
    case 'phone':
      return svg(
        <path
          fill={W}
          d="M17.2 8.4h4.6c1 0 1.9.7 2.1 1.7l1.2 4.6c.2.8-.1 1.7-.8 2.2l-2.5 1.8c-.5.4-.7 1-.5 1.6 1.7 4.4 4.7 7.5 9.1 9.2.6.2 1.3 0 1.7-.5l1.8-2.5c.5-.7 1.4-1 2.2-.8l4.6 1.2c1 .2 1.7 1.1 1.7 2.1v4.6c0 2-1.6 3.6-3.6 3.6C26.2 38.8 9.2 21.8 9.2 12c0-2 1.6-3.6 3.6-3.6h4.4z"
        />,
      )
    case 'messages':
      return svg(
        <>
          <path
            fill={W}
            d="M24 10.2c8 0 14.5 5.4 14.5 12.1S32 34.4 24 34.4c-1.5 0-3-.2-4.4-.6l-6.2 3.2c-.9.4-1.8-.4-1.6-1.3l.8-3.9c-2.1-2.2-3.4-5.2-3.4-8.5 0-6.7 6.5-12.1 14.8-12.1z"
          />
          <g fill={cut}>
            <circle cx="17.6" cy="22.4" r="1.9" />
            <circle cx="24" cy="22.4" r="1.9" />
            <circle cx="30.4" cy="22.4" r="1.9" />
          </g>
        </>
      )
    case 'safari':
      return svg(
        <>
          <ellipse
            cx="24"
            cy="24"
            rx="17"
            ry="6.6"
            fill="none"
            stroke={W}
            strokeWidth="2.8"
            transform="rotate(-24 24 24)"
          />
          <circle cx="24" cy="24" r="9.6" fill={W} />
          <circle cx="24" cy="24" r="9.6" fill="none" stroke={cut} strokeWidth="3" />
        </>
      )
    case 'photos':
      return svg(
        <>
          <g fill={W} transform="translate(24 24)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx="0" cy="-9.4" rx="5.2" ry="9.4" transform={`rotate(${a})`} />
            ))}
          </g>
          <circle cx="24" cy="24" r="3" fill={cut} opacity="0.9" />
        </>
      )
    case 'notes':
      return svg(
        <>
          <rect x="10.5" y="8.5" width="21.5" height="29" rx="3.4" fill={W} />
          <g stroke={cut} strokeWidth="2" strokeLinecap="round" opacity="0.85">
            <path d="M15.5 17h11.5" />
            <path d="M15.5 22.5h11.5" />
            <path d="M15.5 28h7" />
          </g>
          <g transform="rotate(45 33 30)">
            <rect x="30.6" y="16" width="5" height="17" rx="1.4" fill={W} stroke={cut} strokeWidth="2.6" />
            <path d="M30.6 33h5l-2.5 4.4z" fill={W} stroke={cut} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </>
      )
    case 'calendar':
      return svg(
        <>
          <g fill="#aeb6c6">
            <rect x="17.2" y="8.4" width="3" height="7" rx="1.5" />
            <rect x="27.8" y="8.4" width="3" height="7" rx="1.5" />
          </g>
          <rect x="12" y="11.6" width="24" height="25.4" rx="4.4" fill="#e5342b" />
          <text
            x="24"
            y="30.6"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="15"
            fontWeight="600"
            fontFamily="SamsungOne, system-ui, sans-serif"
            letterSpacing="-0.4"
          >
            25
          </text>
        </>
      )
    case 'youtube':
      return svg(
        <>
          <rect x="8.5" y="14.5" width="31" height="19" rx="6" fill={W} />
          <path d="M20.8 19.2 29.2 24l-8.4 4.8z" fill={cut} />
        </>
      )
    case 'calculator':
      return svg(
        <>
          <rect x="12" y="8.5" width="24" height="31" rx="4.4" fill={W} />
          <rect x="16" y="12.6" width="16" height="6.4" rx="1.8" fill={cut} opacity="0.9" />
          <g fill={cut} opacity="0.9">
            <rect x="16.4" y="22.8" width="4.6" height="4.6" rx="1.2" />
            <rect x="23" y="22.8" width="4.6" height="4.6" rx="1.2" />
            <rect x="16.4" y="30" width="4.6" height="4.6" rx="1.2" />
            <rect x="23" y="30" width="4.6" height="4.6" rx="1.2" />
            <rect x="29.4" y="22.8" width="2.2" height="11.8" rx="1.1" />
          </g>
        </>
      )
    case 'maps':
      return svg(
        <path
          fill={W}
          d="M24 7.5c-6.5 0-11.6 5-11.6 11.2 0 7.8 10 19 10.8 19.9.4.5 1.2.5 1.6 0 .8-.9 10.8-12.1 10.8-19.9C35.6 12.5 30.5 7.5 24 7.5zm0 15.2a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2z"
        />,
      )
    case 'music':
      return svg(
        <>
          <g fill={W}>
            <rect x="18.2" y="10" width="3.4" height="19" rx="1.7" />
            <rect x="28.4" y="7.8" width="3.4" height="19" rx="1.7" />
            <path d="M18.2 10h13.6v4.2H18.2z" />
            <ellipse cx="16.1" cy="29.8" rx="4.6" ry="4" />
            <ellipse cx="26.3" cy="27.4" rx="4.6" ry="4" />
          </g>
        </>
      )
    case 'tracker':
      return svg(
        <>
          <circle cx="24" cy="24" r="15" fill="none" stroke={W} strokeWidth="1.9" opacity="0.5" />
          <circle cx="24" cy="24" r="9.4" fill="none" stroke={W} strokeWidth="1.9" opacity="0.8" />
          <path d="M24 24 V10 A14 14 0 0 1 36.1 17.3 Z" fill={W} opacity="0.9" />
          <circle cx="24" cy="24" r="2.2" fill={W} />
        </>
      )
    case 'dispatch':
      return svg(
        <>
          <path
            fill={W}
            d="M24 8.6c-1.1 0-2 .9-2 2v1.2c-4.7 1-8.2 5.1-8.2 10v5.3l-2.3 3.3c-.6.9.1 2.1 1.1 2.1h22.8c1 0 1.7-1.2 1.1-2.1l-2.3-3.3v-5.3c0-4.9-3.5-9-8.2-10V10.6c0-1.1-.9-2-2-2z"
          />
          <path fill={W} d="M19.6 34.8a4.4 4.4 0 0 0 8.8 0z" />
        </>
      )
    case 'instagram':
      return svg(
        <>
          <rect x="11.6" y="11.6" width="24.8" height="24.8" rx="7.4" fill="none" stroke={W} strokeWidth="2.6" />
          <circle cx="24" cy="24" r="6.1" fill="none" stroke={W} strokeWidth="2.6" />
          <circle cx="31.4" cy="16.6" r="1.8" fill={W} />
        </>
      )
    default:
      return svg(<circle cx="24" cy="24" r="11" fill={W} />)
  }
}

/* iOS 14 (iPhone 12 Pro) icon set — rounded square, mostly white glyphs. */
export const IOS14_ICONS = {
  phone: { c: '#34c759' },
  messages: { c: '#34c759' },
  photos: { c: '#ffffff' },
  notes: { c: '#ffffff' },
  calendar: { c: '#ffffff' },
  safari: { c: '#ffffff' },
  youtube: { c: '#ffffff' },
  calculator: { c: '#1c1c1e' },
  maps: { c: '#e9e4d6' },
  music: { c: '#fa2d48' },
  tracker: { c: '#17171c' },
  instagram: { c: '#c13584' },
  dispatch: { c: '#ff453a' },
}

/* iOS 14 glyphs, drawn on the 48-unit grid inside the rounded square. */
function Ios14Glyph({ app, size = 54, lang = 'orig' }) {
  const W = '#ffffff'
  const wrap = (children, fill = 'transparent') => (
    <svg
      width={Math.round(size * 0.68)}
      height={Math.round(size * 0.68)}
      viewBox="0 0 48 48"
      aria-hidden
      style={{ display: 'block', position: 'relative' }}
    >
      {fill !== 'transparent' && <rect x="0" y="0" width="48" height="48" fill={fill} />}
    </svg>
  )

  switch (app) {
    case 'phone':
      return wrap(
        <path
          fill={W}
          d="M17.2 8.4h4.6c1 0 1.9.7 2.1 1.7l1.2 4.6c.2.8-.1 1.7-.8 2.2l-2.5 1.8c-.5.4-.7 1-.5 1.6 1.7 4.4 4.7 7.5 9.1 9.2.6.2 1.3 0 1.7-.5l1.8-2.5c.5-.7 1.4-1 2.2-.8l4.6 1.2c1 .2 1.7 1.1 1.7 2.1v4.6c0 2-1.6 3.6-3.6 3.6C26.2 38.8 9.2 21.8 9.2 12c0-2 1.6-3.6 3.6-3.6h4.4z"
        />,
      )
    case 'messages':
      return wrap(
        <path
          fill={W}
          d="M24 8.6c9 0 16 5.9 16 13.4S33 35.4 24 35.4c-1.8 0-3.6-.3-5.2-.8l-5.6 2.8c-.9.4-1.8-.4-1.6-1.3l.8-3.6c-3-2.4-4.4-5.6-4.4-9.5 0-7.5 7-13.4 16-13.4z"
        />,
      )
    case 'safari':
      return wrap(
        <>
          <circle cx="24" cy="24" r="16" fill="#1b8cf2" />
          <circle cx="24" cy="24" r="16" fill="none" stroke="#a9d6fb" strokeWidth="1.6" opacity="0.75" />
          <g transform="rotate(-45 24 24)">
            <path d="M24 12.4 27.6 24 24 24Z" fill="#ff3b30" />
            <path d="M24 35.6 20.4 24 24 24Z" fill="#ffffff" />
          </g>
          <circle cx="24" cy="24" r="1.4" fill="#ffffff" opacity="0.9" />
        </>
      )
    case 'photos':
      return wrap(
        <g transform="translate(24 24)">
          {['#ffcc00', '#ff9500', '#ff3b30', '#ff2d55', '#af52de', '#007aff', '#32ade6', '#34c759'].map((c, i) => (
            <ellipse key={c} cx="0" cy="-8.7" rx="5.5" ry="8.7" fill={c} transform={`rotate(${i * 45})`} />
          ))}
        </g>,
      )
    case 'notes':
      return wrap(
        <>
          <rect x="5" y="8" width="38" height="9.5" rx="1.6" fill="#ffd60a" />
          <g stroke="#c8c8cc" strokeWidth="1.7" strokeLinecap="round">
            <path d="M11 24h26" />
            <path d="M11 29.5h26" />
            <path d="M11 35h18" />
          </g>
        </>
      )
    case 'calendar':
      return wrap(
        <>
          <text x="24" y="16.6" textAnchor="middle" fill="#ff3b30" fontSize="7.4" fontWeight="600" letterSpacing="0.4" fontFamily="Helvetica, Arial, sans-serif">
            {lang === 'ko' ? '수' : 'WED'}
          </text>
          <text x="24" y="38.4" textAnchor="middle" fill="#1c1c1e" fontSize="19" fontWeight="300" letterSpacing="-0.6" fontFamily="Helvetica, Arial, sans-serif">
            3
          </text>
        </>
      )
    case 'maps':
      return wrap(
        <>
          <path d="M0 31h48v17H0z" fill="#cfe4cb" />
          <path d="M0 0h48v18L0 31z" fill="#f2eee2" opacity="0.9" />
          <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round">
            <path d="M-4 37 18 20 34 26 52 13" />
          </g>
          <g stroke="#f7d34c" strokeWidth="2.4" strokeLinecap="round">
            <path d="M9 -2 21 50" />
          </g>
          <path d="M28.5 22.5 37 41a1.6 1.6 0 0 1-2.7 1.3l-6.8-6.1-6.2 1.6a1.6 1.6 0 0 1-1.6-2.5z" fill="#1b8cf2" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M28.5 22.5 31 31l-9.1-3.9z" fill="#ffffff" opacity="0.55" />
        </>
      )
    case 'youtube':
      return wrap(
        <>
          <rect x="6" y="14.5" width="36" height="19" rx="5.2" fill="#ff0000" />
          <path d="M20.6 19.4 29.4 24l-8.8 4.6z" fill="#ffffff" />
        </>
      )
    case 'music':
      return wrap(
        <g fill={W}>
          <rect x="18.2" y="9.6" width="3.6" height="19.6" rx="1.8" />
          <rect x="28.6" y="7.4" width="3.6" height="19.6" rx="1.8" />
          <path d="M18.2 9.6h14v4.4h-14z" />
          <ellipse cx="16" cy="30.4" rx="4.8" ry="4.1" />
          <ellipse cx="26.4" cy="27.8" rx="4.8" ry="4.1" />
        </g>,
      )
    case 'calculator':
      return wrap(
        <>
          <rect x="9" y="8" width="30" height="7.4" rx="1.8" fill="#5a5a5e" />
          <g fill="#a5a5a5">
            <rect x="9" y="19" width="8" height="7.4" rx="1.8" />
            <rect x="20" y="19" width="8" height="7.4" rx="1.8" />
            <rect x="9" y="29.6" width="8" height="7.4" rx="1.8" />
            <rect x="20" y="29.6" width="8" height="7.4" rx="1.8" />
          </g>
          <g fill="#ff9f0a">
            <rect x="31" y="19" width="8" height="7.4" rx="1.8" />
            <rect x="31" y="29.6" width="8" height="7.4" rx="1.8" />
          </g>
        </>
      )
    case 'tracker':
      return wrap(
        <>
          <circle cx="24" cy="24" r="14" fill="none" stroke="#ff453a" strokeWidth="1.6" opacity="0.45" />
          <circle cx="24" cy="24" r="8.6" fill="none" stroke="#ff453a" strokeWidth="1.6" opacity="0.75" />
          <path d="M24 24 V10 A14 14 0 0 1 36.1 17.3 Z" fill="#ff453a" opacity="0.85" />
          <circle cx="24" cy="24" r="2.1" fill="#ffffff" />
        </>
      )
    case 'dispatch':
      return wrap(
        <>
          <path
            fill={W}
            d="M24 8.6c-1.1 0-2 .9-2 2v1.2c-4.7 1-8.2 5.1-8.2 10v5.3l-2.3 3.3c-.6.9.1 2.1 1.1 2.1h22.8c1 0 1.7-1.2 1.1-2.1l-2.3-3.3v-5.3c0-4.9-3.5-9-8.2-10V10.6c0-1.1-.9-2-2-2z"
          />
          <path fill={W} d="M19.6 34.8a4.4 4.4 0 0 0 8.8 0z" />
        </>
      )
    case 'instagram':
      return wrap(
        <>
          <rect x="11.6" y="11.6" width="24.8" height="24.8" rx="7.4" fill="none" stroke={W} strokeWidth="2.6" />
          <circle cx="24" cy="24" r="6.1" fill="none" stroke={W} strokeWidth="2.6" />
          <circle cx="31.4" cy="16.6" r="1.8" fill={W} />
        </>
      )
    default:
      return wrap(<circle cx="24" cy="24" r="10" fill={W} />)
  }
}

export const APP_META = {
  messages: { icon: MessageSquare, label: '메시지', labelEn: 'Messages', g1: '#5fd36a', g2: '#1f9e3a', fg: '#fff' },
  phone: { icon: Phone, label: '전화', labelEn: 'Phone', g1: '#6ee27a', g2: '#1f9e3a', fg: '#fff' },
  photos: { icon: ImageIcon, label: '사진', labelEn: 'Photos', g1: '#ffd34d', g2: '#ff8a00', fg: '#fff', multi: true },
  notes: { icon: StickyNote, label: '메모', labelEn: 'Notes', g1: '#ffe27a', g2: '#e8b100', fg: '#7a5a00' },
  calendar: { icon: Calendar, label: '캘린더', labelEn: 'Calendar', g1: '#ffffff', g2: '#ececf0', fg: '#ff3b30' },
  safari: { icon: Compass, label: 'Safari', labelEn: 'Safari', g1: '#5ac8fa', g2: '#0a84ff', fg: '#fff' },
  youtube: { icon: Youtube, label: 'YouTube', labelEn: 'YouTube', g1: '#ff5a5a', g2: '#c8102e', fg: '#fff' },
  calculator: { icon: Calculator, label: '계산기', labelEn: 'Calculator', g1: '#5a5f68', g2: '#1c1f24', fg: '#fff' },
  maps: { icon: MapIcon, label: '지도', labelEn: 'Maps', g1: '#9fe6a0', g2: '#2e9e5b', fg: '#fff' },
  music: { icon: Music, label: '음악', labelEn: 'Music', g1: '#ff5f8f', g2: '#c2185b', fg: '#fff' },
  tracker: { icon: Radar, label: '트래커', labelEn: 'Tracker', g1: '#ff3b4e', g2: '#5a0010', fg: '#fff' },
  instagram: { icon: Instagram, label: 'Instagram', labelEn: 'Instagram', g1: '#f9ce34', g2: '#6228d7', fg: '#fff', multi: true },
  dispatch: { icon: Siren, label: '범죄 알림', labelEn: 'Dispatch', g1: '#ff6b81', g2: '#4a0016', fg: '#fff' },
}

export function AppIcon({ app, era, size = 54, label = true, onClick, badge }) {
  const meta = APP_META[app]
  if (!meta) return null
  const Icon = meta.icon
  const is16 = era === '2016'
  const is30 = era === '2030'
  const is24 = era === '2024'
  const skeuo = is16 && !!HAS_ICON2016[app]
  const { lang } = useLang()
  const labelText = lang === 'ko' ? meta.label : app === 'music' && is16 ? 'iPod' : meta.labelEn || meta.label
  const r = is16
    ? Math.round(size * 0.2)
    : is30
      ? Math.round(size * 0.335)
      : is24
        ? Math.round(size * 0.2237)
        : Math.round(size * 0.26)
  const one = ONEUI_ICONS[app]
  const ios = IOS14_ICONS[app]
  const bg = is30
    ? app === 'instagram'
      ? 'linear-gradient(150deg,#f9ce34 0%,#ee2a7b 46%,#6228d7 100%)'
      : one
        ? one.c
        : '#3a4250'
    : is24
      ? app === 'instagram'
        ? 'linear-gradient(135deg,#feda75 0%,#fa7e62 30%,#d62976 58%,#962fbf 80%,#4f5bd5 100%)'
        : ios
          ? ios.c
          : '#ffffff'
      : meta.multi
        ? app === 'instagram'
          ? 'linear-gradient(135deg,#feda75 0%,#fa7e1e 25%,#d62976 55%,#962fbf 78%,#4f5bd5 100%)'
          : 'linear-gradient(135deg,#ffd34d 0%,#ff8a00 30%,#ff3b30 65%,#a259ff 100%)'
        : `linear-gradient(160deg, ${meta.g1} 0%, ${meta.g2} 100%)`

  return (
    <button
      type="button"
      onClick={onClick}
      className="tap group flex flex-col items-center gap-1 focus:outline-none"
      style={{ width: size + 8 }}
      aria-label={labelText}
    >
      <span
        className="relative grid place-items-center transition-transform duration-150 group-active:scale-90"
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: skeuo ? 'transparent' : bg,
          border: skeuo || is30 ? 'none' : is24 ? '1px solid rgba(0,0,0,0.05)' : is16 ? '1px solid rgba(0,0,0,0.45)' : '1px solid rgba(0,0,0,0.06)',
          boxShadow: skeuo
            ? '0 2px 4px rgba(0,0,0,0.42), 0 1px 1px rgba(0,0,0,0.3)'
            : is16
              ? 'inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -2px 4px rgba(0,0,0,0.25), 0 2px 4px rgba(0,0,0,0.35)'
              : is30
                ? '0 3px 8px rgba(0,0,0,0.24)'
                : is24
                  ? '0 1px 4px rgba(0,0,0,0.26)'
                  : '0 6px 14px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.35)',
          overflow: 'hidden',
        }}
      >
        {skeuo && <Icon2016 app={app} />}
        {is16 && !skeuo && (
          <span
            aria-hidden
            style={{
              position: 'absolute',
              inset: '1px 1px 50% 1px',
              borderRadius: `${r - 2}px ${r - 2}px 40% 40%`,
              background: 'linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.02))',
              pointerEvents: 'none',
            }}
          />
        )}
        {is30 && (
          <OneUIGlyph app={app} bg={one ? one.c : '#3a4250'} size={size} />
        )}
        {is24 && <Ios14Glyph app={app} size={size} lang={lang} />}
        {!skeuo && !is30 && !is24 && (
          <Icon size={Math.round(size * 0.52)} strokeWidth={2} color={meta.fg} />
        )}
        {badge ? (
          <span
            style={{
              position: 'absolute',
              top: -3,
              right: -3,
              minWidth: 16,
              height: 16,
              borderRadius: 99,
              background: '#ff3b30',
              color: '#fff',
              fontSize: 9,
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              border: '1.5px solid #fff',
            }}
          >
            {badge}
          </span>
        ) : null}
      </span>
      {label && (
        <span
          style={{
            fontSize: is16 ? 10.5 : is30 ? 9.5 : 10.5,
            lineHeight: 1.1,
            color: is30 ? 'rgba(255,255,255,0.82)' : '#fff',
            textShadow: is30 ? 'none' : '0 1px 3px rgba(0,0,0,0.85)',
            maxWidth: size + 12,
            textAlign: 'center',
            letterSpacing: is30 ? '0.02em' : 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {labelText}
        </span>
      )}
    </button>
  )
}

/* --------------------------------------------------------------- avatar */
export function Avatar({ contact, size = 40, era = '2024', square = false, ring = false }) {
  const r = square ? (era === '2016' ? 2 : Math.round(size * 0.28)) : 99
  const src = photoSrc(contact.id)
  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden"
      style={{
        width: size,
        height: size,
        borderRadius: r,
        background: `linear-gradient(150deg, ${contact.hue} 0%, ${contact.hue2} 90%)`,
        color: '#fff',
        fontWeight: 700,
        fontSize: size * 0.34,
        letterSpacing: '-0.02em',
        border: ring
          ? '2px solid rgba(255,255,255,0.65)'
          : era === '2016'
            ? '1px solid #8f8f8f'
            : era === '2030'
              ? '1px solid rgba(255,255,255,0.14)'
              : 'none',
        boxShadow: era === '2030' ? '0 2px 6px rgba(0,0,0,0.35)' : 'inset 0 1px 0 rgba(255,255,255,0.3)',
      }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: PHOTO_POS[contact.id] || '50% 30%' }}
        />
      ) : (
        <>
          <span
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 30% 22%, rgba(255,255,255,0.45), transparent 55%)',
            }}
          />
          <span className="relative">{contact.initial}</span>
        </>
      )}
    </span>
  )
}

/* ----------------------------------------------------------- silhouette */
export function Silhouette({ contact, big = false }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: `radial-gradient(120% 80% at 50% 18%, ${contact.hue}cc 0%, ${contact.hue2} 52%, #05060a 100%)` }}
    >
      <svg viewBox="0 0 404 900" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <radialGradient id={`halo-${contact.id}`} cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor={contact.hue} stopOpacity="0.55" />
            <stop offset="60%" stopColor={contact.hue} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`body-${contact.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b0d12" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#05060a" stopOpacity="1" />
          </linearGradient>
        </defs>
        <rect width="404" height="900" fill={`url(#halo-${contact.id})`} />
        <g fill={`url(#body-${contact.id})`}>
          <ellipse cx="202" cy={big ? 300 : 320} rx="72" ry="86" />
          <path d="M96 900 C96 660 150 560 202 560 C254 560 308 660 308 900 Z" />
        </g>
        <g fill="none" stroke={contact.hue} strokeOpacity="0.22" strokeWidth="1.2">
          <ellipse cx="202" cy="300" rx="100" ry="112" />
          <ellipse cx="202" cy="300" rx="140" ry="156" strokeOpacity="0.12" />
        </g>
        <text x="202" y="330" textAnchor="middle" fill="#ffffff" fillOpacity="0.12" fontSize="64" fontWeight="700" fontFamily="Helvetica">
          {contact.initial}
        </text>
      </svg>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.85) 100%)' }} />
      <div className="scanlines absolute inset-0 opacity-40" />
    </div>
  )
}

/* -------------------------------------------------------------- photo art */
export function PhotoArt({ kind, id = 'a' }) {
  const uid = `${kind}-${id}`
  const common = { viewBox: '0 0 300 300', className: 'h-full w-full', preserveAspectRatio: 'xMidYMid slice' }
  switch (kind) {
    case 'mask':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <radialGradient id={`m-${uid}`} cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#3a0b12" />
              <stop offset="100%" stopColor="#12050a" />
            </radialGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#m-${uid})`} />
          <g transform="translate(150 150)">
            <ellipse rx="66" ry="86" fill="#a3121f" />
            <ellipse rx="52" ry="70" fill="#c8102e" />
            <path d="M-46 -20 Q-26 -38 -6 -16 Q0 -8 -12 2 Q-34 10 -46 -20" fill="#0b0b0e" />
            <path d="M46 -20 Q26 -38 6 -16 Q0 -8 12 2 Q34 10 46 -20" fill="#0b0b0e" />
            <path d="M-10 34 L0 26 L10 34 L0 44 Z" fill="#0b0b0e" opacity="0.5" />
            <g stroke="#0b0b0e" strokeWidth="2" opacity="0.5">
              <path d="M-20 54 L20 54 M-24 64 L24 64 M-16 74 L16 74" />
            </g>
          </g>
          <rect width="300" height="300" fill="url(#grain)" opacity="0.12" />
        </svg>
      )
    case 'city':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`c-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a3a5e" />
              <stop offset="55%" stopColor="#e07a3f" />
              <stop offset="100%" stopColor="#231620" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#c-${uid})`} />
          <circle cx="205" cy="120" r="26" fill="#ffd08a" opacity="0.9" />
          <g fill="#141821">
            <rect x="0" y="200" width="42" height="100" />
            <rect x="44" y="170" width="34" height="130" />
            <rect x="82" y="215" width="48" height="85" />
            <rect x="134" y="150" width="36" height="150" />
            <rect x="174" y="195" width="40" height="105" />
            <rect x="218" y="165" width="34" height="135" />
            <rect x="256" y="210" width="44" height="90" />
          </g>
          <g fill="#ffd9a0" opacity="0.55">
            {Array.from({ length: 40 }).map((_, i) => (
              <rect key={i} x={6 + ((i * 37) % 284)} y={165 + ((i * 23) % 120)} width="3" height="4" />
            ))}
          </g>
        </svg>
      )
    case 'sunset':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`s-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2a4a" />
              <stop offset="45%" stopColor="#b45a7a" />
              <stop offset="70%" stopColor="#f0a05a" />
              <stop offset="100%" stopColor="#402430" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#s-${uid})`} />
          <circle cx="150" cy="196" r="40" fill="#ffd9a0" opacity="0.85" />
          <g fill="#1a1018" opacity="0.9">
            <path d="M0 240 L40 226 L78 246 L120 230 L170 250 L220 232 L260 248 L300 236 L300 300 L0 300 Z" />
          </g>
          <g stroke="#0e0b10" strokeWidth="2" opacity="0.6">
            <path d="M0 262 L300 262 M0 276 L300 276" />
          </g>
        </svg>
      )
    case 'friends':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`f-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5b7fb0" />
              <stop offset="100%" stopColor="#1b2233" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#f-${uid})`} />
          <circle cx="104" cy="118" r="30" fill="#12151d" />
          <path d="M56 300 C56 210 78 168 104 168 C130 168 152 210 152 300 Z" fill="#12151d" />
          <circle cx="196" cy="126" r="28" fill="#161a24" />
          <path d="M150 300 C150 214 174 174 196 174 C218 174 242 214 242 300 Z" fill="#161a24" />
          <g stroke="#e8c48a" strokeWidth="2" opacity="0.5">
            <path d="M104 148 L104 172 M196 154 L196 180" />
          </g>
        </svg>
      )
    case 'lego':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#2b2f36" />
          <g fill="#8c939c">
            <rect x="60" y="120" width="80" height="60" rx="4" />
            <rect x="150" y="120" width="90" height="60" rx="4" />
            <rect x="105" y="190" width="120" height="60" rx="4" />
          </g>
          <g fill="#b8bfc7">
            <circle cx="80" cy="120" r="10" /><circle cx="110" cy="120" r="10" />
            <circle cx="170" cy="120" r="10" /><circle cx="200" cy="120" r="10" /><circle cx="225" cy="120" r="10" />
            <circle cx="125" cy="190" r="10" /><circle cx="160" cy="190" r="10" /><circle cx="195" cy="190" r="10" />
          </g>
          <g stroke="#6a717a" strokeWidth="2" opacity="0.5">
            <path d="M0 250 L300 250 M0 270 L300 270" />
          </g>
        </svg>
      )
    case 'may':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`y-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8b27a" />
              <stop offset="100%" stopColor="#6b3a22" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#y-${uid})`} />
          <circle cx="150" cy="118" r="46" fill="#2b1710" opacity="0.85" />
          <path d="M74 300 C74 210 110 172 150 172 C190 172 226 210 226 300 Z" fill="#2b1710" opacity="0.85" />
          <path d="M120 108 Q150 74 180 108 Q186 140 150 148 Q114 140 120 108" fill="#3a2117" />
          <g stroke="#ffd9a8" strokeWidth="1.4" opacity="0.4">
            <path d="M104 176 Q150 206 196 176" />
          </g>
        </svg>
      )
    case 'web':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#0a0f18" />
          <g stroke="#9fd7e0" strokeWidth="0.7" opacity="0.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="150" y1="150" x2={150 + 180 * Math.cos((i / 12) * Math.PI * 2)} y2={150 + 180 * Math.sin((i / 12) * Math.PI * 2)} />
            ))}
            {[30, 60, 90, 120, 150].map((r) => (
              <circle key={r} cx="150" cy="150" r={r} fill="none" />
            ))}
          </g>
          <circle cx="150" cy="150" r="6" fill="#c8102e" />
        </svg>
      )
    case 'letter':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#3b332a" />
          <g transform="rotate(-4 150 150)">
            <rect x="52" y="70" width="196" height="160" fill="#f2ead9" />
            <rect x="52" y="70" width="196" height="26" fill="#e2d6c0" />
            <g fill="#8a7a62">
              <rect x="72" y="116" width="120" height="5" />
              <rect x="72" y="132" width="156" height="5" />
              <rect x="72" y="148" width="140" height="5" />
              <rect x="72" y="172" width="90" height="5" />
            </g>
            <circle cx="214" cy="200" r="14" fill="#a3121f" opacity="0.85" />
          </g>
        </svg>
      )
    case 'homecoming':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#1a1626" />
          <circle cx="150" cy="120" r="70" fill="#5b3a7a" opacity="0.35" />
          <g>
            <path d="M150 70 L118 90 L118 190 L150 240 L182 190 L182 90 Z" fill="#23202c" />
            <path d="M150 70 L150 240" stroke="#9a7a3a" strokeWidth="3" />
            <path d="M132 90 L150 106 L168 90" stroke="#c8a45a" strokeWidth="3" fill="none" />
          </g>
          <g fill="#c8a45a" opacity="0.7">
            <circle cx="150" cy="120" r="3" /><circle cx="150" cy="150" r="3" /><circle cx="150" cy="180" r="3" />
          </g>
        </svg>
      )
    case 'coffee':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#4a3527" />
          <ellipse cx="150" cy="236" rx="86" ry="18" fill="#2b1d14" />
          <path d="M92 120 L208 120 L196 232 Q150 244 104 232 Z" fill="#f2ead9" />
          <ellipse cx="150" cy="120" rx="58" ry="14" fill="#3a2418" />
          <ellipse cx="150" cy="120" rx="44" ry="9" fill="#7a4a2a" />
          <g stroke="#f2ead9" strokeWidth="5" opacity="0.65" fill="none">
            <path d="M124 104 Q118 86 128 72" /><path d="M152 104 Q146 82 158 66" /><path d="M178 104 Q172 88 182 76" />
          </g>
          <rect x="188" y="150" width="18" height="40" rx="9" fill="#f2ead9" />
        </svg>
      )
    case 'europe':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`e-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#89a7c9" />
              <stop offset="100%" stopColor="#e5c9a8" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#e-${uid})`} />
          <g fill="#7a4a3a" opacity="0.9">
            <rect x="30" y="150" width="52" height="150" />
            <rect x="88" y="120" width="40" height="180" />
            <rect x="134" y="170" width="60" height="130" />
            <rect x="200" y="140" width="46" height="160" />
          </g>
          <g fill="#3a241c">
            <path d="M80 120 L108 86 L136 120 Z" />
            <path d="M28 150 L56 120 L84 150 Z" />
          </g>
          <g fill="#ffd9a0" opacity="0.7">
            {Array.from({ length: 14 }).map((_, i) => (
              <rect key={i} x={38 + ((i * 29) % 200)} y={168 + ((i * 37) % 100)} width="6" height="9" />
            ))}
          </g>
        </svg>
      )
    case 'neon':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`n-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a0b0e" />
              <stop offset="100%" stopColor="#101a2e" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#n-${uid})`} />
          <g stroke="#5aa9ff" strokeWidth="2" opacity="0.8" fill="none">
            <rect x="26" y="110" width="60" height="40" />
            <rect x="196" y="80" width="70" height="52" />
            <rect x="120" y="180" width="52" height="30" />
          </g>
          <g stroke="#ff6b81" strokeWidth="2" opacity="0.8" fill="none">
            <rect x="60" y="190" width="40" height="60" />
            <rect x="220" y="170" width="44" height="80" />
          </g>
          <g stroke="#5aa9ff" strokeWidth="1" opacity="0.25">
            <path d="M0 250 L300 250 M0 270 L300 270 M0 290 L300 290" />
            <path d="M60 0 L60 300 M140 0 L140 300 M230 0 L230 300" />
          </g>
          <circle cx="150" cy="150" r="4" fill="#ff6b81" />
        </svg>
      )
    case 'rooftop':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#070b14" />
          <circle cx="228" cy="66" r="22" fill="#ff6b81" opacity="0.5" />
          <g fill="#0d1524">
            <rect x="0" y="170" width="46" height="130" />
            <rect x="50" y="140" width="36" height="160" />
            <rect x="90" y="190" width="50" height="110" />
            <rect x="146" y="160" width="40" height="140" />
            <rect x="190" y="200" width="46" height="100" />
            <rect x="240" y="150" width="60" height="150" />
          </g>
          <g fill="#ffcf7a" opacity="0.6">
            {Array.from({ length: 26 }).map((_, i) => (
              <rect key={i} x={8 + ((i * 41) % 284)} y={160 + ((i * 29) % 120)} width="4" height="6" />
            ))}
          </g>
          <g stroke="#5aa9ff" strokeWidth="1" opacity="0.25">
            <path d="M0 230 L300 230" />
          </g>
        </svg>
      )
    case 'grad':
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`g-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a1a4a" />
              <stop offset="100%" stopColor="#0a1020" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#g-${uid})`} />
          <g transform="translate(150 150)">
            <rect x="-46" y="-26" width="92" height="12" fill="#e8c46a" />
            <path d="M-56 -26 L0 -52 L56 -26 L0 0 Z" fill="#1c1c2a" stroke="#e8c46a" strokeWidth="2" />
            <path d="M0 -52 L0 -26" stroke="#e8c46a" strokeWidth="2" />
            <circle cx="0" cy="40" r="24" fill="#161a28" stroke="#e8c46a" strokeWidth="2" />
            <path d="M-14 40 L14 40" stroke="#e8c46a" strokeWidth="2" />
          </g>
        </svg>
      )
    case 'apartment':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#22303f" />
          <rect x="62" y="110" width="120" height="140" fill="#4a5a6a" />
          <rect x="80" y="130" width="34" height="40" fill="#ffd98a" />
          <rect x="130" y="130" width="34" height="40" fill="#ffd98a" />
          <rect x="80" y="186" width="34" height="40" fill="#2a3644" />
          <rect x="192" y="150" width="52" height="100" fill="#37485a" />
          <circle cx="230" cy="200" r="3" fill="#ffd98a" />
          <path d="M0 250 L300 250" stroke="#111a24" strokeWidth="8" />
        </svg>
      )
    case 'porch':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#0c1220" />
          <rect x="80" y="60" width="140" height="160" fill="#131c2c" />
          <rect x="100" y="80" width="44" height="52" fill="#2a3a52" />
          <path d="M212 150 L240 150 L240 220 L212 220 Z" fill="#3a2a18" />
          <circle cx="226" cy="132" r="12" fill="#ffcf7a" opacity="0.95" />
          <path d="M226 132 L280 96 M226 132 L280 132 M226 132 L270 176" stroke="#ffcf7a" strokeWidth="14" opacity="0.12" />
          <rect x="188" y="150" width="8" height="16" fill="#1c2638" />
        </svg>
      )
    case 'bugle':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#1a1012" />
          <rect x="40" y="60" width="220" height="180" fill="#e8e4d8" />
          <rect x="56" y="76" width="188" height="18" fill="#a3121f" />
          <g fill="#3a332e">
            <rect x="56" y="106" width="120" height="6" />
            <rect x="56" y="120" width="150" height="4" />
            <rect x="56" y="130" width="140" height="4" />
            <rect x="56" y="146" width="80" height="60" fill="#c9c2b2" />
            <rect x="146" y="146" width="98" height="4" />
            <rect x="146" y="156" width="90" height="4" />
            <rect x="146" y="166" width="96" height="4" />
          </g>
          <text x="150" y="40" textAnchor="middle" fill="#e8e4d8" fontSize="16" fontWeight="700" fontFamily="Helvetica">DAILY BUGLE</text>
        </svg>
      )
    case 'fire':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#0d0a0a" />
          <g fill="#2a1414">
            <rect x="20" y="120" width="70" height="180" />
            <rect x="100" y="90" width="60" height="210" />
            <rect x="170" y="140" width="50" height="160" />
            <rect x="230" y="110" width="50" height="190" />
          </g>
          <g fill="#ff7a1f" opacity="0.85">
            <path d="M100 90 Q120 50 140 90 Q150 70 160 90 L160 300 L100 300 Z" opacity="0.4" />
            <path d="M60 200 Q80 150 100 200 Q110 180 120 200 Z" opacity="0.6" />
          </g>
          <g fill="#ffd08a" opacity="0.6">
            {Array.from({ length: 24 }).map((_, i) => (
              <circle key={i} cx={30 + ((i * 53) % 260)} cy={40 + ((i * 31) % 160)} r={1.5} />
            ))}
          </g>
        </svg>
      )
    case 'podcast':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#141018" />
          <circle cx="150" cy="150" r="70" fill="none" stroke="#7b3fa0" strokeWidth="2" opacity="0.6" />
          <g stroke="#c084fc" strokeWidth="4" strokeLinecap="round">
            <path d="M90 150 L100 120 L110 176 L120 100 L130 190 L140 120 L150 170 L160 110 L170 186 L180 130 L190 160 L200 140 L210 150" />
          </g>
          <circle cx="150" cy="150" r="3" fill="#fff" />
        </svg>
      )
    case 'kingpin':
      return (
        <svg {...common} aria-hidden>
          <rect width="300" height="300" fill="#100c10" />
          <g fill="#1c1420">
            <rect x="40" y="90" width="220" height="210" />
          </g>
          <g stroke="#a3121f" strokeWidth="2" opacity="0.7" fill="none">
            <path d="M60 130 L240 130 M60 180 L240 180 M60 230 L240 230" />
            <path d="M100 100 L100 300 M150 100 L150 300 M200 100 L200 300" />
          </g>
          <circle cx="150" cy="80" r="26" fill="#2a1a24" />
          <path d="M110 300 C110 220 130 190 150 190 C170 190 190 220 190 300 Z" fill="#2a1a24" />
        </svg>
      )
    default:
      return (
        <svg {...common} aria-hidden>
          <defs>
            <linearGradient id={`d-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4a5a78" />
              <stop offset="100%" stopColor="#141a26" />
            </linearGradient>
          </defs>
          <rect width="300" height="300" fill={`url(#d-${uid})`} />
        </svg>
      )
  }
}

/* ----------------------------------------------------------- pixel spider */
export function PixelSpider({ size = 28, color = '#ff3b4e' }) {
  const p = size / 11
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" aria-hidden style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
      <g fill={color}>
        <rect x="5" y="4" width="1" height="3" />
        <rect x="4" y="3" width="3" height="1" />
        <rect x="3" y="5" width="5" height="1" />
        <rect x="5" y="3" width="1" height="1" />
        <rect x="2" y="2" width="1" height="1" />
        <rect x="8" y="2" width="1" height="1" />
        <rect x="1" y="4" width="1" height="1" />
        <rect x="9" y="4" width="1" height="1" />
        <rect x="1" y="7" width="1" height="1" />
        <rect x="9" y="7" width="1" height="1" />
        <rect x="2" y="8" width="1" height="1" />
        <rect x="8" y="8" width="1" height="1" />
        <rect x="3" y="9" width="1" height="1" />
        <rect x="7" y="9" width="1" height="1" />
      </g>
    </svg>
  )
}

export function SpiderEmblem({ size = 80, color = 'rgba(255,255,255,0.1)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <g fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
        <ellipse cx="50" cy="56" rx="10" ry="16" fill={color} stroke="none" />
        <circle cx="50" cy="32" r="7" fill={color} stroke="none" />
        <path d="M40 46 L18 30 M40 54 L12 52 M40 62 L18 76 M60 46 L82 30 M60 54 L88 52 M60 62 L82 76" />
        <path d="M42 70 L34 86 M58 70 L66 86" />
      </g>
    </svg>
  )
}
