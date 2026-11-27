import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import CategoryBar from '../components/CategoryBar'
import MenuCard from '../components/MenuCard'
import { menuItems, categories } from '../data/menuData'

const sortOptions = [
  { value: 'popular',    label: 'Most Popular' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
]

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query,     setQuery]     = useState(searchParams.get('q')  || '')
  const [category,  setCategory]  = useState(searchParams.get('cat') || 'all')
  const [vegFilter, setVegFilter] = useState('all') // 'all' | 'veg' | 'nonveg'
  const [sortBy,    setSortBy]    = useState('popular')
  const [showSort,  setShowSort]  = useState(false)

  // Sync URL param on category change
  useEffect(() => {
    const params = {}
    if (query)             params.q   = query
    if (category !== 'all') params.cat = category
    setSearchParams(params, { replace: true })
  }, [query, category])

  const filtered = useMemo(() => {
    let items = [...menuItems]

    // Category filter
    if (category !== 'all') items = items.filter(i => i.category === category)

    // Veg filter
    if (vegFilter === 'veg')    items = items.filter(i => i.isVeg)
    if (vegFilter === 'nonveg') items = items.filter(i => !i.isVeg)

    // Search
    if (query.trim()) {
      const q = query.toLowerCase()
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      )
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':  items.sort((a, b) => a.price - b.price); break
      case 'price-desc': items.sort((a, b) => b.price - a.price); break
      case 'rating':     items.sort((a, b) => b.rating - a.rating); break
      case 'popular':
      default:           items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0)); break
    }

    return items
  }, [category, vegFilter, query, sortBy])

  const activeCat = categories.find(c => c.id === category)

  return (
    <main className="min-h-screen bg-cream">
      {/* Page header */}
      <div className="bg-brand-brown py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-cream mb-2">
            Our Menu
          </h1>
          <p className="text-cream/70 font-body">
            {filtered.length} delicious {filtered.length === 1 ? 'item' : 'items'} to explore
          </p>
        </div>
      </div>

      {/* Category bar */}
      <div className="bg-white py-4 shadow-sm sticky top-16 z-30">
        <CategoryBar activeCategory={category} onCategoryChange={setCategory} inline />
      </div>

      {/* Filters row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search menu…"
              className="w-full pl-9 pr-9 py-2.5 bg-white border-2 border-coffee-200 focus:border-brand-orange rounded-2xl font-body text-sm text-brand-brown placeholder-coffee-400 outline-none transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-400 hover:text-brand-brown transition-colors"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Veg / Non-veg toggle */}
          <div className="flex bg-white border-2 border-coffee-200 rounded-2xl overflow-hidden">
            {[
              { value: 'all', label: 'All' },
              { value: 'veg', label: '🟢 Veg' },
              { value: 'nonveg', label: '🔴 Non-Veg' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setVegFilter(opt.value)}
                className={`px-3.5 py-2 text-xs font-heading font-bold transition-all ${
                  vegFilter === opt.value
                    ? 'bg-brand-brown text-cream'
                    : 'text-coffee-700 hover:bg-cream'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-2 bg-white border-2 border-coffee-200 hover:border-brand-orange rounded-2xl px-4 py-2.5 text-sm font-heading font-bold text-coffee-800 transition-all"
            >
              <SlidersHorizontal size={14} />
              {sortOptions.find(s => s.value === sortBy)?.label}
              <ChevronDown size={14} className={`transition-transform ${showSort ? 'rotate-180' : ''}`} />
            </button>
            {showSort && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-card-hover border border-coffee-100 overflow-hidden z-20 w-48">
                {sortOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => { setSortBy(opt.value); setShowSort(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-body transition-colors ${
                      sortBy === opt.value
                        ? 'bg-brand-orange/10 text-brand-orange font-medium'
                        : 'text-coffee-800 hover:bg-cream'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active filters chips */}
        {(query || category !== 'all' || vegFilter !== 'all') && (
          <div className="flex flex-wrap gap-2 mt-3">
            {category !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-brand-brown text-cream text-xs font-heading font-bold px-3 py-1.5 rounded-full">
                {activeCat?.emoji} {activeCat?.label}
                <button onClick={() => setCategory('all')} className="hover:text-brand-orange"><X size={11} /></button>
              </span>
            )}
            {vegFilter !== 'all' && (
              <span className="inline-flex items-center gap-1.5 bg-brand-brown text-cream text-xs font-heading font-bold px-3 py-1.5 rounded-full">
                {vegFilter === 'veg' ? '🟢 Veg Only' : '🔴 Non-Veg Only'}
                <button onClick={() => setVegFilter('all')} className="hover:text-brand-orange"><X size={11} /></button>
              </span>
            )}
            {query && (
              <span className="inline-flex items-center gap-1.5 bg-brand-brown text-cream text-xs font-heading font-bold px-3 py-1.5 rounded-full">
                "{query}"
                <button onClick={() => setQuery('')} className="hover:text-brand-orange"><X size={11} /></button>
              </span>
            )}
            <button
              onClick={() => { setQuery(''); setCategory('all'); setVegFilter('all') }}
              className="text-coffee-500 hover:text-brand-red text-xs font-body underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(idx, 7) * 0.07}s` }}
              >
                <MenuCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-heading font-black text-brand-brown text-2xl mb-2">
              No items found
            </h3>
            <p className="text-coffee-600 font-body mb-6">
              Try a different search, category or filter.
            </p>
            <button
              onClick={() => { setQuery(''); setCategory('all'); setVegFilter('all') }}
              className="bg-brand-orange text-white px-6 py-3 rounded-2xl font-heading font-bold text-sm transition-all hover:bg-orange-600 btn-pulse"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
