import { Play, Youtube, Instagram, Twitter, Linkedin, Mail, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <Youtube size={18} />, href: '#', label: 'YouTube' },
  { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
  { icon: <Twitter size={18} />, href: '#', label: 'Twitter / X' },
  { icon: <Linkedin size={18} />, href: '#', label: 'LinkedIn' },
]

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-border bg-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Play size={14} fill="white" className="text-white ml-0.5" />
              </div>
              <span className="font-display font-700 text-lg text-bright">
                Rachit<span className="text-accent">.</span>
              </span>
            </div>
            <p className="font-body text-sm text-muted leading-relaxed mb-6 max-w-xs">
              High-Retention Video Editor for YouTubers & Content Creators. Helping channels grow through the power of great editing.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-5">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="font-body text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-5">Contact</p>
            <div className="space-y-3">
              <a
                href="mailto:rachitmeena129@gmail.com"
                className="flex items-center gap-2.5 font-body text-sm text-muted hover:text-accent transition-colors"
              >
                <Mail size={14} className="text-accent" />
                rachitmeena129@gmail.com
              </a>
              <a
                href="tel:+919399509149"
                className="flex items-center gap-2.5 font-body text-sm text-muted hover:text-accent transition-colors"
              >
                <Phone size={14} className="text-accent" />
                +91 9399509149
              </a>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] text-muted tracking-wide">Available for new projects</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Rachit Meena. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted">
            Crafted with ❤️ for creators worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
