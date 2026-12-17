import { motion } from 'framer-motion'
import { ArrowDownRight, CalendarCheck2, Play } from 'lucide-react'
import { COLLAGE_ASSETS, PROFILE, VERIFIED_METRICS } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import CountUpMetric from './CountUpMetric'
import HalftonePortraitCanvas from './HalftonePortraitCanvas'
import KineticRoleFlip from './KineticRoleFlip'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'
import ScrambleText from './ScrambleText'
import TiltCard from './TiltCard'

interface HeroSectionProps {
  onOpenStory: (startIdx: number) => void
  onOpenBooking: (presetCategory?: 'video' | 'web') => void
}

const STORY_HIGHLIGHT_MEDIA = [
  { slideIdx: 0, img: PROFILE.avatarStudio },
  { slideIdx: 3, img: '/projects/seeyou-babe-photobooth.webp' },
  { slideIdx: 4, img: '/creative/reel-3.webp' },
  { slideIdx: 5, img: '/projects/star-champs.webp' },
  { slideIdx: 7, img: PROFILE.avatarCandid },
]

const HERO_SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    logo: '/logos/linkedin.svg',
    whitePlate: false,
    external: true,
  },
  {
    name: 'Instagram',
    href: PROFILE.instagramUrl,
    logo: '/logos/instagram.svg',
    whitePlate: false,
    external: true,
  },
  {
    name: 'GitHub',
    href: PROFILE.githubUrl,
    logo: '/logos/github.svg',
    whitePlate: true,
    external: true,
  },
  {
    name: 'Email',
    href: `mailto:${PROFILE.email}`,
    logo: '/logos/gmail.svg',
    whitePlate: false,
    external: false,
  },
] as const

const HERO_PARALLAX_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.bokehGlow,
    className: '-bottom-16 right-[-4%] w-[24rem] sm:w-[32rem] h-auto',
    parallaxY: [-18, 22],
    rotateRange: [-2, 3],
    opacity: 0.55,
  },
  {
    src: COLLAGE_ASSETS.bokehOrb,
    className: 'top-10 -left-24 w-64 sm:w-80 h-auto',
    parallaxY: [16, -20],
    rotateRange: [2, -3],
    opacity: 0.34,
  },
  {
    src: COLLAGE_ASSETS.dots,
    className: 'top-24 right-4 sm:right-10 w-16 sm:w-20 h-auto invert opacity-35',
    parallaxY: [-12, 16],
    rotateRange: [0, 0],
    opacity: 0.35,
  },
  {
    src: COLLAGE_ASSETS.chevrons,
    className: 'bottom-28 -left-4 sm:left-3 w-7 sm:w-9 h-auto invert opacity-20',
    parallaxY: [14, -14],
    rotateRange: [0, 0],
    opacity: 0.2,
  },
]

