import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { BRAND_LOGOS, DUAL_TRACKS } from '../data/portfolio'
import LottieVisual from './LottieVisual'

export default function DualCraftSection() {
  const marqueeLogos = [...BRAND_LOGOS, ...BRAND_LOGOS]

  return (
    <section id="craft" className="surface-cream scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[#131A20]">
      <div className="max-w-7xl mx-auto">
        {/* Concise Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              02 · DUAL IDENTITY
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] mt-2">
              Satu Orang.
              <br />
              Dua Eksekusi Penuh.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52606A] max-w-md leading-relaxed">
            Tidak perlu cari dua vendor terpisah—dari sistem web yang rapi sampai video sosial media yang menahan perhatian.
          </p>
        </div>

        {/* Asymmetric 2-Track Studio Cards (Visual-First with Lottie + unDraw + Official Logos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {DUAL_TRACKS.map((track, idx) => {
            const isDev = idx === 0
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: idx * 0.1 }}
                className={`${
                  isDev ? 'lg:col-span-7 bg-white border border-[#131A20]/10' : 'lg:col-span-5 bg-[#071E2B] text-[#F7F4EE]'
                } rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between shadow-[0_22px_50px_-24px_rgba(19,26,32,0.14)]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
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

                  {/* Real Motion Lottie + Editorial unDraw Stage (Warm Cream Surface for High Contrast) */}
                  <div className="rounded-2xl p-4 sm:p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-[#F6F2EB]">
                    <LottieVisual
                      src={track.lottiePath}
                      fallbackIllustration={track.illustration}
                      alt={`Animasi ${track.title}`}
                      className="w-full h-36 sm:h-40"
                    />
                    <img
                      src={track.illustration}
                      alt={`Ilustrasi ${track.title}`}
                      className="w-full h-36 sm:h-40 object-contain"
                    />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                    {track.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDev ? 'text-[#52606A]' : 'text-[#A3BBC6]'
                    }`}
                  >
                    {track.caption}
                  </p>

                  {/* Concise Capability Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {track.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                          isDev
                            ? 'bg-[#F6F2EB] text-[#131A20] border border-[#131A20]/8'
                            : 'bg-white/8 text-[#F7F4EE] border border-white/12'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Official Brand Logos Row + Direct Jump */}
                <div
                  className={`mt-7 pt-5 border-t flex items-center justify-between gap-3 ${
                    isDev ? 'border-[#131A20]/10' : 'border-white/12'
                  }`}
                >
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {track.logos.map((logoPath) => (
                      <span
                        key={logoPath}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center p-2 ${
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
        <div className="mt-10 rounded-2xl bg-white border border-[#131A20]/10 py-4 overflow-hidden">
          <div className="marquee-track items-center gap-8 px-4">
            {marqueeLogos.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex items-center gap-2.5 shrink-0 px-3 py-1.5 rounded-xl bg-[#F6F2EB]/70"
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
