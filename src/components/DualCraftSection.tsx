import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Camera,
  Code2,
  Mic,
  Scissors,
  Smile,
} from 'lucide-react'
import { COLLAGE_ASSETS, DUAL_TRACKS } from '../data/portfolio'
import LottieVisual from './LottieVisual'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'
import TechStackShowcase from './TechStackShowcase'
import TiltCard from './TiltCard'

const PALUGADA_HATS = [
  { icon: Camera, label: 'Photographer', note: 'Event & potret' },
  { icon: CalendarDays, label: 'Event Organizer', note: 'Pegang acara & PIC' },
  { icon: Scissors, label: 'Video Editor', note: 'Reels, TikTok & motion' },
  { icon: Mic, label: 'Talent', note: 'Depan kamera oke' },
  { icon: Code2, label: 'Programmer', note: 'Web, app & sistem' },
  { icon: BookOpen, label: 'Peer Tutor', note: 'Ngajarin adik-adik belajar' },
  { icon: Smile, label: 'Komedian', note: 'Skill pasif biar nggak kaku wkwkwk', passive: true },
] as const

const CRAFT_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.megaphone,
    className: '-top-2 -right-8 sm:-right-4 w-20 sm:w-28 h-auto',
    parallaxY: [-18, 18],
    rotateRange: [8, -4],
    opacity: 0.88,
  },
  {
    src: COLLAGE_ASSETS.butterfly,
    className: 'bottom-6 -left-10 sm:-left-6 w-20 sm:w-24 h-auto',
    parallaxY: [16, -18],
    rotateRange: [-8, 8],
    opacity: 0.85,
  },
]

export default function DualCraftSection() {
  return (
    <section
      id="craft"
      className="surface-cream relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#131A20] overflow-hidden"
    >
      <PaperCollageLayer stickers={CRAFT_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Authentic Palugada Storytelling Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end mb-5 sm:mb-6">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              02 · KENAPA PALUGADA? &amp; TECH STACK
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-1.5">
              Kenapa Aku Banyak Bisanya?
            </h2>
          </div>
          <p className="lg:col-span-7 text-xs sm:text-sm text-[#52606A] lg:pr-14 leading-relaxed">
            Ya karena <strong className="text-[#131A20]">in this economy</strong>, kalau cuma bisa satu atau dua skill cuma cukup buat menghidupi diri sendiri. Makanya keadaan yang bawa aku buat belajar banyak hal sampai jadi <strong className="text-[#CC5731]">palugada</strong>—dan kemampuanku tetap aku tempah terus:
          </p>
        </div>

        {/* Interactive 7-Hat Palugada Skill Strip (Visual-First + Witty Passive Skill) */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-7">
          {PALUGADA_HATS.map((hat, idx) => {
            const Icon = hat.icon
            const isPassive = 'passive' in hat && hat.passive
            return (
              <motion.div
                key={hat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20, delay: idx * 0.04 }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs transition-colors ${
                  isPassive
                    ? 'bg-[#CC5731] text-white border-[#CC5731] shadow-sm'
                    : 'bg-white text-[#131A20] border-[#131A20]/10 hover:border-[#CC5731]/50'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${isPassive ? 'text-white' : 'text-[#CC5731]'}`}
                />
                <span className="font-bold">{hat.label}</span>
                <span
                  className={`text-[11px] ${isPassive ? 'text-white/90 font-medium' : 'text-[#52606A]'}`}
                >
                  · {hat.note}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* Asymmetric 2-Track Studio Cards wrapped in 3D TiltCard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {DUAL_TRACKS.map((track, idx) => {
            const isDev = idx === 0
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 105, damping: 20, delay: idx * 0.08 }}
                className={isDev ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <TiltCard
                  tone={isDev ? 'light' : 'dark'}
                  maxTilt={3.5}
                  className={`${
                    isDev
                      ? 'bg-white border border-[#131A20]/10'
                      : 'bg-[#071E2B] text-[#F7F4EE] border border-white/10'
                  } h-full rounded-[1.75rem] p-5 sm:p-6 shadow-[0_20px_44px_-22px_rgba(19,26,32,0.16)] overflow-hidden`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest ${
                          isDev ? 'bg-[#CC5731]/12 text-[#CC5731]' : 'bg-[#CC5731] text-white'
                        }`}
                      >
                        {track.badge}
                      </span>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isDev ? 'text-[#52606A]' : 'text-[#A3BBC6]'
                        }`}
                      >
                        TRACK {track.num}
                      </span>
                    </div>

                    {/* Real Motion Lottie + Editorial unDraw Stage */}
                    <div className="rounded-2xl p-3.5 sm:p-4 mb-4 grid grid-cols-2 gap-3 items-center bg-[#F6F2EB]">
                      <LottieVisual
                        src={track.lottiePath}
                        fallbackIllustration={track.illustration}
                        alt={`Animasi ${track.title}`}
                        className="w-full h-28 sm:h-32"
                      />
                      <img
                        src={track.illustration}
                        alt={`Ilustrasi ${track.title}`}
                        className="w-full h-28 sm:h-32 object-contain"
                      />
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight leading-snug">
                      {track.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                        isDev ? 'text-[#52606A]' : 'text-[#A3BBC6]'
                      }`}
                    >
                      {track.caption}
                    </p>

                    {/* Concise Capability Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {track.chips.map((chip) => (
                        <span
                          key={chip}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                            isDev
                              ? 'bg-[#F6F2EB] text-[#131A20] border border-[#131A20]/8'
                              : 'bg-white/10 text-[#F7F4EE] border border-white/12'
                          }`}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Official Brand Logos Row + Direct Jump */}
                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 ${
                      isDev ? 'border-[#131A20]/10' : 'border-white/12'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {track.logos.map((logoPath) => (
                        <span
                          key={logoPath}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center p-1.5 ${
                            isDev ? 'bg-[#F6F2EB]' : 'bg-white'
                          }`}
                        >
                          <img
                            src={logoPath}
                            alt="Logo teknologi resmi"
                            className="w-full h-full object-contain"
                          />
                        </span>
                      ))}
                    </div>
                    <a
                      href={isDev ? '#works' : '#ratecard'}
                      className={`shrink-0 inline-flex items-center gap-1 text-xs font-bold transition ${
                        isDev ? 'text-[#CC5731] hover:text-[#131A20]' : 'text-[#E59856] hover:text-white'
                      }`}
                    >
                      <span>{isDev ? 'Lihat Karya' : 'Lihat Ratecard'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>

        {/* Full 46-Tool Tech Stack & Creative Arsenal Wall + Dual Opposite Marquee */}
        <TechStackShowcase />
      </div>
    </section>
  )
}
