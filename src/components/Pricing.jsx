import { Check, Zap, Star, Crown } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    icon: <Zap size={20} />,
    price: '$25',
    priceEnd: '$60',
    desc: 'Perfect for short videos and getting started with professional editing.',
    features: [
      'Up to 10 min video',
      'Basic color correction',
      'Text & captions',
      'Background music sync',
      '2 revisions',
      '3–5 day delivery',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Standard',
    icon: <Star size={20} />,
    price: '$60',
    priceEnd: '$120',
    desc: 'For serious creators who want engaging, retention-optimized long-form content.',
    features: [
      'Up to 30 min video',
      'Advanced color grading',
      'B-roll integration',
      'Animated captions',
      'Sound design & SFX',
      '4 revisions',
      '2–3 day delivery',
    ],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Premium',
    icon: <Crown size={20} />,
    price: '$120',
    priceEnd: null,
    desc: 'Full-service editing with motion graphics, priority support, and unlimited revisions.',
    features: [
      'Unlimited video length',
      'Cinema-grade color',
      'Custom motion graphics',
      'Intro / Outro design',
      'Thumbnail design',
      'Unlimited revisions',
      '24–48 hr delivery',
      'Priority support',
    ],
    cta: 'Contact Me',
    highlight: false,
  },
]

export default function Pricing() {
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">Pricing</p>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-bright mb-4">
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="font-body text-muted max-w-md mx-auto text-sm">
            No hidden fees. Prices in USD. Custom pricing available depending on project scope and complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`animate-on-scroll stagger-${i + 1} relative rounded-2xl p-7 border flex flex-col ${
                plan.highlight ? 'bg-accent/5 border-accent/40 glow-accent-sm' : 'bg-card border-border card-hover'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-xs font-mono font-600 tracking-wide whitespace-nowrap">
                  ✦ Most Popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.highlight ? 'bg-accent text-white' : 'bg-accent/10 text-accent border border-accent/20'}`}>
                  {plan.icon}
                </div>
                <div>
                  <div className="font-display font-700 text-bright text-base">{plan.name}</div>
                  <div className="font-mono text-xs text-muted">Plan</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-800 text-3xl text-bright">{plan.price}</span>
                  {plan.priceEnd && (
                    <><span className="text-muted text-sm">–</span><span className="font-display font-700 text-2xl text-accent">{plan.priceEnd}</span></>
                  )}
                  {!plan.priceEnd && <span className="font-body text-muted text-sm">+</span>}
                </div>
                <p className="font-body text-xs text-muted mt-1">per project · USD</p>
              </div>

              <p className="font-body text-sm text-muted mb-6 leading-relaxed">{plan.desc}</p>

              <ul className="space-y-2.5 flex-1 mb-7">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check size={14} className="text-accent flex-shrink-0" />
                    <span className="font-body text-sm text-soft">{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 rounded-xl font-display font-600 text-sm transition-all duration-200 ${
                  plan.highlight
                    ? 'bg-accent hover:bg-accent-dim text-white glow-accent-sm hover:glow-accent'
                    : 'bg-card border border-border hover:border-accent/40 text-soft hover:text-bright'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center font-body text-sm text-muted mt-8 animate-on-scroll">
          <span className="text-accent">✦</span> Custom pricing available for bulk orders, series, and agency partnerships.{' '}
          <button onClick={scrollToContact} className="text-soft underline underline-offset-2 hover:text-accent transition-colors">Let's talk.</button>
        </p>
      </div>
    </section>
  )
}
