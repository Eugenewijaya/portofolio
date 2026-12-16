import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export interface CollageStickerSpec {
  src: string
  className: string
  /** Scroll parallax offset range in pixels, e.g. [-24, 24] */
  parallaxY?: [number, number]
  /** Optional subtle rotation shift in degrees during scroll */
  rotateRange?: [number, number]
  /** Optional static opacity override */
  opacity?: number
}

interface PaperCollageLayerProps {
  stickers: CollageStickerSpec[]
}

function ParallaxSticker({ spec }: { spec: CollageStickerSpec }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], spec.parallaxY ?? [-26, 26])
  const rotate = useTransform(scrollYProgress, [0, 1], spec.rotateRange ?? [-4, 4])

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate, opacity: spec.opacity ?? 0.94 }}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute will-change-transform ${spec.className}`}
    >
      <img
        src={spec.src}
        alt=""
        className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(4,16,24,0.34)]"
        loading="lazy"
      />
    </motion.div>
  )
}

/**
 * Multi-layer Z-depth scroll-parallax collage overlay inspired by Video 2 (JAWA)
 * and Evid's Canva halftone paper-cutout portfolio stickers.
 */
export default function PaperCollageLayer({ stickers }: PaperCollageLayerProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[2]">
      {stickers.map((spec, idx) => (
        <ParallaxSticker key={`${spec.src}-${idx}`} spec={spec} />
      ))}
    </div>
  )
}
