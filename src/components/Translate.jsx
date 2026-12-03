import React, { useState } from 'react'
import { Languages, Loader2 } from 'lucide-react'
import { useLang } from './Lang'
import { detectTarget, translateText } from '../lib/translate'

/**
 * One note's translate state. Nothing is fetched until the visitor asks, so a
 * board full of Korean notes costs an English reader nothing until they tap.
 */
export function useTranslatable(source) {
  const [state, setState] = useState({ on: false, loading: false, out: '', failed: false })

  const toggle = async () => {
    if (state.loading) return
    if (state.on) {
      setState((s) => ({ ...s, on: false, failed: false }))
      return
    }
    if (state.out) {
      setState((s) => ({ ...s, on: true, failed: false }))
      return
    }
    setState((s) => ({ ...s, loading: true, failed: false }))
    try {
      const out = await translateText(source, detectTarget(source))
      setState({ on: true, loading: false, out, failed: false })
    } catch {
      setState((s) => ({ ...s, loading: false, failed: true }))
    }
  }

  return { ...state, toggle }
}

/**
 * Renders `text` (or the translation, once loaded) through `render`, with the
 * toggle right under it. `tint` colours the button to the era it sits in.
 */
export default function Translatable({
  text,
  render,
  className = '',
  buttonClassName = '',
  tint,
  dark = false,
  compact = false,
}) {
  const { lang } = useLang()
  const t = useTranslatable(text)
  const dest = detectTarget(text)
  const ko = lang === 'ko'

  const label = t.loading
    ? ko
      ? '번역 중…'
      : 'Translating…'
    : t.on
      ? ko
        ? '원문 보기'
        : 'Show original'
      : dest === 'en'
        ? ko
          ? '영어로 번역'
          : 'Translate to English'
        : ko
          ? '한국어로 번역'
          : 'Translate to Korean'

  const shown = t.on && t.out ? t.out : text
  const color = tint || (dark ? '#a8c8ff' : '#0a84ff')
  const bg = dark ? 'rgba(90,169,255,0.10)' : 'rgba(10,132,255,0.08)'
  const border = dark ? '1px solid rgba(90,169,255,0.28)' : '1px solid rgba(10,132,255,0.22)'

  return (
    <div className={className}>
      {render ? (
        render(shown)
      ) : (
        <span style={{ whiteSpace: 'pre-wrap' }}>{shown}</span>
      )}
      <div className={`mt-1 flex flex-wrap items-center gap-1.5 ${compact ? 'gap-1' : ''}`}>
        <button
          type="button"
          onClick={t.toggle}
          disabled={t.loading}
          aria-pressed={t.on}
          className={`tap inline-flex items-center gap-1 rounded-full font-medium ${buttonClassName}`}
          style={{
            background: t.on ? bg : 'transparent',
            border,
            color,
            fontSize: 9.5,
            lineHeight: 1.2,
            padding: '2px 7px',
            opacity: t.loading ? 0.7 : 1,
          }}
        >
          {t.loading ? <Loader2 size={9.5} className="animate-spin" /> : <Languages size={9.5} />}
          <span>{label}</span>
        </button>
        {t.failed && (
          <span
            className="text-[8.5px] leading-snug"
            style={{ color: dark ? 'rgba(255,170,180,0.85)' : '#b4442f' }}
            role="status"
          >
            {ko
              ? '번역을 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.'
              : 'Couldn’t load a translation. Please try again in a moment.'}
          </span>
        )}
      </div>
    </div>
  )
}
