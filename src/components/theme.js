export const T = {
  '2016': {
    bg: '#ffffff',
    bg2: '#f2f2f2',
    panel: '#ffffff',
    panel2: '#f7f7f7',
    ink: '#111111',
    sub: '#8a8a8f',
    nav: 'linear-gradient(180deg,#f9f9f9 0%,#e6e6e6 49%,#d8d8d8 51%,#efefef 100%)',
    navText: '#111111',
    accent: '#1a4e6c',
    accent2: '#2a6a8c',
    accentInk: '#ffffff',
    bubbleIn: '#ebebeb',
    bubbleOut: '#1a4e6c',
    bubbleTextIn: '#1a1a1a',
    bubbleTextOut: '#ffffff',
    border: '#c9c9c9',
    soft: '#f0f0f0',
    radius: 2,
    font: '"Helvetica Neue", Helvetica, "Apple SD Gothic Neo", sans-serif',
    dark: false,
  },
  '2024': {
    bg: '#f2f2f7',
    bg2: '#e8e8ee',
    panel: '#ffffff',
    panel2: '#f7f7fa',
    ink: '#0b0b0d',
    sub: '#8a8a8f',
    nav: 'rgba(250,250,252,0.86)',
    navText: '#0b0b0d',
    accent: '#0a84ff',
    accent2: '#0a84ff',
    accentInk: '#ffffff',
    bubbleIn: '#e9e9eb',
    bubbleOut: '#0a84ff',
    bubbleTextIn: '#0b0b0d',
    bubbleTextOut: '#ffffff',
    border: '#d6d6dc',
    soft: '#ececf1',
    radius: 14,
    font: '"Helvetica Neue", Helvetica, "Apple SD Gothic Neo", sans-serif',
    dark: false,
  },
  '2030': {
    bg: '#04070d',
    bg2: '#08101c',
    panel: '#0a1422',
    panel2: '#0d1b2c',
    ink: '#d9f6ff',
    sub: '#6c8ea3',
    nav: 'rgba(4,7,13,0.88)',
    navText: '#d9f6ff',
    accent: '#00e5ff',
    accent2: '#ff2d78',
    accentInk: '#00151b',
    bubbleIn: '#101d2d',
    bubbleOut: '#0d4653',
    bubbleTextIn: '#cfeeff',
    bubbleTextOut: '#eafcff',
    border: '#15384d',
    soft: '#0b1a29',
    radius: 16,
    font: '"SF Mono", Menlo, Consolas, "Apple SD Gothic Neo", monospace',
    dark: true,
  },
}

export const FRAME = {
  '2016': { w: 404, h: 720, top: 72, left: 34, sw: 336, sh: 504 },
  '2024': { w: 432, h: 862, top: 14, left: 14, sw: 404, sh: 824 },
  '2030': { w: 424, h: 930, top: 12, left: 10, sw: 404, sh: 900 },
}

export const pad2 = (n) => String(n).padStart(2, '0')

export const fmtDuration = (s) => `${pad2(Math.floor(s / 60))}:${pad2(Math.floor(s % 60))}`

export const dateParts = (iso) => {
  const [y, m, d] = iso.split('-')
  return { y, m: Number(m), d: Number(d) }
}

const DOW_KO = ['일', '월', '화', '수', '목', '금', '토']
const DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const dayOfWeek = (iso, lang = 'orig') => {
  const d = new Date(`${iso}T12:00:00`)
  return (lang === 'ko' ? DOW_KO : DOW_EN)[d.getDay()]
}

export const dateLabel = (iso, withYear = true, lang = 'orig') => {
  const { y, m, d } = dateParts(iso)
  return `${withYear ? `${y}. ` : ''}${m}. ${d}. (${dayOfWeek(iso, lang)})`
}

export const shortDate = (iso) => {
  const { m, d } = dateParts(iso)
  return `${m}/${d}`
}
