import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface CircuitThreadConnectorProps {
  label?: string
  bgTopClass?: string
  bgBottomClass?: string
  accentColor?: 'green' | 'blue'
}

/**
 * Scroll-linked vertical SVG circuit thread connecting homepage sections
 * with a pulsing node and subtle section cadence marker.
 */
const CircuitThreadConnector: React.FC<CircuitThreadConnectorProps> = ({
  label,
  bgTopClass = 'bg-white',
  bgBottomClass = 'bg-white',
  accentColor = 'green',
}) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end 40%'],
  })

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const nodeOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0.25, 1])

  const strokeHex = accentColor === 'blue' ? '#3FA9F5' : '#006837'
  const dotBgClass = accentColor === 'blue' ? 'bg-sudabelt-blue' : 'bg-sudabelt-green'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full h-14 sm:h-16 overflow-hidden pointer-events-none select-none"
    >
      {/* Seamless background split between adjacent sections */}
      <div className={`absolute inset-x-0 top-0 h-1/2 ${bgTopClass}`} />
      <div className={`absolute inset-x-0 bottom-0 h-1/2 ${bgBottomClass}`} />

      {/* Center SVG Circuit Thread */}
      <div className="relative h-full flex items-center justify-center">
        <svg
          width="4"
          height="64"
          viewBox="0 0 4 64"
          fill="none"
          className="h-full w-1 overflow-visible"
        >
          {/* Base muted track */}
          <line
            x1="2"
            y1="0"
            x2="2"
            y2="64"
            stroke="#DCE1EB"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          {/* Scroll-drawn active brand thread */}
          <motion.line
            x1="2"
            y1="0"
            x2="2"
            y2="64"
            stroke={strokeHex}
            strokeWidth="2"
            style={{ pathLength }}
          />
        </svg>

        {/* Center Pulsing Node */}
        <motion.div
          style={{ opacity: nodeOpacity }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span
              className={`absolute inline-flex h-full w-full rounded-full ${dotBgClass} opacity-45 animate-hub-ripple`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${dotBgClass} ring-4 ring-white shadow-xs`}
            />
          </span>

          {label && (
            <span className="hidden sm:inline-block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-sudabelt-muted bg-white/95 backdrop-blur-xs border border-sudabelt-border px-2.5 py-0.5 rounded-full shadow-2xs whitespace-nowrap ml-2">
              {`{ ${label} }`}
            </span>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default CircuitThreadConnector
