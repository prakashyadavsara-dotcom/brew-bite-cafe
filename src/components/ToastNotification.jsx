import React, { useEffect, useState } from 'react'
import { CheckCircle } from 'lucide-react'

/**
 * ToastNotification — a small elegant popup that fades in/out.
 *
 * Props:
 *   message  : string   – text to display
 *   visible  : boolean  – controls fade-in; parent sets false to hide
 *   onHide   : fn       – called after the fade-out is complete
 */
export default function ToastNotification({ message = 'Added to Cart!', visible }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
    } else {
      // Let the CSS transition finish before hiding
      const t = setTimeout(() => setShow(false), 400)
      return () => clearTimeout(t)
    }
  }, [visible])

  if (!show && !visible) return null

  return (
    <div
      aria-live="polite"
      role="status"
      style={{
        position: 'fixed',
        bottom: '5.5rem',          /* above the View Cart FAB */
        left: '1.25rem',
        zIndex: 9999,
        pointerEvents: 'none',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: '#3D1A07',      /* brand-brown */
          borderLeft: '4px solid #F97316', /* brand-orange accent */
          color: '#FDF6EC',           /* cream */
          padding: '0.65rem 1.1rem',
          borderRadius: '0.875rem',
          boxShadow: '0 6px 24px rgba(61,26,7,0.28)',
          fontSize: '0.875rem',
          fontFamily: 'Nunito, system-ui, sans-serif',
          fontWeight: 700,
          whiteSpace: 'nowrap',
          minWidth: '10rem',
        }}
      >
        <CheckCircle size={18} style={{ color: '#F97316', flexShrink: 0 }} />
        {message}
      </div>
    </div>
  )
}
