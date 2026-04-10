import { useEffect } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Shorts from './components/Shorts'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
}

export default function App() {
  useScrollAnimation()

  return (
    <div className="min-h-screen bg-ink text-bright">
      <Navbar />
      <main>
        <About />
        <Hero />
        <Services />
        <Portfolio />
        <Shorts />
        <Pricing />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
