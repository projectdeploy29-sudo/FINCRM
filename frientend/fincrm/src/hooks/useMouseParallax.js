import { useCallback } from 'react'

export default function useMouseParallax() {
  return useCallback((event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x * 9).toFixed(2)}deg`)
  }, [])
}
