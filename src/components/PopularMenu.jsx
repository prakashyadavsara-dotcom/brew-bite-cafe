import React from 'react'
import { Link } from 'react-router-dom'
import { menuItems } from '../data/menuData'
import MenuCard from './MenuCard'

export default function PopularMenu() {
  const popular = menuItems.filter(i => i.popular)

  return (
    <section id="popular" className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block bg-brand-orange/15 text-brand-orange font-heading font-bold text-sm px-3 py-1.5 rounded-full mb-2">
              🔥 Fan Favourites
            </span>
            <h2 className="text-4xl font-heading font-black text-brand-brown">
              Our Most Loved Picks
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-brand-orange hover:text-orange-600 font-heading font-bold transition-colors group flex-shrink-0"
          >
            View Full Menu
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {popular.map((item, idx) => (
            <div
              key={item.id}
              className="animate-fade-up"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
