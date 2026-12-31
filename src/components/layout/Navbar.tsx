import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolio'

interface NavbarProps {
  activeSection: string
  onNavigate: (id: string) => void
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = (id: string) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={`glass-nav flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 sm:px-6 sm:py-3 ${
            scrolled ? 'glass-nav-scrolled shadow-[0_14px_45px_rgba(0,0,0,0.65)]' : ''
          }`}
        >
          {/* Monogram Logo */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('home')
            }}
            className="font-display group flex items-center gap-1 text-base font-bold tracking-[0.08em] text-[#f5f7fa]"
          >
            <span>D</span>
            <span className="text-[#22ff88] transition-transform duration-300 group-hover:rotate-12">
              /
            </span>
            <span>DEV</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    id={`nav-link-${item.id}`}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                    className={`font-mono-tech relative rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] transition-colors duration-200 ${
                      isActive ? 'text-[#050505]' : 'text-[#a1a8b5] hover:text-[#f5f7fa]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#22ff88]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right side availability badge / mobile toggle */}
          <div className="flex items-center gap-3">
            <span className="font-mono-tech hidden items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5] lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22ff88] shadow-[0_0_8px_#22ff88]" />
              {PERSONAL_INFO.location.split(',')[0]}
            </span>

            <button
              id="nav-mobile-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f7fa] transition-colors hover:border-[#22ff88]/50 hover:text-[#22ff88] md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#050505]/92 px-8 md:hidden"
          >
            <div className="ambient-emerald pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full blur-3xl" />
            <nav aria-label="Mobile navigation" className="relative z-10 flex flex-col gap-5">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: index * 0.045, duration: 0.32 }}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                    className={`font-display flex items-baseline gap-4 text-3xl font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-[#22ff88]' : 'text-[#f5f7fa] hover:text-[#38bdf8]'
                    }`}
                  >
                    <span className="font-mono-tech text-xs text-[#6c7382]">
                      0{index + 1}
                    </span>
                    {item.label}
                  </motion.a>
                )
              })}
            </nav>
            <p className="font-mono-tech relative z-10 mt-12 text-[11px] uppercase tracking-[0.22em] text-[#6c7382]">
              {PERSONAL_INFO.fullName} · {PERSONAL_INFO.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
