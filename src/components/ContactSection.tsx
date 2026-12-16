import { type FormEvent, useState } from 'react'
import { ArrowUpRight, CalendarCheck2, Check, Copy, Download, ExternalLink } from 'lucide-react'
import { COLLAGE_ASSETS, CREATIVE_PROOF, PROFILE } from '../data/portfolio'
import { buildWhatsAppBriefUrl } from '../lib/contact'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'

interface ContactSectionProps {
  onOpenStory: (startIdx?: number) => void
  onOpenBooking: (presetCategory?: 'video' | 'web') => void
}

const CONTACT_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.bokehOrb,
    className: '-bottom-16 -left-16 w-72 sm:w-96 h-auto',
    parallaxY: [18, -20],
    rotateRange: [-3, 3],
    opacity: 0.42,
  },
  {
    src: COLLAGE_ASSETS.rose,
    className: 'top-8 -right-8 sm:right-2 w-24 sm:w-32 h-auto',
    parallaxY: [-22, 22],
    rotateRange: [6, -6],
    opacity: 0.85,
  },
]

export default function ContactSection({ onOpenStory, onOpenBooking }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [service, setService] = useState('AI Editor Social Media — Paket 12 Video (Rp 1,6jt)')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault()
    const url = buildWhatsAppBriefUrl({ name, service, message })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contact"
      className="surface-ocean relative scroll-mt-20 pt-10 sm:pt-14 pb-24 sm:pb-28 px-4 sm:px-6 lg:px-8 text-[#F7F4EE] overflow-hidden"
    >
      <PaperCollageLayer stickers={CONTACT_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Canva Slide 14 "Work with me!" + Candid + Outdoor Reading Photo + Direct Channels */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E59856]">
                07 · YUK NGOBROL DULU
              </p>
              <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.035em] leading-[0.98] mt-1.5">
                WORK WITH ME.
              </h2>
              <p className="text-xs sm:text-sm text-[#A3BBC6] mt-2 max-w-md leading-relaxed">
                Nggak harus langsung deal kok—mau tanya-tanya paket video AI, bikin web company profile, atau ajak ngobrol soal posisi di timmu, pintu selalu kebuka.
              </p>
            </div>

            {/* Dual Creator Editorial Strip (Candid + Canva Slide 14 Outdoor Reading Photo) */}
            <div className="rounded-[1.5rem] bg-[#0E2F40] border border-white/14 p-4 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-24 h-28 rounded-xl overflow-hidden border-2 border-white/80">
                  <img
                    src={PROFILE.avatarCandid}
                    alt="Evid Wijaya candid"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="w-24 h-28 rounded-xl overflow-hidden border border-white/40">
                  <img
                    src={CREATIVE_PROOF.evidReading}
                    alt="Evid Wijaya membaca di luar ruangan"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="w-full space-y-2 text-center sm:text-left">
                <div className="font-display text-base sm:text-lg font-bold">
                  {PROFILE.name}{' '}
                  <span className="text-[#E59856] font-mono text-xs ml-1">{PROFILE.handle}</span>
                </div>
                <p className="text-xs text-[#A3BBC6]">
                  Paling cepet dibales di WhatsApp · {PROFILE.location}
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-0.5">
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition min-h-[36px]"
                  >
                    <img src="/logos/instagram.svg" alt="" className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition min-h-[36px]"
                  >
                    <img src="/logos/linkedin.svg" alt="" className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition min-h-[36px]"
                  >
                    <span className="w-4 h-4 rounded-full bg-white flex items-center justify-center p-0.5">
                      <img src="/logos/github.svg" alt="" className="w-full h-full" />
                    </span>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://wa.me/6289526090649"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/8 hover:bg-[#CC5731] border border-white/12 transition group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center p-1 shrink-0">
                    <img src="/logos/whatsapp.svg" alt="" className="w-full h-full" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-[#A3BBC6] group-hover:text-white/80">
                      WhatsApp
                    </div>
                    <div className="text-sm font-bold truncate tabular-nums">
                      {PROFILE.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/8 hover:bg-white/16 border border-white/12 transition text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src="/logos/gmail.svg" alt="" className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-[#A3BBC6]">
                      {copied ? 'Email Disalin!' : 'Salin Email'}
                    </div>
                    <div className="text-sm font-bold truncate">{PROFILE.email}</div>
                  </div>
                </div>
                {copied ? (
                  <Check className="w-4 h-4 text-[#E59856] shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-[#A3BBC6] shrink-0" />
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#CC5731] hover:bg-[#B04422] text-white text-xs font-bold transition min-h-[42px]"
              >
                <CalendarCheck2 className="w-4 h-4" />
                <span>Buka Booking Wizard</span>
              </button>
              <a
                href={PROFILE.cvPdfUrl}
                download="EVID_WIJAYA_CV_2026.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#131A20] hover:bg-[#E59856] hover:text-white text-xs font-bold transition min-h-[42px]"
              >
                <Download className="w-4 h-4" />
                <span>CV 2026 (PDF)</span>
              </a>
              <a
                href={PROFILE.canvaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 hover:bg-white/12 text-xs font-bold transition min-h-[42px]"
              >
                <img src="/logos/canva.svg" alt="" className="w-4 h-4" />
                <span>Deck Canva Asli</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Fast WhatsApp Brief Form */}
          <div className="lg:col-span-6 rounded-[1.75rem] bg-[#F6F2EB] text-[#131A20] p-5 sm:p-7 shadow-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#CC5731]">
              TULIS PESAN SINGKAT
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold mt-1">
              Ceritain Aja Maumu, Langsung Masuk WhatsApp
            </h3>

            <form onSubmit={handleBriefSubmit} className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="brief-name" className="block text-xs font-bold text-[#131A20] mb-1">
                  Namamu / Brand / Tim
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi — Kopi Nusantara / HR PT Maju"
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] placeholder:text-[#52606A]/65 focus:border-[#CC5731] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-service" className="block text-xs font-bold text-[#131A20] mb-1">
                  Mau Ngobrolin Apa?
                </label>
                <select
                  id="brief-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] focus:border-[#CC5731] focus:outline-none"
                >
                  <option value="AI Editor Social Media — Paket 12 Video (Rp 1,6jt)">
                    AI Editor Social Media — 12 Video (Rp 1.600.000)
                  </option>
                  <option value="AI Editor Social Media — Satuan 1 Video (Rp 185rb)">
                    AI Editor Social Media — 1 Video Max 3 Mnt (Rp 185.000)
                  </option>
                  <option value="Jasa Web Company Profile — Basic + Hosting 1 Thn (Rp 500rb)">
                    Web Company Profile — Basic + cPanel &amp; Hosting 1 Thn (Rp 500.000)
                  </option>
                  <option value="Jasa Web Company Profile — Source Code Only (Rp 300rb)">
                    Web Company Profile — Source Code Only (Rp 300.000)
                  </option>
                  <option value="Rekrutmen Full-Time / Kolaborasi Custom App">
                    Rekrutmen Full-Time / Ajak Gabung Tim / Custom App
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="brief-msg" className="block text-xs font-bold text-[#131A20] mb-1">
                  Cerita Singkat / Brief Awal
                </label>
                <textarea
                  id="brief-msg"
                  rows={3}
                  required
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Santai aja, tulis konsep singkat, target waktu, atau info peran yang lagi dicari..."
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] placeholder:text-[#52606A]/65 focus:border-[#CC5731] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full bg-[#CC5731] hover:bg-[#B04422] active:scale-[0.99] text-white font-display font-bold text-sm tracking-wide transition inline-flex items-center justify-center gap-2.5 min-h-[48px]"
              >
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center p-1 shrink-0">
                  <img src="/logos/whatsapp.svg" alt="" className="w-full h-full" />
                </span>
                <span>Kirim &amp; Mulai Obrolan di WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 pt-5 border-t border-white/14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A3BBC6]">
          <p>
            © 2026 <span className="text-[#F7F4EE] font-bold">{PROFILE.name}</span> ({PROFILE.handle}) ·
            Hosted on Vercel.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenStory(0)}
              className="text-[#E59856] hover:text-white font-bold transition"
            >
              Putar Cerita Singkat
            </button>
            <a href="#hero" className="hover:text-white font-semibold transition">
              Kembali ke Atas ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
