import { useState, useRef, useEffect } from 'react'
import { ArrowRight, Award, Target, TrendingUp, Lock, ShieldCheck, Camera } from 'lucide-react'
import heroPhoto from '../assets/heroPhoto.js'

const highlights = [
  { icon: <Target size={16} />, label: 'Storytelling-First Approach' },
  { icon: <TrendingUp size={16} />, label: 'Retention-Optimized Pacing' },
  { icon: <Award size={16} />, label: '3+ Years of Expertise' },
]

const PHOTO_KEY = 'rachit_profile_photo'
const PHOTO_PASSWORD = '123rachit456'
const PHOTO_SESSION_KEY = 'rachit_photo_admin'

/* ── Password modal ── */
function PhotoPasswordModal({ onSuccess, onClose }) {
  const [val, setVal] = useState('')
  const [err, setErr] = useState('')
  const [shake, setShake] = useState(false)
  const ref = useRef()

  useEffect(() => { setTimeout(() => ref.current?.focus(), 80) }, [])

  const attempt = () => {
    if (val === PHOTO_PASSWORD) {
      sessionStorage.setItem(PHOTO_SESSION_KEY, '1')
      onSuccess()
    } else {
      setErr('Wrong password.')
      setVal('')
      setShake(true)
      setTimeout(() => setShake(false), 450)
      ref.current?.focus()
    }
  }

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div
        className="modal-content bg-surface border border-border rounded-2xl w-full max-w-xs p-7 shadow-2xl"
        style={shake ? { animation: 'shake 0.4s ease' } : {}}
      >
        <div className="flex flex-col items-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center mb-3">
            <Lock size={20} className="text-accent" />
          </div>
          <h3 className="font-display font-700 text-bright text-lg">Admin Required</h3>
          <p className="font-body text-xs text-muted mt-1 text-center">Enter password to change the profile photo</p>
        </div>
        <input
          ref={ref}
          type="password"
          value={val}
          onChange={e => { setVal(e.target.value); setErr('') }}
          onKeyDown={e => e.key === 'Enter' && attempt()}
          placeholder="Password..."
          className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body text-center tracking-widest mb-2 transition-colors"
        />
        {err && <p className="text-xs text-red-400 font-mono text-center mb-2">{err}</p>}
        <div className="flex gap-2 mt-4">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-card border border-border text-muted text-sm font-display">Cancel</button>
          <button onClick={attempt} className="flex-1 py-2.5 rounded-xl bg-accent hover:bg-accent-dim text-white text-sm font-display font-600 flex items-center justify-center gap-1.5 glow-accent-sm">
            <ShieldCheck size={14} /> Unlock
          </button>
        </div>
      </div>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}`}</style>
    </div>
  )
}

export default function About() {
  const [customPhoto, setCustomPhoto] = useState(null)
  const [nameVisible, setNameVisible] = useState(false)
  const [showPwModal, setShowPwModal] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PHOTO_KEY)
      if (saved) setCustomPhoto(saved)
    } catch {}
    const t = setTimeout(() => setNameVisible(true), 400)
    return () => clearTimeout(t)
  }, [])

  const handleAdminPhotoClick = () => {
    if (sessionStorage.getItem(PHOTO_SESSION_KEY) === '1') fileRef.current?.click()
    else setShowPwModal(true)
  }

  const onPasswordSuccess = () => {
    setShowPwModal(false)
    fileRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setCustomPhoto(ev.target.result)
      try { localStorage.setItem(PHOTO_KEY, ev.target.result) } catch {}
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const displayPhoto = customPhoto || heroPhoto

  return (
    <section id="about" className="relative pt-28 pb-20 px-6 overflow-hidden bg-surface/20">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px),linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT COLUMN: Photo + Name to its right ── */}
          <div className="animate-on-scroll flex items-center justify-center lg:justify-start gap-5 lg:gap-7">

            {/* Photo */}
            <div
              className="relative flex-shrink-0"
              style={{ filter: 'drop-shadow(0 16px 50px rgba(249,115,22,0.28))' }}
            >
              {/* Ambient glow */}
              <div
                className="absolute inset-[-24px] rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 70%)',
                  filter: 'blur(24px)',
                  animation: 'float 6s ease-in-out infinite',
                }}
              />
              <img
                src={displayPhoto}
                alt="Rachit Meena"
                className="relative w-[200px] sm:w-[240px] lg:w-[260px] object-contain"
                style={{ borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' }}
              />
              {/* Status badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-ink/90 backdrop-blur-sm border border-border flex items-center gap-2 shadow-xl">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <p className="font-mono text-[10px] text-soft">Open for projects</p>
              </div>
            </div>

            {/* Name — bold, vertical stack, RIGHT of photo */}
            <div className="flex flex-col justify-center select-none" style={{ lineHeight: 0.88 }}>
              {/* RACHIT */}
              <div className="overflow-hidden">
                <span
                  className="block font-display font-800 tracking-tight"
                  style={{
                    fontSize: 'clamp(38px, 7vw, 80px)',
                    background: 'linear-gradient(160deg, #ffffff 0%, #f97316 55%, #ea580c 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    transform: nameVisible ? 'translateX(0)' : 'translateX(-60px)',
                    opacity: nameVisible ? 1 : 0,
                    transition: 'transform 0.85s cubic-bezier(0.16,1,0.3,1) 0s, opacity 0.65s ease 0s',
                    textShadow: 'none',
                  }}
                >
                  RACHIT
                </span>
              </div>

              {/* Thin divider line between names */}
              <div
                style={{
                  width: nameVisible ? '100%' : '0%',
                  height: '2px',
                  background: 'linear-gradient(90deg, #f97316, transparent)',
                  margin: '6px 0',
                  transition: 'width 0.7s ease 0.3s',
                  borderRadius: '1px',
                }}
              />

              {/* MEENA */}
              <div className="overflow-hidden">
                <span
                  className="block font-display font-800 tracking-tight"
                  style={{
                    fontSize: 'clamp(38px, 7vw, 80px)',
                    background: 'linear-gradient(160deg, #f97316 0%, #ea580c 50%, #ffffff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    transform: nameVisible ? 'translateX(0)' : 'translateX(60px)',
                    opacity: nameVisible ? 1 : 0,
                    transition: 'transform 0.85s cubic-bezier(0.16,1,0.3,1) 0.12s, opacity 0.65s ease 0.12s',
                  }}
                >
                  MEENA
                </span>
              </div>

              {/* Subtitle tag */}
              <div
                style={{
                  opacity: nameVisible ? 1 : 0,
                  transform: nameVisible ? 'translateY(0)' : 'translateY(10px)',
                  transition: 'opacity 0.6s ease 0.45s, transform 0.6s ease 0.45s',
                }}
                className="mt-3"
              >
                <span className="inline-block font-mono text-[11px] tracking-widest text-muted uppercase border border-border bg-card/60 px-3 py-1 rounded-full">
                  Video Editor
                </span>
              </div>

              {/* Admin change photo — tiny subtle button */}
              <button
                onClick={handleAdminPhotoClick}
                className="mt-4 flex items-center gap-1 text-[10px] font-mono text-muted/40 hover:text-accent transition-colors self-start"
                title="Admin: change photo"
              >
                <Camera size={10} /> change photo
              </button>
            </div>

            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>

          {/* ── RIGHT COLUMN: About content ── */}
          <div className="animate-on-scroll stagger-2">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-5">About Me</p>
            <h2 className="font-display font-800 text-4xl md:text-5xl text-bright leading-tight mb-7">
              The Editor Behind<br />
              <span className="text-gradient">Your Growth</span>
            </h2>

            <div className="space-y-4 mb-8">
              <p className="font-body text-soft leading-relaxed">
                Rachit Meena is a passionate freelance video editor with 3+ years of experience helping creators grow through engaging and high-retention content.
              </p>
              <p className="font-body text-muted leading-relaxed">
                He specializes in storytelling, pacing, and visual appeal to keep audiences hooked — turning raw footage into polished, binge-worthy videos that grow channels and build loyal audiences.
              </p>
              <p className="font-body text-muted leading-relaxed">
                Working fully remote and globally, Rachit combines fast turnaround times with a relentless focus on quality — so your channel never waits and never compromises.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mb-9">
              {highlights.map((h) => (
                <div key={h.label} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-body text-soft">
                  <span className="text-accent">{h.icon}</span>
                  {h.label}
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/919399509149"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-dim text-white font-display font-600 text-sm transition-all duration-200 glow-accent-sm group"
            >
              Work With Me
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>

      {showPwModal && <PhotoPasswordModal onSuccess={onPasswordSuccess} onClose={() => setShowPwModal(false)} />}
    </section>
  )
}
