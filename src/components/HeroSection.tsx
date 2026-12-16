import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Play } from 'lucide-react'
import { PROFILE, STORY_SLIDES, VERIFIED_METRICS } from '../data/portfolio'

interface HeroSectionProps {
  onOpenStory: (startIdx: number) => void
}

const STORY_HIGHLIGHTS = [
  { slideIdx: 0, label: 'Intro', img: PROFILE.avatarStudio },
  { slideIdx: 3, label: 'Karya', img: '/projects/seeyou-babe-photobooth.webp' },
  { slideIdx: 4, label: 'Video AI', img: '/illustrations/video-editor.svg', isIcon: true },
  { slideIdx: 5, label: 'Web', img: '/projects/star-champs.webp' },
  { slideIdx: 7, label: 'Kontak', img: PROFILE.avatarCandid },
]

export default function HeroSection({ onOpenStory }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="surface-ocean relative min-h-[100dvh] flex flex-col justify-between pt-24 sm:pt-28 pb-24 sm:pb-28 px-4 sm:px-6 lg:px-8 text-[#F7F4EE] overflow-hidden"
    >
      {/* Ambient Soft Bokeh Accents (Canva Slide 1 aesthetic — painterly, non-neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[-6%] w-[26rem] h-[26rem] rounded-full bg-[#CC5731]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[14%] w-64 h-64 rounded-full bg-[#E59856]/15 blur-[90px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between gap-8">
        {/* Top Editorial Rule (Exact Canva Slide 1 motif: @EPIDOEY ────────── Portofolio) */}
        <div className="flex items-center gap-4 text-xs sm:text-sm font-medium tracking-wider text-[#F7F4EE]/85">
          <span className="font-mono uppercase tracking-[0.2em]">{PROFILE.handle}</span>
          <span className="h-[1px] flex-1 bg-white/30" />
          <span className="tracking-wide">Portofolio 2026</span>
        </div>

        {/* Main Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto py-2">
          {/* Left Column — Wide Canva-Matched Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3.5 py-1.5 rounded-full bg-[#CC5731] text-white font-display text-[11px] font-bold tracking-wider uppercase">
                {PROFILE.tagline}
              </span>
              <span
                className="text-lg sm:text-xl font-medium tracking-widest text-[#F7F4EE]/85"
                style={{ fontFamily: 'var(--font-cjk)' }}
              >
                {PROFILE.chineseName}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,6.2vw,4.9rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[#F7F4EE]">
              EVID
              <br />
              WIJAYA
            </h1>

            <p className="mt-4 text-base sm:text-xl font-semibold text-[#F7F4EE]/92 max-w-xl leading-snug">
              {PROFILE.roleHeadline}
            </p>

            <p className="mt-2.5 text-sm sm:text-base text-[#A3BBC6] max-w-lg leading-relaxed">
              Bangun web &amp; aplikasi produksi sekaligus edit video media sosial bertenaga{' '}
              <span className="text-[#F7F4EE] font-semibold">Gemini Neon / Carbon</span>.
            </p>

            {/* Instagram Story Highlights Strip */}
            <div className="mt-7 w-full">
              <div className="flex items-center justify-between max-w-md mb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3BBC6]">
                  Quick Review · Buka Seperti IG Story
                </span>
                <span className="font-mono text-[11px] text-[#E59856] font-semibold tabular-nums">
                  {STORY_SLIDES.length} Slides
                </span>
              </div>
              <div className="flex items-center gap-3.5 overflow-x-auto pb-1">
                {STORY_HIGHLIGHTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onOpenStory(item.slideIdx)}
                    className="group shrink-0 flex flex-col items-center gap-1.5 min-w-[60px]"
                  >
                    <span className="w-15 h-15 sm:w-16 sm:h-16 rounded-full p-[2.5px] ig-story-ring group-hover:scale-105 active:scale-95 transition-transform">
                      <span className="w-full h-full rounded-full bg-[#071E2B] p-[2.5px] flex items-center justify-center overflow-hidden">
                        <img
                          src={item.img}
                          alt={`Story ${item.label}`}
                          className={`w-full h-full rounded-full ${
                            item.isIcon ? 'object-contain bg-[#F6F2EB] p-1.5' : 'object-cover'
                          }`}
                        />
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-[#F7F4EE]/85 group-hover:text-[#E59856] transition-colors">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Single Primary CTA + Clean Secondary Download */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenStory(0)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#CC5731] hover:bg-[#B04422] active:scale-[0.98] text-white font-bold text-sm transition min-h-[48px]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Mulai Quick Review Story</span>
              </button>

              <a
                href={PROFILE.cvPdfUrl}
                download="EVID_WIJAYA_CV_2026.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/28 hover:border-white/60 hover:bg-white/8 text-[#F7F4EE] font-semibold text-sm transition min-h-[48px]"
              >
                <Download className="w-4 h-4" />
                <span>Unduh CV 2026</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Canva Framed Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Crisp White-Bordered Portrait Frame (direct visual callback to Canva Slide 1) */}
              <div className="rounded-[2rem] border-2 border-white/85 overflow-hidden bg-[#5A0E16] aspect-[4/4.4] shadow-[0_30px_70px_-24px_rgba(3,10,16,0.75)]">
                <img
                  src={PROFILE.avatarStudio}
                  alt="Potret Studio Evid Wijaya"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* Clean Below-Frame Caption Bar (No text overlapping face!) */}
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3BBC6]">
                    {PROFILE.location}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#F7F4EE] mt-0.5">
                    Developer · Content Editor · Graphic Designer
                  </p>
                </div>
                <a
                  href="#ratecard"
                  aria-label="Lihat Ratecard Layanan"
                  className="shrink-0 w-12 h-12 rounded-2xl border border-white/30 hover:bg-[#CC5731] hover:border-[#CC5731] flex items-center justify-center text-[#F7F4EE] transition"
                >
                  <ArrowDownRight className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Verified Metrics Strip (100% factual from CV & GitHub) */}
        <div className="pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {VERIFIED_METRICS.map((m) => (
            <div key={m.label}>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#F7F4EE] tabular-nums">
                {m.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#E59856] mt-0.5">{m.label}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#A3BBC6] mt-0.5">
                {m.source}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
