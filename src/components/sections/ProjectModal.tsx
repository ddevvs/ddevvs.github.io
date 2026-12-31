import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X } from 'lucide-react'
import { GithubIcon } from '../ui/BrandIcons'
import { useEffect } from 'react'
import type { ProjectItem } from '../../data/portfolio'
import { ProjectVisual } from './ProjectVisuals'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/14 bg-[#0a0d12]"
          >
            {/* Close button */}
            <button
              id="project-modal-close"
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-[#f5f7fa] backdrop-blur-md transition-colors hover:border-[#22ff88]/60 hover:text-[#22ff88]"
            >
              <X size={16} />
            </button>

            <div className="h-52 w-full border-b border-white/10 sm:h-60">
              <ProjectVisual type={project.visual} />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#22ff88]">
                  PROJECT {project.number}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5]">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#38bdf8]">{project.tagline}</p>

              <p className="mt-5 text-sm leading-relaxed text-[#a1a8b5] sm:text-base">
                {project.extendedSummary}
              </p>

              <div className="mt-6">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.22em] text-[#6c7382]">
                  Key Focus Areas
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#d1d7e2]">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#22ff88]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.22em] text-[#6c7382]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-[#e2e8f0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center justify-center gap-2 rounded-full bg-[#22ff88] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#050505]"
                  >
                    <GithubIcon size={14} />
                    View Repository
                  </a>
                ) : (
                  <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#a1a8b5]">
                    <Info size={14} className="mt-0.5 shrink-0 text-[#38bdf8]" />
                    <span>
                      GitHub link placeholder — configure{' '}
                      <code className="font-mono-tech text-[#f5f7fa]">githubUrl</code> in{' '}
                      <code className="font-mono-tech text-[#f5f7fa]">src/data/portfolio.ts</code>.
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono-tech rounded-full border border-white/12 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#f5f7fa] transition-colors hover:border-[#22ff88]/50 hover:text-[#22ff88]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
