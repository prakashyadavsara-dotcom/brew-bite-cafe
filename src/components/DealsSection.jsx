import React from 'react'
import { Link } from 'react-router-dom'
import { deals } from '../data/menuData'
import { useCart } from '../context/CartContext'
import { menuItems } from '../data/menuData'
import { ShoppingBag, Tag } from 'lucide-react'

export default function DealsSection() {
  const { dispatch, showToast } = useCart()

  const addDeal = (deal) => {
    let added = false
    deal.items.forEach(itemId => {
      const item = menuItems.find(i => i.id === itemId)
      if (item) {
        dispatch({ type: 'ADD_ITEM', item })
        added = true
      }
    })
    if (added) showToast(`${deal.title} added to cart!`)
  }

  return (
    <section id="offers" className="py-16 bg-brand-brown relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-orange/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-brand-orange/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange font-heading font-bold text-sm px-4 py-2 rounded-full mb-3">
            <Tag size={14} /> Limited Time
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-black text-cream">
            Deals You'll <span className="text-gradient">Love</span>
          </h2>
          <p className="text-cream/70 font-body mt-2 max-w-md mx-auto">
            Bundle up and save big on your favourite combos
          </p>
        </div>

        {/* Deal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deals.map((deal, idx) => (
            <div
              key={deal.id}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden card-hover animate-fade-up group"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${deal.color} opacity-70`} />

                {/* Save badge */}
                <div className="absolute top-4 right-4 bg-brand-red text-white font-heading font-black text-xs px-3 py-1.5 rounded-full shadow-lg">
                  {deal.tag}
                </div>

                {/* Title on image */}
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-cream font-heading font-black text-xl">{deal.title}</h3>
                  <p className="text-cream/80 text-sm font-body">{deal.description}</p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-5 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-cream font-heading font-black text-2xl">₹{deal.price}</span>
                    <span className="text-cream/40 font-body text-sm line-through">₹{deal.originalPrice}</span>
                  </div>
                  <div className="text-cream/60 text-xs font-body">Inclusive of all taxes</div>
                </div>
                <button
                  onClick={() => addDeal(deal)}
                  className="flex items-center gap-2 bg-brand-orange hover:bg-orange-500 text-white px-5 py-2.5 rounded-2xl font-heading font-bold text-sm transition-all duration-200 btn-pulse shadow-md hover:shadow-lg hover:scale-105"
                >
                  <ShoppingBag size={16} />
                  Order Deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white px-8 py-3 rounded-2xl font-heading font-bold text-sm transition-all duration-200 btn-pulse"
          >
            See All Offers →
          </Link>
        </div>
      </div>
    </section>
  )
}
