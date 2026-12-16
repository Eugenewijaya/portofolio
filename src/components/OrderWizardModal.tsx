import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Film,
  Globe,
  ShieldCheck,
  X,
} from 'lucide-react'
import { RATECARDS } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import { buildOrderTicketWhatsAppUrl } from '../lib/contact'
import ScrambleText from './ScrambleText'

export interface BookingPreset {
  category?: 'video' | 'web'
  packageId?: string
}

interface OrderWizardModalProps {
  isOpen: boolean
  preset?: BookingPreset
  onClose: () => void
}

const STEP_NUMS = ['01', '02', '03', '04'] as const

/**
 * Multi-step interactive booking wizard inspired directly by reference video 1 (nadi., 00:40-01:00):
 * Dark Ocean step tracker sidebar on the left + clean interactive form stage on the right,
 * producing an instant formatted WhatsApp booking ticket with 4x Minor Revision guarantee.
 */
export default function OrderWizardModal({ isOpen, preset, onClose }: OrderWizardModalProps) {
  const { t } = useLanguage()
  const [step, setStep] = useState(0)
  const [categoryId, setCategoryId] = useState<'video' | 'web'>('video')
  const [packageId, setPackageId] = useState('video-12')
  const [videoFormatIdx, setVideoFormatIdx] = useState(0)
  const [clientName, setClientName] = useState('')
  const [timelineIdx, setTimelineIdx] = useState(0)
  const [brief, setBrief] = useState('')

  useEffect(() => {
    if (!isOpen) return
    const nextCat = preset?.category ?? 'video'
    setCategoryId(nextCat)
    const catObj = RATECARDS.find((c) => c.id === nextCat) ?? RATECARDS[0]
    const matchedPkg = catObj.packages.find((p) => p.id === preset?.packageId) ?? catObj.packages[0]
    setPackageId(matchedPkg.id)
    setStep(preset?.packageId ? 2 : preset?.category ? 1 : 0)
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, preset])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const currentCat = RATECARDS.find((c) => c.id === categoryId) ?? RATECARDS[0]
  const currentPkg =
    currentCat.packages.find((p) => p.id === packageId) ?? currentCat.packages[0]

  const catLoc = t.ratecard.categories[currentCat.id]
  const pkgLoc = catLoc?.packages[currentPkg.id]
  const catTitle = catLoc?.title ?? currentCat.title
  const catRequirement = catLoc?.requirement ?? currentCat.requirement
  const pkgName = pkgLoc?.name ?? currentPkg.name
  const pkgNote = pkgLoc?.priceNote ?? currentPkg.priceNote
  const videoFormat = t.wizard.videoFormats[videoFormatIdx] ?? t.wizard.videoFormats[0]
  const timeline = t.wizard.timelines[timelineIdx] ?? t.wizard.timelines[0]

  const selectCategory = (id: 'video' | 'web') => {
    setCategoryId(id)
    const cat = RATECARDS.find((c) => c.id === id) ?? RATECARDS[0]
    setPackageId(cat.packages[0].id)
  }

  const whatsappUrl = buildOrderTicketWhatsAppUrl({
    categoryLabel: catTitle,
    packageName: pkgName,
    price: currentPkg.price,
    formatOption: categoryId === 'video' ? videoFormat : pkgNote,
    clientName,
    timeline,
    brief,
  })

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-wizard-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
    >
      <button
        type="button"
        aria-label="Tutup modal booking layanan"
        onClick={onClose}
        className="fixed inset-0 bg-[#041018]/84 backdrop-blur-md cursor-default"
      />

      <div className="relative z-10 w-full max-w-4xl rounded-[1.75rem] bg-[#F6F2EB] text-[#131A20] overflow-hidden shadow-2xl border border-white/18 grid grid-cols-1 md:grid-cols-12 max-h-[92dvh]">
        {/* LEFT SIDEBAR: Dark Ocean Step Progress (nadi. modal signature) */}
        <aside className="md:col-span-4 bg-[#071E2B] text-[#F7F4EE] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E59856]">
                <ScrambleText text={t.wizard.badge} />
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela booking"
                className="md:hidden w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 id="booking-wizard-title" className="font-display text-lg sm:text-xl font-extrabold leading-tight">
              <ScrambleText text={t.wizard.title} />
            </h2>
            <p className="text-xs text-[#A3BBC6] mt-1.5 leading-relaxed">
              <ScrambleText text={t.wizard.subtitle} />
            </p>

            {/* Step Progress List */}
            <ol className="mt-5 grid grid-cols-4 md:grid-cols-1 gap-2">
              {STEP_NUMS.map((num, idx) => {
                const isCurrent = idx === step
                const isDone = idx < step
                const stepLabel = t.wizard.steps[idx] ?? ''
                return (
                  <li key={num}>
                    <button
                      type="button"
                      onClick={() => setStep(idx)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition ${
                        isCurrent
                          ? 'bg-[#CC5731] text-white'
                          : isDone
                            ? 'bg-white/10 text-[#F7F4EE]'
                            : 'bg-white/[0.04] text-[#A3BBC6] hover:bg-white/8'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center font-mono text-[10px] font-bold ${
                          isCurrent
                            ? 'bg-white text-[#CC5731]'
                            : isDone
                              ? 'bg-[#E59856] text-[#071E2B]'
                              : 'bg-white/10 text-[#A3BBC6]'
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : num}
                      </span>
                      <span className="hidden md:inline text-xs font-semibold truncate">
                        <ScrambleText text={stepLabel} />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Live Selected Summary Pill */}
          <div className="hidden md:block rounded-2xl bg-white/[0.06] border border-white/12 p-4 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#A3BBC6]">
              <ScrambleText text={t.wizard.estimateLabel} />
            </div>
            <div className="font-display text-xl font-extrabold text-[#F7F4EE] tabular-nums">
              {currentPkg.price}
            </div>
            <div className="text-xs text-[#E59856] font-semibold leading-snug">
              <ScrambleText text={pkgName} />
            </div>
            <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#A3BBC6]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E59856] shrink-0" />
              <ScrambleText text={t.wizard.guaranteeLabel} />
            </div>
          </div>
        </aside>

        {/* RIGHT STAGE: Interactive Step Content */}
        <div className="md:col-span-8 flex flex-col justify-between overflow-y-auto max-h-[75dvh] md:max-h-[92dvh]">
          <div className="p-5 sm:p-7 flex-1">
            <div className="hidden md:flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#131A20]/10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#CC5731]">
                <ScrambleText
                  text={`${t.wizard.stepPrefix} ${STEP_NUMS[step]} / 04 · ${t.wizard.steps[step] ?? ''}`}
                />
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela booking"
                className="w-9 h-9 rounded-full bg-[#131A20]/8 hover:bg-[#CC5731] hover:text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold">
                      <ScrambleText text={t.wizard.step0Title} />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606A] mt-1">
                      <ScrambleText text={t.wizard.step0Subtitle} />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {RATECARDS.map((cat) => {
                      const active = categoryId === cat.id
                      const loc = t.ratecard.categories[cat.id]
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => selectCategory(cat.id)}
                          className={`text-left rounded-2xl p-4 sm:p-5 border-2 transition flex flex-col justify-between gap-4 ${
                            active
                              ? 'bg-white border-[#CC5731] shadow-[0_14px_28px_-14px_rgba(19,26,32,0.18)]'
                              : 'bg-white/70 border-[#131A20]/10 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                active ? 'bg-[#CC5731] text-white' : 'bg-[#071E2B]/8 text-[#071E2B]'
                              }`}
                            >
                              {cat.id === 'video' ? (
                                <Film className="w-5 h-5" />
                              ) : (
                                <Globe className="w-5 h-5" />
                              )}
                            </span>
                            <img
                              src={cat.illustration}
                              alt=""
                              className="w-16 h-14 object-contain"
                            />
                          </div>
                          <div>
                            <div className="font-display text-base font-extrabold">
                              <ScrambleText text={loc?.title ?? cat.title} />
                            </div>
                            <p className="text-xs text-[#52606A] mt-1 leading-snug">
                              <ScrambleText text={loc?.tagline ?? cat.tagline} />
                            </p>
                            <div className="mt-3 font-mono text-[11px] font-bold text-[#CC5731]">
                              <ScrambleText text={t.wizard.startsFrom} />{' '}
                              {cat.packages[cat.packages.length - 1].price}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold">
                      <ScrambleText text={`${t.wizard.step1TitlePrefix} ${catTitle}`} />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606A] mt-1">
                      <ScrambleText text={catRequirement} />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentCat.packages.map((pkg) => {
                      const active = packageId === pkg.id
                      const pLoc = catLoc?.packages[pkg.id]
                      const pName = pLoc?.name ?? pkg.name
                      const pBadge = pLoc?.badge ?? pkg.badge
                      const pNote = pLoc?.priceNote ?? pkg.priceNote
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setPackageId(pkg.id)}
                          className={`text-left rounded-2xl p-4 border-2 transition ${
                            active
                              ? 'bg-[#071E2B] text-[#F7F4EE] border-[#CC5731]'
                              : 'bg-white text-[#131A20] border-[#131A20]/10 hover:border-[#131A20]/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold">
                              <ScrambleText text={pName} />
                            </span>
                            {pBadge && (
                              <span className="px-2 py-0.5 rounded-full bg-[#CC5731] text-white font-mono text-[9px] font-bold">
                                <ScrambleText text={pBadge} />
                              </span>
                            )}
                          </div>
                          <div className="font-display text-2xl font-extrabold mt-2 tabular-nums">
                            {pkg.price}
                          </div>
                          <div
                            className={`font-mono text-[11px] mt-1 ${
                              active ? 'text-[#E59856]' : 'text-[#52606A]'
                            }`}
                          >
                            <ScrambleText text={pNote} />
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {categoryId === 'video' && (
                    <div className="pt-2">
                      <p className="text-xs font-bold text-[#131A20] mb-2">
                        <ScrambleText text={t.wizard.videoFormatPrompt} />
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {t.wizard.videoFormats.map((fmt, idx) => {
                          const active = videoFormatIdx === idx
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setVideoFormatIdx(idx)}
                              className={`px-3.5 py-3 rounded-xl text-xs font-bold text-left border transition flex items-center gap-2 ${
                                active
                                  ? 'bg-[#CC5731] text-white border-[#CC5731]'
                                  : 'bg-white text-[#131A20] border-[#131A20]/12 hover:border-[#CC5731]'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <ScrambleText text={fmt} />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold">
                      <ScrambleText text={t.wizard.step2Title} />
                    </h3>
                    <p className="text-xs text-[#52606A] mt-1">
                      <ScrambleText text={t.wizard.step2Subtitle} />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="wizard-client"
                        className="block text-xs font-bold text-[#131A20] mb-1.5"
                      >
                        <ScrambleText text={t.wizard.labelClient} />
                      </label>
                      <input
                        id="wizard-client"
                        type="text"
                        maxLength={80}
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder={t.wizard.placeholderClient}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] focus:border-[#CC5731] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wizard-timeline"
                        className="block text-xs font-bold text-[#131A20] mb-1.5"
                      >
                        <ScrambleText text={t.wizard.labelTimeline} />
                      </label>
                      <select
                        id="wizard-timeline"
                        value={timelineIdx}
                        onChange={(e) => setTimelineIdx(Number(e.target.value))}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] focus:border-[#CC5731] focus:outline-none"
                      >
                        {t.wizard.timelines.map((opt, idx) => (
                          <option key={idx} value={idx}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wizard-brief"
                      className="block text-xs font-bold text-[#131A20] mb-1.5"
                    >
                      <ScrambleText text={t.wizard.labelBrief} />
                    </label>
                    <textarea
                      id="wizard-brief"
                      rows={4}
                      maxLength={500}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={
                        categoryId === 'video'
                          ? t.wizard.placeholderBriefVideo
                          : t.wizard.placeholderBriefWeb
                      }
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#131A20]/14 text-sm text-[#131A20] focus:border-[#CC5731] focus:outline-none resize-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold">
                      <ScrambleText text={t.wizard.step3Title} />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606A] mt-1">
                      <ScrambleText text={t.wizard.step3Subtitle} />
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white border-2 border-dashed border-[#CC5731]/55 p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#131A20]/10">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#CC5731]">
                        <ScrambleText text={t.wizard.ticketHeader} />
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#071E2B] tabular-nums">
                        {currentPkg.price}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[#52606A] block">
                          <ScrambleText text={t.wizard.fieldService} />
                        </span>
                        <strong className="text-[#131A20]">
                          <ScrambleText text={catTitle} />
                        </strong>
                      </div>
                      <div>
                        <span className="text-[#52606A] block">
                          <ScrambleText text={t.wizard.fieldPackage} />
                        </span>
                        <strong className="text-[#131A20]">
                          <ScrambleText text={pkgName} />
                        </strong>
                      </div>
                      <div>
                        <span className="text-[#52606A] block">
                          <ScrambleText
                            text={
                              categoryId === 'video'
                                ? t.wizard.fieldFormatVideo
                                : t.wizard.fieldFormatWeb
                            }
                          />
                        </span>
                        <strong className="text-[#131A20]">
                          <ScrambleText text={categoryId === 'video' ? videoFormat : pkgNote} />
                        </strong>
                      </div>
                      <div>
                        <span className="text-[#52606A] block">
                          <ScrambleText text={t.wizard.fieldClient} />
                        </span>
                        <strong className="text-[#131A20]">
                          {clientName.trim() || t.wizard.defaultClient} · {timeline}
                        </strong>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#131A20]/10 text-xs">
                      <span className="text-[#52606A] block mb-0.5">
                        <ScrambleText text={t.wizard.fieldBrief} />
                      </span>
                      <p className="text-[#131A20] leading-relaxed">
                        {brief.trim() || t.wizard.defaultBrief}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#131A20]/10 flex items-center justify-between gap-3">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#131A20]/18 hover:bg-[#131A20] hover:text-white text-xs font-bold transition min-h-[42px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <ScrambleText text={t.wizard.backBtn} />
              </button>
            ) : (
              <span className="font-mono text-[11px] text-[#52606A]">
                <ScrambleText text={t.wizard.footerGuarantee} />
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(3, s + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071E2B] hover:bg-[#CC5731] text-white text-xs font-bold transition min-h-[44px]"
              >
                <ScrambleText text={t.wizard.nextBtn} />
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CC5731] hover:bg-[#B04422] text-white text-xs sm:text-sm font-bold transition min-h-[44px]"
              >
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0">
                  <img src="/logos/whatsapp.svg" alt="" className="w-full h-full" />
                </span>
                <ScrambleText text={t.wizard.sendWaBtn} />
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

