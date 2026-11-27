import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, MapPin, Search, Menu, X, ChevronDown } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'

const navLinks = [
  { label: 'Home',     to: '/' },
  { label: 'Menu',     to: '/menu' },
  { label: 'Offers',   to: '/#offers' },
  { label: 'About Us', to: '/#about' },
  { label: 'Contact',  to: '/#contact' },
]

export default function Navbar({ onCartOpen }) {
  const { itemCount } = useCart()
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [searchOpen,   setSearchOpen]   = useState(false)
  const [searchQuery,  setSearchQuery]  = useState('')
  const searchRef = useRef(null)
  const navigate  = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/menu?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  const handleNavClick = (to) => {
    setMobileOpen(false)
    if (to.startsWith('/#')) {
      const id = to.slice(2)
      if (window.location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 200)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-brown/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-brand-brown py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <Logo size="md" />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              link.to.startsWith('/#') ? (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.to)}
                  className="px-4 py-2 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 font-body font-medium transition-all duration-200 text-sm"
                >
                  {link.label}
                </button>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-xl font-body font-medium transition-all duration-200 text-sm ${
                      isActive
                        ? 'text-brand-orange bg-white/10'
                        : 'text-cream/80 hover:text-brand-orange hover:bg-white/10'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search menu…"
                    className="bg-white/15 text-cream placeholder-cream/50 rounded-xl px-3 py-1.5 text-sm font-body outline-none w-36 sm:w-48 border border-white/20 focus:border-brand-orange transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="ml-1 text-cream/70 hover:text-brand-orange p-1.5 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 transition-all"
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
              )}
            </div>

            {/* Location */}
            <Link
              to="/locations"
              className="hidden sm:flex p-2 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 transition-all"
              aria-label="Find locations"
            >
              <MapPin size={20} />
            </Link>

            {/* Cart */}
            <button
              onClick={onCartOpen}
              className="relative p-2 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 transition-all"
              aria-label={`Cart with ${itemCount} items`}
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center leading-none animate-bounce-in px-0.5">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>

            {/* Order Now CTA */}
            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-heading font-bold text-sm transition-all duration-200 btn-pulse shadow-md hover:shadow-lg"
            >
              Order Now
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 transition-all"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-brand-brown/98 backdrop-blur-md border-t border-white/10 px-4 py-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map(link =>
                link.to.startsWith('/#') ? (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.to)}
                    className="text-left px-4 py-3 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 font-body font-medium transition-all"
                  >
                    {link.label}
                  </button>
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl font-body font-medium transition-all ${
                        isActive ? 'text-brand-orange bg-white/10' : 'text-cream/80 hover:text-brand-orange hover:bg-white/10'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}
              <div className="mt-2 pt-2 border-t border-white/10 flex flex-col gap-2">
                <Link
                  to="/locations"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-cream/80 hover:text-brand-orange hover:bg-white/10 font-body font-medium transition-all"
                >
                  <MapPin size={18} /> Find Locations
                </Link>
                <Link
                  to="/menu"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-4 py-3 rounded-xl font-heading font-bold transition-all btn-pulse"
                >
                  Order Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
      {/* Spacer */}
      <div className="h-16" />
    </>
  )
}
