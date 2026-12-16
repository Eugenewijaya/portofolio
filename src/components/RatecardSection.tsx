import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react'
import { COOPERATION_STEPS, RATECARDS, REVISION_POLICY } from '../data/portfolio'
import { buildWhatsAppOrderUrl } from '../lib/contact'
import LottieVisual from './LottieVisual'

export default function RatecardSection() {
  const [revisionTab, setRevisionTab] = useState<'video' | 'web'>('video')

  return (
    <section id="ratecard" className="surface-cream scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[#131A20]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              04 · RATECARD &amp; LAYANAN
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.1rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-2">
              Harga Jelas.
              <br />
              Tanpa Biaya Tersembunyi.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52606A] max-w-md leading-relaxed">
            Pilih paket konten video AI atau website company profile—semua sudah termasuk{' '}
            <strong className="text-[#131A20]">Gratis 4x Tiket Revisi</strong>.
          </p>
        </div>

        {/* Two Service Pillars */}
        <div className="space-y-10">
          {RATECARDS.map((cat) => (
            <div
              key={cat.id}
              className="rounded-[2rem] bg-white border border-[#131A20]/10 p-6 sm:p-8 lg:p-10 shadow-[0_22px_50px_-28px_rgba(19,26,32,0.16)]"
            >
              {/* Visual Header Band (Illustration + Lottie + Concise Intro) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-8 mb-8 border-b border-[#131A20]/10">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#CC5731]">
                      {cat.eyebrow}
                    </span>
                    {cat.engineNote && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071E2B] text-[#F7F4EE] text-[11px] font-bold">
                        <img
                          src="/logos/googlegemini.svg"
                          alt="Google Gemini"
                          className="w-3.5 h-3.5 object-contain"
                        />
                        <span>{cat.engineNote}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52606A] mt-2 max-w-xl leading-relaxed">
                    {cat.tagline}
                  </p>

                  {/* Requirement Pill */}
                  <div className="mt-4 inline-flex items-start gap-2.5 px-4 py-2.5 rounded-2xl bg-[#F6F2EB] border border-[#131A20]/8 text-xs font-medium text-[#131A20]">
                    <Info className="w-4 h-4 text-[#CC5731] shrink-0 mt-0.5" />
                    <span>{cat.requirement}</span>
                  </div>
                </div>

                {/* Real Internet Illustration + Lottie Visual */}
                <div className="lg:col-span-5 rounded-2xl bg-[#F6F2EB] p-4 grid grid-cols-2 gap-3 items-center">
                  <img
                    src={cat.illustration}
                    alt={`Ilustrasi ${cat.title}`}
                    className="w-full h-32 sm:h-36 object-contain"
                  />
                  <LottieVisual
                    src={cat.lottiePath}
                    fallbackIllustration={
                      cat.id === 'web' ? '/illustrations/cloud-hosting.svg' : '/illustrations/video-editor.svg'
                    }
                    alt={`Animasi ${cat.title}`}
                    className="w-full h-32 sm:h-36"
                  />
                </div>
              </div>

              {/* Packages Grid (2 Asymmetric/Balanced Cards — NO 3-equal AI-slop boxes) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {cat.packages.map((pkg, idx) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 20, delay: idx * 0.08 }}
                    className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition ${
                      pkg.recommended
                        ? 'bg-[#071E2B] text-[#F7F4EE] border border-[#071E2B]'
                        : 'bg-[#F6F2EB] text-[#131A20] border border-[#131A20]/12'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-display text-lg sm:text-xl font-bold leading-snug">
                          {pkg.name}
                        </span>
                        {pkg.badge && (
                          <span
                            className={`shrink-0 px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider ${
                              pkg.recommended
                                ? 'bg-[#CC5731] text-white'
                                : 'bg-[#131A20] text-[#F7F4EE]'
                            }`}
                          >
                            {pkg.badge}
                          </span>
                        )}
                      </div>

                      <div className="pb-5 mb-5 border-b border-current/12">
                        <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
                          {pkg.price}
                        </div>
                        <p
                          className={`font-mono text-xs mt-1.5 ${
                            pkg.recommended ? 'text-[#E59856]' : 'text-[#52606A]'
                          }`}
                        >
                          {pkg.priceNote}
                        </p>
                      </div>

                      <ul className="space-y-2.5">
                        {pkg.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                pkg.recommended ? 'text-[#E59856]' : 'text-[#CC5731]'
                              }`}
                            />
                            <span className={pkg.recommended ? 'text-[#F7F4EE]/92' : 'text-[#131A20]'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildWhatsAppOrderUrl(pkg.whatsappLabel, pkg.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-7 w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full text-sm font-bold transition min-h-[48px] active:scale-[0.98] ${
                        pkg.recommended
                          ? 'bg-[#CC5731] hover:bg-[#B04422] text-white'
                          : 'bg-[#131A20] hover:bg-[#CC5731] text-[#F7F4EE]'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center p-1 shrink-0">
                        <img src="/logos/whatsapp.svg" alt="" className="w-full h-full" />
                      </span>
                      <span>Pesan Paket Ini via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Standard Minor vs Major Revision Guide (Industry Standard — Transparent & Easy to Scan) */}
        <div className="mt-10 rounded-[2rem] bg-[#071E2B] text-[#F7F4EE] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-7 mb-7 border-b border-white/12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E59856]">
                ATURAN REVISI TRANSPARAN · STANDAR INDUSTRI
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">
                Bedanya Revisi Minor &amp; Revisi Mayor
              </h3>
              <p className="text-sm text-[#A3BBC6] mt-2 max-w-2xl leading-relaxed">
                {REVISION_POLICY.ticketRule}
              </p>

              {/* Toggle Video vs Web examples so text stays super clean */}
              <div className="mt-5 inline-flex p-1 rounded-full bg-white/8 border border-white/12">
                <button
                  type="button"
                  onClick={() => setRevisionTab('video')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition min-h-[38px] ${
                    revisionTab === 'video' ? 'bg-[#CC5731] text-white' : 'text-[#A3BBC6] hover:text-white'
                  }`}
                >
                  Contoh Layanan Video
                </button>
                <button
                  type="button"
                  onClick={() => setRevisionTab('web')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition min-h-[38px] ${
                    revisionTab === 'web' ? 'bg-[#CC5731] text-white' : 'text-[#A3BBC6] hover:text-white'
                  }`}
                >
                  Contoh Layanan Web
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="rounded-2xl bg-[#F6F2EB] p-4 w-full max-w-[260px]">
                <img
                  src="/illustrations/revision-guide.svg"
                  alt="Ilustrasi panduan revisi minor dan mayor"
                  className="w-full h-32 object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Minor Revision Box */}
            <div className="rounded-3xl bg-[#0E2F40] border border-white/12 p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-5 h-5 text-[#E59856]" />
                <h4 className="font-display text-lg font-bold text-[#F7F4EE]">
                  {REVISION_POLICY.minor.title}
                </h4>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#E59856] font-bold">
                {REVISION_POLICY.minor.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#A3BBC6] mt-2 leading-relaxed">
                {REVISION_POLICY.minor.summary}
              </p>
              <ul className="mt-4 space-y-2.5">
                {(revisionTab === 'video'
                  ? REVISION_POLICY.minor.videoExamples
                  : REVISION_POLICY.minor.webExamples
                ).map((ex) => (
                  <li key={ex} className="flex items-start gap-2.5 text-sm text-[#F7F4EE]/92">
                    <CheckCircle2 className="w-4 h-4 text-[#E59856] shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Major Revision Box */}
            <div className="rounded-3xl bg-white text-[#131A20] p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <AlertCircle className="w-5 h-5 text-[#CC5731]" />
                <h4 className="font-display text-lg font-bold">{REVISION_POLICY.major.title}</h4>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#CC5731] font-bold">
                {REVISION_POLICY.major.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#52606A] mt-2 leading-relaxed">
                {REVISION_POLICY.major.summary}
              </p>
              <ul className="mt-4 space-y-2.5">
                {(revisionTab === 'video'
                  ? REVISION_POLICY.major.videoExamples
                  : REVISION_POLICY.major.webExamples
                ).map((ex) => (
                  <li key={ex} className="flex items-start gap-2.5 text-sm text-[#131A20]">
                    <AlertCircle className="w-4 h-4 text-[#CC5731] shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5-Step Cooperation Process Strip (Direct callback to Canva Slide 5) */}
          <div className="mt-8 pt-7 border-t border-white/12">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3BBC6] font-bold">
                ALUR KERJA · COOPERATION PROCESS
              </span>
              <span className="font-mono text-[11px] text-[#E59856]">5 LANGKAH RINGKAS</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {COOPERATION_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl border border-white/18 bg-white/[0.04] px-4 py-3.5"
                >
                  <span className="font-mono text-[11px] font-bold text-[#E59856] tabular-nums">
                    {st.num}
                  </span>
                  <div className="font-display text-sm font-bold text-[#F7F4EE] mt-0.5">
                    {st.title}
                  </div>
                  <p className="text-[11px] text-[#A3BBC6] mt-1 leading-snug">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
