import { useEffect, useRef, useState } from 'react'
import { Grid2x2, User } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import ScrambleText from './ScrambleText'

interface HalftonePortraitCanvasProps {
  src: string
  alt: string
}

interface DotParticle {
  homeX: number
  homeY: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  r: number
  g: number
  b: number
  phase: number
}

/**
 * Interactive 2.5D Halftone Dot-Matrix Particle Portrait inspired by reference video 3
 * (MotionSites.ai dot-matrix sculpture) fused with Evid's Canva halftone collage aesthetic.
 * Samples the studio portrait into tactile halftone dots that breathe and scatter on pointer
 * proximity, with an instant toggle back to crisp studio photography.
 */
export default function HalftonePortraitCanvas({ src, alt }: HalftonePortraitCanvasProps) {
  const { t } = useLanguage()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [mode, setMode] = useState<'halftone' | 'photo'>('halftone')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (mode !== 'halftone') return

    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let disposed = false
    let particles: DotParticle[] = []
    let width = 0
    let height = 0
    const pointer = { x: -9999, y: -9999, active: false }

    const img = new Image()
    img.crossOrigin = 'anonymous'

    const buildParticles = () => {
      if (disposed || !container || !canvas) return
      const rect = container.getBoundingClientRect()
      width = Math.max(260, Math.round(rect.width))
      height = Math.max(290, Math.round(rect.height))

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Offscreen sample grid matching object-cover + object-top framing
      const off = document.createElement('canvas')
      off.width = width
      off.height = height
      const octx = off.getContext('2d')
      if (!octx) return

      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight)
      const drawW = img.naturalWidth * scale
      const drawH = img.naturalHeight * scale
      const offsetX = (width - drawW) / 2
      const offsetY = 0
      octx.drawImage(img, offsetX, offsetY, drawW, drawH)

      const imgData = octx.getImageData(0, 0, width, height).data
      const step = width < 320 ? 7 : 6
      const next: DotParticle[] = []

      for (let y = step / 2; y < height; y += step) {
        const rowShift = Math.floor(y / step) % 2 === 0 ? 0 : step * 0.45
        for (let x = step / 2 + rowShift; x < width - 2; x += step) {
          const px = Math.min(width - 1, Math.floor(x))
          const py = Math.min(height - 1, Math.floor(y))
          const idx = (py * width + px) * 4
          const r0 = imgData[idx]
          const g0 = imgData[idx + 1]
          const b0 = imgData[idx + 2]

          const lum = (0.299 * r0 + 0.587 * g0 + 0.114 * b0) / 255
          // Skip deep shadow backdrop dots slightly for airy editorial depth, keep subtle crimson texture
          if (lum < 0.055 && (px + py) % 3 !== 0) continue

          // Map tones to warm editorial palette: highlights -> crisp ivory, midtones -> warm skin/amber, backdrop -> terracotta crimson
          const redness = (r0 - Math.max(g0, b0)) / 255
          let dr: number
          let dg: number
          let db: number

          if (redness > 0.2 && lum < 0.48) {
            // Studio crimson backdrop -> Evid's signature terracotta / deep crimson halftone
            dr = Math.min(235, Math.round(168 + lum * 110))
            dg = Math.round(52 + lum * 68)
            db = Math.round(38 + lum * 40)
          } else {
            // Subject face/glasses/shirt -> luminous warm ivory & soft champagne editorial print
            const boosted = Math.min(1, Math.pow(lum, 0.82) * 1.15)
            dr = Math.round(205 + boosted * 48)
            dg = Math.round(196 + boosted * 52)
            db = Math.round(182 + boosted * 58)
          }

          const radius = Math.max(0.95, Math.min(step * 0.47, (0.22 + lum * 0.78) * (step * 0.46)))

          next.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            radius,
            r: dr,
            g: dg,
            b: db,
            phase: (x * 0.025 + y * 0.018) % (Math.PI * 2),
          })
        }
      }

      particles = next
      setReady(true)
    }

    const renderFrame = (time: number) => {
      if (disposed) return

      // Rich deep ocean-crimson base inside the portrait frame
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#0C2533')
      grad.addColorStop(0.55, '#1D141B')
      grad.addColorStop(1, '#3A1216')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      const t = time * 0.0014
      const repelRadius = 86
      const repelRadiusSq = repelRadius * repelRadius

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (!prefersReduced) {
          const breatheX = Math.cos(t + p.phase) * 0.9
          const breatheY = Math.sin(t * 1.15 + p.phase) * 0.9
          const targetX = p.homeX + breatheX
          const targetY = p.homeY + breatheY

          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distSq = dx * dx + dy * dy
            if (distSq > 0.1 && distSq < repelRadiusSq) {
              const dist = Math.sqrt(distSq)
              const force = (1 - dist / repelRadius) * 6.8
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
            }
          }

          // Smooth spring back to portrait lattice
          p.vx += (targetX - p.x) * 0.11
          p.vy += (targetY - p.y) * 0.11
          p.vx *= 0.82
          p.vy *= 0.82
          p.x += p.vx
          p.y += p.vy
        }

        const speed = Math.abs(p.vx) + Math.abs(p.vy)
        const dynamicR = p.radius * (1 + Math.min(0.45, speed * 0.045))

        ctx.fillStyle = `rgb(${p.r},${p.g},${p.b})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, dynamicR, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    img.onload = () => {
      if (disposed) return
      buildParticles()
      renderFrame(0)
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }
    img.src = src

    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)

    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) {
        buildParticles()
        if (prefersReduced) renderFrame(0)
      }
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      disposed = true
      if (rafId) window.cancelAnimationFrame(rafId)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [mode, src])

  return (
    <div
      ref={containerRef}
      className="relative rounded-[1.85rem] border-2 border-white/85 overflow-hidden bg-[#1A141A] aspect-[4/4.25] shadow-[0_28px_65px_-22px_rgba(3,10,16,0.78)]"
    >
      {/* Underlying crisp studio photo (shown in Photo mode or while canvas warms up) */}
      <img
        src={src}
        alt={alt}
        loading="eager"
        className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
          mode === 'photo' || !ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Interactive Halftone Dot-Matrix Canvas */}
      {mode === 'halftone' && (
        <canvas
          ref={canvasRef}
          aria-label={`${alt} — mode partikel halftone interaktif`}
          className={`absolute inset-0 w-full h-full touch-none cursor-crosshair transition-opacity duration-500 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Compact Top-Left Hint Pill (Non-overlapping face, sits cleanly in top corner) */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#071E2B]/78 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold text-[#F7F4EE]/90">
          <Grid2x2 className="w-3 h-3 text-[#E59856]" />
          <ScrambleText
            text={mode === 'halftone' ? t.hero.portraitHintHalftone : t.hero.portraitHintPhoto}
          />
        </span>
      </div>

      {/* Mode Switcher Pill (Bottom-Right corner — clean & accessible) */}
      <div className="absolute bottom-3 right-3 z-10 inline-flex p-1 rounded-full bg-[#071E2B]/84 backdrop-blur-md border border-white/18 shadow-lg">
        <button
          type="button"
          onClick={() => setMode('halftone')}
          aria-pressed={mode === 'halftone'}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold transition min-h-[30px] ${
            mode === 'halftone'
              ? 'bg-[#CC5731] text-white'
              : 'text-[#A3BBC6] hover:text-white'
          }`}
        >
          <Grid2x2 className="w-3 h-3" />
          <ScrambleText text={t.hero.portraitBtnMatrix} />
        </button>
        <button
          type="button"
          onClick={() => setMode('photo')}
          aria-pressed={mode === 'photo'}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10px] font-bold transition min-h-[30px] ${
            mode === 'photo'
              ? 'bg-[#CC5731] text-white'
              : 'text-[#A3BBC6] hover:text-white'
          }`}
        >
          <User className="w-3 h-3" />
          <ScrambleText text={t.hero.portraitBtnPhoto} />
        </button>
      </div>
    </div>
  )
}
