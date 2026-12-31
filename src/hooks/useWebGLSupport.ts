import { useEffect, useState } from 'react'

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    try {
      const canvas = document.createElement('canvas')
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl')
      return Boolean(gl)
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
      setSupported(Boolean(gl))
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}
