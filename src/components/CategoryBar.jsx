import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories } from '../data/menuData'

export default function CategoryBar({ activeCategory, onCategoryChange, inline = false }) {
  const scrollRef = useRef(null)
  const navigate  = useNavigate()

  const handleClick = (catId) => {
    if (inline && onCategoryChange) {
      onCategoryChange(catId)
    } else {
      navigate(`/menu?cat=${catId}`)
    }
  }

  const catEmojis = {
    all:        '🍽️',
    burgers:    '🍔',
    coffee:     '☕',
    pizza:      '🍕',
    sandwiches: '🥪',
    sides:      '🍟',
    desserts:   '🍰',
    drinks:     '🥤',
  }

  return (
    <section className={inline ? '' : 'py-10 bg-cream'}>
      {!inline && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
          <h2 className="text-3xl font-heading font-black text-brand-brown text-center">
            What Are You Craving?
          </h2>
          <p className="text-center text-coffee-700 font-body mt-1">
            Pick a category and dive in
          </p>
        </div>
      )}

      <div
        ref={scrollRef}
        className={`flex gap-3 overflow-x-auto pb-2 scrollbar-none ${
          inline ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 justify-start sm:justify-center'
        }`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((cat, idx) => {
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => handleClick(cat.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-2 px-4 py-3 rounded-2xl transition-all duration-200 btn-pulse animate-fade-up ${
                isActive
                  ? 'bg-brand-brown text-cream shadow-card-hover scale-105'
                  : 'bg-white text-coffee-800 shadow-card hover:bg-brand-brown/5 hover:shadow-card-hover hover:scale-105'
              }`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <span className="text-2xl leading-none">{cat.emoji}</span>
              <span className="text-xs font-heading font-bold whitespace-nowrap">{cat.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
