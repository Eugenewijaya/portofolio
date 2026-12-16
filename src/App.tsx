import { useEffect, useState } from 'react'
import { CHAPTERS } from './data/portfolio'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import DualCraftSection from './components/DualCraftSection'
import StudioTourSection from './components/StudioTourSection'
import ProjectsSection from './components/ProjectsSection'
import RatecardSection from './components/RatecardSection'
import CareerSection from './components/CareerSection'
import ContactSection from './components/ContactSection'
import ChapterDock from './components/ChapterDock'
import StoryModeModal from './components/StoryModeModal'
import OrderWizardModal, { type BookingPreset } from './components/OrderWizardModal'
import TornPaperDivider from './components/TornPaperDivider'
import ScrollProgressBar from './components/ScrollProgressBar'
import KineticMarqueeBanner from './components/KineticMarqueeBanner'

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero')
  const [storyOpen, setStoryOpen] = useState(false)
  const [storyStartIdx, setStoryStartIdx] = useState(0)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>(undefined)

  const openStory = (startIdx = 0) => {
    setStoryStartIdx(startIdx)
    setStoryOpen(true)
  }

  const openBooking = (category?: 'video' | 'web', packageId?: string) => {
    setBookingPreset({ category, packageId })
    setBookingOpen(true)
  }

  useEffect(() => {
    let rafId: number | null = null
    const computeActive = () => {
      rafId = null
      const marker = window.innerHeight * 0.36
      let current: string = CHAPTERS[0].id
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= marker) {
          current = ch.id
        }
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeActive)
      }
    }

    computeActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="min-h-[100dvh] relative">
      {/* Spring Scroll Progress Hairline */}
      <ScrollProgressBar />

      {/* Subtle Canva-Inspired Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        onOpenStory={openStory}
        onOpenBooking={(cat) => openBooking(cat)}
      />

      <main>
        <HeroSection onOpenStory={openStory} onOpenBooking={(cat) => openBooking(cat)} />
        <KineticMarqueeBanner />
        <DualCraftSection />
        <StudioTourSection onOpenBooking={(cat) => openBooking(cat)} />
        <TornPaperDivider topColor="#EFE9DF" bottomColor="#071E2B" flip />
        <ProjectsSection />
        <TornPaperDivider topColor="#071E2B" bottomColor="#F6F2EB" />
        <RatecardSection onOpenBooking={openBooking} />
        <CareerSection />
        <TornPaperDivider topColor="#EFE9DF" bottomColor="#071E2B" flip />
        <ContactSection onOpenStory={openStory} onOpenBooking={(cat) => openBooking(cat)} />
      </main>

      <ChapterDock activeSection={activeSection} />

      <StoryModeModal
        isOpen={storyOpen}
        initialSlide={storyStartIdx}
        onClose={() => setStoryOpen(false)}
      />

      <OrderWizardModal
        isOpen={bookingOpen}
        preset={bookingPreset}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  )
}
