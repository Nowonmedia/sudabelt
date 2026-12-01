import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ConsumableImageSliderProps {
  images: string[]
  alt: string
  categoryLabel?: string
  heightClass?: string
}

const ConsumableImageSlider: React.FC<ConsumableImageSliderProps> = ({
  images,
  alt,
  categoryLabel,
  heightClass = 'h-56',
}) => {
  const [activeIdx, setActiveIdx] = useState(0)
  const safeImages = images.length > 0 ? images : []
  const currentIdx = Math.min(activeIdx, Math.max(0, safeImages.length - 1))
  const activeUrl = safeImages[currentIdx] || ''
  const hasMultiple = safeImages.length > 1

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIdx((prev) => (prev - 1 + safeImages.length) % safeImages.length)
  }

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setActiveIdx((prev) => (prev + 1) % safeImages.length)
  }

  return (
    <div className={`relative rounded-xl bg-[#EAEFF2] ${heightClass} p-3.5 flex flex-col justify-between overflow-hidden group`}>
      {/* Top Badge + Image Counter */}
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide bg-sudabelt-blue text-white">
          Consumable
        </span>
        {hasMultiple && (
          <span className="px-2 py-0.5 rounded-full bg-white/85 text-[10px] font-bold font-mono text-sudabelt-navy shadow-2xs">
            {currentIdx + 1} / {safeImages.length}
          </span>
        )}
      </div>

      {/* Main Image + Prev/Next Controls */}
      <div className="relative flex-1 flex items-center justify-center my-1.5 overflow-hidden">
        {activeUrl ? (
          <img
            key={activeUrl}
            src={activeUrl}
            alt={`${alt}${hasMultiple ? ` (${currentIdx + 1})` : ''}`}
            loading="lazy"
            decoding="async"
            className="max-h-36 w-auto object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="text-xs text-sudabelt-muted">Product visual</div>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${alt} image`}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-sudabelt-navy text-sudabelt-navy hover:text-white border border-sudabelt-border shadow-xs flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${alt} image`}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-sudabelt-navy text-sudabelt-navy hover:text-white border border-sudabelt-border shadow-xs flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Category Label + Slide Dots */}
      <div className="flex items-center justify-between gap-2 z-10 min-h-[16px]">
        {categoryLabel ? (
          <span className="text-[10px] text-sudabelt-muted truncate">{categoryLabel}</span>
        ) : (
          <span />
        )}

        {hasMultiple && (
          <div className="flex items-center gap-1.5 shrink-0">
            {safeImages.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setActiveIdx(idx)
                }}
                aria-label={`Show ${alt} image ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIdx
                    ? 'w-4 bg-sudabelt-green'
                    : 'w-1.5 bg-sudabelt-navy/25 hover:bg-sudabelt-navy/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ConsumableImageSlider
