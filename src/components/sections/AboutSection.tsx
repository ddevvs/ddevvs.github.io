import { motion } from 'framer-motion'
import { Compass, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PERSONAL_INFO } from '../../data/portfolio'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { AboutOrbFallback } from '../three/SceneFallbacks'
import { SectionLabel } from '../ui/SectionLabel'
import { WebGLBoundary } from '../ui/WebGLBoundary'

gsap.registerPlugin(ScrollTrigger)

const AboutScene = lazy(() => import('../three/AboutScene'))

const ABOUT_METADATA = [
  {
    icon: MapPin,
    label: 'Location',
    value: PERSONAL_INFO.location,
    accent: 'text-[#22ff88]',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: `${PERSONAL_INFO.institutionShort} · Class of ${PERSONAL_INFO.graduation}`,
    accent: 'text-[#38bdf8]',
  },
  {
    icon: Compass,
    label: 'Field',
    value: PERSONAL_INFO.field,
    accent: 'text-[#a78bfa]',
  },
  {
    icon: Sparkles,
    label: 'Interests',
    value: PERSONAL_INFO.interests,
    accent: 'text-[#22ff88]',
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const webglSupported = useWebGLSupport()
  const isMobile = useIsMobile(900)
  const reducedMotion = useReducedMotion()
  const [contextLost, setContextLost] = useState(false)
  const [shouldLoadScene, setShouldLoadScene] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadScene(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  const show3D = webglSupported && !contextLost && shouldLoadScene

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="ambient-violet pointer-events-none absolute -left-28 top-1/3 h-[420px] w-[420px] rounded-full opacity-55 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="lg:col-span-7">
            <div className="about-reveal">
              <SectionLabel index="01" label="About" accent="neon" />
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#f5f7fa]">
                BEYOND THE CODE.
              </h2>
            </div>

            <div className="about-reveal mt-8 space-y-5 text-base leading-[1.8] text-[#a1a8b5] sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="about-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_METADATA.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.label}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.22 }}
                    className="glass-panel group rounded-2xl p-5 transition-colors duration-300 hover:border-white/18"
                  >
                    <div className="mb-3 flex items-center gap-2.5">
                      <Icon size={16} className={item.accent} />
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#6c7382]">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-[#f5f7fa]">
                      {item.value}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* 3D Floating Sculpture Column */}
          <div className="about-reveal relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[480px]">
            <div className="ambient-emerald pointer-events-none absolute inset-6 rounded-full opacity-45 blur-3xl" />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/8 bg-[#080a0f]/60 backdrop-blur-sm">
              {show3D ? (
                <WebGLBoundary fallback={<AboutOrbFallback />}>
                  <Suspense fallback={<AboutOrbFallback />}>
                    <AboutScene
                      isMobile={isMobile}
                      reducedMotion={reducedMotion}
                      onContextLost={() => setContextLost(true)}
                    />
                  </Suspense>
                </WebGLBoundary>
              ) : (
                <AboutOrbFallback />
              )}

              {/* Subtle technical HUD corner caption */}
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6c7382]">
                  B.TECH · CSD · {PERSONAL_INFO.graduation}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#22ff88]/80">
                  INTERACTIVE 3D
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
