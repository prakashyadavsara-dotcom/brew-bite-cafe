import React from 'react'
import { Users, Leaf, Coffee, Award } from 'lucide-react'

const pillars = [
  { icon: Leaf,   title: 'Fresh Ingredients', desc: 'Every item made fresh daily — no frozen shortcuts.' },
  { icon: Coffee, title: 'Quality Coffee',    desc: 'Single-origin beans, expertly roasted and brewed.' },
  { icon: Users,  title: 'For Everyone',      desc: 'A welcoming space for friends, students & families.' },
  { icon: Award,  title: 'Award-Winning',     desc: 'Voted #1 café in Bangalore 2024 & 2025.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Images collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-56 shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80"
                  alt="Café interior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-3xl overflow-hidden h-56 shadow-card mt-8">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80"
                  alt="Barista making coffee"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-3xl overflow-hidden h-44 shadow-card -mt-4">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
                  alt="Fresh food"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-3xl overflow-hidden h-44 shadow-card mt-4">
                <img
                  src="https://images.unsplash.com/photo-1517705008128-361805f42e86?w=600&q=80"
                  alt="Happy customers"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-brand-orange rounded-3xl px-5 py-4 shadow-xl">
              <div className="text-white font-heading font-black text-2xl leading-none">10+</div>
              <div className="text-white/80 text-xs font-body leading-none mt-1">Years of Joy</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block bg-coffee-100 text-coffee-700 font-heading font-bold text-sm px-3 py-1.5 rounded-full mb-4">
              ☕ Our Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-black text-brand-brown leading-tight mb-5">
              Good Food. Great Coffee.{' '}
              <span className="text-gradient">Better Moments.</span>
            </h2>
            <p className="text-coffee-700 font-body leading-relaxed mb-5">
              Brew & Bite Café was born from a simple belief: food should be made with love, served with pride, and enjoyed with good company. What started as a tiny coffee corner in Bangalore's Koramangala has grown into a chain of cafés across four Indian cities.
            </p>
            <p className="text-coffee-700 font-body leading-relaxed mb-8">
              We source fresh, seasonal ingredients every morning. Our bakers are in by 5 AM. Our baristas are trained for months before they pull their first shot. Because at Brew & Bite, good enough is never good enough.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-2 gap-4">
              {pillars.map(p => (
                <div key={p.title} className="bg-cream rounded-2xl p-4 flex gap-3 items-start">
                  <div className="w-9 h-9 bg-brand-orange/15 rounded-xl flex items-center justify-center flex-shrink-0">
                    <p.icon size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-brand-brown text-sm">{p.title}</div>
                    <div className="text-coffee-600 text-xs font-body leading-snug mt-0.5">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
