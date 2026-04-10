import { Youtube, Zap, Mic, Palette, Layers } from 'lucide-react'

const services = [
  {
    icon: <Youtube size={24} />,
    title: 'YouTube Video Editing',
    desc: 'Full long-form edits with hooks, B-roll, captions, and retention-optimized pacing for maximum watch time.',
    tag: 'Most Popular',
  },
  {
    icon: <Zap size={24} />,
    title: 'Shorts / Reels Editing',
    desc: 'Punchy vertical content built for virality — snappy cuts, trending audio sync, and platform-native formats.',
    tag: null,
  },
  {
    icon: <Mic size={24} />,
    title: 'Podcast Editing',
    desc: 'Clean audio cleanup, engaging visuals, dynamic captions, and multi-cam sync for video podcasts.',
    tag: null,
  },
  {
    icon: <Palette size={24} />,
    title: 'Color Grading',
    desc: 'Professional color correction and cinematic grading that gives your brand a consistent, premium visual identity.',
    tag: null,
  },
  {
    icon: <Layers size={24} />,
    title: 'Motion Graphics',
    desc: 'Custom animated intros, lower thirds, transitions, and text animations that make your content stand out.',
    tag: null,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-on-scroll">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">What I Do</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display font-800 text-4xl md:text-5xl text-bright leading-tight">
              Services Built for<br />
              <span className="text-gradient">Creator Growth</span>
            </h2>
            <p className="font-body text-muted max-w-xs md:text-right text-sm leading-relaxed">
              Every service is designed to help you retain viewers, build your brand, and grow faster.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`animate-on-scroll stagger-${i + 1} relative group p-7 rounded-2xl bg-card border border-border card-hover cursor-default ${
                i === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              {service.tag && (
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-[10px] font-mono font-500 tracking-wide">
                  {service.tag}
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-5 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-display font-700 text-lg text-bright mb-3">{service.title}</h3>
              <p className="font-body text-sm text-muted leading-relaxed">{service.desc}</p>
              <div className="mt-5 w-8 h-0.5 bg-accent/30 group-hover:w-16 group-hover:bg-accent transition-all duration-400" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
