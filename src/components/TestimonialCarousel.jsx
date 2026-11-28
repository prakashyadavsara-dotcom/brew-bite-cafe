import React, { useState, useEffect, useRef } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/menuData'

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused,  setPaused]  = useState(false)
  const timerRef = useRef(null)

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(next, 4500)
    }
    return () => clearInterval(timerRef.current)
  }, [paused, current])

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-100 text-yellow-700 font-heading font-bold text-sm px-3 py-1.5 rounded-full mb-3">
            ⭐ Sample Reviews
          </span>
          <h2 className="text-4xl font-heading font-black text-brand-brown">
            What Our Guests Say
          </h2>
          <p className="text-coffee-600 font-body text-sm mt-2 max-w-sm mx-auto leading-relaxed">
            Illustrative customer feedback — not verified testimonials.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="bg-white rounded-3xl shadow-card-hover p-8 sm:p-12 text-center relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute top-0 left-0 text-9xl text-coffee-100 font-heading leading-none select-none">"</div>
            <div className="absolute bottom-0 right-4 text-9xl text-coffee-100 font-heading leading-none select-none rotate-180">"</div>

            <div className="relative z-10">
              {/* Avatar */}
              <img
                src={testimonials[current].avatar}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full mx-auto mb-4 ring-4 ring-brand-orange/30 object-cover"
              />

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < testimonials[current].rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-200 fill-gray-200'
                    }
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-coffee-800 font-body text-lg leading-relaxed mb-6 max-w-2xl mx-auto italic">
                "{testimonials[current].text}"
              </p>

              {/* Name & Location */}
              <div>
                <div className="font-heading font-black text-brand-brown text-base">
                  {testimonials[current].name}
                </div>
                <div className="text-coffee-600 text-sm font-body">
                  📍 {testimonials[current].location}
                </div>
              </div>
            </div>
          </div>

          {/* Nav Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-brand-brown text-cream w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-brand-orange transition-colors btn-pulse"
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-brand-brown text-cream w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-brand-orange transition-colors btn-pulse"
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? 'bg-brand-orange w-8 h-2'
                  : 'bg-coffee-300 w-2 h-2 hover:bg-coffee-500'
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
