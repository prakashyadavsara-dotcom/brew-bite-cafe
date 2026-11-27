import React from 'react'
import HeroSection from '../components/HeroSection'
import CategoryBar from '../components/CategoryBar'
import PopularMenu from '../components/PopularMenu'
import DealsSection from '../components/DealsSection'
import AboutSection from '../components/AboutSection'
import TestimonialCarousel from '../components/TestimonialCarousel'
import NewsletterSection from '../components/NewsletterSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategoryBar activeCategory="all" />
      <PopularMenu />
      <DealsSection />
      <AboutSection />
      <TestimonialCarousel />
      <NewsletterSection />
    </main>
  )
}
