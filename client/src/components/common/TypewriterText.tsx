import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface TypewriterTextProps {
  text: string
  className?: string
  speedMs?: number
  startImmediately?: boolean
  cursorClassName?: string
}

/**
 * Keyboard-typing animation for display headlines.
 * Types characters smoothly when scrolled into view (or immediately on mount for hero).
 */
const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  className = '',
  speedMs = 28,
  startImmediately = false,
  cursorClassName = 'text-sudabelt-blue',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: false, amount: 0.35 })
  const shouldRun = startImmediately || inView
  const [displayedCount, setDisplayedCount] = useState(startImmediately ? 0 : text.length)

  useEffect(() => {
    if (!shouldRun) {
      setDisplayedCount(0)
      return
    }

    setDisplayedCount(0)
    const interval = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, speedMs)

    return () => window.clearInterval(interval)
  }, [shouldRun, text, speedMs])

  const isTyping = displayedCount < text.length

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span>{text.slice(0, displayedCount)}</span>
      <span
        aria-hidden="true"
        className={`inline-block w-[2px] h-[0.9em] ml-1 align-middle bg-current transition-opacity duration-300 ${cursorClassName} ${
          isTyping ? 'opacity-100 animate-pulse' : 'opacity-0'
        }`}
      />
    </span>
  )
}

export default TypewriterText
