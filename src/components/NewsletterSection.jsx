import React, { useState } from 'react'
import { Mail, ArrowRight } from 'lucide-react'

export default function NewsletterSection() {
  const [email,    setEmail]    = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error,    setError]    = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-orange/15 rounded-2xl mb-5">
          <Mail size={28} className="text-brand-orange" />
        </div>

        <h2 className="text-4xl sm:text-5xl font-heading font-black text-brand-brown mb-3">
          Hungry for <span className="text-gradient">Deals?</span>
        </h2>
        <p className="text-coffee-700 font-body text-lg mb-8 max-w-md mx-auto">
          Get exclusive offers and new menu drops delivered straight to your inbox.
        </p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl px-8 py-6 animate-bounce-in">
            <div className="text-3xl mb-2">🎉</div>
            <div className="font-heading font-black text-green-700 text-xl mb-1">You're subscribed!</div>
            <div className="text-green-600 font-body">Check your inbox for a 20% welcome offer.</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="Enter your email address"
                className={`w-full bg-cream border-2 ${error ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3.5 font-body text-brand-brown placeholder-coffee-400 outline-none transition-all`}
              />
              {error && (
                <p className="absolute -bottom-5 left-0 text-red-500 text-xs font-body">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-6 py-3.5 rounded-2xl font-heading font-bold transition-all duration-200 btn-pulse shadow-md hover:shadow-lg hover:scale-105 group flex-shrink-0"
            >
              Subscribe
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}

        <p className="text-coffee-500 text-xs font-body mt-6">
          No spam. Unsubscribe anytime. By subscribing you agree to our Privacy Policy.
        </p>
      </div>
    </section>
  )
}
