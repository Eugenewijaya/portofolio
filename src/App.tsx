import { useEffect, useState } from 'react'
import { CHAPTERS } from './data/portfolio'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import DualCraftSection from './components/DualCraftSection'
import ProjectsSection from './components/ProjectsSection'
import RatecardSection from './components/RatecardSection'
import CareerSection from './components/CareerSection'
import ContactSection from './components/ContactSection'
import ChapterDock from './components/ChapterDock'
import StoryModeModal from './components/StoryModeModal'

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero')
  const [storyOpen, setStoryOpen] = useState(false)
  const [storyStartIdx, setStoryStartIdx] = useState(0)

  const openStory = (startIdx = 0) => {
    setStoryStartIdx(startIdx)
    setStoryOpen(true)
  }

  useEffect(() => {
    let rafId: number | null = null
    const computeActive = () => {
      rafId = null
      const marker = window.innerHeight * 0.38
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
      {/* Subtle Canva-Inspired Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      <Navbar activeSection={activeSection} onOpenStory={openStory} />

      <main>
        <HeroSection onOpenStory={openStory} />
        <DualCraftSection />
        <ProjectsSection />
        <RatecardSection />
        <CareerSection />
        <ContactSection onOpenStory={openStory} />
      </main>

      <ChapterDock activeSection={activeSection} />

      <StoryModeModal
        isOpen={storyOpen}
        initialSlide={storyStartIdx}
        onClose={() => setStoryOpen(false)}
      />
    </div>
  )
}
