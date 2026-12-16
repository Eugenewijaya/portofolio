import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink, Film, X } from 'lucide-react'
import { COLLAGE_ASSETS, CREATIVE_PROOF, PROJECTS, type ProjectItem } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import PaperCollageLayer, { type CollageStickerSpec } from './PaperCollageLayer'
import ScrambleText from './ScrambleText'

const CATEGORIES = ['Semua', 'Web & SaaS', 'Creative & Motion', 'Company Profile', 'AI & Tools'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

const WORKS_STICKERS: CollageStickerSpec[] = [
  {
    src: COLLAGE_ASSETS.bokehArc,
    className: '-top-12 right-[-4%] w-72 sm:w-96 h-auto',
    parallaxY: [-20, 26],
    rotateRange: [-3, 3],
    opacity: 0.42,
  },
  {
    src: COLLAGE_ASSETS.eyes,
    className: 'top-20 -left-8 sm:left-2 w-36 sm:w-48 h-auto',
    parallaxY: [-28, 28],
    rotateRange: [-4, 4],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.roseAlt,
    className: 'bottom-28 -right-8 sm:right-2 w-28 sm:w-36 h-auto',
    parallaxY: [26, -26],
    rotateRange: [6, -6],
    opacity: 0.9,
  },
  {
    src: COLLAGE_ASSETS.butterfly,
    className: 'top-[46%] -right-6 sm:right-3 w-20 sm:w-28 h-auto',
    parallaxY: [-24, 24],
    rotateRange: [-6, 8],
    opacity: 0.85,
  },
]

export default function ProjectsSection() {
  const { t } = useLanguage()
  const [activeCat, setActiveCat] = useState<CategoryFilter>('Semua')
  const [showAll, setShowAll] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject])

  const filtered = useMemo(() => {
    if (activeCat === 'Semua') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeCat)
  }, [activeCat])

  const featuredTrio = activeCat === 'Semua' ? filtered.slice(0, 3) : []
  const archiveItems = activeCat === 'Semua' ? filtered.slice(3) : filtered
  const visibleArchive = showAll || activeCat !== 'Semua' ? archiveItems : archiveItems.slice(0, 6)

  const selectedLoc = selectedProject ? t.works.projects[selectedProject.id] : undefined

  return (
    <section
      id="works"
      className="surface-ocean relative scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-[#F7F4EE] overflow-hidden"
    >
      {/* Video 2 (JAWA) Z-Depth Parallax Paper Cutouts */}
      <PaperCollageLayer stickers={WORKS_STICKERS} />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E59856]">
              <ScrambleText text={t.works.eyebrow} />
            </p>
            <h2 className="font-display text-[clamp(1.7rem,3.5vw,2.9rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-1.5">
              <ScrambleText text={t.works.title} />
            </h2>
            <p className="text-xs sm:text-sm text-[#A3BBC6] mt-1.5 max-w-xl">
              <ScrambleText text={t.works.subtitle} />
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2" role="tablist" aria-label="Filter kategori proyek">
            {CATEGORIES.map((cat) => {
              const isActive = activeCat === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition min-h-[40px] ${
                    isActive
                      ? 'bg-[#CC5731] text-white'
                      : 'bg-white/8 text-[#A3BBC6] hover:bg-white/14 hover:text-white border border-white/10'
                  }`}
                >
                  <ScrambleText text={t.works.categories[cat]} />
                </button>
              )
            })}
          </div>
        </div>

        {/* JAWA-Inspired Dense Asymmetric 3-Tile Featured Bento */}
        {featuredTrio.length === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
            {/* Large Primary Feature Tile */}
            {(() => {
              const primary = featuredTrio[0]
              const primaryLoc = t.works.projects[primary.id]
              return (
                <motion.button
                  type="button"
                  onClick={() => setSelectedProject(primary)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', stiffness: 105, damping: 20 }}
                  className="lg:col-span-7 group text-left rounded-[1.5rem] bg-[#0E2F40] border border-white/14 overflow-hidden flex flex-col justify-between hover:border-[#CC5731] transition"
                >
                  <div className="aspect-[16/9.5] w-full overflow-hidden bg-[#061822]">
                    <img
                      src={primary.image}
                      alt={`Screenshot live ${primary.title}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                        {primary.indexLabel} ·{' '}
                        <ScrambleText text={primaryLoc?.categoryLabel ?? primary.category} />
                      </span>
                      <span className="font-mono text-xs text-[#A3BBC6]">{primary.year}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7F4EE] group-hover:text-[#E59856] transition-colors">
                          {primary.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A3BBC6] mt-0.5">
                          <ScrambleText text={primaryLoc?.subtitle ?? primary.subtitle} />
                        </p>
                      </div>
                      <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#CC5731] flex items-center justify-center transition">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              )
            })()}

            {/* Two Stacked Secondary Feature Tiles */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {featuredTrio.slice(1).map((proj, idx) => {
                const pLoc = t.works.projects[proj.id]
                return (
                  <motion.button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ type: 'spring', stiffness: 105, damping: 20, delay: 0.06 * (idx + 1) }}
                    className="group text-left rounded-[1.5rem] bg-[#0E2F40] border border-white/14 overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-[#CC5731] transition"
                  >
                    <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#061822]">
                      <img
                        src={proj.image}
                        alt={`Screenshot live ${proj.title}`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                          {proj.indexLabel} ·{' '}
                          <ScrambleText text={pLoc?.categoryLabel ?? proj.category} />
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#F7F4EE] mt-0.5 group-hover:text-[#E59856] transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-[#A3BBC6] mt-0.5 leading-snug">
                          <ScrambleText text={pLoc?.subtitle ?? proj.subtitle} />
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#F7F4EE]/85">
                        <ScrambleText text={t.works.viewDetail} />
                        <ArrowUpRight className="w-4 h-4 text-[#CC5731]" />
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        )}

        {/* Curated Archive Grid (Dense 3-Column) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleArchive.map((proj, idx) => {
            const pLoc = t.works.projects[proj.id]
            return (
              <motion.button
                key={proj.id}
                type="button"
                onClick={() => setSelectedProject(proj)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ type: 'spring', stiffness: 105, damping: 20, delay: (idx % 3) * 0.05 }}
                className="group text-left rounded-2xl bg-[#0E2F40]/90 border border-white/12 overflow-hidden flex flex-col justify-between hover:border-[#CC5731] transition"
              >
                <div>
                  <div className="aspect-[16/9.5] w-full overflow-hidden bg-[#061822]">
                    <img
                      src={proj.image}
                      alt={`Screenshot live ${proj.title}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                        {proj.indexLabel} ·{' '}
                        <ScrambleText text={pLoc?.categoryLabel ?? proj.category} />
                      </span>
                      <span className="font-mono text-[10px] text-[#A3BBC6]">{proj.year}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#F7F4EE] group-hover:text-[#E59856] transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-[#A3BBC6] mt-0.5 leading-snug">
                      <ScrambleText text={pLoc?.subtitle ?? proj.subtitle} />
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-white/8 font-mono text-[10px] text-[#F7F4EE]/85"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#E59856] inline-flex items-center gap-1 shrink-0">
                    <ScrambleText text={t.works.detailShort} /> <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Expand / Collapse All 14 Projects */}
        {activeCat === 'Semua' && archiveItems.length > 6 && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-5 py-2.5 rounded-full border border-white/24 hover:border-[#CC5731] hover:bg-[#CC5731] text-xs sm:text-sm font-bold text-[#F7F4EE] transition min-h-[42px]"
            >
              <ScrambleText
                text={
                  showAll
                    ? t.works.showLess
                    : `${t.works.showAllPrefix} ${PROJECTS.length} ${t.works.showAllSuffix}`
                }
              />
            </button>
          </div>
        )}

        {/* REAL SOCIAL MEDIA, REELS & PHOTOGRAPHY PROOF BENTO (Direct from Evid's Portfolio PDF!) */}
        <div className="mt-8 pt-7 border-t border-white/14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E59856]">
                <Film className="w-3.5 h-3.5" />
                <ScrambleText text={t.works.reelsEyebrow} />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#F7F4EE] mt-1">
                <ScrambleText text={t.works.reelsTitle} />
              </h3>
            </div>
            <img
              src={COLLAGE_ASSETS.slashes}
              alt=""
              aria-hidden="true"
              className="hidden sm:block h-4 w-auto opacity-85"
            />
          </div>

          {/* Dense Asymmetric Creative Collage Grid (Zero Dead Space) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left 5 cols: Star Champs 18-Post Feed Collage + IG Profile Proof */}
            <div className="lg:col-span-5 rounded-[1.5rem] bg-[#0E2F40] border border-white/14 p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                    <ScrambleText text={t.works.reelsGridBadge} />
                  </span>
                  <span className="font-mono text-[10px] text-[#A3BBC6]">@starchamps.id</span>
                </div>
                <div className="rounded-xl overflow-hidden border border-white/12 bg-[#061822]">
                  <img
                    src={CREATIVE_PROOF.starChampsGrid}
                    alt="Koleksi desain feed Instagram @starchamps.id karya Evid Wijaya"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/12 bg-[#061822]">
                <img
                  src={CREATIVE_PROOF.starChampsProfile}
                  alt="Profil Instagram @starchamps.id"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle 4 cols: 3 Real Vertical 9:16 Reels Thumbnails */}
            <div className="lg:col-span-4 rounded-[1.5rem] bg-[#0E2F40] border border-white/14 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                  <ScrambleText text={t.works.reelsVerticalBadge} />
                </span>
                <span className="font-mono text-[10px] text-[#A3BBC6]">
                  <ScrambleText text={t.works.reelsVerticalSub} />
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 flex-1">
                {CREATIVE_PROOF.reels.map((reel, idx) => {
                  const reelTitle = t.works.reelsItems[idx]?.title ?? reel.title
                  return (
                    <div
                      key={reel.image}
                      className="group relative rounded-xl overflow-hidden border border-white/15 bg-[#061822] aspect-[9/16]"
                    >
                      <img
                        src={reel.image}
                        alt={reelTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-[#071E2B]/95 via-[#071E2B]/50 to-transparent">
                        <p className="text-[9px] font-bold leading-tight text-white line-clamp-2">
                          <ScrambleText text={reelTitle} />
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <p className="text-[11px] text-[#A3BBC6] mt-3 leading-snug">
                <ScrambleText text={t.works.reelsFooterNote} />
              </p>
            </div>

            {/* Right 3 cols: 2x2 Event Documentation & Capstone Visuals */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {CREATIVE_PROOF.events.slice(0, 3).map((ev, idx) => {
                const evLoc = t.works.eventsItems[idx]
                const evTitle = evLoc?.title ?? ev.title
                const evRole = evLoc?.role ?? ev.role
                return (
                  <div
                    key={ev.image}
                    className="relative rounded-2xl overflow-hidden border border-white/14 bg-[#061822] aspect-[16/9]"
                  >
                    <img
                      src={ev.image}
                      alt={evTitle}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#071E2B]/95 via-[#071E2B]/55 to-transparent">
                      <div className="font-mono text-[9px] uppercase text-[#E59856] font-bold">
                        <ScrambleText text={evRole} />
                      </div>
                      <div className="text-[11px] font-bold text-white leading-tight line-clamp-1">
                        <ScrambleText text={evTitle} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Tutup modal detail proyek"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-[#041018]/82 backdrop-blur-md cursor-default"
          />
          <div className="relative z-10 w-full max-w-2xl rounded-[1.75rem] bg-[#F6F2EB] text-[#131A20] overflow-hidden shadow-2xl border border-white/20 max-h-[90dvh] flex flex-col">
            <div className="relative aspect-[16/9] bg-[#071E2B] shrink-0 overflow-hidden">
              <img
                src={selectedProject.image}
                alt={`Preview penuh ${selectedProject.title}`}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#071E2B]/85 hover:bg-[#CC5731] text-white flex items-center justify-center transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#CC5731]/14 text-[#CC5731] font-mono text-[11px] font-bold uppercase">
                  <ScrambleText text={selectedLoc?.categoryLabel ?? selectedProject.category} /> ·{' '}
                  {selectedProject.year}
                </span>
                <span className="font-mono text-xs text-[#52606A]">{selectedProject.indexLabel}</span>
              </div>

              <div>
                <h3 id="project-modal-title" className="font-display text-2xl font-extrabold">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#52606A] mt-1 leading-relaxed">
                  <ScrambleText text={selectedLoc?.summary ?? selectedProject.summary} />
                </p>
              </div>

              <ul className="space-y-1.5 pt-1">
                {(selectedLoc?.highlights ?? selectedProject.highlights).map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-[#131A20]">
                    <Check className="w-4 h-4 text-[#CC5731] mt-1 shrink-0" />
                    <ScrambleText text={h} />
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#131A20]/10 font-mono text-xs font-semibold text-[#131A20]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-[#131A20]/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#131A20]/20 hover:bg-[#131A20] hover:text-white text-xs font-bold transition min-h-[42px]"
              >
                <img src="/logos/github.svg" alt="" className="w-4 h-4" />
                <ScrambleText text={t.works.modalRepo} />
              </a>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CC5731] hover:bg-[#B04422] text-white text-xs font-bold transition min-h-[42px]"
                >
                  <ScrambleText text={t.works.modalLive} />
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

