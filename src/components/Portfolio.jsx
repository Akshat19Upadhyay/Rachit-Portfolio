import { useState, useEffect, useRef } from 'react'
import { Plus, X, Play, Film, Trash2, Link, FolderOpen, Upload, Lock, LogOut, ShieldCheck } from 'lucide-react'

// ---- Config ----
const ADMIN_PASSWORD = '123rachit456'
const AUTH_SESSION_KEY = 'rachit_admin_session'
const STORAGE_KEY = 'rachit_portfolio_videos'

// ---- YouTube helpers ----
function getYouTubeId(url) {
  // Handles: watch?v=, youtu.be/, /embed/, /shorts/
  const re = /(?:youtube\.com\/(?:shorts\/|watch\?.*v=|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  const m = url.match(re)
  return m ? m[1] : null
}

function normalizeYT(url) {
  const id = getYouTubeId(url)
  return id ? `https://www.youtube.com/embed/${id}` : url
}

function ytThumb(url) {
  const id = getYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null
}

// ---- Read a File as base64 data URL ----
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// ---- Capture a thumbnail frame from a video data URL / blob URL ----
function captureFrame(videoSrc) {
  return new Promise((resolve) => {
    const video = document.createElement('video')
    video.src = videoSrc
    video.muted = true
    video.playsInline = true
    video.preload = 'metadata'

    const grab = () => {
      try {
        const w = 640
        const h = video.videoHeight ? Math.round(w * video.videoHeight / video.videoWidth) : 360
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
    setTimeout(() => resolve(null), 8000) // hard timeout
    video.load()
  })
}

// ---- Storage ----
function loadVideos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function saveVideos(videos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(videos))
  } catch (e) {
    // localStorage quota exceeded (large base64 videos)
    console.warn('Storage quota exceeded — local video not persisted', e)
  }
}

const INITIAL_VIDEOS = [
  { id: 1, title: 'YouTube Vlog — Cinematic Travel Edit', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', type: 'youtube' },
  { id: 2, title: 'Tech Review — High-Retention Long Form', url: 'https://www.youtube.com/embed/ScMzIvxBSi4', thumb: 'https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg', type: 'youtube' },
  { id: 3, title: 'Podcast Edit — Dynamic Multi-Cam', url: 'https://www.youtube.com/embed/9bZkp7q19f0', thumb: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg', type: 'youtube' },
]

// ---- Password Modal ----
function PasswordModal({ onSuccess, onClose }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)
  const inputRef = useRef()

  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100) }, [])

  const attempt = () => {
    if (value === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_SESSION_KEY, '1')
      onSuccess()
    } else {
      setError('Incorrect password.')
      setValue('')
      setShaking(true)
      setTimeout(() => setShaking(false), 500)
      inputRef.current?.focus()
    }
  }

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="modal-content bg-surface border border-border rounded-2xl w-full max-w-sm p-7 shadow-2xl" style={shaking ? { animation: 'shake 0.4s ease' } : {}}>
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center mb-4">
            <Lock size={24} className="text-accent" />
          </div>
          <h3 className="font-display font-700 text-bright text-xl">Admin Access</h3>
          <p className="font-body text-xs text-muted mt-1 text-center">Enter password to manage portfolio</p>
        </div>
        <div className="mb-4">
          <input ref={inputRef} type="password" value={value}
            onChange={e => { setValue(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && attempt()}
            placeholder="Enter password..."
            className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body transition-colors text-center tracking-widest"
          />
          {error && <p className="mt-2 text-center text-xs text-red-400 font-mono">{error}</p>}
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-muted text-sm font-display font-500 transition-all">Cancel</button>
          <button onClick={attempt} className="flex-1 px-4 py-3 rounded-xl bg-accent hover:bg-accent-dim text-white text-sm font-display font-600 transition-all glow-accent-sm flex items-center justify-center gap-2">
            <ShieldCheck size={15} /> Unlock
          </button>
        </div>
      </div>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}`}</style>
    </div>
  )
}

// ---- Add Video Modal ----
function AddVideoModal({ onClose, onAdd }) {
  const [tab, setTab] = useState('url')
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [processing, setProcessing] = useState(false)
  const [previewSrc, setPreviewSrc] = useState(null) // base64 for preview
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const videoFileRef = useRef()
  const pendingFile = useRef(null) // stores File object

  const handleVideoSelect = (e) => {
    const f = e.target.files[0]
    if (!f) return
    if (!f.type.startsWith('video/')) return setError('Please select a valid video file.')
    pendingFile.current = f
    setFileName(f.name)
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ''))
    // Show small preview using blob URL (not stored, just for display)
    setPreviewSrc(URL.createObjectURL(f))
    setError('')
    e.target.value = ''
  }

  const handleSubmit = async () => {
    if (!title.trim()) return setError('Please enter a video title.')

    if (tab === 'url') {
      if (!url.trim()) return setError('Please enter a video URL.')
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
        // Convert to base64 — this is the key fix so video plays after modal closes
        const base64 = await fileToBase64(pendingFile.current)
        // Capture thumbnail from base64 src
        const thumb = await captureFrame(base64)
        onAdd({
          title: title.trim(),
          url: base64,
          thumb: thumb,
          type: 'local',
        })
        onClose()
      } catch (err) {
        setError('Failed to process video file. Try a smaller file.')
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
            <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center text-accent"><Film size={18} /></div>
            <div>
              <h3 className="font-display font-700 text-bright text-lg">Add New Video</h3>
              <p className="font-body text-xs text-muted">YouTube link or local file</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-muted hover:text-bright transition-all"><X size={15} /></button>
        </div>

        <div className="flex gap-1 mx-6 mt-5 p-1 rounded-xl bg-card border border-border">
          {[{ key: 'url', icon: <Link size={13} />, label: 'YouTube / URL' }, { key: 'local', icon: <FolderOpen size={13} />, label: 'Local File' }].map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setError('') }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-display font-600 transition-all ${tab === t.key ? 'bg-accent text-white' : 'text-muted hover:text-soft'}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block font-mono text-xs text-muted tracking-wide uppercase mb-2">Video Title</label>
            <input type="text" value={title} onChange={e => { setTitle(e.target.value); setError('') }}
              placeholder="e.g. Travel Vlog — Cinematic Edit"
              className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body transition-colors" />
          </div>

          {tab === 'url' && (
            <div>
              <label className="block font-mono text-xs text-muted tracking-wide uppercase mb-2">YouTube URL</label>
              <input type="url" value={url} onChange={e => { setUrl(e.target.value); setError('') }}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-accent/60 focus:outline-none text-soft placeholder:text-muted/50 text-sm font-body transition-colors" />
              {previewThumb && (
                <div className="mt-3 rounded-xl overflow-hidden border border-border h-28 relative">
                  <img src={previewThumb} alt="YouTube thumbnail" className="w-full h-full object-cover" />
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
                  <p className="font-body text-sm text-muted group-hover:text-soft">Click or drag and drop a video</p>
                  <p className="font-mono text-[10px] text-muted/60">MP4, MOV, WebM, MKV</p>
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
                    <Film size={15} className="text-accent flex-shrink-0" />
                    <p className="font-display font-600 text-soft text-xs truncate flex-1">{fileName}</p>
                    <button onClick={() => { pendingFile.current = null; setPreviewSrc(null); setFileName('') }} className="text-muted hover:text-red-400 transition-colors">
                      <X size={13} />
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-muted/50">Thumbnail will be auto-captured when you click Add Video.</p>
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
            className="flex-1 px-4 py-3 rounded-xl bg-accent hover:bg-accent-dim disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-display font-600 transition-all glow-accent-sm flex items-center justify-center gap-2">
            {processing
              ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing video...</>
              : <><Plus size={15} /> Add Video</>
            }
          </button>
        </div>
      </div>
    </div>
  )
}

// ---- Video Card ----
function VideoCard({ video, onPlay, onDelete, isAdmin, confirmingId, setConfirmingId }) {
  const isConfirming = confirmingId === video.id

  const handleDeleteClick = (e) => {
    e.stopPropagation()
    if (isConfirming) { onDelete(video.id); setConfirmingId(null) }
    else setConfirmingId(video.id)
  }

  const handleCardClick = () => {
    if (isConfirming) { setConfirmingId(null); return }
    onPlay(video)
  }

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-border cursor-pointer aspect-video"
      style={{ transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease' }}
      onMouseLeave={() => { if (isConfirming) setConfirmingId(null) }}
      onClick={handleCardClick}>

      {video.thumb ? (
        <img src={video.thumb} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onError={e => { e.target.style.display = 'none' }} />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-card to-surface flex items-center justify-center">
          <Film size={36} className="text-border" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
        <div className="w-14 h-14 rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center glow-accent shadow-2xl">
          <Play size={20} fill="white" className="text-white ml-1" />
        </div>
      </div>

      {isAdmin && (
        <button onClick={handleDeleteClick}
          className={`absolute top-2.5 right-2.5 flex items-center gap-1 px-2.5 py-1.5 rounded-lg backdrop-blur-sm text-xs font-mono font-600 transition-all duration-200 z-10 ${
            isConfirming ? 'opacity-100 bg-red-500 text-white scale-105' : 'opacity-0 group-hover:opacity-100 bg-black/60 text-white/80 hover:bg-red-500/80 hover:text-white'
          }`}>
          <Trash2 size={11} />
          {isConfirming ? 'Confirm?' : 'Delete'}
        </button>
      )}

      {video.type === 'local' && (
        <div className="absolute top-2.5 left-2.5 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-[10px] font-mono text-accent border border-accent/30">Local</div>
      )}
    </div>
  )
}

// ---- Video Player Modal ----
function VideoPlayer({ video, onClose }) {
  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm" onClick={onClose}>
      <div className="modal-content w-full max-w-4xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="font-display font-600 text-soft text-sm truncate max-w-md">{video.title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-muted hover:text-bright transition-all flex-shrink-0 ml-4"><X size={15} /></button>
        </div>
        <div className="rounded-2xl overflow-hidden border border-border aspect-video">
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

// ---- Main Portfolio Section ----
export default function Portfolio() {
  const [videos, setVideos] = useState(() => loadVideos() ?? INITIAL_VIDEOS)
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(AUTH_SESSION_KEY) === '1')
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [playingVideo, setPlayingVideo] = useState(null)
  const [confirmingId, setConfirmingId] = useState(null)

  useEffect(() => { saveVideos(videos) }, [videos])

  useEffect(() => {
    if (!confirmingId) return
    const t = setTimeout(() => setConfirmingId(null), 2500)
    return () => clearTimeout(t)
  }, [confirmingId])

  const handleAdminToggle = () => {
    if (isAdmin) { setIsAdmin(false); sessionStorage.removeItem(AUTH_SESSION_KEY); setConfirmingId(null) }
    else setShowPasswordModal(true)
  }

  const addVideo = (data) => setVideos(prev => [{ id: Date.now(), ...data }, ...prev])

  const deleteVideo = (id) => {
    setVideos(prev => prev.filter(v => v.id !== id))
    setPlayingVideo(prev => (prev?.id === id ? null : prev))
    setConfirmingId(null)
  }

  return (
    <section id="portfolio" className="py-28 px-6 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="animate-on-scroll">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">My Work</p>
            <h2 className="font-display font-800 text-4xl md:text-5xl text-bright leading-tight">
              Featured<br /><span className="text-gradient">Portfolio</span>
            </h2>
          </div>
          <div className="animate-on-scroll flex flex-wrap items-center gap-3">
            {isAdmin && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-[11px] font-mono">
                <ShieldCheck size={12} /> Admin Mode
              </span>
            )}
            {isAdmin && (
              <button onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 border border-accent/30 hover:bg-accent/20 hover:border-accent/60 text-accent font-display font-600 text-sm transition-all">
                <Plus size={16} /> Add Video
              </button>
            )}
            <button onClick={handleAdminToggle}
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-mono transition-all ${
                isAdmin ? 'border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'border-border bg-card text-muted hover:text-soft hover:border-accent/30'
              }`}>
              {isAdmin ? <><LogOut size={13} /> Logout</> : <><Lock size={13} /> Admin</>}
            </button>
          </div>
        </div>

        {videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 border border-dashed border-border rounded-2xl text-center gap-3">
            <Film size={48} className="text-border" />
            <p className="font-display font-600 text-muted text-lg">No videos yet</p>
            <p className="font-body text-sm text-muted/60">{isAdmin ? 'Click "Add Video" to get started' : 'Check back soon!'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((video, i) => (
              <div key={video.id} className={`animate-on-scroll stagger-${Math.min(i + 1, 5)}`}>
                <VideoCard video={video} onPlay={setPlayingVideo} onDelete={deleteVideo}
                  isAdmin={isAdmin} confirmingId={confirmingId} setConfirmingId={setConfirmingId} />
                <p className="mt-2.5 px-1 font-body text-sm text-muted truncate">{video.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {showPasswordModal && <PasswordModal onSuccess={() => { setIsAdmin(true); setShowPasswordModal(false) }} onClose={() => setShowPasswordModal(false)} />}
      {showAddModal && <AddVideoModal onClose={() => setShowAddModal(false)} onAdd={addVideo} />}
      {playingVideo && <VideoPlayer video={playingVideo} onClose={() => setPlayingVideo(null)} />}
    </section>
  )
}
