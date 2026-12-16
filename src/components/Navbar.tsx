import { useState } from 'react'
import { CalendarCheck2, Download, Menu, Play, X } from 'lucide-react'
import { CHAPTERS, PROFILE } from '../data/portfolio'

interface NavbarProps {
  activeSection: string
  onOpenStory: (startIdx?: number) => void
  onOpenBooking: (presetCategory?: 'video' | 'web') => void
}

export default function Navbar({ activeSection, onOpenStory, onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleJump = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-3 sm:px-6 pt-2.5">
      <nav
        aria-label="Navigasi utama"
        className="max-w-7xl mx-auto rounded-2xl bg-[#071E2B]/90 backdrop-blur-xl border border-white/14 px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2.5 shadow-[0_14px_36px_-14px_rgba(3,12,18,0.55)]"
      >
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => handleJump('hero')}
          className="flex items-center gap-2.5 text-left group min-h-[42px]"
        >
          <span className="w-9 h-9 rounded-full p-[2px] ig-story-ring shrink-0">
            <img
              src={PROFILE.avatarStudio}
              alt={PROFILE.name}
              className="w-full h-full rounded-full object-cover border border-[#071E2B]"
            />
          </span>
          <span className="leading-tight min-w-0">
            <span className="block font-display text-xs sm:text-sm font-bold tracking-tight text-[#F7F4EE] group-hover:text-[#E59856] transition-colors truncate">
              {PROFILE.handle}
            </span>
            <span className="block font-mono text-[9px] sm:text-[10px] tracking-wider uppercase text-[#A3BBC6] whitespace-nowrap">
              Dev × AI Editor
            </span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {CHAPTERS.slice(1).map((ch) => {
            const isActive = activeSection === ch.id
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors min-h-[38px] ${
                  isActive
                    ? 'bg-white/14 text-[#F7F4EE]'
                    : 'text-[#A3BBC6] hover:text-[#F7F4EE] hover:bg-white/6'
                }`}
              >
                {ch.label}
              </button>
            )
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenStory(0)}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-[#CC5731] hover:bg-[#B04422] active:scale-[0.98] text-white text-xs font-bold whitespace-nowrap transition min-h-[42px]"
          >
            <Play className="w-3.5 h-3.5 fill-current shrink-0" />
            <span>Cerita Singkat</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F2EB] hover:bg-[#E59856] hover:text-white text-[#131A20] text-xs font-bold whitespace-nowrap transition min-h-[42px]"
          >
            <CalendarCheck2 className="w-3.5 h-3.5 shrink-0" />
            <span>Booking</span>
          </button>

          <a
            href={PROFILE.cvPdfUrl}
            download="EVID_WIJAYA_CV_2026.pdf"
            aria-label="Unduh CV PDF 2026"
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/18 text-[#F7F4EE] text-xs font-semibold border border-white/15 transition min-h-[42px]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/8 hover:bg-white/16 text-[#F7F4EE] transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Sheet */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-[#071E2B]/96 backdrop-blur-xl border border-white/14 p-3.5 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/6 hover:bg-[#CC5731] text-[#F7F4EE] text-xs font-semibold transition min-h-[42px]"
              >
                <span>{ch.label}</span>
                <span className="font-mono text-[10px] opacity-65">{ch.num}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenBooking()
              }}
              className="py-2.5 rounded-xl bg-[#F6F2EB] text-[#131A20] text-xs font-bold min-h-[42px]"
            >
              Booking Paket
            </button>
            <a
              href={PROFILE.cvPdfUrl}
              download="EVID_WIJAYA_CV_2026.pdf"
              className="py-2.5 rounded-xl bg-white/10 text-[#F7F4EE] text-xs font-bold text-center min-h-[42px] flex items-center justify-center"
            >
              Unduh CV PDF
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
