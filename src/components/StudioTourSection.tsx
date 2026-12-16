import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, CalendarCheck2, CheckCircle2, Clock } from 'lucide-react'
import { COLLAGE_ASSETS, STUDIO_TOUR_STATIONS } from '../data/portfolio'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'

interface StudioTourSectionProps {
  onOpenBooking: (presetCategory?: 'video' | 'web') => void
}

const TOUR_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.camera,
    className: 'top-8 -right-8 sm:right-2 w-28 sm:w-36 h-auto',
    parallaxY: [-28, 28],
    rotateRange: [6, -6],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.hand,
    className: 'bottom-6 -left-10 sm:-left-6 w-28 sm:w-36 h-auto',
    parallaxY: [24, -26],
    rotateRange: [-5, 5],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.dots,
    className: 'bottom-12 right-6 w-16 h-auto opacity-30',
    parallaxY: [-12, 12],
    rotateRange: [0, 0],
    opacity: 0.3,
  },
]

/**
 * Scroll-driven interactive Studio Tour inspired directly by reference video 1 (nadi.):
 * Sticky editorial readout on the left + scroll-linked terracotta path connecting
 * 5 visual studio stations on the right (01 Brief -> 05 Tayang & Handover).
 */
export default function StudioTourSection({ onOpenBooking }: StudioTourSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 65%'],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const cards = cardRefs.current.filter((el): el is HTMLButtonElement => el !== null)
    if (cards.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-station-index'))
            if (!Number.isNaN(idx)) setActiveIdx(idx)
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 },
    )

    for (const card of cards) observer.observe(card)
    return () => observer.disconnect()
  }, [])

  const activeStation = STUDIO_TOUR_STATIONS[activeIdx] ?? STUDIO_TOUR_STATIONS[0]

  const jumpStation = (idx: number) => {
    setActiveIdx(idx)
    const target = cardRefs.current[idx]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="tour"
      ref={containerRef}
      className="surface-stone relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#131A20] overflow-x-clip"
    >
      <PaperCollageLayer stickers={TOUR_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              03 · CARA KERJA BARENG
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-1.5">
              Kalau Kita Kerja Bareng, Alurnya Kayak Gini.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#52606A] max-w-md leading-relaxed">
            Scroll aja atau klik angka <strong className="text-[#131A20]">01–05</strong> biar kebayang gimana serunya proses dari obrolan awal sampai hasilmu tayang.
          </p>
        </div>

        {/* Sticky Split Studio Journey (Video 1 nadi. motion mechanics) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: Sticky Live Station Readout Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-[1.75rem] bg-[#071E2B] text-[#F7F4EE] p-5 sm:p-6 shadow-[0_24px_55px_-22px_rgba(7,30,43,0.48)] border border-white/12 relative overflow-hidden">
              {/* Top Station Progress Strip */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/12">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#CC5731] text-white font-mono text-[11px] font-bold tabular-nums">
                    {activeStation.num} / 05
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E59856] font-bold">
                    {activeStation.roomTag}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A3BBC6]">
                  <Clock className="w-3.5 h-3.5 text-[#E59856]" />
                  <span>{activeStation.eta}</span>
                </span>
              </div>

              {/* Animated Swap Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStation.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  {/* Visual Stage: Illustration + Real Halftone Sticker */}
                  <div className="relative rounded-2xl bg-[#F6F2EB] p-4 mb-4 flex items-center justify-between gap-3 overflow-hidden">
                    <img
                      src={activeStation.illustration}
                      alt={`Ilustrasi ${activeStation.title}`}
                      className="w-36 sm:w-44 h-28 sm:h-32 object-contain"
                    />
                    <img
                      src={activeStation.sticker}
                      alt=""
                      aria-hidden="true"
                      className="w-20 sm:w-24 h-20 sm:h-24 object-contain drop-shadow-[0_10px_14px_rgba(7,30,43,0.28)]"
                    />
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold leading-snug">
                    {activeStation.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3BBC6] mt-1.5 leading-relaxed">
                    {activeStation.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {activeStation.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[#F7F4EE]/92">
                        <CheckCircle2 className="w-4 h-4 text-[#E59856] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-white/12 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {activeStation.logos.map((logo) => (
                        <span
                          key={logo}
                          className="w-8 h-8 rounded-lg bg-white p-1.5 flex items-center justify-center"
                        >
                          <img src={logo} alt="" className="w-full h-full object-contain" />
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold text-right">
                      {activeStation.accentLabel}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Station Quick Jump Tabs */}
              <div className="mt-5 grid grid-cols-5 gap-1.5">
                {STUDIO_TOUR_STATIONS.map((st, idx) => {
                  const isActive = idx === activeIdx
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => jumpStation(idx)}
                      aria-label={`Lihat tahap ${st.num}: ${st.title}`}
                      className={`py-2 rounded-xl font-mono text-xs font-bold tabular-nums transition min-h-[38px] ${
                        isActive
                          ? 'bg-[#CC5731] text-white'
                          : 'bg-white/8 text-[#A3BBC6] hover:bg-white/16 hover:text-white'
                      }`}
                    >
                      {st.num}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Direct CTA to Video 1 Multi-Step Booking Wizard */}
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#CC5731] hover:bg-[#B04422] active:scale-[0.99] text-white font-display font-bold text-xs sm:text-sm transition flex items-center justify-between gap-3 shadow-lg min-h-[50px]"
            >
              <span className="inline-flex items-center gap-2">
                <CalendarCheck2 className="w-4 h-4 shrink-0" />
                <span>Mulai Booking &amp; Susun Brief Cepat</span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* RIGHT: Scroll-Connected Studio Pipeline Map (Animated Terracotta Path) */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9">
            {/* Background Track Rail */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3.5 top-4 bottom-4 w-[3px] rounded-full bg-[#131A20]/12"
            />
            {/* Scroll-Driven Active Terracotta Path */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
              className="absolute left-2.5 sm:left-3.5 top-4 bottom-4 w-[3px] rounded-full bg-[#CC5731]"
            />

            <div className="space-y-3.5">
              {STUDIO_TOUR_STATIONS.map((st, idx) => {
                const isActive = idx === activeIdx
                const isPassed = idx <= activeIdx
                return (
                  <button
                    key={st.num}
                    ref={(el) => {
                      cardRefs.current[idx] = el
                    }}
                    data-station-index={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-full text-left rounded-[1.5rem] p-4 sm:p-5 transition border ${
                      isActive
                        ? 'bg-white border-[#CC5731] shadow-[0_16px_34px_-16px_rgba(19,26,32,0.2)]'
                        : 'bg-white/82 border-[#131A20]/10 hover:bg-white hover:border-[#131A20]/25'
                    }`}
                  >
                    {/* Route Waypoint Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] sm:-left-[33px] top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                        isActive
                          ? 'bg-[#CC5731] border-white ring-4 ring-[#CC5731]/25 scale-110'
                          : isPassed
                            ? 'bg-[#071E2B] border-white'
                            : 'bg-[#F6F2EB] border-[#131A20]/30'
                      }`}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
                      <div className="sm:col-span-8">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums ${
                              isActive
                                ? 'bg-[#CC5731] text-white'
                                : 'bg-[#071E2B]/8 text-[#071E2B]'
                            }`}
                          >
                            STEP {st.num}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52606A] font-semibold">
                            {st.roomTag} · {st.eta}
                          </span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[#131A20]">
                          {st.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#52606A] mt-1 leading-snug">
                          {st.subtitle}
                        </p>
                      </div>

                      <div className="sm:col-span-4 rounded-xl bg-[#F6F2EB] p-2.5 flex items-center justify-center gap-2 border border-[#131A20]/6">
                        <img
                          src={st.illustration}
                          alt=""
                          className="w-16 h-16 object-contain"
                          loading="lazy"
                        />
                        <img
                          src={st.sticker}
                          alt=""
                          className="w-12 h-12 object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
