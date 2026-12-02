import React, { createContext, useContext } from 'react'

export const LangContext = createContext({ lang: 'orig', setLang: () => {} })
export const useLang = () => useContext(LangContext)

/** pick the Korean text only when the app is in 번역 mode */
export const tr = (lang, orig, ko) => (lang === 'ko' && ko ? ko : orig)

/** English by default, Korean only in 번역 mode */
export const L = (lang, en, ko) => (lang === 'ko' ? (ko ?? en) : (en ?? ko))

export function LangToggle({ era = '2016', variant }) {
  const { lang, setLang } = useLang()
  const ko = lang === 'ko'
  const is16 = era === '2016'
  const is30 = era === '2030'
  const wall = variant === 'wall'
  return (
    <button
      type="button"
      onClick={() => setLang(ko ? 'orig' : 'ko')}
      className="tap grid place-items-center font-semibold"
      aria-pressed={ko}
      title={ko ? '영어 원문 보기' : '한국어 번역 보기'}
      style={wall ? {
        height: 21,
        minWidth: 48,
        padding: '0 7px',
        borderRadius: 11,
        border: '1px solid rgba(255,255,255,0.5)',
        background: 'rgba(8,16,38,0.42)',
        backdropFilter: 'blur(6px)',
        color: 'rgba(255,255,255,0.95)',
        fontSize: 10.5,
        letterSpacing: '0.02em',
        boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
      } : {
        height: is16 ? 26 : 28,
        minWidth: is16 ? 58 : 62,
        padding: '0 7px',
        borderRadius: is16 ? 5 : 8,
        border: is16 ? '1px solid #1a4e6c' : is30 ? '1px solid rgba(90,169,255,0.4)' : '0.5px solid rgba(0,0,0,0.14)',
        background: is16 ? 'linear-gradient(180deg,#ffffff,#eef4f3)' : is30 ? 'rgba(90,169,255,0.06)' : 'rgba(120,120,128,0.12)',
        color: is16 ? '#1a4e6c' : is30 ? '#a8c8ff' : '#0a84ff',
        fontSize: is16 ? 12 : 10,
        letterSpacing: '0.02em',
        boxShadow: is16 ? 'inset 0 1px 0 #fff, 0 1px 1px rgba(0,0,0,0.12)' : 'none',
      }}
    >
      {ko ? '가 ⇄ A' : 'A ⇄ 가'}
    </button>
  )
}
