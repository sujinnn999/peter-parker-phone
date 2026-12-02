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
    /* One UI 6/7 dark — Galaxy Z Flip: true black, soft grey surfaces, Samsung blue */
    bg: '#0a0b0e',
    bg2: '#111318',
    panel: '#15171c',
    panel2: '#1b1e24',
    ink: '#f2f4f8',
    sub: '#8b93a1',
    nav: 'rgba(10,11,14,0.82)',
    navText: '#f2f4f8',
    accent: '#3d8bfd',
    accent2: '#ff6b81',
    accentInk: '#ffffff',
    bubbleIn: '#1d2027',
    bubbleOut: '#1f5fd6',
    bubbleTextIn: '#e9edf5',
    bubbleTextOut: '#ffffff',
    border: 'rgba(255,255,255,0.12)',
    soft: '#15181e',
    radius: 22,
    font: '"SamsungOne", "Samsung One UI", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple SD Gothic Neo", sans-serif',
    dark: true,
  },
}

export const WALL30 = {
  /* Galaxy Z Flip: near-black navy, one soft blue-violet floral silhouette */
  base: 'radial-gradient(118% 78% at 50% 14%, #121a33 0%, #0a0f1e 42%, #04060d 100%)',
  glow: '#5d6bff',
  petalIn: '#cbc4ff',
  petalMid: '#7b84ff',
  petalOut: '#3f4cd6',
  petalTip: '#161c74',
}

export const WALL24 = {
  /* iPhone 12 Pro default wallpaper (iOS 14) */
  base: '#e8601f',
  sky1: '#f0a13a',
  sky2: '#ef7620',
  sky3: '#e94b26',
  sky4: '#cf322e',
  ribbon1: '#efe7f4',
  ribbon2: '#d9d1ef',
  blue1: '#204ec0',
  blue2: '#2f6bdc',
  violet1: '#7b32b6',
  violet2: '#b845a0',
}

export const FRAME = {
  '2016': { w: 404, h: 720, top: 72, left: 34, sw: 336, sh: 504 },
  '2024': { w: 432, h: 862, top: 14, left: 14, sw: 404, sh: 824 },
  '2030': { w: 400, h: 840, top: 8, left: 8, sw: 384, sh: 824 },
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
