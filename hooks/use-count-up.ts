'use client'

import { useEffect, useRef, useState } from 'react'

interface UseCountUpProps {
  end: number
  start?: number
  duration?: number
  delay?: number
}

export function useCountUp({ end, start = 0, duration = 2000, delay = 0 }: UseCountUpProps) {
  const [count, setCount] = useState(start)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const hasStartedRef = useRef(false)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      hasStartedRef.current = true
      let current = start
      const increment = (end - start) / (duration / 16) // 60fps
      const startTime = Date.now()

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)

        current = start + (end - start) * progress

        if (progress < 1) {
          setCount(Math.floor(current))
          intervalRef.current = setTimeout(animate, 16)
        } else {
          setCount(end)
        }
      }

      animate()
    }, delay)

    return () => {
      clearTimeout(timeoutId)
      if (intervalRef.current) {
        clearTimeout(intervalRef.current)
      }
    }
  }, [end, start, duration, delay])

  return count
}
