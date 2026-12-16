import { Award, ChevronRight, Download } from 'lucide-react'
import { CAREER_TIMELINE, CERTIFICATIONS, PARTNERS, PROFILE } from '../data/portfolio'

export default function CareerSection() {
  return (
    <section id="career" className="bg-[#EFE9DF] scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[#131A20]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#CC5731]">
              05 · KARIR, EVENT &amp; SERTIFIKASI
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.9rem)] font-extrabold tracking-[-0.03em] leading-[1.06] mt-2">
              Jejak Pengalaman 2022–2026
            </h2>
          </div>

          <a
            href={PROFILE.cvPdfUrl}
            download="EVID_WIJAYA_CV_2026.pdf"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#131A20] hover:bg-[#CC5731] text-[#F7F4EE] text-xs font-bold transition min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            <span>Unduh CV Lengkap (PDF)</span>
          </a>
        </div>

        {/* Asymmetric Split: Compact Career Timeline (7) + Certs & Partners (5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-3.5">
            {CAREER_TIMELINE.map((item) => (
              <article
                key={`${item.period}-${item.org}`}
                className="rounded-3xl bg-white border border-[#131A20]/10 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-[#CC5731] tabular-nums">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#F6F2EB] font-mono text-[10px] font-bold uppercase tracking-wider text-[#52606A]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                  {item.role}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#1F4B5E] mt-0.5">{item.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#52606A]">
                      <ChevronRight className="w-3.5 h-3.5 text-[#CC5731] mt-1 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right Column: Verified Certs + Client & Partner Panel (Canva Slide 13 #1F4B5E homage) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-[#131A20]/10 p-6">
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#131A20]/10">
                <h3 className="font-display text-lg font-bold">Sertifikasi Resmi</h3>
                <Award className="w-5 h-5 text-[#CC5731]" />
              </div>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-[#F6F2EB]"
                  >
                    <img
                      src={
                        cert.issuer.includes('Google')
                          ? '/logos/googlecloud.svg'
                          : '/logos/ffmpeg.svg'
                      }
                      alt={cert.issuer}
                      className="w-6 h-6 object-contain shrink-0 mt-0.5"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#131A20] leading-snug">
                        {cert.title}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#52606A] mt-0.5">
                        {cert.issuer}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client & Partner Panel (direct color callback to Canva Slide 13 #1F4B5E) */}
            <div className="rounded-3xl bg-[#1F4B5E] text-[#F7F4EE] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="font-display text-lg font-bold">Client &amp; Partner</h3>
                <img
                  src="/illustrations/launch.svg"
                  alt=""
                  className="w-14 h-14 object-contain rounded-xl bg-[#F6F2EB] p-1.5"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {PARTNERS.map((partner) => (
                  <span
                    key={partner}
                    className="px-3.5 py-2 rounded-full bg-white/12 border border-white/18 text-xs font-semibold text-[#F7F4EE]"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
