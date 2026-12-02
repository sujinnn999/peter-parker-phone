import React from 'react'

/** 2016 iPhone 3GS · iOS 6 style blue 3D wave-grid wallpaper (shared by the lock and home screens). */
export default function Wall2016({ className = '' }) {
  const base = import.meta.env.BASE_URL || './'
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: '#02050f' }} aria-hidden>
      <img
        src={`${base}assets/wall2016.jpg`}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '50% 46%' }}
      />
    </div>
  )
}
