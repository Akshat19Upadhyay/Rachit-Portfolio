import { useState, useEffect } from 'react'
import { Menu, X, Play } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Shorts', href: '#shorts' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/90 backdrop-blur-xl border-b border-border shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav('#hero') }}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center glow-accent-sm group-hover:scale-110 transition-transform">
            <Play size={14} fill="white" className="text-white ml-0.5" />
          </div>
          <span className="font-display font-700 text-lg tracking-tight text-bright">
            Rachit<span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleNav(link.href)}
                className="font-body text-sm text-muted hover:text-bright transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="mailto:rachitmeena129@gmail.com"
            className="px-5 py-2 rounded-lg bg-accent hover:bg-accent-dim text-white text-sm font-display font-600 transition-all duration-200 glow-accent-sm hover:glow-accent"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-soft hover:text-bright transition-colors p-1"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-b border-border px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="text-left font-display text-base text-soft hover:text-accent transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href="mailto:rachitmeena129@gmail.com"
            className="mt-2 px-5 py-3 rounded-lg bg-accent text-white text-sm font-display font-600 text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  )
}
