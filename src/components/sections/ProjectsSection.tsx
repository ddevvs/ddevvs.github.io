import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../ui/BrandIcons'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS, type ProjectItem } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionLabel } from '../ui/SectionLabel'
import { ProjectModal } from './ProjectModal'
import { ProjectVisual } from './ProjectVisuals'

gsap.registerPlugin(ScrollTrigger)

const PROJECT_ACCENT = {
  neon: {
    border: 'hover:border-[#22ff88]/50',
    glow: 'hover:shadow-[0_24px_65px_rgba(34,255,136,0.12)]',
    num: 'text-[#22ff88]',
    spot: 'rgba(34, 255, 136, 0.12)',
  },
  blue: {
    border: 'hover:border-[#38bdf8]/50',
    glow: 'hover:shadow-[0_24px_65px_rgba(56,189,248,0.14)]',
    num: 'text-[#38bdf8]',
    spot: 'rgba(56, 189, 248, 0.13)',
  },
  violet: {
    border: 'hover:border-[#a78bfa]/50',
    glow: 'hover:shadow-[0_24px_65px_rgba(139,92,246,0.15)]',
    num: 'text-[#c4b5fd]',
    spot: 'rgba(139, 92, 246, 0.15)',
  },
}

function ProjectCard({
  project,
  reducedMotion,
  onSelect,
  onGithubPlaceholder,
}: {
  project: ProjectItem
  reducedMotion: boolean
  onSelect: (project: ProjectItem) => void
  onGithubPlaceholder: (title: string) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [hovered, setHovered] = useState(false)
  const accent = PROJECT_ACCENT[project.accent]

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
    })
  }

  const onLeave = () => {
    setHovered(false)
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      className="project-card perspective-1200 group h-full"
    >
      <div
        className={`glass-panel preserve-3d relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 ease-out ${accent.border} ${accent.glow}`}
        style={{
          transform: reducedMotion
            ? undefined
            : hovered
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
              : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
      >
        {/* Cursor spotlight */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(400px circle at ${tilt.gx}% ${tilt.gy}%, ${accent.spot}, transparent 68%)`,
          }}
        />

        {/* Animated preview header */}
        <div className="relative h-52 w-full overflow-hidden border-b border-white/8 sm:h-56">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
            <ProjectVisual type={project.visual} />
          </div>
          <div className="font-mono-tech absolute left-4 top-4 rounded-full border border-white/12 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#f5f7fa] backdrop-blur-md">
            {project.statusLabel}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <span className={`font-mono-tech text-[11px] font-medium tracking-[0.22em] ${accent.num}`}>
              PROJECT {project.number}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6c7382]">
              {project.category}
            </span>
          </div>

          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#a1a8b5] sm:text-[15px]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.06em] text-[#cbd5e1]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <button
              id={`project-view-${project.id}`}
              type="button"
              onClick={() => onSelect(project)}
              className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-[#f5f7fa] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050505] transition-all duration-200 hover:bg-[#22ff88]"
            >
              View Project
              <ArrowUpRight size={14} />
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f5f7fa] transition-colors hover:border-[#38bdf8]/60 hover:text-[#38bdf8]"
              >
                <GithubIcon size={14} />
                GitHub
              </a>
            ) : (
              <button
                id={`project-github-${project.id}`}
                type="button"
                onClick={() => onGithubPlaceholder(project.title)}
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#a1a8b5] transition-colors hover:border-white/28 hover:text-[#f5f7fa]"
                title="GitHub URL placeholder — add repo link in src/data/portfolio.ts"
              >
                <GithubIcon size={14} />
                GitHub
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  const handleGithubNotice = (title: string) => {
    setNotice(`${title} GitHub URL is a placeholder ([ADD_GITHUB_URL]). Add your repository link in src/data/portfolio.ts.`)
    window.setTimeout(() => {
      setNotice((current) =>
        current?.startsWith(title) ? null : current
      )
    }, 4500)
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="ambient-emerald pointer-events-none absolute left-1/4 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel index="03" label="Featured Work" accent="neon" />
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#f5f7fa]">
              EXPERIMENTS &amp; CREATIONS.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#a1a8b5]">
            Selected builds spanning machine learning, automated backend systems, generative AI,
            and cross-device streaming concepts.
          </p>
        </div>

        {notice && (
          <div
            role="status"
            className="font-mono-tech mt-6 rounded-2xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-4 py-3 text-xs text-[#e2e8f0]"
          >
            {notice}
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              reducedMotion={reducedMotion}
              onSelect={setActiveProject}
              onGithubPlaceholder={handleGithubNotice}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
