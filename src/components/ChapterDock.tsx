import { CHAPTERS } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import ScrambleText from './ScrambleText'

interface ChapterDockProps {
  activeSection: string
}

export default function ChapterDock({ activeSection }: ChapterDockProps) {
  const { t } = useLanguage()

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      aria-label="Navigasi bab halaman"
      className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-30 items-center gap-1 px-2.5 py-2 rounded-full bg-[#071E2B]/90 backdrop-blur-xl border border-white/16 shadow-[0_18px_40px_-14px_rgba(3,12,18,0.65)]"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeSection === ch.id
        const label = t.chapters[ch.id] ?? ch.label
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id)}
            className={`relative px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
              isActive
                ? 'bg-[#CC5731] text-white'
                : 'text-[#A3BBC6] hover:text-[#F7F4EE] hover:bg-white/8'
            }`}
          >
            <span className="font-mono text-[10px] opacity-80 tabular-nums">{ch.num}</span>
            <ScrambleText text={label} />
          </button>
        )
      })}
    </nav>
  )
}
