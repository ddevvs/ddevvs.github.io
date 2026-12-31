import { ArrowUp, Mail } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { MagneticButton } from '../ui/MagneticButton'

interface FooterProps {
  onNavigate: (id: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/8 bg-[#050505] px-6 pb-10 pt-16 sm:px-10">
      <div className="ambient-blue pointer-events-none absolute bottom-0 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="font-display inline-flex items-center gap-1 text-lg font-bold tracking-[0.08em] text-[#f5f7fa]"
            >
              <span>D</span>
              <span className="text-[#22ff88]">/</span>
              <span>DEV</span>
            </a>
            <h2 className="font-display mt-4 text-xl font-semibold tracking-wide text-[#f5f7fa] sm:text-2xl">
              DIVI DEVI SRI NAGA PRASAD
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#a1a8b5]">
              “{PERSONAL_INFO.footerQuote}”
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.24em] text-[#6c7382]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 text-xs text-[#a1a8b5]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                    className="font-mono-tech tracking-[0.14em] transition-colors hover:text-[#22ff88]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#6c7382]">
              Connect
            </p>
            <div className="flex items-center gap-2.5">
              <MagneticButton
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f7fa] transition-colors hover:border-[#38bdf8]/60 hover:text-[#38bdf8]"
              >
                <LinkedinIcon size={16} />
              </MagneticButton>
              <MagneticButton
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f7fa] transition-colors hover:border-[#22ff88]/60 hover:text-[#22ff88]"
              >
                <GithubIcon size={16} />
              </MagneticButton>
              <span
                title="Email placeholder — update PERSONAL_INFO.emailPlaceholder in src/data/portfolio.ts"
                className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-white/8 bg-white/[0.02] text-[#6c7382]"
                aria-label="Email address not yet configured"
              >
                <Mail size={16} />
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#6c7382]">
            © {year} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>

          <MagneticButton
            id="footer-back-to-top"
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="font-mono-tech group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#a1a8b5] transition-colors hover:border-[#22ff88]/50 hover:text-[#22ff88]"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </MagneticButton>
        </div>
      </div>
    </footer>
  )
}
