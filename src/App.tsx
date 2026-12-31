import { useCallback, useEffect, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HeroSection } from './components/sections/HeroSection'
import { JourneySection } from './components/sections/JourneySection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { CustomCursor } from './components/ui/CustomCursor'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { NAV_ITEMS } from './data/portfolio'
import { useReducedMotion } from './hooks/useReducedMotion'

export function App() {
  const reducedMotion = useReducedMotion()
  const [loaded, setLoaded] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  const handleNavigate = useCallback(
    (id: string) => {
      const target = document.getElementById(id)
      if (!target) return
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      setActiveSection(id)
    },
    [reducedMotion]
  )

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f7fa]">
      {/* Subtle tactile grain layer */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom desktop magnetic cursor */}
      <CustomCursor />

      {/* Cinematic preloader */}
      {!loaded && (
        <LoadingScreen onComplete={handleLoadComplete} reducedMotion={reducedMotion} />
      )}

      {/* Floating glass navigation */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection ready={loaded} onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
