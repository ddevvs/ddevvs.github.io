import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function LoadingScreen({ onComplete, reducedMotion }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      const timer = window.setTimeout(() => {
        setIsExiting(true)
        onComplete()
      }, 220)
      return () => window.clearTimeout(timer)
    }

    let rafId = 0
    const duration = 1450
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      // Smooth cubic ease-out feel with subtle intentional pacing
      const eased = 1 - Math.pow(1 - raw, 3)
      const nextValue = Math.round(eased * 100)
      setProgress(nextValue)

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setIsExiting(true)
          window.setTimeout(onComplete, 480)
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, reducedMotion])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(8px)',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div className="ambient-emerald pointer-events-none absolute h-[480px] w-[480px] rounded-full opacity-70 blur-3xl" />

          {/* Minimal orbital loader emblem */}
          <div className="relative mb-10 flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-white/10 border-t-[#22ff88]"
            />
            <motion.div
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-white/10 border-r-[#38bdf8]"
            />
            <div className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-white/90">
              D/D
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-sm font-semibold uppercase tracking-[0.38em] text-[#f5f7fa] sm:text-base"
          >
            DIVI DEVI SRI NAGA PRASAD
          </motion.p>

          <p className="font-mono-tech mt-3 text-[11px] uppercase tracking-[0.26em] text-[#6c7382]">
            {progress < 40
              ? 'Initializing 3D environment'
              : progress < 82
                ? 'Calibrating orbital shaders'
                : 'Entering digital universe'}
          </p>

          {/* Progress bar + large monospace counter */}
          <div className="mt-9 w-full max-w-xs">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#6c7382]">
                SYSTEM READY
              </span>
              <span className="font-mono-tech text-3xl font-medium tabular-nums tracking-tight text-[#f5f7fa]">
                {String(progress).padStart(3, '0')}
                <span className="text-sm text-[#22ff88]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#22ff88] via-[#38bdf8] to-[#8b5cf6]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
