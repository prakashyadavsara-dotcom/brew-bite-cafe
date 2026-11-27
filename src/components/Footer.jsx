import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { Instagram, Facebook, Youtube, Heart } from 'lucide-react'

const quickLinks = [
  { label: 'Menu',    to: '/menu' },
  { label: 'Offers',  to: '/#offers' },
  { label: 'About',   to: '/#about' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Careers', to: '#' },
]

const supportLinks = [
  { label: 'FAQ',                  to: '#' },
  { label: 'Delivery Information', to: '#' },
  { label: 'Terms & Conditions',   to: '#' },
  { label: 'Privacy Policy',       to: '#' },
]

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'hover:text-pink-400' },
  { icon: Facebook,  label: 'Facebook',  href: 'https://facebook.com',  color: 'hover:text-blue-400' },
  { icon: Youtube,   label: 'YouTube',   href: 'https://youtube.com',   color: 'hover:text-red-400' },
]

export default function Footer() {
  const handleHashLink = (to) => {
    if (to.startsWith('/#')) {
      const id = to.slice(2)
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-brand-brown text-cream/80">
      {/* Top wave decoration */}
      <div className="bg-cream">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-12 block">
          <path d="M0,0 C360,48 1080,48 1440,0 L1440,48 L0,48 Z" fill="#3D1A07"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo size="md" />
            <p className="text-cream/60 font-body text-sm leading-relaxed mt-4 max-w-xs">
              Freshly Brewed. Seriously Delicious. Your favourite café for handcrafted food and premium coffee.
            </p>
            {/* Social icons */}
            <div className="flex gap-4 mt-5">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center transition-all hover:bg-white/20 ${s.color} hover:scale-110`}
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-black text-cream text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.label}>
                  {l.to.startsWith('/#') ? (
                    <button
                      onClick={() => handleHashLink(l.to)}
                      className="font-body text-sm text-cream/60 hover:text-brand-orange transition-colors"
                    >
                      {l.label}
                    </button>
                  ) : (
                    <Link
                      to={l.to}
                      className="font-body text-sm text-cream/60 hover:text-brand-orange transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-black text-cream text-base mb-4">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map(l => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="font-body text-sm text-cream/60 hover:text-brand-orange transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-black text-cream text-base mb-4">Get In Touch</h4>
            <div className="space-y-3 text-sm font-body text-cream/60">
              <p>📧 hello@brewandbite.in</p>
              <p>📞 1800-BREW-BITE (Toll Free)</p>
              <p>🕐 7:00 AM – 11:30 PM daily</p>
              <p className="text-cream/40 text-xs mt-4">
                Response within 24 hours on weekdays.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/40 text-xs font-body text-center sm:text-left">
            © 2026 Brew &amp; Bite Café. All rights reserved.
          </p>
          <p className="text-cream/40 text-xs font-body flex items-center gap-1">
            Made with <Heart size={12} className="text-brand-red fill-brand-red" /> for coffee lovers everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
