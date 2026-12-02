import React from 'react'
import { AppIcon, SpiderEmblem, PhotoArt, PixelSpider } from './Art'
import { StatusBar } from './Chrome'
import { HomeIndicator } from './Chrome'
import { T } from './theme'
import { APP_META } from './Art'

function HomeWallpaper({ era }) {
  if (era === '2016') {
    return (
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#243a58 0%,#101a2a 55%,#06080d 100%)' }}>
        <div className="absolute left-1/2 top-[20%] -translate-x-1/2 opacity-[0.09]">
          <SpiderEmblem size={230} color="#fff" />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 0.5px, transparent 0.5px)', backgroundSize: '5px 5px', opacity: 0.16 }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(255,255,255,0.08) 0%, transparent 35%)' }} />
      </div>
    )
  }
  if (era === '2030') {
    return (
      <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 60% at 50% 0%, #102033 0%, #050a12 55%, #02040a 100%)' }}>
        <div className="hud-grid absolute inset-0 opacity-50" />
        <div className="absolute -left-10 top-40 h-48 w-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.15), transparent 65%)' }} />
        <div className="absolute -right-14 top-10 h-56 w-56 rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.14), transparent 65%)' }} />
        <div className="scanlines absolute inset-0 opacity-40" />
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
        {/* widget / clock */}
        {is30 && (
          <div className="px-5 pt-4">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[9px] tracking-[0.32em] text-[#6c8ea3]">PETER OS // NIGHT SHIFT</div>
                <div className="neon-text mt-1 text-[38px] font-light leading-none" style={{ fontFamily: T['2030'].font }}>00:03</div>
                <div className="mt-1 text-[10px] text-[#8ab9c9]">6월 25일 화요일 · HELL’S KITCHEN</div>
              </div>
              <div className="mb-1 flex flex-col items-end gap-1 text-[8.5px] tracking-[0.15em] text-[#6c8ea3]">
                <span className="rounded border border-[#ff2d78]/40 px-1.5 py-0.5 text-[#ff7aa2]">ALERT · DISPATCH</span>
                <span>18% · CHARGE NOW</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg,#00e5ff00,#00e5ff66,#00e5ff00)' }} />
              <span className="text-[8px] tracking-[0.28em] text-[#00e5ff]/70">SPIDER-MAN · ACTIVE</span>
              <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg,#00e5ff00,#00e5ff66,#00e5ff00)' }} />
            </div>
          </div>
        )}
        {!is16 && !is30 && (
          <div className="px-6 pt-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Wednesday, July 3</div>
            <div className="mt-1 text-[26px] font-light leading-tight text-white">7월 3일 수요일</div>
            <div className="mt-3 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', border: '0.5px solid rgba(255,255,255,0.18)' }}>
              <div className="text-[9px] uppercase tracking-[0.16em] text-white/55">다음 일정</div>
              <div className="mt-0.5 flex items-center justify-between text-[12px] text-white">
                <span>MJ에게 설명하기</span>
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
          {is16 && (
            <div className="mt-4 px-2">
              <div className="mb-1 flex items-center justify-between text-[8px] text-white/50">
                <span>최근 사진</span>
                <button type="button" onClick={() => onOpen('photos')} className="underline decoration-white/30">모두 보기</button>
              </div>
              <button type="button" onClick={() => onOpen('photos')} className="tap relative block h-[92px] w-full overflow-hidden rounded-[2px] border border-white/25">
                <PhotoArt kind="city" id="h16-city" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.65))' }} />
                <span className="absolute inset-x-2 bottom-1 text-left text-[8px] text-white/85">퀸즈 · 10월 8일 · 해질녘</span>
              </button>
              <button type="button" onClick={() => onOpen('messages')} className="tap mt-2 flex w-full items-center gap-2 rounded-[2px] border border-white/20 px-2 py-1.5 text-left" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <span className="text-[11px]">🎙</span>
                <span className="flex-1 text-[8.5px] text-white/75">미확인 음성사서함 3건 · 네드 2, 미셸 1</span>
                <span className="text-[8px] text-white/45">›</span>
              </button>
            </div>
          )}
          {!is16 && !is30 && (
            <button type="button" onClick={() => onOpen('photos')} className="tap relative mt-5 block w-full overflow-hidden rounded-2xl text-left" style={{ height: 178 }}>
              <PhotoArt kind="sunset" id="home24" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.72))' }} />
              <div className="absolute inset-x-3 bottom-2.5">
                <div className="text-[7px] tracking-[0.2em] text-white/60">최근 항목 · 6월 24일</div>
                <div className="mt-0.5 text-[12px] font-medium text-white">집으로 돌아온 날 · Queens</div>
              </div>
            </button>
          )}
          {is30 && (
            <div className="mt-4 mx-1">
              <div className="rounded-md border px-2 py-2" style={{ borderColor: 'rgba(0,229,255,0.18)', background: 'rgba(0,229,255,0.03)' }}>
                <div className="flex items-center justify-between text-[7px] tracking-[0.2em] text-[#6c8ea3]">
                  <span>SPIDER-SENSE</span>
                  <span className="text-[#7ef0ff]">47%</span>
                </div>
                <div className="relative mt-1.5 h-[104px] overflow-hidden rounded" style={{ background: 'radial-gradient(circle at 60% 50%, #06283a, #020a12)' }}>
                  <div className="hud-grid absolute inset-0 opacity-60" />
                  <div className="absolute left-[58%] top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ borderColor: 'rgba(0,229,255,0.25)' }} />
                  <div className="absolute left-[58%] top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ borderColor: 'rgba(0,229,255,0.18)' }} />
                  <div className="anim-radar absolute left-[58%] top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'conic-gradient(from 0deg, rgba(0,229,255,0.35), transparent 90deg)' }} />
                  <div className="absolute left-[58%] top-1/2 -translate-x-1/2 -translate-y-1/2"><PixelSpider size={18} color="#ff3b4e" /></div>
                  <span className="absolute left-[22%] top-[34%] h-1.5 w-1.5 rounded-full" style={{ background: '#00e5ff', boxShadow: '0 0 6px #00e5ff' }} />
                  <span className="absolute right-[16%] top-[66%] h-1.5 w-1.5 rounded-full" style={{ background: '#ff2d78', boxShadow: '0 0 6px #ff2d78' }} />
                  <span className="absolute right-[12%] top-[20%] text-[6px] text-[#7ef0ff]/70">2 HOSTILE</span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2 rounded-md border px-2 py-1.5" style={{ borderColor: 'rgba(255,45,120,0.22)', background: 'rgba(255,45,120,0.04)' }}>
                <span className="text-[7px] tracking-[0.2em] text-[#c98a9e]">THREAT</span>
                <div className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: 'rgba(255,45,120,0.15)' }}>
                  <div style={{ width: '62%', height: '100%', background: 'linear-gradient(90deg,#00e5ff,#ff2d78)' }} />
                </div>
                <span className="text-[7px] text-[#ff7aa2]">ELEVATED</span>
              </div>
              <div className="mt-2 rounded-md border px-2 py-1.5" style={{ borderColor: 'rgba(0,229,255,0.14)', background: 'rgba(0,0,0,0.25)' }}>
                <div className="flex items-center justify-between text-[6px] tracking-[0.2em] text-[#4b7a8c]">
                  <span>NIGHT LOG</span><span>00:03</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[7px] text-[#8ab9c9]">
                  <div>· 22:41 · 44th St · 10-33 pursuit</div>
                  <div>· 23:58 · Midtown · structure fire</div>
                  <div style={{ color: '#ff7aa2' }}>· 00:03 · DeWolff · scanner ping</div>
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
                <div className="text-[8.5px] leading-snug text-[#6a5f38]">7시 픽업 · 넥타이(클립온) · 리즈<br />끝나고 8번가 순찰 30분만.</div>
              </div>
              <div className="relative mx-auto mt-4 w-[204px] rotate-1 rounded-[2px] px-3 pb-2 pt-2.5" style={{ background: 'linear-gradient(180deg,#cfe8d8,#a9cdb8)', boxShadow: '0 8px 18px rgba(0,0,0,0.4)' }}>
                <div className="absolute -top-1.5 left-1/2 h-3 w-10 -translate-x-1/2 bg-white/30" />
                <div className="text-[8px] font-semibold text-[#2f4a3a]">MAY</div>
                <div className="text-[8.5px] leading-snug text-[#3f5a48]">“10시까지. 진짜로.”<br />— 그리고 랍 먹자고 하기</div>
              </div>
            </div>
          )}
          {is30 && (
            <div className="mt-5 px-1 pb-2">
              <div className="rounded-md border px-3 py-2" style={{ borderColor: 'rgba(0,229,255,0.2)', background: 'rgba(0,229,255,0.04)' }}>
                <div className="flex items-center justify-between text-[8px] tracking-[0.2em] text-[#6c8ea3]">
                  <span>NIGHT PATROL</span>
                  <span className="text-[#ff7aa2]">1 UNREAD ALERT</span>
                </div>
                <div className="mt-1 text-[9px] text-[#9ad9e8]">44th St · armored vehicle pursuit · 0.4 mi</div>
              </div>
            </div>
          )}
        </div>

        {/* page dots */}
        <div className="flex justify-center gap-1.5 pb-2 pt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
        </div>

        {/* dock */}
        {is16 && (
          <div className="px-3 pb-3">
            <div
              className="relative flex items-start justify-around rounded-xl px-2 pt-3 pb-2"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 8px rgba(0,0,0,0.4)',
              }}
            >
              {(meta.dock || []).map((id) => (
                <AppIcon key={id} app={id} era={era} size={48} onClick={() => onOpen(id)} badge={badgeFor?.(id)} />
              ))}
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
        <HomeIndicator era={era} />
      </div>
    </div>
  )
}
