import React from 'react'
import { AppIcon, SpiderEmblem, PhotoArt, PixelSpider } from './Art'
import { Radar } from 'lucide-react'
import { StatusBar } from './Chrome'
import { HomeIndicator } from './Chrome'
import { T } from './theme'
import { LangToggle } from './Lang'
import { useLang, L } from './Lang'
import { APP_META } from './Art'
import Wall2016 from './Wall2016'

function HomeWallpaper({ era }) {
  if (era === '2016') return <Wall2016 />
  if (era === '2030') {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(170deg,#1d2637 0%,#121a29 36%,#0b101a 66%,#070a10 100%)' }}>
        <div
          className="absolute"
          style={{
            left: '-34%',
            top: '-10%',
            width: '150%',
            height: '66%',
            background:
              'conic-gradient(from 200deg at 52% 44%, rgba(150,184,255,0.28) 0deg, rgba(226,235,255,0.10) 62deg, rgba(66,92,140,0.24) 132deg, rgba(9,13,22,0) 214deg)',
            filter: 'blur(34px)',
            transform: 'rotate(-6deg)',
          }}
        />
        <div className="absolute rounded-full" style={{ right: '-30%', top: '42%', width: '110%', height: '46%', background: 'radial-gradient(closest-side, rgba(160,182,216,0.16), rgba(20,28,44,0) 72%)', filter: 'blur(24px)' }} />
        <div className="absolute inset-x-0 bottom-0" style={{ height: '38%', background: 'linear-gradient(180deg, rgba(6,8,12,0) 0%, rgba(6,8,12,0.42) 60%, rgba(4,6,10,0.72) 100%)' }} />
      </div>
    )
  }
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(170deg,#2b3352 0%,#4a3757 40%,#2a2f45 70%,#151821 100%)' }}>
      <div className="absolute left-[-10%] top-[5%] h-52 w-52 rounded-full" style={{ background: 'radial-gradient(circle,#ff9d6e55,transparent 65%)' }} />
      <div className="absolute right-[-10%] top-[24%] h-56 w-56 rounded-full" style={{ background: 'radial-gradient(circle,#6a8cff55,transparent 65%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.35))' }} />
    </div>
  )
}

