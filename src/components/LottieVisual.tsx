import { useEffect, useState } from 'react'
import { LottieLight } from 'lottie-react'

interface LottieVisualProps {
  src: string
  fallbackIllustration: string
  alt: string
  className?: string
}

export default function LottieVisual({
  src,
  fallbackIllustration,
  alt,
  className = 'w-full h-44',
}: LottieVisualProps) {
  const [animationData, setAnimationData] = useState<object | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    let active = true
    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object' && 'layers' in data) {
          setAnimationData(data)
        }
      })
      .catch(() => {
        if (active) setAnimationData(null)
      })
    return () => {
      active = false
    }
  }, [src, reducedMotion])

  if (!animationData || reducedMotion) {
    return (
      <img
        src={fallbackIllustration}
        alt={alt}
        className={`${className} object-contain select-none`}
        loading="lazy"
      />
    )
  }

  return (
    <div className={`${className} flex items-center justify-center`} aria-label={alt}>
      <LottieLight src={animationData} loop autoplay className="w-full h-full" />
    </div>
  )
}
