import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { JOURNEY_TIMELINE } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionLabel } from '../ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

const DOT_STYLES = {
  neon: 'bg-[#22ff88] shadow-[0_0_16px_rgba(34,255,136,0.75)]',
  blue: 'bg-[#38bdf8] shadow-[0_0_16px_rgba(56,189,248,0.75)]',
  violet: 'bg-[#a78bfa] shadow-[0_0_16px_rgba(139,92,246,0.75)]',
}

const BORDER_STYLES = {
  neon: 'hover:border-[#22ff88]/45',
  blue: 'hover:border-[#38bdf8]/45',
  violet: 'hover:border-[#a78bfa]/45',
}

const PHASE_STYLES = {
  neon: 'text-[#22ff88]',
  blue: 'text-[#38bdf8]',
  violet: 'text-[#c4b5fd]',
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<string>(JOURNEY_TIMELINE[0].id)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-track',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        )
      }

      gsap.from('.journey-item', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-track',
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="ambient-violet pointer-events-none absolute -right-24 bottom-1/4 h-[460px] w-[460px] rounded-full opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <SectionLabel index="04" label="Timeline" accent="violet" />
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#f5f7fa]">
            MY JOURNEY.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a1a8b5]">
            A continuous evolution from academic foundations in Hyderabad to machine learning,
            application engineering, AI exploration, and interactive 3D web experiences.
          </p>
        </div>

        {/* Interactive vertical timeline */}
        <div className="journey-track relative mt-16 pl-9 md:pl-0">
          {/* Base rail */}
          <div
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-white/10 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Scroll-scrubbed animated glowing spine */}
          <div
            ref={lineRef}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22ff88] via-[#38bdf8] to-[#8b5cf6] md:left-1/2 md:-translate-x-1/2"
            style={reducedMotion ? { transform: 'scaleY(1)' } : undefined}
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_TIMELINE.map((milestone, index) => {
              const isLeft = index % 2 === 0
              const isActive = activeId === milestone.id
              return (
                <div
                  key={milestone.id}
                  onMouseEnter={() => setActiveId(milestone.id)}
                  onFocus={() => setActiveId(milestone.id)}
                  className="journey-item relative md:grid md:grid-cols-2 md:gap-12"
                >
                  {/* Node marker */}
                  <div
                    className={`absolute -left-[29px] top-6 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#050505] transition-transform duration-300 md:left-1/2 md:-translate-x-1/2 ${
                      DOT_STYLES[milestone.accent]
                    } ${isActive ? 'scale-125' : 'scale-100'}`}
                    aria-hidden="true"
                  />

                  <div
                    className={`${
                      isLeft
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveId(milestone.id)}
                      whileHover={reducedMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.22 }}
                      className={`glass-panel w-full rounded-2xl p-6 text-left transition-all duration-300 sm:p-7 ${
                        BORDER_STYLES[milestone.accent]
                      } ${isActive ? 'border-white/22 shadow-[0_20px_50px_rgba(0,0,0,0.55)]' : ''}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono-tech text-[10px] font-medium uppercase tracking-[0.22em] ${PHASE_STYLES[milestone.accent]}`}
                        >
                          {milestone.phase}
                        </span>
                        <span className="font-mono-tech text-xs text-[#6c7382]">
                          {milestone.step}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-[#f5f7fa] sm:text-2xl">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
                        {milestone.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.08em] text-[#cbd5e1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
