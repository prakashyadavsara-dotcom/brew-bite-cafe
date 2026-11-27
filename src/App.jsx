import React, { useState, Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartPanel from './components/CartPanel'

// Lazy-load pages for fast initial load
const HomePage     = lazy(() => import('./pages/HomePage'))
const MenuPage     = lazy(() => import('./pages/MenuPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const LocationsPage = lazy(() => import('./pages/LocationsPage'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 rounded-full border-4 border-coffee-200 border-t-brand-orange animate-spin" />
        <div className="font-heading font-bold text-coffee-600 text-sm animate-pulse">Loading…</div>
      </div>
    </div>
  )
}

function Layout() {
  const [cartOpen, setCartOpen] = useState(false)
  const location = useLocation()

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"           element={<HomePage />} />
          <Route path="/menu"       element={<MenuPage />} />
          <Route path="/checkout"   element={<CheckoutPage />} />
          <Route path="/locations"  element={<LocationsPage />} />
          {/* 404 */}
          <Route path="*" element={
            <main className="min-h-screen bg-cream flex items-center justify-center px-4">
              <div className="text-center">
                <div className="text-7xl mb-4">😕</div>
                <h1 className="font-heading font-black text-brand-brown text-4xl mb-2">Page not found</h1>
                <p className="text-coffee-600 font-body mb-6">The page you're looking for doesn't exist.</p>
                <a href="/" className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-2xl font-heading font-bold hover:bg-orange-600 transition-all btn-pulse">
                  Go Home
                </a>
              </div>
            </main>
          } />
        </Routes>
      </Suspense>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Layout />
      </Router>
    </CartProvider>
  )
}
