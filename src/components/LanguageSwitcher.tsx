import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Globe } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { LOCALE_META, LOCALES, type Locale } from '../i18n/types'

/**
 * Top-right multi-language switcher supporting Indonesian (ID), English (EN), and
 * Simplified Chinese (中文). Renders as a crisp segmented pill on desktop/tablet
 * and a compact single-tap popover button on mobile so zero overflow occurs at 375px.
 */
export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    window.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      window.removeEventListener('keydown', onEsc)
    }
  }, [open])

  const handleSelect = (next: Locale) => {
    setLang(next)
    setOpen(false)
  }

  return (
    <div ref={wrapRef} className="relative shrink-0">
      {/* Desktop / Tablet Segmented Pill Switcher */}
      <div
        role="group"
        aria-label="Pilih bahasa / Language / 语言"
        className="hidden sm:inline-flex items-center p-1 rounded-full bg-white/[0.08] border border-white/16 backdrop-blur-md"
      >
        <Globe className="w-3.5 h-3.5 text-[#E59856] ml-2 mr-1 shrink-0" aria-hidden="true" />
        {LOCALES.map((code) => {
          const active = lang === code
          return (
            <button
              key={code}
              type="button"
              onClick={() => handleSelect(code)}
              aria-pressed={active}
              title={LOCALE_META[code].nativeLabel}
              className={`relative px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-colors min-h-[30px] ${
                active ? 'text-white' : 'text-[#A3BBC6] hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="active-lang-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#CC5731]"
                />
              )}
              <span className="relative z-10">{LOCALE_META[code].shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Mobile Compact Corner Trigger + Dropdown */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-label="Ganti bahasa / Switch language / 切换语言"
        aria-expanded={open}
        className="sm:hidden inline-flex items-center gap-1 px-2.5 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/18 text-[#F7F4EE] font-mono text-[11px] font-bold min-h-[40px]"
      >
        <Globe className="w-3.5 h-3.5 text-[#E59856] shrink-0" />
        <span>{LOCALE_META[lang].shortLabel}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="sm:hidden absolute right-0 mt-2 w-36 rounded-2xl bg-[#071E2B]/98 backdrop-blur-xl border border-white/18 p-1.5 shadow-2xl z-50"
        >
          {LOCALES.map((code) => {
            const active = lang === code
            return (
              <button
                key={code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => handleSelect(code)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition min-h-[38px] ${
                  active
                    ? 'bg-[#CC5731] text-white'
                    : 'text-[#F7F4EE]/85 hover:bg-white/10'
                }`}
              >
                <span>{LOCALE_META[code].nativeLabel}</span>
                <span className="font-mono text-[10px] opacity-80">
                  {LOCALE_META[code].shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
