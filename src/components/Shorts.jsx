import { useState, useEffect, useRef } from 'react'
import { Plus, X, Play, Zap, Trash2, FolderOpen, Upload, ShieldCheck } from 'lucide-react'

// ---- Config ----
const AUTH_SESSION_KEY = 'rachit_admin_session'
const SHORTS_STORAGE_KEY = 'rachit_shorts_videos'

// ---- YouTube helpers (handles /shorts/ URLs too) ----
function getYouTubeId(url) {
  const re = /(?:youtube\.com\/(?:shorts\/|watch\?.*v=|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  const m = url.match(re)
  return m ? m[1] : null
}

function ytThumb(url) {
  const id = getYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null
}

// ---- Read file as base64 ----
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// ---- Capture thumbnail frame ----
function captureFrame(videoSrc) {
  return new Promise((resolve) => {
    const video = document.createElement('video')
    video.src = videoSrc
    video.muted = true
    video.playsInline = true
    video.preload = 'metadata'

    const grab = () => {
      try {
        const w = 360
        const h = video.videoHeight ? Math.round(w * video.videoHeight / video.videoWidth) : 640
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        canvas.getContext('2d').drawImage(video, 0, 0, w, h)
        const data = canvas.toDataURL('image/jpeg', 0.8)
        resolve(data.length > 4000 ? data : null)
      } catch { resolve(null) }
    }

    video.addEventListener('loadedmetadata', () => {
      video.currentTime = Math.max(0.1, Math.min(video.duration * 0.15, 3))
    })
    video.addEventListener('seeked', grab, { once: true })
    video.addEventListener('error', () => resolve(null))
    setTimeout(() => resolve(null), 8000)
    video.load()
  })
}

// ---- Storage ----
function loadShorts() {
  try {
    const raw = localStorage.getItem(SHORTS_STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function saveShorts(videos) {
  try {
    localStorage.setItem(SHORTS_STORAGE_KEY, JSON.stringify(videos))
  } catch (e) {
    console.warn('Storage quota exceeded', e)
  }
}

const INITIAL_SHORTS = [
  { id: 1, title: 'Viral Travel Short', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', type: 'youtube' },
  { id: 2, title: 'Quick Tech Tip Reel', url: 'https://www.youtube.com/embed/ScMzIvxBSi4', thumb: 'https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg', type: 'youtube' },
  { id: 3, title: 'Lifestyle Reel Edit', url: 'https://www.youtube.com/embed/9bZkp7q19f0', thumb: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg', type: 'youtube' },
]

// ---- Add Short Modal ----
function AddShortModal({ onClose, onAdd }) {
  const [tab, setTab] = useState('url')
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [processing, setProcessing] = useState(false)
  const [previewSrc, setPreviewSrc] = useState(null)
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const videoFileRef = useRef()
  const pendingFile = useRef(null)

  const handleVideoSelect = (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!f.type.startsWith('video/')) return setError('Please select a valid video file.')
    pendingFile.current = f
    setFileName(f.name)
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ''))
    setPreviewSrc(URL.createObjectURL(f))
    setError('')
    e.target.value = ''
  }

  const handleSubmit = async () => {
    if (!title.trim()) return setError('Please enter a title.')

    if (tab === 'url') {
      if (!url.trim()) return setError('Please enter a URL.')
      const id = getYouTubeId(url.trim())
      if (!id) return setError('Could not find a YouTube video ID in that URL.')
      onAdd({
        title: title.trim(),
        url: `https://www.youtube.com/embed/${id}`,
        thumb: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
        type: 'youtube',
      })
      onClose()
    } else {
      if (!pendingFile.current) return setError('Please select a video file.')
      setProcessing(true)
      try {
        const base64 = await fileToBase64(pendingFile.current)
        const thumb = await captureFrame(base64)
        onAdd({ title: title.trim(), url: base64, thumb, type: 'local' })
        onClose()
      } catch {
        setError('Failed to process video. Try a smaller file.')
        setProcessing(false)
      }
    }
  }

  const previewThumb = tab === 'url' && url ? ytThumb(url) : null

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="modal-content bg-surface border border-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center text-accent"><Zap size={18} /></div>
            <div>
              <h3 className="font-display font-700 text-bright text-lg">Add New Short</h3>
              <p className="font-body text-xs text-muted">YouTube Shorts or vertical video</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-muted hover:text-bright transition-all"><X size={15} /></button>
        </div>

        <div className="flex gap-1 mx-6 mt-5 p-1 rounded-xl bg-card border border-border">
          {[{ key: 'url', label: 'YouTube URL' }, { key: 'local', label: 'Local File' }].map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setError('') }}
              className={`flex-1 py-2 rounded-lg text-xs font-display font-600 transition-all ${tab === t.key ? 'bg-accent text-white' : 'text-muted hover:text-soft'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block font-mono text-xs text-muted tracking-wide uppercase mb-2">Title</label>
            <input type="text" value={title} onChange={e => { setTitle(e.target.value); setError('') }}
              placeholder="e.g. Viral Travel Short"
              className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body transition-colors" />
          </div>

          {tab === 'url' && (
            <div>
              <label className="block font-mono text-xs text-muted tracking-wide uppercase mb-2">YouTube / Shorts URL</label>
              <input type="url" value={url} onChange={e => { setUrl(e.target.value); setError('') }}
                placeholder="https://youtube.com/shorts/... or watch?v=..."
                className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body transition-colors" />
              {previewThumb && (
                <div className="mt-3 rounded-xl overflow-hidden border border-border h-24 relative">
                  <img src={previewThumb} alt="thumbnail" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white/80 bg-black/60 px-2 py-0.5 rounded-md">Auto thumbnail</span>
                </div>
              )}
            </div>
          )}

          {tab === 'local' && (
            <div>
              <label className="block font-mono text-xs text-muted tracking-wide uppercase mb-2">Video File</label>
              {!pendingFile.current ? (
                <div onClick={() => videoFileRef.current?.click()}
                  className="w-full h-28 rounded-xl border-2 border-dashed border-border hover:border-accent/50 bg-card flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group">
                  <Upload size={22} className="text-muted group-hover:text-accent transition-colors" />
                  <p className="font-body text-sm text-muted group-hover:text-soft">Click to select video</p>
                  <p className="font-mono text-[10px] text-muted/60">MP4, MOV, WebM</p>
                </div>
              ) : (
                <div>
                  {previewSrc && (
                    <div className="relative rounded-xl overflow-hidden border border-border h-28 mb-3">
                      <video src={previewSrc} className="w-full h-full object-cover" muted playsInline />
                      <span className="absolute bottom-2 left-2 font-mono text-[10px] text-white/80 bg-black/60 px-2 py-0.5 rounded-md">Preview</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-accent/30">
                    <Zap size={15} className="text-accent flex-shrink-0" />
                    <p className="font-display font-600 text-soft text-xs truncate flex-1">{fileName}</p>
                    <button onClick={() => { pendingFile.current = null; setPreviewSrc(null); setFileName('') }} className="text-muted hover:text-red-400 transition-colors">
                      <X size={13} />
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-muted/50">Thumbnail auto-captured when you click Add Short.</p>
                </div>
              )}
              <input ref={videoFileRef} type="file" accept="video/*" className="hidden" onChange={handleVideoSelect} />
            </div>
          )}

          {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-muted text-sm font-display font-500 transition-all">Cancel</button>
          <button onClick={handleSubmit} disabled={processing}
            className="flex-1 px-4 py-3 rounded-xl bg-accent hover:bg-accent-dim disabled:opacity-60 text-white text-sm font-display font-600 transition-all glow-accent-sm flex items-center justify-center gap-2">
            {processing
              ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
              : <><Plus size={15} /> Add Short</>
            }
          </button>
        </div>
      </div>
    </div>
  )
}

// ---- Short Card (portrait 9:16) ----
function ShortCard({ video, onPlay, onDelete, isAdmin, confirmingId, setConfirmingId }) {
  const isConfirming = confirmingId === video.id

  const handleDeleteClick = (e) => {
    e.stopPropagation()
    if (isConfirming) { onDelete(video.id); setConfirmingId(null) }
    else setConfirmingId(video.id)
  }

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-border cursor-pointer"
      style={{ aspectRatio: '9/16', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
      onMouseLeave={() => { if (isConfirming) setConfirmingId(null) }}
      onClick={() => { if (isConfirming) { setConfirmingId(null); return } onPlay(video) }}>

      {video.thumb ? (
        <img src={video.thumb} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onError={e => { e.target.style.display = 'none' }} />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-card to-surface flex items-center justify-center">
          <Zap size={32} className="text-border" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
        <div className="w-12 h-12 rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center glow-accent shadow-2xl">
          <Play size={18} fill="white" className="text-white ml-0.5" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="font-display font-600 text-white text-xs truncate drop-shadow-lg">{video.title}</p>
      </div>

      {isAdmin && (
        <button onClick={handleDeleteClick}
          className={`absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-lg backdrop-blur-sm text-[10px] font-mono font-600 transition-all duration-200 z-10 ${
            isConfirming ? 'opacity-100 bg-red-500 text-white' : 'opacity-0 group-hover:opacity-100 bg-black/60 text-white/80 hover:bg-red-500/80'
          }`}>
          <Trash2 size={10} />
          {isConfirming ? 'Sure?' : 'Del'}
        </button>
      )}
    </div>
  )
}

// ---- Short Player Modal (portrait) ----
function ShortPlayer({ video, onClose }) {
  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="modal-content w-full max-w-xs" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="font-display font-600 text-soft text-sm truncate max-w-[200px]">{video.title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-muted hover:text-bright transition-all flex-shrink-0 ml-3"><X size={15} /></button>
        </div>
        <div className="rounded-2xl overflow-hidden border border-border" style={{ aspectRatio: '9/16' }}>
          {video.type === 'youtube' ? (
            <iframe src={`${video.url}?autoplay=1&rel=0`} title={video.title} className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          ) : (
            <video src={video.url} className="w-full h-full bg-black" controls autoPlay />
          )}
        </div>
      </div>
    </div>
  )
}

// ---- Main Shorts Section ----
export default function Shorts() {
  const [shorts, setShorts] = useState(() => loadShorts() ?? INITIAL_SHORTS)
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(AUTH_SESSION_KEY) === '1')
  const [showAddModal, setShowAddModal] = useState(false)
  const [playingVideo, setPlayingVideo] = useState(null)
  const [confirmingId, setConfirmingId] = useState(null)

  useEffect(() => { saveShorts(shorts) }, [shorts])

  useEffect(() => {
    if (!confirmingId) return
    const t = setTimeout(() => setConfirmingId(null), 2500)
    return () => clearTimeout(t)
  }, [confirmingId])

  // Sync admin state when tab refocuses (user may have logged in via Portfolio)
  useEffect(() => {
    const sync = () => setIsAdmin(sessionStorage.getItem(AUTH_SESSION_KEY) === '1')
    window.addEventListener('focus', sync)
    return () => window.removeEventListener('focus', sync)
  }, [])

  // Also poll every second so admin mode appears immediately after Portfolio login
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAdmin(sessionStorage.getItem(AUTH_SESSION_KEY) === '1')
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const addShort = (data) => setShorts(prev => [{ id: Date.now(), ...data }, ...prev])

  const deleteShort = (id) => {
    setShorts(prev => prev.filter(v => v.id !== id))
    setPlayingVideo(prev => (prev?.id === id ? null : prev))
    setConfirmingId(null)
  }

  return (
    <section id="shorts" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="animate-on-scroll">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">Vertical Content</p>
            <h2 className="font-display font-800 text-4xl md:text-5xl text-bright leading-tight">
              Shorts &<br /><span className="text-gradient">Reels</span>
            </h2>
            <p className="font-body text-sm text-muted mt-3 max-w-xs">Punchy vertical edits built for virality and maximum engagement.</p>
          </div>
          <div className="animate-on-scroll flex flex-wrap items-center gap-3">
            {isAdmin && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-[11px] font-mono">
                  <ShieldCheck size={12} /> Admin
                </span>
                <button onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 border border-accent/30 hover:bg-accent/20 hover:border-accent/60 text-accent font-display font-600 text-sm transition-all">
                  <Plus size={16} /> Add Short
                </button>
              </>
            )}
          </div>
        </div>

        {shorts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 border border-dashed border-border rounded-2xl text-center gap-3">
            <Zap size={48} className="text-border" />
            <p className="font-display font-600 text-muted text-lg">No shorts yet</p>
            <p className="font-body text-sm text-muted/60">{isAdmin ? 'Click "Add Short" to get started' : 'Check back soon!'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {shorts.map((video, i) => (
              <div key={video.id} className={`animate-on-scroll stagger-${Math.min(i + 1, 5)}`}>
                <ShortCard video={video} onPlay={setPlayingVideo} onDelete={deleteShort}
                  isAdmin={isAdmin} confirmingId={confirmingId} setConfirmingId={setConfirmingId} />
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddModal && <AddShortModal onClose={() => setShowAddModal(false)} onAdd={addShort} />}
      {playingVideo && <ShortPlayer video={playingVideo} onClose={() => setPlayingVideo(null)} />}
    </section>
  )
}
