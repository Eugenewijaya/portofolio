import { type PointerEvent, type ReactNode, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Surface variant calibrates spotlight opacity without harsh neon glare */
  tone?: 'dark' | 'light'
  /** Max 3D tilt angle in degrees (subtle 3.5-5 deg keeps text razor sharp) */
  maxTilt?: number
}

/**
 * Tactile 3D spring-tilt container with subtle cursor-following warm spotlight sheen.
 * Pointer-driven on desktop hover, gracefully static on touch devices.
 */
export default function TiltCard({
  children,
  className = '',
  tone = 'dark',
  maxTilt = 4,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 })
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawRotateX.set((0.5 - py) * maxTilt * 2)
    rawRotateY.set((px - 0.5) * maxTilt * 2)
    setSpot({ x: px * 100, y: py * 100, active: true })
  }

  const handleLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    setSpot((prev) => ({ ...prev, active: false }))
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Subtle warm radial spotlight sheen following pointer */}
      <div
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background:
            tone === 'dark'
              ? `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(229, 152, 86, 0.16), transparent 68%)`
              : `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(204, 87, 49, 0.1), transparent 68%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-[1]"
      />
      <div className="relative z-[2] h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  )
}
