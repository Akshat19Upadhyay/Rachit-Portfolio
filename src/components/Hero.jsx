import { ArrowRight, Play, Zap, Globe, Clock } from 'lucide-react'

const badges = [
  { icon: <Zap size={13} />, label: 'High-Retention Style' },
  { icon: <Clock size={13} />, label: 'Fast Delivery' },
  { icon: <Globe size={13} />, label: 'Remote · Global' },
]

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-[60vh] flex flex-col items-center justify-center overflow-hidden pt-16 pb-10">
      {/* Background orbs */}
      <div className="orb w-[500px] h-[500px] opacity-15" style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)', top: '-10%', right: '-5%' }} />
      <div className="orb w-[350px] h-[350px] opacity-10" style={{ background: 'radial-gradient(circle, #ea580c 0%, transparent 70%)', bottom: '5%', left: '-5%' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-border bg-surface/80 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-muted tracking-widest uppercase">Available for Projects</span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-800 text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-6">
          <span className="block text-bright">Videos That</span>
          <span className="block text-gradient">Keep Viewers</span>
          <span className="block text-bright">Hooked.</span>
        </h1>

        <p className="font-body text-lg md:text-xl text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
          High-Retention Video Editor for YouTubers & Content Creators.{' '}
          <span className="text-soft">3+ years of crafting content that grows channels and maximizes watch time.</span>
        </p>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {badges.map((b) => (
            <span key={b.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-mono text-soft">
              <span className="text-accent">{b.icon}</span>{b.label}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('#portfolio')}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-accent hover:bg-accent-dim text-white font-display font-600 text-base transition-all duration-300 glow-accent hover:scale-105"
          >
            <Play size={16} fill="white" />
            Watch My Work
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="https://wa.me/919399509149"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-border hover:border-accent/40 bg-card/50 hover:bg-card text-soft hover:text-bright font-display font-500 text-base transition-all duration-300"
          >
            Get Your Video Edited
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[{ value: '3+', label: 'Years Experience' }, { value: '100+', label: 'Videos Delivered' }, { value: '50+', label: 'Happy Clients' }].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-800 text-3xl text-accent mb-1">{stat.value}</div>
              <div className="font-body text-xs text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
