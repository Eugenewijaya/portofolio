import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { BRAND_LOGOS, COLLAGE_ASSETS, DUAL_TRACKS } from '../data/portfolio'
import LottieVisual from './LottieVisual'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'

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
    className: 'bottom-2 -left-10 sm:-left-6 w-20 sm:w-24 h-auto',
    parallaxY: [16, -18],
    rotateRange: [-8, 8],
    opacity: 0.85,
  },
]

export default function DualCraftSection() {
  const marqueeLogos = [...BRAND_LOGOS, ...BRAND_LOGOS]

  return (
    <section
      id="craft"
      className="surface-cream relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#131A20] overflow-hidden"
    >
      <PaperCollageLayer stickers={CRAFT_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Compact Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              02 · KERJAANKU SEHARI-HARI
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-1.5">
              Kenapa Satu Orang, Dua Bidang?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#52606A] max-w-md md:pr-12 leading-relaxed">
            Simpel sih: aku betah di dua-duanya. Pagi bisa ngoding web buat operasional, sore lanjut ngedit Reels biar pesan brand-nya nyampe—jadi kamu nggak perlu bolak-balik ke dua orang terpisah.
          </p>
        </div>

        {/* Asymmetric 2-Track Studio Cards (Dense Visual-First with Lottie + unDraw + Official Logos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {DUAL_TRACKS.map((track, idx) => {
            const isDev = idx === 0
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 105, damping: 20, delay: idx * 0.08 }}
                className={`${
                  isDev
                    ? 'lg:col-span-7 bg-white border border-[#131A20]/10'
                    : 'lg:col-span-5 bg-[#071E2B] text-[#F7F4EE]'
                } relative rounded-[1.75rem] p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_44px_-22px_rgba(19,26,32,0.16)] overflow-hidden`}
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
                  <div className="flex items-center gap-2 flex-wrap">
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
              </motion.article>
            )
          })}
        </div>

        {/* Official Tech & Creative Brand Logos Ribbon */}
        <div className="mt-6 rounded-2xl bg-white border border-[#131A20]/10 py-3 overflow-hidden shadow-sm">
          <div className="marquee-track items-center gap-6 px-4">
            {marqueeLogos.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-xl bg-[#F6F2EB]/80"
              >
                <img
                  src={item.file}
                  alt={`Logo ${item.name}`}
                  className="w-5 h-5 object-contain"
                />
                <span className="text-xs font-bold text-[#131A20] whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
