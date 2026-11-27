import React, { useState } from 'react'
import { Search, Phone, MapPin, Clock, ExternalLink } from 'lucide-react'
import { stores } from '../data/menuData'

export default function LocationsPage() {
  const [query, setQuery] = useState('')

  const filtered = stores.filter(s =>
    !query.trim() ||
    s.city.toLowerCase().includes(query.toLowerCase()) ||
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.address.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-brand-brown py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #F97316 0%, transparent 60%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="inline-block bg-brand-orange/20 text-brand-orange font-heading font-bold text-sm px-3 py-1.5 rounded-full mb-3">
            📍 Find Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-cream mb-3">
            Find Your Nearest<br />
            <span className="text-gradient">Brew &amp; Bite</span>
          </h1>
          <p className="text-cream/70 font-body mb-8 max-w-md mx-auto">
            We're in 4 cities and growing. Find a café near you.
          </p>

          {/* Search */}
          <div className="relative max-w-sm mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by city or area…"
              className="w-full pl-11 pr-4 py-3.5 bg-white rounded-2xl font-body text-sm text-brand-brown placeholder-coffee-400 outline-none shadow-md"
            />
          </div>
        </div>
      </div>

      {/* Store Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
            {filtered.map((store, idx) => (
              <div
                key={store.id}
                className="bg-white rounded-3xl shadow-card card-hover overflow-hidden animate-fade-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Map placeholder */}
                <div className="h-40 bg-gradient-to-br from-coffee-100 to-coffee-200 relative overflow-hidden flex items-center justify-center">
                  <div className="text-6xl opacity-30">🗺️</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-brand-brown/80 backdrop-blur-sm rounded-2xl px-4 py-2 text-center">
                      <div className="text-brand-orange text-2xl">📍</div>
                      <div className="text-cream font-heading font-bold text-sm">{store.city}</div>
                    </div>
                  </div>
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white text-brand-brown text-xs font-heading font-bold px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-1 transition-all hover:shadow-md"
                  >
                    <ExternalLink size={12} /> Open Map
                  </a>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-heading font-black text-brand-brown text-base mb-3 leading-tight">
                    {store.name}
                  </h3>

                  <div className="space-y-2.5 mb-4">
                    <div className="flex gap-2.5 items-start">
                      <MapPin size={15} className="text-brand-orange mt-0.5 flex-shrink-0" />
                      <span className="text-coffee-700 font-body text-sm leading-snug">{store.address}</span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Clock size={15} className="text-brand-orange flex-shrink-0" />
                      <span className="text-coffee-700 font-body text-sm">{store.hours}</span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Phone size={15} className="text-brand-orange flex-shrink-0" />
                      <span className="text-coffee-700 font-body text-sm">{store.phone}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={`tel:${store.phone}`}
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-cream py-2.5 rounded-2xl font-heading font-bold text-sm transition-all btn-pulse"
                    >
                      <Phone size={15} />
                      Call
                    </a>
                    <a
                      href={store.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white py-2.5 rounded-2xl font-heading font-bold text-sm transition-all btn-pulse shadow-md hover:shadow-lg"
                    >
                      <MapPin size={15} />
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🗺️</div>
            <h3 className="font-heading font-black text-brand-brown text-xl mb-2">No locations found</h3>
            <p className="text-coffee-600 font-body mb-4">Try searching for another city or area.</p>
            <button
              onClick={() => setQuery('')}
              className="bg-brand-orange text-white px-5 py-2.5 rounded-2xl font-heading font-bold text-sm hover:bg-orange-600 transition-all btn-pulse"
            >
              Show All Locations
            </button>
          </div>
        )}
      </div>

      {/* Coming soon banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="bg-brand-brown rounded-3xl px-8 py-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #F97316 0%, transparent 60%)' }}
          />
          <div className="relative z-10">
            <h3 className="text-2xl font-heading font-black text-cream mb-2">Coming to Your City Soon!</h3>
            <p className="text-cream/70 font-body mb-5 max-w-sm mx-auto">
              We're expanding to Pune, Chennai, Kolkata and more. Stay tuned!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-500 text-white px-6 py-3 rounded-2xl font-heading font-bold text-sm transition-all btn-pulse shadow-lg"
            >
              Get Notified
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
