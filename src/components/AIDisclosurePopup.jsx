import React, { useState, useEffect } from 'react'

const SESSION_KEY = 'brewbite_ai_disclosure_shown'

/**
 * AIDisclosurePopup
 *
 * Shows once per browser session on the homepage.
 * - Appears 800 ms after mount (smooth fade-in).
 * - Stays fully visible for 6 seconds.
 * - Fades out over 1 second, then unmounts.
 * - sessionStorage prevents it from re-appearing on page navigation.
 */
export default function AIDisclosurePopup() {
  const [phase, setPhase] = useState('hidden') // hidden | visible | fading | done

  useEffect(() => {
    // Only show once per session
    if (sessionStorage.getItem(SESSION_KEY)) {
      setPhase('done')
      return
    }

    // Short delay before appearing so the page has settled
    const appear = setTimeout(() => setPhase('visible'), 800)

    // After 6 s of full visibility, begin fade-out
    const fade = setTimeout(() => setPhase('fading'), 800 + 6000)

    // After fade-out transition (1 s), unmount
    const done = setTimeout(() => {
      setPhase('done')
      sessionStorage.setItem(SESSION_KEY, '1')
    }, 800 + 6000 + 1000)

    return () => {
      clearTimeout(appear)
      clearTimeout(fade)
      clearTimeout(done)
    }
  }, [])

  if (phase === 'done') return null

  const isVisible = phase === 'visible'
  const isFading  = phase === 'fading'

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="AI disclosure notice"
      style={{
        position: 'fixed',
        // Bottom-right — avoids nav (top), hero heading (left), View Cart FAB (bottom-left)
        bottom: '1.5rem',
        right: '1.25rem',
        zIndex: 9990,
        maxWidth: '22rem',
        width: 'calc(100vw - 2.5rem)',
        // Fade + slide
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : (isFading ? 'translateY(4px)' : 'translateY(12px)'),
        transition: isFading
          ? 'opacity 1s ease, transform 1s ease'
          : 'opacity 0.5s ease, transform 0.5s ease',
        pointerEvents: phase === 'fading' ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          background: '#3D1A07',              /* brand-brown */
          borderLeft: '3px solid #F97316',   /* brand-orange accent stripe */
          borderRadius: '0.875rem',
          padding: '0.75rem 1rem',
          boxShadow: '0 8px 32px rgba(61,26,7,0.35)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.6rem',
        }}
      >
        {/* Sparkle icon */}
        <span
          style={{
            color: '#F97316',
            fontSize: '1rem',
            lineHeight: 1.5,
            flexShrink: 0,
            userSelect: 'none',
          }}
          aria-hidden="true"
        >
          ✦
        </span>

        <p
          style={{
            margin: 0,
            color: '#FDF6EC',               /* cream */
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '0.8rem',
            lineHeight: 1.55,
            fontWeight: 400,
          }}
        >
          This website was created with AI assistance as part of an academic project.
        </p>
      </div>
    </div>
  )
}
