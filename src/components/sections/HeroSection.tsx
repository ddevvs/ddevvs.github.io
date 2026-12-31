import { motion } from 'framer-motion'
import { ArrowDownRight, ChevronDown } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { PERSONAL_INFO } from '../../data/portfolio'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { HeroOrbFallback } from '../three/SceneFallbacks'
import { MagneticButton } from '../ui/MagneticButton'
import { WebGLBoundary } from '../ui/WebGLBoundary'

const HeroScene = lazy(() => import('../three/HeroScene'))

interface HeroSectionProps {
  ready: boolean
  onNavigate: (id: string) => void
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const webglSupported = useWebGLSupport()
  const isMobile = useIsMobile(900)
  const reducedMotion = useReducedMotion()
  const [contextLost, setContextLost] = useState(false)

  const show3D = webglSupported && !contextLost

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-24 pb-16 sm:pt-28"
    >
      {/* Full-bleed interactive 3D canvas layer */}
      <div className="absolute inset-0 z-0">
        {show3D ? (
          <WebGLBoundary fallback={<HeroOrbFallback />}>
            <Suspense fallback={<HeroOrbFallback />}>
              <HeroScene
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                onContextLost={() => setContextLost(true)}
              />
            </Suspense>
          </WebGLBoundary>
        ) : (
          <HeroOrbFallback />
        )}
      </div>

      {/* Subtle directional vignette keeping left typography razor legible over stars & glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050505]/92 via-[#050505]/52 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#050505] to-transparent"
        aria-hidden="true"
      />

      {/* Foreground editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-center px-6 sm:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-tech mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.34em] text-[#22ff88]"
          >
            <span className="h-[1px] w-8 bg-[#22ff88]" />
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.35rem,6.4vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#f5f7fa]"
          >
            DIVI DEVI
            <br />
            SRI NAGA PRASAD
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.68, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#cbd5e1] sm:text-xs"
          >
            <span>CREATIVE DEVELOPER.</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#38bdf8] sm:inline-block" />
            <span>TECH ENTHUSIAST.</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#22ff88] sm:inline-block" />
            <span>PROBLEM SOLVER.</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.68, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#a1a8b5] sm:text-lg"
          >
            {PERSONAL_INFO.heroTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.68, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              id="hero-explore-btn"
              onClick={() => onNavigate('projects')}
              className="font-mono-tech group inline-flex items-center gap-2.5 rounded-full bg-[#22ff88] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#050505] shadow-[0_0_32px_rgba(34,255,136,0.28)] transition-all duration-300 hover:bg-[#52ffa3] hover:shadow-[0_0_42px_rgba(34,255,136,0.48)]"
            >
              EXPLORE MY WORK
              <ArrowDownRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              id="hero-connect-btn"
              onClick={() => onNavigate('contact')}
              className="font-mono-tech inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/[0.04] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f5f7fa] backdrop-blur-md transition-all duration-300 hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/10 hover:text-[#38bdf8]"
            >
              LET&apos;S CONNECT
            </MagneticButton>
          </motion.div>

          {/* Compact identity footnote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="font-mono-tech mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-[#6c7382]"
          >
            <span>{PERSONAL_INFO.identity}</span>
            <span className="hidden text-white/15 sm:inline">|</span>
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#6c7382] transition-colors hover:text-[#22ff88]"
      >
        <span className="font-mono-tech text-[9px] uppercase tracking-[0.3em]">SCROLL</span>
        <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-[#22ff88]/50">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#22ff88]" />
        </span>
        <ChevronDown size={13} className="-mt-1 opacity-60" />
      </motion.button>
    </section>
  )
}
