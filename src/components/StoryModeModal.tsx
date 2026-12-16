import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Pause,
  Play,
  Send,
  X,
} from 'lucide-react'
import {
  PROFILE,
  PROJECTS,
  STORY_SLIDES,
  VERIFIED_METRICS,
  type StorySlide,
} from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import type { StorySlideTranslation, TranslationDictionary } from '../i18n/schema'
import { buildStoryReplyUrl, buildWhatsAppOrderUrl } from '../lib/contact'
import ScrambleText from './ScrambleText'

interface StoryModeModalProps {
  isOpen: boolean
  initialSlide: number
  onClose: () => void
}

const SLIDE_DURATION_MS = 6000

export default function StoryModeModal({ isOpen, initialSlide, onClose }: StoryModeModalProps) {
  const { t } = useLanguage()
  const [currentIdx, setCurrentIdx] = useState(initialSlide)
  const [isPaused, setIsPaused] = useState(false)
  const [holdPaused, setHoldPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const [replyText, setReplyText] = useState('')
  const [liked, setLiked] = useState(false)

  const touchStartX = useRef<number | null>(null)
  const holdTimer = useRef<number | null>(null)
  const wasHold = useRef(false)
  const rafRef = useRef<number | null>(null)
  const lastTick = useRef<number>(0)

  const total = STORY_SLIDES.length
  const slide = STORY_SLIDES[currentIdx] ?? STORY_SLIDES[0]
  const slideLoc = t.story.slides[currentIdx] ?? t.story.slides[0]

  useEffect(() => {
    if (isOpen) {
      setCurrentIdx(Math.max(0, Math.min(initialSlide, total - 1)))
      setProgress(0)
      setIsPaused(false)
      setHoldPaused(false)
      setLiked(false)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, initialSlide, total])

  const goNext = useCallback(() => {
    setCurrentIdx((prev) => {
      if (prev < total - 1) return prev + 1
      return 0
    })
    setProgress(0)
    setLiked(false)
  }, [total])

  const goPrev = useCallback(() => {
    setCurrentIdx((prev) => (prev > 0 ? prev - 1 : total - 1))
    setProgress(0)
    setLiked(false)
  }, [total])

  // Auto-advance rAF loop
  useEffect(() => {
    if (!isOpen) return
    lastTick.current = 0

    const tick = (now: number) => {
      if (!lastTick.current) lastTick.current = now
      const dt = now - lastTick.current
      lastTick.current = now

      if (!isPaused && !holdPaused) {
        setProgress((prev) => {
          const next = prev + dt / SLIDE_DURATION_MS
          if (next >= 1) {
            if (currentIdx < total - 1) {
              setCurrentIdx((c) => c + 1)
              setLiked(false)
              return 0
            }
            setIsPaused(true)
            return 1
          }
          return next
        })
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isOpen, isPaused, holdPaused, currentIdx, total])

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return
      if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'Escape') onClose()
      else if (e.key === ' ') {
        e.preventDefault()
        setIsPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, goNext, goPrev, onClose])

  if (!isOpen) return null

  const handleStagePointerDown = () => {
    wasHold.current = false
    holdTimer.current = window.setTimeout(() => {
      wasHold.current = true
      setHoldPaused(true)
    }, 180)
  }

  const handleStagePointerUp = (zone: 'left' | 'right') => {
    if (holdTimer.current) {
      window.clearTimeout(holdTimer.current)
      holdTimer.current = null
    }
    if (wasHold.current) {
      setHoldPaused(false)
      wasHold.current = false
      return
    }
    if (zone === 'left') goPrev()
    else goNext()
  }

  const handleReplySubmit = (e: FormEvent) => {
    e.preventDefault()
    const url = buildStoryReplyUrl(slideLoc?.title ?? slide.title, replyText)
    window.open(url, '_blank', 'noopener,noreferrer')
    setReplyText('')
  }

  const surfaceClass =
    slide.accent === 'terracotta'
      ? 'bg-gradient-to-b from-[#CC5731] via-[#A63D1C] to-[#071E2B] text-[#F7F4EE]'
      : slide.accent === 'cream'
        ? 'bg-[#F6F2EB] text-[#131A20]'
        : 'surface-ocean text-[#F7F4EE]'

  const isLightSlide = slide.accent === 'cream'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cerita Singkat Evid Wijaya"
      className="fixed inset-0 z-50 bg-[#050C12]/94 backdrop-blur-xl flex items-center justify-center sm:p-4 select-none"
    >
      {/* Desktop Prev Story Peek */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Slide sebelumnya"
        className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white/12 hover:bg-[#CC5731] text-white transition mr-6"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Vertical 9:16 Personal Intro Frame */}
      <div
        className={`relative w-full h-[100dvh] sm:w-[410px] sm:h-[min(810px,90dvh)] sm:rounded-[2rem] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.7)] border border-white/15 flex flex-col justify-between ${surfaceClass}`}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return
          const dx = e.changedTouches[0].clientX - touchStartX.current
          touchStartX.current = null
          if (Math.abs(dx) > 48) {
            if (dx < 0) goNext()
            else goPrev()
          }
        }}
      >
        {/* Top Segmented Progress Bars + Author Header */}
        <div className="relative z-30 px-3.5 pt-3.5 pb-2">
          <div className="grid grid-cols-8 gap-1 mb-3">
            {STORY_SLIDES.map((s, idx) => {
              const widthPct =
                idx < currentIdx ? 100 : idx === currentIdx ? Math.min(100, progress * 100) : 0
              const lbl = t.story.slides[idx]?.ringLabel ?? s.ringLabel
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Lompat ke slide ${idx + 1}: ${lbl}`}
                  onClick={() => {
                    setCurrentIdx(idx)
                    setProgress(0)
                    setIsPaused(false)
                  }}
                  className={`h-[3px] rounded-full overflow-hidden ${
                    isLightSlide ? 'bg-[#131A20]/20' : 'bg-white/30'
                  }`}
                >
                  <div
                    className={`h-full ${isLightSlide ? 'bg-[#CC5731]' : 'bg-white'}`}
                    style={{ width: `${widthPct}%` }}
                  />
                </button>
              )
            })}
          </div>

          {/* Author Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full p-[2px] ig-story-ring shrink-0">
                <img
                  src={PROFILE.avatarStudio}
                  alt={PROFILE.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold truncate">{PROFILE.handle}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isLightSlide ? 'text-[#52606A]' : 'text-white/70'
                    }`}
                  >
                    · <ScrambleText text={slideLoc?.timeLabel ?? slide.timeLabel} />
                  </span>
                </div>
                <div
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isLightSlide
                      ? 'text-[#CC5731]'
                      : slide.accent === 'terracotta'
                        ? 'text-white/90'
                        : 'text-[#E59856]'
                  }`}
                >
                  {slide.chapter} · <ScrambleText text={slideLoc?.ringLabel ?? slide.ringLabel} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (currentIdx === total - 1 && progress >= 1) {
                    setCurrentIdx(0)
                    setProgress(0)
                    setIsPaused(false)
                  } else {
                    setIsPaused((p) => !p)
                  }
                }}
                aria-label={isPaused ? 'Lanjutkan Story' : 'Jeda Story'}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  isLightSlide
                    ? 'bg-[#131A20]/10 hover:bg-[#131A20] hover:text-white'
                    : 'bg-white/14 hover:bg-white/25 text-white'
                }`}
              >
                {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup cerita singkat"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  isLightSlide
                    ? 'bg-[#131A20]/10 hover:bg-[#CC5731] hover:text-white'
                    : 'bg-white/14 hover:bg-[#CC5731] text-white'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Tap Zones (Left 30% Prev / Right 70% Next + Press-and-Hold Pause) */}
        <div className="relative flex-1 flex flex-col justify-center px-5 py-3 overflow-y-auto">
          <button
            type="button"
            aria-label="Tap kiri untuk slide sebelumnya"
            onPointerDown={handleStagePointerDown}
            onPointerUp={() => handleStagePointerUp('left')}
            onPointerLeave={() => setHoldPaused(false)}
            className="absolute inset-y-0 left-0 w-[30%] z-10 cursor-pointer bg-transparent"
          />
          <button
            type="button"
            aria-label="Tap kanan untuk slide berikutnya"
            onPointerDown={handleStagePointerDown}
            onPointerUp={() => handleStagePointerUp('right')}
            onPointerLeave={() => setHoldPaused(false)}
            className="absolute inset-y-0 right-0 w-[70%] z-10 cursor-pointer bg-transparent"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 130, damping: 20 }}
              className="relative z-20 pointer-events-none space-y-4"
            >
              <StorySlideVisual slide={slide} slideLoc={slideLoc} t={t} onClose={onClose} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Direct Reply Bar */}
        <div className="relative z-30 px-3.5 pb-4 pt-2 flex items-center gap-2">
          <form onSubmit={handleReplySubmit} className="flex-1 flex items-center gap-2">
            <label htmlFor="story-reply-input" className="sr-only">
              Kirim balasan ke WhatsApp
            </label>
            <input
              id="story-reply-input"
              type="text"
              maxLength={240}
              value={replyText}
              onFocus={() => setIsPaused(true)}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={t.story.replyPlaceholder}
              className={`w-full px-4 py-2.5 rounded-full text-xs focus:outline-none border ${
                isLightSlide
                  ? 'bg-white border-[#131A20]/20 text-[#131A20] placeholder:text-[#52606A]'
                  : 'bg-white/10 border-white/25 text-white placeholder:text-white/65'
              }`}
            />
            <button
              type="submit"
              aria-label="Kirim balasan ke WhatsApp"
              className="shrink-0 w-10 h-10 rounded-full bg-[#CC5731] hover:bg-[#B04422] text-white flex items-center justify-center transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => setLiked((prev) => !prev)}
            aria-label="Sukai slide"
            className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition active:scale-90 ${
              liked
                ? 'bg-[#CC5731] text-white'
                : isLightSlide
                  ? 'bg-[#131A20]/10 text-[#131A20]'
                  : 'bg-white/12 text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Desktop Next Story Button */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Slide berikutnya"
        className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white/12 hover:bg-[#CC5731] text-white transition ml-6"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}

function StorySlideVisual({
  slide,
  slideLoc,
  t,
  onClose,
}: {
  slide: StorySlide
  slideLoc: StorySlideTranslation
  t: TranslationDictionary
  onClose: () => void
}) {
  const kicker = slideLoc?.kicker ?? slide.kicker
  const title = slideLoc?.title ?? slide.title
  const subtitle = slideLoc?.subtitle ?? slide.subtitle

  switch (slide.visualType) {
    case 'portrait':
      return (
        <div className="space-y-4">
          <div className="w-44 h-44 mx-auto rounded-[1.75rem] border-2 border-white/85 overflow-hidden shadow-2xl">
            <img
              src={PROFILE.avatarStudio}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="text-center space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#CC5731] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
              <ScrambleText text={kicker} />
            </span>
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight">
              <ScrambleText text={title} />
            </h3>
            <p className="text-sm text-[#A3BBC6] leading-relaxed">
              <ScrambleText text={subtitle} />
            </p>
          </div>
        </div>
      )

    case 'dual':
      return (
        <div className="space-y-3.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#CC5731]">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white p-3.5 border border-[#131A20]/10 text-center">
              <img
                src="/illustrations/developer.svg"
                alt="Developer"
                className="w-full h-24 object-contain mb-2"
              />
              <div className="font-display text-xs font-bold">
                <ScrambleText text={t.story.dualDevTitle} />
              </div>
              <div className="text-[11px] text-[#52606A] mt-0.5">
                <ScrambleText text={t.story.dualDevSub} />
              </div>
            </div>
            <div className="rounded-2xl bg-[#071E2B] text-[#F7F4EE] p-3.5 text-center">
              <img
                src="/illustrations/video-editor.svg"
                alt="AI Video Editor"
                className="w-full h-24 object-contain mb-2 bg-[#F6F2EB] rounded-xl p-1"
              />
              <div className="font-display text-xs font-bold">
                <ScrambleText text={t.story.dualEditTitle} />
              </div>
              <div className="text-[11px] text-[#E59856] mt-0.5">
                <ScrambleText text={t.story.dualEditSub} />
              </div>
            </div>
          </div>
          <p className="text-xs text-[#52606A] leading-relaxed">
            <ScrambleText text={subtitle} />
          </p>
        </div>
      )

    case 'stats':
      return (
        <div className="space-y-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E59856]">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {VERIFIED_METRICS.map((m, idx) => {
              const mLoc = t.hero.metrics[idx]
              return (
                <div
                  key={m.value}
                  className="rounded-2xl bg-[#0E2F40] border border-white/12 p-4"
                >
                  <div className="font-display text-2xl font-extrabold text-[#E59856] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs font-bold text-[#F7F4EE] mt-1">
                    <ScrambleText text={mLoc?.label ?? m.label} />
                  </div>
                  <div className="font-mono text-[10px] text-[#A3BBC6] mt-0.5">
                    <ScrambleText text={mLoc?.source ?? m.source} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )

    case 'projects':
      return (
        <div className="space-y-3.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E59856]">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {PROJECTS.slice(0, 4).map((p) => {
              const pLoc = t.works.projects[p.id]
              return (
                <div
                  key={p.id}
                  className="rounded-2xl overflow-hidden bg-[#0E2F40] border border-white/14"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-24 object-cover object-top"
                  />
                  <div className="p-2.5">
                    <div className="font-display text-[11px] font-bold truncate">{p.title}</div>
                    <div className="font-mono text-[9px] text-[#A3BBC6] truncate">
                      <ScrambleText text={pLoc?.categoryLabel ?? p.category} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-[#A3BBC6]">
            <ScrambleText text={subtitle} />
          </p>
        </div>
      )

    case 'rate-video':
      return (
        <div className="space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071E2B] text-white font-mono text-[10px] font-bold uppercase">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-[#071E2B]/90 border border-white/15 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">
                  <ScrambleText text={t.story.video12Name} />
                </span>
                <span className="font-display text-lg font-extrabold text-[#E59856] tabular-nums shrink-0">
                  Rp 1,6jt
                </span>
              </div>
              <p className="text-[11px] text-[#A3BBC6] mt-1">
                <ScrambleText text={t.story.video12Sub} />
              </p>
            </div>
            <div className="rounded-2xl bg-white/14 border border-white/20 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">
                  <ScrambleText text={t.story.video1Name} />
                </span>
                <span className="font-display text-lg font-extrabold tabular-nums shrink-0">
                  Rp 185rb
                </span>
              </div>
              <p className="text-[11px] text-white/85 mt-1">
                <ScrambleText text={t.story.video1Sub} />
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppOrderUrl('Paket AI Editor Social Media', 'Rp 1,6jt / Rp 185rb')}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto w-full py-3 rounded-full bg-white text-[#131A20] font-bold text-xs flex items-center justify-center gap-2"
          >
            <img src="/logos/whatsapp.svg" alt="" className="w-4 h-4" />
            <ScrambleText text={t.story.videoWaCta} />
          </a>
        </div>
      )

    case 'rate-web':
      return (
        <div className="space-y-3.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#CC5731]">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-[#071E2B] text-[#F7F4EE] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">
                  <ScrambleText text={t.story.webBasicName} />
                </span>
                <span className="font-display text-lg font-extrabold text-[#E59856] tabular-nums shrink-0">
                  Rp 500rb
                </span>
              </div>
              <p className="text-[11px] text-[#A3BBC6] mt-1">
                <ScrambleText text={t.story.webBasicSub} />
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#131A20]/12 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm">
                  <ScrambleText text={t.story.webSourceName} />
                </span>
                <span className="font-display text-lg font-extrabold text-[#CC5731] tabular-nums shrink-0">
                  Rp 300rb
                </span>
              </div>
              <p className="text-[11px] text-[#52606A] mt-1">
                <ScrambleText text={t.story.webSourceSub} />
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppOrderUrl('Jasa Web Company Profile', 'Rp 500rb / Rp 300rb')}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto w-full py-3 rounded-full bg-[#CC5731] text-white font-bold text-xs flex items-center justify-center gap-2"
          >
            <img src="/logos/whatsapp.svg" alt="" className="w-4 h-4" />
            <ScrambleText text={t.story.webWaCta} />
          </a>
        </div>
      )

    case 'career':
      return (
        <div className="space-y-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E59856]">
            <ScrambleText text={kicker} />
          </span>
          <h3 className="font-display text-xl font-extrabold leading-tight">
            <ScrambleText text={title} />
          </h3>
          <div className="space-y-2">
            {t.career.timeline.slice(0, 4).map((c, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0E2F40] border border-white/12 px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs text-[#F7F4EE] truncate">
                    <ScrambleText text={c.role} />
                  </span>
                  <span className="font-mono text-[10px] text-[#E59856] shrink-0">
                    <ScrambleText text={c.period} />
                  </span>
                </div>
                <div className="text-[11px] text-[#A3BBC6] truncate mt-0.5">
                  <ScrambleText text={c.org} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case 'cta':
      return (
        <div className="text-center space-y-4">
          <div className="w-32 h-32 mx-auto rounded-full border-2 border-white overflow-hidden shadow-xl">
            <img
              src={PROFILE.avatarCandid}
              alt="Evid Wijaya"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/80">
              <ScrambleText text={kicker} />
            </span>
            <h3 className="font-display text-3xl font-extrabold mt-1">
              <ScrambleText text={title} />
            </h3>
            <p className="text-xs text-white/85 mt-1.5 leading-relaxed">
              <ScrambleText text={subtitle} />
            </p>
          </div>
          <div className="pointer-events-auto flex flex-col gap-2.5 pt-1">
            <a
              href={buildWhatsAppOrderUrl('Kolaborasi / Ratecard', 'Diskusi Brief')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-[#071E2B] hover:bg-[#131A20] text-white font-bold text-xs flex items-center justify-center gap-2"
            >
              <img src="/logos/whatsapp.svg" alt="" className="w-4 h-4" />
              <span>
                <ScrambleText text={t.story.ctaWaPrefix} /> ({PROFILE.whatsappDisplay})
              </span>
            </a>
            <a
              href={PROFILE.cvPdfUrl}
              download="EVID_WIJAYA_CV_2026.pdf"
              className="w-full py-3 rounded-full bg-white text-[#131A20] font-bold text-xs flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <ScrambleText text={t.story.ctaCvBtn} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-full border border-white/35 text-white text-xs font-semibold"
            >
              <ScrambleText text={t.story.ctaBackWeb} />
            </button>
          </div>
        </div>
      )
  }
}

