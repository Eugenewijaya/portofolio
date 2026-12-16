import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

const LATIN_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/#×·'
const CJK_GLYPHS = '黄玉金创意代码设计映像剪辑全栈探索合作项目作品'
const PRESERVED_CHARS = new Set([' ', '\n', '·', '—', '•', '(', ')', ':'])
const DEFAULT_DURATION_MS = 3000
const GLYPH_STEP_MS = 65

interface ScrambleTextProps {
  text: string
  className?: string
  /** Animation duration in ms (defaults to 3000ms for an unhurried, tactile decode) */
  durationMs?: number
}

/**
 * Kinetic randomized scramble-decode text transition triggered whenever the rendered
 * copy changes (such as switching languages ID <-> EN <-> 中文).
 * - Renders clean static text immediately on first mount (fast LCP & zero flicker).
 * - Uses a 3-second cinematic decode curve: brief full-scramble warm-up followed by
 *   a smoothstep left-to-right reveal wave at a calm, device-independent 65ms cadence.
 * - Smoothly morphs character length between Latin and CJK strings to avoid sudden jumps.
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
    const previousText = prevTextRef.current
    if (previousText === text) {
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
      const margin = 320
      const inView = rect.bottom >= -margin && rect.top <= window.innerHeight + margin
      if (!inView) {
        setDisplay(text)
        return
      }
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }

    const prevLen = Array.from(previousText).length
    const chars = Array.from(text)
    const len = chars.length
    const totalMs = durationMs ?? DEFAULT_DURATION_MS
    const glyphPool = lang === 'zh' ? CJK_GLYPHS + LATIN_GLYPHS : LATIN_GLYPHS
    const poolLen = glyphPool.length
    const start = performance.now()
    let lastStepAt = -GLYPH_STEP_MS

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / totalMs)

      if (progress >= 1) {
        setDisplay(text)
        rafRef.current = null
        return
      }

      // Calm time-based glyph cadence (~15Hz) so 60Hz/120Hz/144Hz displays feel equally deliberate
      if (elapsed - lastStepAt >= GLYPH_STEP_MS || progress > 0.96) {
        lastStepAt = elapsed

        // Phase 1 (0%–14%): full scramble warm-up so even short labels visibly shuffle
        // Phase 2 (14%–100%): smoothstep left-to-right decode sweep
        const decodeT = progress <= 0.14 ? 0 : (progress - 0.14) / 0.86
        const easedDecode = decodeT * decodeT * (3 - 2 * decodeT)
        const revealIdx = Math.floor(easedDecode * len)

        // Smoothly morph visible length from previous locale length to new locale length
        const lenT = Math.min(1, progress / 0.72)
        const lenEase = lenT * lenT * (3 - 2 * lenT)
        const morphedLen = Math.max(
          revealIdx,
          Math.round(prevLen + (len - prevLen) * lenEase),
        )

        let out = ''
        for (let i = 0; i < morphedLen; i++) {
          const targetChar = chars[i]
          if (i < revealIdx && targetChar !== undefined) {
            out += targetChar
          } else if (targetChar !== undefined && PRESERVED_CHARS.has(targetChar)) {
            out += targetChar
          } else {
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

