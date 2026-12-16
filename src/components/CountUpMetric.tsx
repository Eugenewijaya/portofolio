import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface CountUpMetricProps {
  numeric: number
  prefix?: string
  suffix?: string
  decimals?: number
  fallback: string
}

/**
 * Smooth animated count-up display for verified portfolio metrics (respects reduced motion).
 */
export default function CountUpMetric({
  numeric,
  prefix = '',
  suffix = '',
  decimals = 0,
  fallback,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [display, setDisplay] = useState(fallback)

  useEffect(() => {
    if (!isInView) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplay(fallback)
      return
    }

    let rafId = 0
    const duration = 950
    const start = performance.now()

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const val = numeric * eased
      setDisplay(`${prefix}${val.toFixed(decimals)}${suffix}`)
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step)
      } else {
        setDisplay(fallback)
      }
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [isInView, numeric, prefix, suffix, decimals, fallback])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}
