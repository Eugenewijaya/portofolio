import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'

const CATEGORIES = ['Semua', 'Web & SaaS', 'Creative & Motion', 'Company Profile', 'AI & Tools'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

export default function ProjectsSection() {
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

  return (
    <section id="works" className="surface-ocean scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[#F7F4EE]">
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter Tabs (JAWA dark editorial vibe) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E59856]">
              03 · SELECTED GITHUB WORKS
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.1rem)] font-extrabold tracking-[-0.03em] leading-[1.04] mt-2">
              Karya Nyata,
              <br />
              Bukan Sekadar Mockup.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori proyek">
            {CATEGORIES.map((cat) => {
              const isActive = activeCat === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[42px] ${
                    isActive
                      ? 'bg-[#CC5731] text-white'
                      : 'bg-white/8 text-[#A3BBC6] hover:bg-white/14 hover:text-white border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* JAWA-Inspired Asymmetric 3-Tile Featured Bento (Large Left + 2 Stacked Right) */}
        {featuredTrio.length === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
            {/* Large Primary Feature Tile */}
            <motion.button
              type="button"
              onClick={() => setSelectedProject(featuredTrio[0])}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="lg:col-span-7 group text-left rounded-[1.75rem] bg-[#0E2F40] border border-white/14 overflow-hidden flex flex-col justify-between hover:border-[#CC5731] transition"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#061822]">
                <img
                  src={featuredTrio[0].image}
                  alt={`Screenshot live ${featuredTrio[0].title}`}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E59856] font-bold">
                    {featuredTrio[0].indexLabel} · {featuredTrio[0].category}
                  </span>
                  <span className="font-mono text-xs text-[#A3BBC6]">{featuredTrio[0].year}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7F4EE] group-hover:text-[#E59856] transition-colors">
                      {featuredTrio[0].title}
                    </h3>
                    <p className="text-sm text-[#A3BBC6] mt-1">{featuredTrio[0].subtitle}</p>
                  </div>
                  <span className="shrink-0 w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#CC5731] flex items-center justify-center transition">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </span>
                </div>
              </div>
            </motion.button>

            {/* Two Stacked Secondary Feature Tiles */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-5">
              {featuredTrio.slice(1).map((proj, idx) => (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.08 * (idx + 1) }}
                  className="group text-left rounded-[1.75rem] bg-[#0E2F40] border border-white/14 overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-[#CC5731] transition"
                >
                  <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#061822]">
                    <img
                      src={proj.image}
                      alt={`Screenshot live ${proj.title}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                        {proj.indexLabel} · {proj.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F7F4EE] mt-1 group-hover:text-[#E59856] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-[#A3BBC6] mt-1 leading-relaxed">{proj.subtitle}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#F7F4EE]/85">
                      <span>Lihat Detail</span>
                      <ArrowUpRight className="w-4 h-4 text-[#CC5731]" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Curated Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleArchive.map((proj, idx) => (
            <motion.button
              key={proj.id}
              type="button"
              onClick={() => setSelectedProject(proj)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20, delay: (idx % 3) * 0.06 }}
              className="group text-left rounded-3xl bg-[#0E2F40]/88 border border-white/12 overflow-hidden flex flex-col justify-between hover:border-[#CC5731] transition"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#061822]">
                  <img
                    src={proj.image}
                    alt={`Screenshot live ${proj.title}`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#E59856] font-bold">
                      {proj.indexLabel} · {proj.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#A3BBC6]">{proj.year}</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#F7F4EE] group-hover:text-[#E59856] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[#A3BBC6] mt-1 leading-relaxed">{proj.subtitle}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.slice(0, 2).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-white/8 font-mono text-[10px] text-[#F7F4EE]/85"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#E59856] inline-flex items-center gap-1 shrink-0">
                  Detail <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Expand / Collapse All 14 Projects */}
        {activeCat === 'Semua' && archiveItems.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-3 rounded-full border border-white/24 hover:border-[#CC5731] hover:bg-[#CC5731] text-sm font-bold text-[#F7F4EE] transition min-h-[46px]"
            >
              {showAll
                ? 'Tampilkan Lebih Ringkas'
                : `Lihat Semua ${PROJECTS.length} Proyek Live`}
            </button>
          </div>
        )}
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

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#CC5731]/14 text-[#CC5731] font-mono text-[11px] font-bold uppercase">
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <span className="font-mono text-xs text-[#52606A]">{selectedProject.indexLabel}</span>
              </div>

              <div>
                <h3 id="project-modal-title" className="font-display text-2xl font-extrabold">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#52606A] mt-1.5 leading-relaxed">
                  {selectedProject.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-1">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#131A20]">
                    <Check className="w-4 h-4 text-[#CC5731] mt-1 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white border border-[#131A20]/10 font-mono text-xs font-semibold text-[#131A20]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 bg-white border-t border-[#131A20]/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#131A20]/20 hover:bg-[#131A20] hover:text-white text-xs font-bold transition min-h-[44px]"
              >
                <img src="/logos/github.svg" alt="" className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CC5731] hover:bg-[#B04422] text-white text-xs font-bold transition min-h-[44px]"
                >
                  <span>Buka Web Live</span>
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
