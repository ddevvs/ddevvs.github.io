import { useEffect, useRef, useState } from 'react'
import { useIsFinePointer } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function CustomCursor() {
  const isFine = useIsFinePointer()
  const reducedMotion = useReducedMotion()
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hoverState, setHoverState] = useState<'default' | 'interactive' | 'text'>('default')

  useEffect(() => {
    if (!isFine || reducedMotion) {
      document.body.classList.remove('custom-cursor-enabled')
      return
    }

    document.body.classList.add('custom-cursor-enabled')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return
      if (target.closest('input, textarea')) {
        setHoverState('text')
      } else if (target.closest('a, button, [role="button"], [data-cursor="interactive"]')) {
        setHoverState('interactive')
      } else {
        setHoverState('default')
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const render = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    rafId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('custom-cursor-enabled')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafId)
    }
  }, [isFine, reducedMotion, visible])

  if (!isFine || reducedMotion) return null

  const ringSize =
    hoverState === 'interactive' ? 'h-12 w-12 border-[#22ff88]/80 bg-[#22ff88]/10' : hoverState === 'text' ? 'h-7 w-7 border-[#38bdf8]/70 opacity-60' : 'h-8 w-8 border-white/35'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border backdrop-blur-[1px] transition-[width,height,border-color,background-color,opacity] duration-200 will-change-transform ${ringSize}`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#22ff88] shadow-[0_0_10px_#22ff88] transition-transform duration-150 will-change-transform ${hoverState === 'interactive' ? 'scale-150' : 'scale-100'}`}
      />
    </div>
  )
}
