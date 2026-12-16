import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import { BRAND_LOGOS, type BrandLogo } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import ScrambleText from './ScrambleText'

const STACK_TAB_IDS: Array<'all' | BrandLogo['group']> = [
  'all',
  'frontend',
  'backend',
  'desktop',
  'creative',
]

/**
 * Full 46-tool Tech Stack & Creative Arsenal Showcase with dual opposite-direction
 * kinetic marquees + interactive categorized grid featuring staggered spring animations.
 */
export default function TechStackShowcase() {
  const { t } = useLanguage()
  const [activeGroup, setActiveGroup] = useState<'all' | BrandLogo['group']>('all')

  const rowEngineering = useMemo(() => {
    const items = BRAND_LOGOS.filter((b) => b.group === 'frontend' || b.group === 'backend')
    return [...items, ...items]
  }, [])

  const rowCreativeDesktop = useMemo(() => {
    const items = BRAND_LOGOS.filter((b) => b.group === 'desktop' || b.group === 'creative')
    return [...items, ...items]
  }, [])

  const visibleItems = useMemo(() => {
    if (activeGroup === 'all') return BRAND_LOGOS
    return BRAND_LOGOS.filter((b) => b.group === activeGroup)
  }, [activeGroup])

  return (
    <div className="mt-7 rounded-[1.75rem] bg-[#071E2B] text-[#F7F4EE] p-5 sm:p-6 border border-white/12 shadow-[0_22px_50px_-24px_rgba(7,30,43,0.45)] overflow-hidden">
      {/* Header + Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#E59856]">
            <Layers className="w-3.5 h-3.5" />
            <span>
              <ScrambleText text={`${t.craft.stackEyebrow} (${BRAND_LOGOS.length})`} />
            </span>
          </div>
          <h3 className="font-display text-lg sm:text-2xl font-extrabold mt-1">
            <ScrambleText text={t.craft.stackTitle} />
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter kategori tech stack">
          {STACK_TAB_IDS.map((tabId) => {
            const active = activeGroup === tabId
            const count =
              tabId === 'all'
                ? BRAND_LOGOS.length
                : BRAND_LOGOS.filter((b) => b.group === tabId).length
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(tabId)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition min-h-[36px] inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#CC5731] text-white'
                    : 'bg-white/8 text-[#A3BBC6] hover:bg-white/16 hover:text-white border border-white/10'
                }`}
              >
                <ScrambleText text={t.craft.stackTabs[tabId]} />
                <span className="font-mono text-[10px] opacity-80 tabular-nums">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dual Opposite-Direction Kinetic Logo Marquees */}
      <div className="space-y-2.5 mb-5 -mx-5 sm:-mx-6 py-3 bg-[#0C2634]/90 border-y border-white/10 overflow-hidden">
        <div className="marquee-track items-center gap-3 px-4">
          {rowEngineering.map((item, idx) => (
            <div
              key={`eng-${item.name}-${idx}`}
              className="flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10"
            >
              <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center p-1 shrink-0">
                <img src={item.file} alt={`Logo ${item.name}`} className="w-full h-full object-contain" />
              </span>
              <span className="text-xs font-bold text-[#F7F4EE] whitespace-nowrap">{item.name}</span>
            </div>
          ))}
        </div>

        <div className="marquee-track-reverse items-center gap-3 px-4">
          {rowCreativeDesktop.map((item, idx) => (
            <div
              key={`cre-${item.name}-${idx}`}
              className="flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10"
            >
              <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center p-1 shrink-0">
                <img src={item.file} alt={`Logo ${item.name}`} className="w-full h-full object-contain" />
              </span>
              <span className="text-xs font-bold text-[#F7F4EE] whitespace-nowrap">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Dense Tech Stack Badge Wall */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5"
      >
        {visibleItems.map((tool, idx) => (
          <motion.div
            key={tool.name}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: Math.min(idx * 0.015, 0.25) }}
            className="group rounded-xl bg-[#0E2F40] hover:bg-[#143D52] border border-white/10 hover:border-[#E59856]/60 px-3 py-2.5 flex items-center gap-2.5 transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
              <img
                src={tool.file}
                alt={`Logo ${tool.name}`}
                className="w-full h-full object-contain"
              />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-xs font-bold text-[#F7F4EE] group-hover:text-[#E59856] transition-colors truncate">
                {tool.name}
              </div>
              <div className="font-mono text-[9px] text-[#A3BBC6] truncate mt-0.5">{tool.role}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