export default function HomeScreen({ era, meta, onOpen, badgeFor }) {
  const theme = T[era]
  const { lang } = useLang()
  const gridApps = meta.apps.filter((a) => !(meta.dock || []).includes(a))
  const is16 = era === '2016'
  const is30 = era === '2030'
  const cols = 4
  const iconSize = is16 ? 52 : is30 ? 50 : 54

  return (
    <div className="absolute inset-0 z-10 overflow-hidden">
      <HomeWallpaper era={era} />
      <div className="relative z-10 flex h-full flex-col text-white">
        <StatusBar era={era} light />
        {/* One UI clock + weather */}
        {is30 && (
          <div className="px-5 pt-2">
            <div className="flex items-start justify-between">
              <div>
                <div style={{ fontSize: 46, lineHeight: '50px', fontWeight: 300, letterSpacing: '-0.035em', color: '#ffffff' }}>00:03</div>
                <div className="mt-0.5 text-[13px]" style={{ color: 'rgba(255,255,255,0.72)' }}>{L(lang, 'Tuesday, June 25', '6월 25일 화요일')}</div>
              </div>
              <div className="mt-1 flex flex-col items-end">
                <div className="flex items-baseline gap-1">
                  <span style={{ fontSize: 30, fontWeight: 300 }}>21°</span>
                </div>
                <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.58)' }}>{L(lang, 'Partly cloudy', '구름 조금')}</div>
                <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.38)' }}>{L(lang, 'Queens · 18° / 24°', '퀸즈 · 18° / 24°')}</div>
              </div>
            </div>

            <div
              className="mt-3 flex items-center gap-3 rounded-[24px] px-4 py-3"
              style={{ background: 'linear-gradient(150deg, rgba(255,255,255,0.13), rgba(255,255,255,0.05))', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(22px)' }}
            >
              <div className="grid h-10 w-10 place-items-center" style={{ borderRadius: 999, background: 'linear-gradient(160deg,#8fbcff,#4c7bd6)' }}>
                <Radar size={17} color="#ffffff" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-semibold">{L(lang, 'Spider-sense', '스파이더 센스')}</div>
                <div className="mt-0.5 truncate text-[10.5px]" style={{ color: 'rgba(255,255,255,0.56)' }}>
                  {L(lang, '2 hostiles · 44th St · 0.4 mi', '적성 2명 · 44번가 · 0.4마일')}
                </div>
              </div>
              <div className="relative h-10 w-10 shrink-0">
                <div className="absolute inset-0 rounded-full" style={{ border: '1px solid rgba(120,170,255,0.35)' }} />
                <div className="absolute inset-2 rounded-full" style={{ border: '1px solid rgba(120,170,255,0.22)' }} />
                <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: '#ff6b81' }} />
                <div className="anim-radar absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, rgba(120,170,255,0.28), transparent 92deg)' }} />
              </div>
            </div>
          </div>
        )}
        {!is16 && !is30 && (
          <div className="px-6 pt-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Wednesday, July 3</div>
            <div className="mt-1 text-[26px] font-light leading-tight text-white">{L(lang, 'Wednesday, July 3', '7월 3일 수요일')}</div>
            <div className="mt-3 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', border: '0.5px solid rgba(255,255,255,0.18)' }}>
              <div className="text-[9px] uppercase tracking-[0.16em] text-white/55">{L(lang, 'Up next', '다음 일정')}</div>
              <div className="mt-0.5 flex items-center justify-between text-[12px] text-white">
                <span>{L(lang, 'Explain it to MJ', 'MJ에게 설명하기')}</span>
                <span className="text-white/60">16:30</span>
              </div>
            </div>
          </div>
        )}

        {/* app grid */}
        <div className={`flex-1 ${is30 ? 'px-4 pt-5' : is16 ? 'px-4 pt-5' : 'px-5 pt-6'} overflow-y-auto no-scrollbar`}>
          <div
            className="mx-auto grid justify-items-center"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))`, gap: is16 ? '14px 2px' : is30 ? '16px 2px' : '20px 2px' }}
          >
            {gridApps.map((id) => (
              <AppIcon key={id} app={id} era={era} size={iconSize} onClick={() => onOpen(id)} badge={badgeFor?.(id)} />
            ))}
          </div>
          {!is16 && !is30 && (
            <button type="button" onClick={() => onOpen('photos')} className="tap relative mt-5 block w-full overflow-hidden rounded-2xl text-left" style={{ height: 178 }}>
              <PhotoArt kind="sunset" id="home24" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.72))' }} />
              <div className="absolute inset-x-3 bottom-2.5">
                <div className="text-[7px] tracking-[0.2em] text-white/60">{L(lang, 'Recents · June 24', '최근 항목 · 6월 24일')}</div>
                <div className="mt-0.5 text-[12px] font-medium text-white">{L(lang, 'The day I came home · Queens', '집으로 돌아온 날 · Queens')}</div>
              </div>
            </button>
          )}
          {is30 && (
            <div className="mt-4 space-y-2.5 px-1 pb-2">
              <div className="rounded-[22px] px-4 py-3" style={{ background: 'linear-gradient(150deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))', border: '1px solid rgba(255,255,255,0.11)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold">{L(lang, 'Threat level', '위협 수준')}</span>
                  <span className="text-[10.5px]" style={{ color: '#ff9aa9' }}>{L(lang, 'Elevated', '주의')}</span>
                </div>
                <div className="mt-2 h-[5px] overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }}>
                  <div style={{ width: '62%', height: '100%', background: 'linear-gradient(90deg,#5aa9ff,#ff6b81)', borderRadius: 99 }} />
                </div>
              </div>
              <div className="rounded-[22px] px-4 py-3" style={{ background: 'linear-gradient(150deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))', border: '1px solid rgba(255,255,255,0.09)' }}>
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span>{L(lang, 'Tonight', '오늘 밤')}</span>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>00:03</span>
                </div>
                <div className="mt-1.5 space-y-1 text-[10.5px]" style={{ color: 'rgba(255,255,255,0.58)' }}>
                  <div className="flex justify-between"><span>{L(lang, '44th St · pursuit', '44번가 · 추격')}</span><span>22:41</span></div>
                  <div className="flex justify-between"><span>{L(lang, 'Midtown · structure fire', '미드타운 · 화재')}</span><span>23:58</span></div>
                  <div className="flex justify-between" style={{ color: '#ff9aa9' }}><span>{L(lang, 'DeWolff · scanner ping', '드울프 · 무전 수신')}</span><span>00:03</span></div>
                </div>
              </div>
            </div>
          )}
          {is16 && (
            <div className="mt-5 px-2">
              <div className="relative mx-auto w-[236px] -rotate-2 rounded-[2px] px-3 pb-2 pt-2.5" style={{ background: 'linear-gradient(180deg,#fdf6c9,#efe1a0)', boxShadow: '0 8px 18px rgba(0,0,0,0.45)' }}>
                <div className="absolute -top-1.5 left-1/2 h-3 w-12 -translate-x-1/2 rotate-1 bg-white/35" />
                <div className="text-[7px] tracking-[0.18em] text-[#8a7c46]">10 / 08 · SAT</div>
                <div className="mt-0.5 text-[11px] font-bold text-[#4a4326]">HOMECOMING</div>
                <div className="text-[8.5px] leading-snug text-[#6a5f38]">{L(lang, 'Pickup at 7 · tie (clip-on) · Liz', '7시 픽업 · 넥타이(클립온) · 리즈')}<br />{L(lang, 'Patrol 8th Ave for 30 minutes after.', '끝나고 8번가 순찰 30분만.')}</div>
              </div>
              <div className="relative mx-auto mt-4 w-[204px] rotate-1 rounded-[2px] px-3 pb-2 pt-2.5" style={{ background: 'linear-gradient(180deg,#cfe8d8,#a9cdb8)', boxShadow: '0 8px 18px rgba(0,0,0,0.4)' }}>
                <div className="absolute -top-1.5 left-1/2 h-3 w-10 -translate-x-1/2 bg-white/30" />
                <div className="text-[8px] font-semibold text-[#2f4a3a]">MAY</div>
                <div className="text-[8.5px] leading-snug text-[#3f5a48]">{L(lang, '“Home by 10. For real.”', '“10시까지. 진짜로.”')}<br />{L(lang, '— and ask her to get shawarma', '— 그리고 랍 먹자고 하기')}</div>
              </div>
            </div>
          )}

        </div>

        {/* page dots + language */}
        <div className="relative flex justify-center gap-1.5 pb-1.5 pt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {!is30 && <span className="h-1.5 w-1.5 rounded-full bg-white/35" />}
          <div className="absolute right-2 -top-[7px]">
            <LangToggle era={era} variant="wall" />
          </div>
        </div>

        {/* dock — iOS 6 trapezoid metallic shelf */}
        {is16 && (
          <div className="px-3 pb-2">
            <div className="relative" style={{ height: 94 }}>
              <div
                className="absolute inset-x-0 bottom-0"
                style={{
                  height: 80,
                  clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
                  background:
                    'linear-gradient(180deg, rgba(214,232,255,0.62) 0%, rgba(150,178,226,0.50) 12%, rgba(74,104,166,0.58) 48%, rgba(24,42,84,0.78) 100%)',
                  borderTop: '1px solid rgba(226,240,255,0.85)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -10px 18px rgba(4,10,28,0.42), 0 -2px 10px rgba(0,0,0,0.30)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0"
                style={{
                  height: 80,
                  clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
                  background:
                    'linear-gradient(101deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.05) 22%, rgba(255,255,255,0) 44%, rgba(255,255,255,0.12) 62%, rgba(255,255,255,0) 78%)',
                }}
              />
              <div className="relative flex items-end justify-around px-2.5 pb-1.5" style={{ paddingTop: 6 }}>
                {(meta.dock || []).map((id) => (
                  <AppIcon key={id} app={id} era={era} size={48} onClick={() => onOpen(id)} badge={badgeFor?.(id)} />
                ))}
              </div>
            </div>
          </div>
        )}
        {!is16 && !is30 && (
          <div className="px-4 pb-4">
            <div
              className="flex items-start justify-around rounded-[26px] px-2 py-3"
              style={{ background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(20px)', border: '0.5px solid rgba(255,255,255,0.2)' }}
            >
              {(meta.dock || []).map((id) => (
                <AppIcon key={id} app={id} era={era} size={50} onClick={() => onOpen(id)} badge={badgeFor?.(id)} />
              ))}
            </div>
          </div>
        )}
        {/* One UI dock */}
        {is30 && (
          <div className="px-3 pb-2">
            <div
              className="flex items-center justify-around rounded-[30px] px-2 py-2.5"
              style={{ background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.10)' }}
            >
              {(meta.dock || []).map((id) => (
                <AppIcon key={id} app={id} era={era} size={50} label={false} onClick={() => onOpen(id)} badge={badgeFor?.(id)} />
              ))}
            </div>
          </div>
        )}
        <HomeIndicator era={era} />
      </div>
    </div>
  )
}
