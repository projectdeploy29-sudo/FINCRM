import { useEffect, useRef, useState } from 'react'

export default function useInView(options = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsInView(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsInView(true)
      if (options.once !== false) observer.disconnect()
    }, { threshold: 0.12, ...options })
    observer.observe(node)
    return () => observer.disconnect()
  }, [options.once])
  return [ref, isInView]
}
