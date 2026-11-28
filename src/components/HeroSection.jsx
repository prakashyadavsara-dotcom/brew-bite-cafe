import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function HeroSection() {
  const scrollToMenu = () => {
    document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden bg-hero-gradient min-h-[92vh] flex items-center">
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #F97316 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, #FB923C 0%, transparent 40%)`,
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="relative z-10">
            {/* Promo badge */}
            <div className="inline-flex items-center gap-2 bg-brand-red/90 text-white px-4 py-2 rounded-full text-sm font-heading font-bold mb-6 animate-bounce-in shadow-lg">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              🎉 20% OFF Your First Online Order
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black text-cream leading-[1.05] mb-6 animate-fade-up">
              BIG{' '}
              <span className="relative inline-block">
                <span className="text-gradient">FLAVOUR</span>
                <svg className="absolute -bottom-1 left-0 w-full pointer-events-none" height="6" viewBox="0 0 200 6" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 5 Q50 0 100 5 Q150 10 200 5" stroke="#F97316" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
              {' '}
              <br />
              <span className="text-cream">FRESHLY MADE.</span>
            </h1>

            <p className="text-cream/80 text-lg sm:text-xl font-body leading-relaxed mb-8 max-w-lg animate-fade-up animate-delay-100">
              From handcrafted burgers to freshly brewed coffee, there's something delicious waiting for you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up animate-delay-200">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white px-7 py-4 rounded-2xl font-heading font-black text-lg transition-all duration-200 btn-pulse shadow-xl hover:shadow-2xl hover:scale-105 group"
              >
                Order Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={scrollToMenu}
                className="inline-flex items-center gap-2.5 bg-white/15 hover:bg-white/25 text-cream border border-white/30 px-7 py-4 rounded-2xl font-heading font-bold text-lg transition-all duration-200 btn-pulse backdrop-blur-sm"
              >
                Explore Menu
              </button>
            </div>

            {/* Quality highlights — no fictional statistics */}
            <div className="flex flex-wrap gap-6 mt-10 animate-fade-up animate-delay-300">
              {[
                { icon: '🌿', label: 'Freshly Prepared' },
                { icon: '✦',  label: 'Quality Ingredients' },
                { icon: '☕', label: 'Made with Care' },
              ].map(h => (
                <div key={h.label} className="flex items-center gap-2">
                  <span className="text-brand-orange text-lg leading-none">{h.icon}</span>
                  <span className="text-cream/80 text-sm font-body font-medium">{h.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Food Image */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in animate-delay-200">
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-brand-orange/20 rounded-full blur-3xl scale-90" />

            {/* Main food image */}
            <div className="relative z-10 max-w-sm lg:max-w-md w-full">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-2 ring-brand-orange/20">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85"
                  alt="Premium burger with fries and iced coffee"
                  className="w-full h-72 sm:h-96 object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/50 via-transparent to-transparent" />
              </div>

              {/* Floating cards */}
              <div className="absolute -left-6 top-1/4 bg-cream rounded-2xl px-4 py-3 shadow-xl animate-fade-up animate-delay-400">
                <div className="text-xs text-coffee-700 font-body font-medium">Today's Special</div>
                <div className="font-heading font-black text-brand-brown text-sm">Double Crunch</div>
                <div className="text-brand-orange font-heading font-bold text-sm">₹229</div>
              </div>

              <div className="absolute -right-4 bottom-1/4 bg-brand-brown rounded-2xl px-4 py-3 shadow-xl animate-fade-up animate-delay-500">
                <div className="flex items-center gap-1.5">
                  <span className="text-yellow-400 text-sm">★★★★★</span>
                </div>
                <div className="text-cream text-xs font-body mt-0.5">Loved by Guests</div>
              </div>

              {/* Badge */}
              <div className="absolute top-4 right-4 bg-brand-orange rounded-2xl px-3 py-2 shadow-lg">
                <div className="text-white font-heading font-black text-xs">🔥 HOT</div>
              </div>
            </div>

            {/* Secondary food thumbnails */}
            <div className="absolute right-0 top-0 hidden xl:flex flex-col gap-3">
              {[
                { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=80', label: 'Coffee' },
                { src: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&q=80', label: 'Fries' },
              ].map(img => (
                <div key={img.label} className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-brand-orange/40 shadow-lg animate-fade-in">
                  <img src={img.src} alt={img.label} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToMenu}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cream/50 hover:text-cream transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </button>
    </section>
  )
}
