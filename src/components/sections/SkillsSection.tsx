import { motion } from 'framer-motion'
import {
  Box,
  Brain,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Palette,
  Rocket,
  Server,
  Terminal,
  Zap,
} from 'lucide-react'
import { type ComponentType, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TECH_STACK, type TechCategory, type TechItem } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionLabel } from '../ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  python: Terminal,
  javascript: Code2,
  react: Layers,
  threejs: Box,
  html: FileCode2,
  css: Palette,
  sql: Database,
  'machine-learning': Brain,
  tailwind: Zap,
  git: GitBranch,
  flask: Server,
  fastapi: Rocket,
}

const ACCENT_STYLES = {
  neon: {
    borderHover: 'group-hover:border-[#22ff88]/55',
    glow: 'group-hover:shadow-[0_0_38px_rgba(34,255,136,0.18)]',
    iconBg: 'bg-[#22ff88]/10 text-[#22ff88] border-[#22ff88]/25',
    radial: 'rgba(34, 255, 136, 0.14)',
    dot: 'bg-[#22ff88]',
  },
  blue: {
    borderHover: 'group-hover:border-[#38bdf8]/55',
    glow: 'group-hover:shadow-[0_0_38px_rgba(56,189,248,0.18)]',
    iconBg: 'bg-[#38bdf8]/10 text-[#38bdf8] border-[#38bdf8]/25',
    radial: 'rgba(56, 189, 248, 0.14)',
    dot: 'bg-[#38bdf8]',
  },
  violet: {
    borderHover: 'group-hover:border-[#a78bfa]/55',
    glow: 'group-hover:shadow-[0_0_38px_rgba(139,92,246,0.2)]',
    iconBg: 'bg-[#8b5cf6]/12 text-[#c4b5fd] border-[#8b5cf6]/30',
    radial: 'rgba(139, 92, 246, 0.16)',
    dot: 'bg-[#8b5cf6]',
  },
}

const CATEGORIES: ('All' | TechCategory)[] = [
  'All',
  'Language',
  'Frontend & 3D',
  'Backend & Data',
  'AI & Tooling',
]

function TechCard3D({
  item,
  reducedMotion,
}: {
  item: TechItem
  reducedMotion: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [hovered, setHovered] = useState(false)
  const Icon = ICON_MAP[item.id] ?? Code2
  const style = ACCENT_STYLES[item.accent]

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 16,
      gx: x * 100,
      gy: y * 100,
    })
  }

  const handleLeave = () => {
    setHovered(false)
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      data-cursor="interactive"
      className="skill-card perspective-1200 group h-full"
    >
      <div
        className={`glass-panel preserve-3d relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 ease-out ${style.borderHover} ${style.glow}`}
        style={{
          transform: reducedMotion
            ? undefined
            : hovered
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.035, 1.035, 1.035)`
              : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        }}
      >
        {/* Dynamic spotlight following cursor */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${style.radial}, transparent 72%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6 group-hover:scale-110 ${style.iconBg}`}
            >
              <Icon size={21} />
            </div>
            <span className="font-mono-tech rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#a1a8b5]">
              {item.glyph}
            </span>
          </div>

          <h3 className="font-display mt-5 text-lg font-semibold tracking-[0.04em] text-[#f5f7fa]">
            {item.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#a1a8b5] transition-colors duration-300 group-hover:text-[#d1d7e2]">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 mt-5 flex items-center gap-2 border-t border-white/6 pt-4">
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6c7382]">
            {item.category}
          </span>
        </div>
      </div>
    </div>
  )
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<'All' | TechCategory>('All')

  const filtered =
    selectedCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === selectedCategory)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.skills-header', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="ambient-blue pointer-events-none absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full opacity-55 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="skills-header flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" label="Tech Stack" accent="blue" />
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#f5f7fa]">
              TOOLS OF MY TRADE.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a1a8b5]">
              Interactive stack panels spanning languages, creative 3D interfaces, backend APIs,
              and machine learning workflows. Hover any card to tilt and inspect.
            </p>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter technologies">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`font-mono-tech relative rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'text-[#050505]'
                      : 'border border-white/10 bg-white/[0.03] text-[#a1a8b5] hover:border-white/25 hover:text-[#f5f7fa]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#38bdf8]"
                    />
                  )}
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TechCard3D item={item} reducedMotion={reducedMotion} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
