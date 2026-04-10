import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Arjun Sharma',
    handle: '@arjuntech_yt',
    role: 'Tech YouTuber · 85K Subscribers',
    avatar: 'AS',
    rating: 5,
    text: "Rachit completely transformed my channel's editing quality. My average view duration jumped by 40% after switching to him. He understands pacing and storytelling better than any editor I've worked with. Highly recommend!",
  },
  {
    name: 'Priya Kapoor',
    handle: '@priyalifestyle',
    role: 'Lifestyle Creator · 120K Followers',
    avatar: 'PK',
    rating: 5,
    text: "Fast, professional, and genuinely talented. Rachit delivered my Reels edits in under 24 hours and they looked absolutely cinematic. My engagement went through the roof. He's now my go-to editor for everything.",
  },
  {
    name: 'Vikram Nair',
    handle: '@vikrampodcast',
    role: 'Podcast Host · Business Niche',
    avatar: 'VN',
    rating: 5,
    text: "Working with Rachit felt like having a creative partner, not just an editor. He added dynamic captions, cleaned up the audio perfectly, and gave the show a premium feel we couldn't achieve before. Outstanding work.",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">Testimonials</p>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-bright">
            Creators <span className="text-gradient">Love the Work</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`animate-on-scroll stagger-${i + 1} relative p-7 rounded-2xl bg-card border border-border card-hover flex flex-col`}
            >
              {/* Quote icon */}
              <div className="absolute top-5 right-5 text-accent/15">
                <Quote size={40} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="#f97316" className="text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-sm text-muted leading-relaxed flex-1 mb-6">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-700 text-accent text-xs">{t.avatar}</span>
                </div>
                <div className="min-w-0">
                  <p className="font-display font-700 text-bright text-sm truncate">{t.name}</p>
                  <p className="font-mono text-[10px] text-muted truncate">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
