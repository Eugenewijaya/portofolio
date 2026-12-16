import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  Film,
  Info,
  ShieldCheck,
} from 'lucide-react'
import { COLLAGE_ASSETS, COOPERATION_STEPS, RATECARDS } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import { buildWhatsAppOrderUrl } from '../lib/contact'
import LottieVisual from './LottieVisual'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'
import ScrambleText from './ScrambleText'
import TiltCard from './TiltCard'

interface RatecardSectionProps {
  onOpenBooking: (presetCategory?: 'video' | 'web', packageId?: string) => void
}

const RATECARD_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.rose,
    className: 'top-8 -right-8 sm:right-2 w-24 sm:w-32 h-auto',
    parallaxY: [-22, 24],
    rotateRange: [6, -6],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.camera,
    className: 'bottom-16 -left-8 sm:left-2 w-24 sm:w-32 h-auto',
    parallaxY: [24, -22],
    rotateRange: [-5, 5],
    opacity: 0.88,
  },
]

export default function RatecardSection({ onOpenBooking }: RatecardSectionProps) {
  const { t } = useLanguage()
  const [revisionTab, setRevisionTab] = useState<'video' | 'web'>('video')

  return (
    <section
      id="ratecard"
      className="surface-cream relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#131A20] overflow-hidden"
    >
      <PaperCollageLayer stickers={RATECARD_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-9">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              <ScrambleText text={t.ratecard.eyebrow} />
            </p>
            <h2 className="font-display text-[clamp(1.7rem,3.5vw,2.9rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-1.5">
              <ScrambleText text={t.ratecard.title} />
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#52606A] max-w-md leading-relaxed">
            <ScrambleText text={t.ratecard.subtitleBefore} />
            <strong className="text-[#131A20]">
              <ScrambleText text={t.ratecard.subtitleStrong} />
            </strong>
            .
          </p>
        </div>

        {/* Two Service Pillars (Dense Cards) */}
        <div className="space-y-6">
          {RATECARDS.map((cat) => {
            const catLoc = t.ratecard.categories[cat.id]
            return (
              <div
                key={cat.id}
                className="rounded-[1.75rem] bg-white border border-[#131A20]/10 p-5 sm:p-7 shadow-[0_20px_44px_-24px_rgba(19,26,32,0.14)]"
              >
                {/* Visual Header Band */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pb-5 mb-5 border-b border-[#131A20]/10">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#CC5731]">
                        <ScrambleText text={catLoc?.eyebrow ?? cat.eyebrow} />
                      </span>
                      {(catLoc?.engineNote ?? cat.engineNote) && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#071E2B] text-[#F7F4EE] text-[10px] font-bold">
                          <Film className="w-3.5 h-3.5 text-[#E59856]" />
                          <ScrambleText text={catLoc?.engineNote ?? cat.engineNote ?? ''} />
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                      <ScrambleText text={catLoc?.title ?? cat.title} />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606A] mt-1.5 max-w-xl leading-relaxed">
                      <ScrambleText text={catLoc?.tagline ?? cat.tagline} />
                    </p>

                    {/* Requirement Pill */}
                    <div className="mt-3 inline-flex items-start gap-2 px-3.5 py-2 rounded-xl bg-[#F6F2EB] border border-[#131A20]/8 text-xs font-medium text-[#131A20]">
                      <Info className="w-4 h-4 text-[#CC5731] shrink-0 mt-0.5" />
                      <ScrambleText text={catLoc?.requirement ?? cat.requirement} />
                    </div>
                  </div>

                  {/* Real Internet Illustration + Lottie Visual */}
                  <div className="lg:col-span-5 rounded-2xl bg-[#F6F2EB] p-3.5 grid grid-cols-2 gap-3 items-center">
                    <img
                      src={cat.illustration}
                      alt={`Ilustrasi ${catLoc?.title ?? cat.title}`}
                      className="w-full h-28 sm:h-32 object-contain"
                    />
                    <LottieVisual
                      src={cat.lottiePath}
                      fallbackIllustration={
                        cat.id === 'web'
                          ? '/illustrations/cloud-hosting.svg'
                          : '/illustrations/video-editor.svg'
                      }
                      alt={`Animasi ${catLoc?.title ?? cat.title}`}
                      className="w-full h-28 sm:h-32"
                    />
                  </div>
                </div>

                {/* Packages Grid with 3D Tilt Motion */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.packages.map((pkg, idx) => {
                    const pkgLoc = catLoc?.packages[pkg.id]
                    const pkgName = pkgLoc?.name ?? pkg.name
                    const pkgBadge = pkgLoc?.badge ?? pkg.badge
                    const pkgNote = pkgLoc?.priceNote ?? pkg.priceNote
                    const pkgHighlights = pkgLoc?.highlights ?? pkg.highlights
                    const waLabel = pkgLoc?.whatsappLabel ?? pkg.whatsappLabel

                    return (
                      <motion.div
                        key={pkg.id}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ type: 'spring', stiffness: 105, damping: 20, delay: idx * 0.06 }}
                      >
                        <TiltCard
                          tone={pkg.recommended ? 'dark' : 'light'}
                          maxTilt={3.5}
                          className={`h-full rounded-2xl p-5 sm:p-6 transition ${
                            pkg.recommended
                              ? 'bg-[#071E2B] text-[#F7F4EE] border border-[#071E2B]'
                              : 'bg-[#F6F2EB] text-[#131A20] border border-[#131A20]/12'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="font-display text-base sm:text-lg font-bold leading-snug">
                                <ScrambleText text={pkgName} />
                              </span>
                              {pkgBadge && (
                                <span
                                  className={`shrink-0 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider ${
                                    pkg.recommended
                                      ? 'bg-[#CC5731] text-white'
                                      : 'bg-[#131A20] text-[#F7F4EE]'
                                  }`}
                                >
                                  <ScrambleText text={pkgBadge} />
                                </span>
                              )}
                            </div>

                            <div className="pb-4 mb-4 border-b border-current/12">
                              <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums">
                                {pkg.price}
                              </div>
                              <p
                                className={`font-mono text-xs mt-1 ${
                                  pkg.recommended ? 'text-[#E59856]' : 'text-[#52606A]'
                                }`}
                              >
                                <ScrambleText text={pkgNote} />
                              </p>
                            </div>

                            <ul className="space-y-2">
                              {pkgHighlights.map((item, itemIdx) => (
                                <li
                                  key={itemIdx}
                                  className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                                >
                                  <CheckCircle2
                                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                                      pkg.recommended ? 'text-[#E59856]' : 'text-[#CC5731]'
                                    }`}
                                  />
                                  <span
                                    className={
                                      pkg.recommended ? 'text-[#F7F4EE]/92' : 'text-[#131A20]'
                                    }
                                  >
                                    <ScrambleText text={item} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Dual Action: Interactive Booking Wizard + Direct WhatsApp */}
                          <div className="mt-5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenBooking(cat.id, pkg.id)}
                              className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs sm:text-sm font-bold transition min-h-[46px] active:scale-[0.98] ${
                                pkg.recommended
                                  ? 'bg-[#CC5731] hover:bg-[#B04422] text-white'
                                  : 'bg-[#131A20] hover:bg-[#CC5731] text-[#F7F4EE]'
                              }`}
                            >
                              <CalendarCheck2 className="w-4 h-4 shrink-0" />
                              <ScrambleText text={t.ratecard.orderWizardBtn} />
                            </button>

                            <a
                              href={buildWhatsAppOrderUrl(waLabel, pkg.price)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t.ratecard.directWaTitle} — ${pkgName}`}
                              title={t.ratecard.directWaTitle}
                              className={`shrink-0 inline-flex items-center justify-center gap-1 px-3.5 py-3 rounded-full text-xs font-bold transition min-h-[46px] border ${
                                pkg.recommended
                                  ? 'border-white/25 hover:bg-white/12 text-[#F7F4EE]'
                                  : 'border-[#131A20]/20 hover:bg-white text-[#131A20]'
                              }`}
                            >
                              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5">
                                <img src="/logos/whatsapp.svg" alt="" className="w-full h-full" />
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </TiltCard>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Standard Minor vs Major Revision Guide */}
        <div className="mt-6 rounded-[1.75rem] bg-[#071E2B] text-[#F7F4EE] p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pb-5 mb-5 border-b border-white/12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E59856]">
                <ScrambleText text={t.ratecard.revisionEyebrow} />
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold mt-1.5 leading-tight">
                <ScrambleText text={t.ratecard.revisionTitle} />
              </h3>
              <p className="text-xs sm:text-sm text-[#A3BBC6] mt-1.5 max-w-2xl leading-relaxed">
                <ScrambleText text={t.ratecard.ticketRule} />
              </p>

              <div className="mt-4 inline-flex p-1 rounded-full bg-white/8 border border-white/12">
                <button
                  type="button"
                  onClick={() => setRevisionTab('video')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition min-h-[36px] ${
                    revisionTab === 'video' ? 'bg-[#CC5731] text-white' : 'text-[#A3BBC6] hover:text-white'
                  }`}
                >
                  <ScrambleText text={t.ratecard.tabVideo} />
                </button>
                <button
                  type="button"
                  onClick={() => setRevisionTab('web')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition min-h-[36px] ${
                    revisionTab === 'web' ? 'bg-[#CC5731] text-white' : 'text-[#A3BBC6] hover:text-white'
                  }`}
                >
                  <ScrambleText text={t.ratecard.tabWeb} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="rounded-2xl bg-[#F6F2EB] p-3.5 w-full max-w-[230px]">
                <img
                  src="/illustrations/revision-guide.svg"
                  alt="Ilustrasi panduan revisi minor dan mayor"
                  className="w-full h-28 object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Minor Revision Box */}
            <div className="rounded-2xl bg-[#0E2F40] border border-white/12 p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldCheck className="w-5 h-5 text-[#E59856]" />
                <h4 className="font-display text-base sm:text-lg font-bold text-[#F7F4EE]">
                  <ScrambleText text={t.ratecard.minorTitle} />
                </h4>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                <ScrambleText text={t.ratecard.minorSubtitle} />
              </p>
              <p className="text-xs text-[#A3BBC6] mt-1.5 leading-relaxed">
                <ScrambleText text={t.ratecard.minorSummary} />
              </p>
              <ul className="mt-3 space-y-2">
                {(revisionTab === 'video' ? t.ratecard.minorVideo : t.ratecard.minorWeb).map(
                  (ex, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#F7F4EE]/92"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E59856] shrink-0 mt-0.5" />
                      <ScrambleText text={ex} />
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Major Revision Box */}
            <div className="rounded-2xl bg-white text-[#131A20] p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <AlertCircle className="w-5 h-5 text-[#CC5731]" />
                <h4 className="font-display text-base sm:text-lg font-bold">
                  <ScrambleText text={t.ratecard.majorTitle} />
                </h4>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#CC5731] font-bold">
                <ScrambleText text={t.ratecard.majorSubtitle} />
              </p>
              <p className="text-xs text-[#52606A] mt-1.5 leading-relaxed">
                <ScrambleText text={t.ratecard.majorSummary} />
              </p>
              <ul className="mt-3 space-y-2">
                {(revisionTab === 'video' ? t.ratecard.majorVideo : t.ratecard.majorWeb).map(
                  (ex, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#131A20]">
                      <AlertCircle className="w-4 h-4 text-[#CC5731] shrink-0 mt-0.5" />
                      <ScrambleText text={ex} />
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>

          {/* Compact 5-Step Strip */}
          <div className="mt-6 pt-5 border-t border-white/12">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {COOPERATION_STEPS.map((st, idx) => {
                const stLoc = t.ratecard.steps[idx]
                return (
                  <div
                    key={st.num}
                    className="rounded-xl border border-white/16 bg-white/[0.04] px-3.5 py-2.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#E59856] tabular-nums">
                      {st.num}
                    </span>
                    <div className="font-display text-xs sm:text-sm font-bold text-[#F7F4EE] mt-0.5">
                      <ScrambleText text={stLoc?.title ?? st.title} />
                    </div>
                    <p className="text-[11px] text-[#A3BBC6] mt-0.5 leading-snug">
                      <ScrambleText text={stLoc?.desc ?? st.desc} />
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

