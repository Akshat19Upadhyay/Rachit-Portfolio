import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-surface/30">
      <div className="max-w-3xl mx-auto text-center">

        {/* Header */}
        <div className="animate-on-scroll mb-12">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-bright leading-tight mb-5">
            Ready to Level Up<br />
            <span className="text-gradient">Your Content?</span>
          </h2>
          <p className="font-body text-muted leading-relaxed max-w-md mx-auto">
            Tell me about your project and let's create something incredible. I respond to every inquiry within 24 hours.
          </p>
        </div>

        {/* Contact info cards */}
        <div className="animate-on-scroll stagger-1 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: <Mail size={20} />, label: 'Email', value: 'rachitmeena129@gmail.com', href: 'mailto:rachitmeena129@gmail.com' },
            { icon: <Phone size={20} />, label: 'WhatsApp', value: '+91 9399509149', href: 'https://wa.me/919399509149' },
            { icon: <MapPin size={20} />, label: 'Location', value: 'Remote · Worldwide', href: null },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border card-hover">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                {item.icon}
              </div>
              <div className="text-center">
                <p className="font-mono text-[10px] text-muted uppercase tracking-widest mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="font-body text-soft hover:text-accent transition-colors text-sm break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-body text-soft text-sm">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="animate-on-scroll stagger-2">
          <a
            href="https://wa.me/919399509149?text=Hi%20Rachit!%20I%20want%20to%20get%20my%20video%20edited.%20Can%20we%20talk?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#1fbd5a] text-white font-display font-700 text-base transition-all duration-200 shadow-lg shadow-[#25D366]/20 hover:scale-105"
          >
            <MessageCircle size={22} />
            Get Your Video Edited on WhatsApp
          </a>
        </div>

      </div>
    </section>
  )
}
