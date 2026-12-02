import React, { createContext, useContext } from 'react'

export const LangContext = createContext({ lang: 'orig', setLang: () => {} })
export const useLang = () => useContext(LangContext)

/** pick the Korean text only when the app is in 번역 mode */
export const tr = (lang, orig, ko) => (lang === 'ko' && ko ? ko : orig)

export function LangToggle({ era = '2016' }) {
  const { lang, setLang } = useLang()
  const ko = lang === 'ko'
  const is16 = era === '2016'
  const is30 = era === '2030'
  return (
    <button
      type="button"
      onClick={() => setLang(ko ? 'orig' : 'ko')}
      className="tap grid place-items-center font-semibold"
      aria-pressed={ko}
      title={ko ? '영어 원문 보기' : '한국어 번역 보기'}
      style={{
        height: is16 ? 26 : 28,
        minWidth: is16 ? 58 : 62,
        padding: '0 7px',
        borderRadius: is16 ? 5 : 8,
        border: is16 ? '1px solid #1a4e6c' : is30 ? '1px solid rgba(0,229,255,0.4)' : '0.5px solid rgba(0,0,0,0.14)',
        background: is16 ? 'linear-gradient(180deg,#ffffff,#eef4f3)' : is30 ? 'rgba(0,229,255,0.06)' : 'rgba(120,120,128,0.12)',
        color: is16 ? '#1a4e6c' : is30 ? '#7ef0ff' : '#0a84ff',
        fontSize: is16 ? 12 : 10,
        letterSpacing: '0.02em',
        boxShadow: is16 ? 'inset 0 1px 0 #fff, 0 1px 1px rgba(0,0,0,0.12)' : 'none',
      }}
    >
      {ko ? '가 ⇄ A' : 'A ⇄ 가'}
    </button>
  )
}
