import React from 'react'

export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: { container: 'w-8 h-8', cup: 36, text: 'text-sm' },
    md: { container: 'w-10 h-10', cup: 40, text: 'text-base' },
    lg: { container: 'w-14 h-14', cup: 56, text: 'text-xl' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* SVG Logo: coffee cup merged with burger bun elements */}
      <div className={`${s.container} relative flex-shrink-0`}>
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Outer circle */}
          <circle cx="24" cy="24" r="23" fill="#3D1A07"/>
          {/* Burger bun bottom */}
          <ellipse cx="24" cy="31" rx="13" ry="4" fill="#F97316"/>
          {/* Burger patty */}
          <ellipse cx="24" cy="27" rx="11" ry="2.5" fill="#6B3410"/>
          {/* Burger bun top */}
          <ellipse cx="24" cy="23" rx="12" ry="5.5" fill="#FB923C"/>
          {/* Sesame seeds on bun */}
          <ellipse cx="20" cy="21" rx="1.2" ry="0.7" fill="#FDF6EC" opacity="0.7"/>
          <ellipse cx="24" cy="20" rx="1.2" ry="0.7" fill="#FDF6EC" opacity="0.7"/>
          <ellipse cx="28" cy="21" rx="1.2" ry="0.7" fill="#FDF6EC" opacity="0.7"/>
          {/* Coffee steam lines */}
          <path d="M18 15 Q17 12 18 10" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M24 14 Q23 11 24 9" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M30 15 Q29 12 30 10" stroke="#FB923C" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Cup handle hint */}
          <path d="M37 26 Q41 26 41 29 Q41 32 37 32" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        </svg>
      </div>
      <div>
        <div className={`font-heading font-black leading-tight text-brand-brown ${s.text}`}>
          Brew <span className="text-brand-orange">&amp;</span> Bite
        </div>
        <div className="text-[9px] font-body text-coffee-700 tracking-widest uppercase leading-none">
          Café
        </div>
      </div>
    </div>
  )
}
