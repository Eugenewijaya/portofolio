import { Award, ChevronRight, Download } from 'lucide-react'
import {
  CERTIFICATIONS,
  COLLAGE_ASSETS,
  PARTNER_LOGOS,
  PROFILE,
} from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'
import ScrambleText from './ScrambleText'

const CAREER_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.butterfly,
    className: 'top-8 -right-6 sm:right-2 w-20 sm:w-28 h-auto',
    parallaxY: [-20, 22],
    rotateRange: [8, -6],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.megaphone,
    className: 'bottom-10 -left-8 sm:left-2 w-24 sm:w-32 h-auto',
    parallaxY: [22, -20],
    rotateRange: [-6, 6],
    opacity: 0.88,
  },
]

export default function CareerSection() {
  const { t } = useLanguage()

  return (
    <section
      id="career"
      className="surface-stone relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#131A20] overflow-hidden"
    >
      <PaperCollageLayer stickers={CAREER_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              <ScrambleText text={t.career.eyebrow} />
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.03em] leading-[1.05] mt-1.5">
              <ScrambleText text={t.career.title} />
            </h2>
          </div>

          <a
            href={PROFILE.cvPdfUrl}
            download="EVID_WIJAYA_CV_2026.pdf"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#131A20] hover:bg-[#CC5731] text-[#F7F4EE] text-xs font-bold transition min-h-[42px]"
          >
            <Download className="w-4 h-4" />
            <ScrambleText text={t.career.downloadCvBtn} />
          </a>
        </div>

        {/* Dense Asymmetric Split: Career Timeline (7) + Certs, Real Partner Logos & Bucket-Hat Collage (5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-3">
            {t.career.timeline.map((item, idx) => (
              <article
                key={idx}
                className="rounded-2xl bg-white border border-[#131A20]/10 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-xs font-bold text-[#CC5731] tabular-nums">
                    <ScrambleText text={item.period} />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F6F2EB] font-mono text-[10px] font-bold uppercase tracking-wider text-[#52606A]">
                    <ScrambleText text={item.tag} />
                  </span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold leading-snug">
                  <ScrambleText text={item.role} />
                </h3>
                <p className="text-xs font-semibold text-[#1F4B5E] mt-0.5">
                  <ScrambleText text={item.org} />
                </p>
                <ul className="mt-2 space-y-1">
                  {item.points.map((pt, ptIdx) => (
                    <li key={ptIdx} className="flex items-start gap-1.5 text-xs text-[#52606A]">
                      <ChevronRight className="w-3.5 h-3.5 text-[#CC5731] mt-0.5 shrink-0" />
                      <ScrambleText text={pt} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right Column: Certs + Real Slide-13 Partner Logos + Canva Slide 2 Evid Bucket-Hat Collage */}
          <div className="lg:col-span-5 space-y-4">
            {/* Verified Certs */}
            <div className="rounded-2xl bg-white border border-[#131A20]/10 p-5">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#131A20]/10">
                <h3 className="font-display text-base sm:text-lg font-bold">
                  <ScrambleText text={t.career.certsTitle} />
                </h3>
                <Award className="w-5 h-5 text-[#CC5731]" />
              </div>
              <ul className="space-y-2">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F6F2EB]"
                  >
                    <img
                      src={
                        cert.issuer.includes('Google')
                          ? '/logos/googlecloud.svg'
                          : '/logos/ffmpeg.svg'
                      }
                      alt={cert.issuer}
                      className="w-5 h-5 object-contain shrink-0 mt-0.5"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#131A20] leading-snug">
                        {cert.title}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#52606A]">
                        {cert.issuer}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real Extracted Slide-13 Client & Partner Logos Panel (#1F4B5E exact Canva match) */}
            <div className="rounded-2xl bg-[#1F4B5E] text-[#F7F4EE] p-5">
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E59856] font-bold">
                    <ScrambleText text={t.career.partnersEyebrow} />
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold">
                    <ScrambleText text={t.career.partnersTitle} />
                  </h3>
                </div>
                <img
                  src={COLLAGE_ASSETS.slashes}
                  alt=""
                  aria-hidden="true"
                  className="h-3.5 w-auto opacity-85"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                {PARTNER_LOGOS.map((partner) => (
                  <div
                    key={partner.name}
                    title={partner.name}
                    className={`rounded-xl p-2 h-16 flex items-center justify-center border ${
                      partner.darkBg
                        ? 'bg-[#0C2634] border-white/15'
                        : 'bg-white border-white/20'
                    }`}
                  >
                    <img
                      src={partner.file}
                      alt={`Logo ${partner.name}`}
                      className="max-h-11 max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Playful Canva Slide 2 Signature Card: Evid Bucket-Hat Cutout + Speech Bubble (Fills void organically!) */}
            <div className="relative rounded-2xl bg-[#071E2B] text-[#F7F4EE] px-5 pt-5 pb-0 overflow-hidden border border-white/12 flex items-end justify-between gap-3 min-h-[175px]">
              <img
                src={COLLAGE_ASSETS.bokehGlow}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-44 h-auto opacity-55"
              />
              <div className="relative z-10 pb-5 max-w-[58%]">
                <div className="relative inline-block mb-2">
                  <img
                    src={COLLAGE_ASSETS.speechBubble}
                    alt=""
                    aria-hidden="true"
                    className="w-44 h-auto"
                  />
                  <span className="absolute inset-0 flex items-center justify-center pb-1 font-display text-[11px] font-extrabold text-[#131A20] tracking-tight">
                    <ScrambleText text={t.career.bubbleText} />
                  </span>
                </div>
                <p className="text-xs text-[#A3BBC6] leading-relaxed">
                  <ScrambleText text={t.career.bubbleDesc} />
                </p>
              </div>
              <img
                src={COLLAGE_ASSETS.buckethat}
                alt="Evid Wijaya mengenakan bucket hat"
                className="relative z-10 w-28 sm:w-32 h-auto object-contain self-end shrink-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

