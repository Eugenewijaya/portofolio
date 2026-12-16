import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

const LATIN_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/#×·'
const CJK_GLYPHS = '黄玉金创意代码设计映像剪辑全栈探索合作项目作品'

interface ScrambleTextProps {
  text: string
  className?: string
  /** Animation duration in ms (defaults to 460ms, scales slightly with length) */
  durationMs?: number
}

/**
 * Kinetic randomized scramble-decode text transition triggered whenever the rendered
 * copy changes (such as switching languages ID <-> EN <-> 中文).
 * - Renders clean static text immediately on first mount (fast LCP & zero flicker).
 * - Automatically bypasses offscreen elements so 60fps stays silky smooth even on mobile.
 * - Respects prefers-reduced-motion.
 */
export default function ScrambleText({ text, className, durationMs }: ScrambleTextProps) {
  const { lang } = useLanguage()
  const [display, setDisplay] = useState(text)
  const spanRef = useRef<HTMLSpanElement | null>(null)
  const prevTextRef = useRef(text)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (prevTextRef.current === text) {
      setDisplay(text)
      return
    }
    prevTextRef.current = text

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(text)
      return
    }

    // Only run full rAF scramble when element is near or inside the viewport
    const el = spanRef.current
    if (el) {
      const rect = el.getBoundingClientRect()
      const margin = 220
      const inView = rect.bottom >= -margin && rect.top <= window.innerHeight + margin
      if (!inView) {
        setDisplay(text)
        return
      }
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }

    const chars = Array.from(text)
    const len = chars.length
    const totalMs = durationMs ?? Math.min(680, Math.max(360, 280 + len * 6))
    const glyphPool = lang === 'zh' ? CJK_GLYPHS + LATIN_GLYPHS : LATIN_GLYPHS
    const poolLen = glyphPool.length
    const start = performance.now()
    let frameCount = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / totalMs)

      if (progress >= 1) {
        setDisplay(text)
        rafRef.current = null
        return
      }

      // Throttle character mutation slightly (~30fps glyph flips inside 60fps rAF) for crisp legibility
      frameCount += 1
      if (frameCount % 2 === 1 || progress > 0.92) {
        // Smooth ease-out reveal frontier sweeping left to right
        const revealIdx = Math.floor(Math.pow(progress, 0.85) * len)
        let out = ''
        for (let i = 0; i < len; i++) {
          const ch = chars[i]
          if (i < revealIdx || ch === ' ' || ch === '\n' || ch === '·' || ch === '—' || ch === '•') {
            out += ch
          } else {
            // Scramble characters ahead of the decode frontier
            const jitter = Math.floor(Math.random() * poolLen)
            out += glyphPool[jitter]
          }
        }
        setDisplay(out)
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [text, lang, durationMs])

  return (
    <span ref={spanRef} className={className}>
      {display}
    </span>
  )
}