export default function HeroSection({ onOpenStory, onOpenBooking }: HeroSectionProps) {
  const { t } = useLanguage()

  return (
    <section
      id="hero"
      className="surface-ocean relative pt-20 sm:pt-22 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 text-[#F7F4EE] overflow-hidden"
    >
      {/* Multi-Layer Z-Depth Canva Bokeh & Halftone Dot Parallax */}
      <PaperCollageLayer stickers={HERO_PARALLAX_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-5">
        {/* Top Editorial Rule (Exact Canva Slide 1 motif) */}
        <div className="flex items-center gap-4 text-xs sm:text-sm font-medium tracking-wider text-[#F7F4EE]/85">
          <span className="font-mono uppercase tracking-[0.2em]">{PROFILE.handle}</span>
          <span className="h-[1px] flex-1 bg-white/30" />
          <img
            src={COLLAGE_ASSETS.slashes}
            alt=""
            aria-hidden="true"
            className="hidden sm:block h-4 w-auto opacity-85"
          />
          <span className="tracking-wide font-mono text-xs uppercase">
            <ScrambleText text={t.hero.topRight} />
          </span>
        </div>

        {/* Main Asymmetric Dense Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Left Column — Wide Display Typography + Kinetic Role Ticker + Genuine Personal Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 110, damping: 20 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-3.5 py-1.5 rounded-full bg-[#CC5731] text-white font-display text-[11px] font-bold tracking-wider uppercase">
                {PROFILE.tagline}
              </span>
              <span
                className="text-lg sm:text-xl font-medium tracking-widest text-[#F7F4EE]/90"
                style={{ fontFamily: 'var(--font-cjk)' }}
              >
                {PROFILE.chineseName}
              </span>
              <KineticRoleFlip />
            </div>

            <h1 className="font-display text-[clamp(2.35rem,6vw,4.7rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#F7F4EE]">
              EVID
              <br />
              WIJAYA
            </h1>

            <p className="mt-3 text-base sm:text-xl font-semibold text-[#F7F4EE]/95 max-w-xl leading-snug">
              <ScrambleText text={t.hero.headlineIntro} />
            </p>

            <p className="mt-2 text-sm text-[#A3BBC6] max-w-xl leading-relaxed">
              <ScrambleText text={t.hero.bio} />
            </p>

            {/* Personal Highlights Strip */}
            <div className="mt-5 w-full rounded-2xl bg-white/[0.05] border border-white/12 p-3 sm:p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#A3BBC6]">
                  <ScrambleText text={t.hero.highlightsTitle} />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-[#E59856] font-bold tabular-nums shrink-0">
                  <ScrambleText text={t.hero.highlightsCount} />
                </span>
              </div>
              <div className="grid grid-cols-5 sm:flex sm:items-center gap-1.5 sm:gap-3.5">
                {STORY_HIGHLIGHT_MEDIA.map((item, idx) => {
                  const label = t.hero.highlightLabels[idx] ?? ''
                  return (
                    <button
                      key={item.slideIdx}
                      type="button"
                      onClick={() => onOpenStory(item.slideIdx)}
                      className="group flex flex-col items-center gap-1"
                    >
                      <span className="w-12 h-12 sm:w-15 sm:h-15 rounded-full p-[2px] sm:p-[2.5px] ig-story-ring group-hover:scale-105 active:scale-95 transition-transform">
                        <span className="w-full h-full rounded-full bg-[#071E2B] p-[2px] flex items-center justify-center overflow-hidden">
                          <img
                            src={item.img}
                            alt={`Highlight ${label}`}
                            className="w-full h-full rounded-full object-cover object-top"
                          />
                        </span>
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-medium text-[#F7F4EE]/90 group-hover:text-[#E59856] transition-colors truncate max-w-full">
                        <ScrambleText text={label} />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenStory(0)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#CC5731] hover:bg-[#B04422] active:scale-[0.98] text-white font-bold text-xs sm:text-sm transition min-h-[46px]"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <ScrambleText text={t.hero.ctaStory} />
              </button>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F6F2EB] hover:bg-[#E59856] hover:text-white text-[#131A20] font-bold text-xs sm:text-sm transition min-h-[46px]"
              >
                <CalendarCheck2 className="w-4 h-4 shrink-0" />
                <ScrambleText text={t.hero.ctaBooking} />
              </button>
            </div>

            {/* Social Media Logos Strip (LinkedIn, Instagram, GitHub, Email) */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3BBC6] mr-1">
                <ScrambleText text={t.hero.socialLabel} />
              </span>
              {HERO_SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target={soc.external ? '_blank' : undefined}
                  rel={soc.external ? 'noopener noreferrer' : undefined}
                  aria-label={soc.name}
                  title={soc.name}
                  className="group inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/14 hover:border-[#E59856]/60 text-xs font-semibold text-[#F7F4EE] transition min-h-[38px]"
                >
                  <span
                    className={`w-4 h-4 flex items-center justify-center shrink-0 ${
                      soc.whitePlate ? 'rounded-full bg-white p-[2px]' : ''
                    }`}
                  >
                    <img src={soc.logo} alt="" className="w-full h-full object-contain" />
                  </span>
                  <span className="text-[11px] text-[#F7F4EE]/90 group-hover:text-white">
                    {soc.name}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Interactive 2.5D Halftone Dot-Matrix Portrait + Floating Rose & Hand Cutouts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[390px]">
              <motion.img
                src={COLLAGE_ASSETS.rose}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 6 }}
                transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.25 }}
                className="pointer-events-none select-none float-organic absolute -top-7 -right-5 sm:-right-7 z-20 w-24 sm:w-28 h-auto drop-shadow-[0_14px_22px_rgba(4,16,24,0.55)]"
              />

              <motion.img
                src={COLLAGE_ASSETS.hand}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0, y: 18, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 110, damping: 18, delay: 0.3 }}
                className="pointer-events-none select-none absolute bottom-14 sm:bottom-14 -left-7 sm:-left-10 z-20 w-22 sm:w-26 h-auto drop-shadow-[0_16px_24px_rgba(4,16,24,0.55)]"
              />

              <HalftonePortraitCanvas
                src={PROFILE.avatarStudio}
                alt="Potret Studio Evid Wijaya"
              />

              <div className="mt-3.5 px-1 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3BBC6]">
                    {PROFILE.location}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#F7F4EE] mt-0.5">
                    <ScrambleText text={t.hero.portraitCaption} />
                  </p>
                </div>
                <a
                  href="#craft"
                  aria-label="Lanjut ke Tech Stack & Peran"
                  className="shrink-0 w-11 h-11 rounded-2xl border border-white/30 hover:bg-[#CC5731] hover:border-[#CC5731] flex items-center justify-center text-[#F7F4EE] transition"
                >
                  <ArrowDownRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive 3D Tilt + Animated Count-Up Verified Metrics Strip */}
        <div className="pt-5 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {VERIFIED_METRICS.map((m, idx) => {
            const loc = t.hero.metrics[idx]
            return (
              <TiltCard
                key={m.label}
                tone="dark"
                maxTilt={5}
                className="rounded-2xl bg-white/[0.045] border border-white/12 px-4 py-3.5 hover:border-[#E59856]/50 transition-colors"
              >
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#F7F4EE] tabular-nums">
                  <CountUpMetric
                    numeric={m.numeric}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals}
                    fallback={m.value}
                  />
                </div>
                <div className="text-xs font-semibold text-[#E59856] mt-0.5">
                  <ScrambleText text={loc?.label ?? m.label} />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#A3BBC6] mt-0.5">
                  <ScrambleText text={loc?.source ?? m.source} />
                </div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
