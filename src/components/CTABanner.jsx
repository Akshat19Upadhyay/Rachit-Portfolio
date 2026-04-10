import { ArrowRight, Play } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(249,115,22,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249,115,22,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-accent/30 bg-accent/5">
          <Play size={12} fill="#f97316" className="text-accent" />
          <span className="font-mono text-xs text-accent tracking-widest uppercase">Start Today</span>
        </div>

        <h2 className="font-display font-800 text-5xl md:text-6xl lg:text-7xl text-bright leading-[1.05] mb-7">
          Your Next Video<br />
          <span className="text-gradient">Deserves Better</span>
        </h2>
        <p className="font-body text-lg text-muted max-w-xl mx-auto mb-12">
          Stop losing viewers to bad editing. Let's create content that retains, converts, and grows your channel.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:rachitmeena129@gmail.com"
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-accent hover:bg-accent-dim text-white font-display font-700 text-base transition-all duration-300 glow-accent hover:scale-105"
          >
            Get Your Video Edited
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/919399509149"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-border hover:border-accent/40 bg-card text-soft hover:text-bright font-display font-500 text-base transition-all duration-200"
          >
            WhatsApp Me
          </a>
        </div>
      </div>
    </section>
  )
}
