import React, { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { HeaderTextReveal, SectionReveal } from '../common/Reveal'

interface TimelineMilestone {
  id: string
  tag: string
  eyebrow: string
  title: string
  description: string
  footerLabel: string
  variant: 'story' | 'vision' | 'mission'
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: '2016',
    tag: '2016',
    eyebrow: 'Inception',
    title: 'Founded with Purpose',
    description:
      'Founded by late Chairman Mohammed Usman Eltayeb to give Sub-Saharan Africa direct access to world-class medical equipment OEMs, built on clinical integrity.',
    footerLabel: '01 / FOUNDING',
    variant: 'story',
  },
  {
    id: 'vision',
    tag: 'Vision',
    eyebrow: 'Our Vision',
    title: 'Quality Care, Within Reach.',
    description:
      'To lead the transformation of healthcare delivery in Africa through integrated, end-to-end solutions that set new standards in quality, access, and outcomes.',
    footerLabel: '02 / VISION',
    variant: 'vision',
  },
  {
    id: '2020',
    tag: '2020',
    eyebrow: 'COVID-19 Impact',
    title: 'Gbagada Oxygen Plant',
    description:
      'Delivered landmark turnkey critical-care infrastructure, including the Gbagada General Hospital Medical Oxygen Plant commissioned by the Lagos State Governor.',
    footerLabel: '03 / IMPACT',
    variant: 'story',
  },
  {
    id: 'mission',
    tag: 'Mission',
    eyebrow: 'Our Mission',
    title: "Region's Integrated Leader.",
    description:
      'To advance healthcare in Africa through innovative medical solutions, exceptional service, and end-to-end project support for dignified patient care.',
    footerLabel: '04 / MISSION',
    variant: 'mission',
  },
  {
    id: 'today',
    tag: 'Today',
    eyebrow: 'National Scale',
    title: '36 States + FCT Reach',
    description:
      'Representing 8 tier-1 global OEM partners across 6 specialties, with Lagos, Abuja & Kano hubs and 29 specialized hospital supply outlets nationwide.',
    footerLabel: '05 / TODAY',
    variant: 'story',
  },
]

// Reveal all 5 milestones by 66% scroll so the final two cards linger comfortably in view
const REVEAL_THRESHOLDS = [0, 0.14, 0.30, 0.48, 0.66]

export const OurStorySection: React.FC = () => {
  const stickyScrollRef = useRef<HTMLDivElement | null>(null)
  const [revealedCount, setRevealedCount] = useState(1)

  const { scrollYProgress } = useScroll({
    target: stickyScrollRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    restDelta: 0.001,
  })

  // Finish panning to the last two cards by 80% so 80%->100% is pure lingering reading time
  const trackX = useTransform(smoothProgress, [0, 0.8], ['0%', '-50%'])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let count = 1
    for (let i = 1; i < REVEAL_THRESHOLDS.length; i++) {
      if (latest >= REVEAL_THRESHOLDS[i]) {
        count = i + 1
      }
    }
    if (count !== revealedCount) {
      setRevealedCount(count)
    }
  })

  return (
    <section className="relative bg-white border-y border-sudabelt-border">
      {/* Desktop: Long Immersive Sticky Scroll Stage (460vh) */}
      <div ref={stickyScrollRef} className="hidden lg:block relative h-[460vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-8">
          {/* Header */}
          <div className="sudabelt-container mb-6">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-3xl">
                <SectionReveal direction="up" delay={0.05}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-0.75 bg-sudabelt-red rounded-xs" />
                    <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-sudabelt-green">
                      OUR STORY, VISION &amp; MISSION
                    </span>
                  </div>
                </SectionReveal>

                <HeaderTextReveal>
                  <h2 className="text-3xl xl:text-[40px] font-extrabold text-sudabelt-navy tracking-tight leading-tight">
                    A Legacy of Healthcare Transformation.
                  </h2>
                </HeaderTextReveal>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono font-bold text-sudabelt-navy bg-sudabelt-surface px-4 py-2 rounded-full border border-sudabelt-border">
                  Milestone {String(revealedCount).padStart(2, '0')} / 05 · Keep scrolling
                </span>
              </div>
            </div>
          </div>

          {/* Spacious Horizontal Alternating Track */}
          <div className="sudabelt-container">
            <div className="relative overflow-hidden py-4">
              <motion.div
                style={{ x: trackX }}
                className="relative flex items-center gap-10 xl:gap-12 w-max will-change-transform pr-16"
              >
                {/* Central Horizontal Dashed Spine */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 border-t-2 border-dashed border-sudabelt-border"
                />

                {/* Scroll-Animated Glowing Progress Beam */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: smoothProgress, originX: 0 }}
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-linear-to-r from-sudabelt-green via-sudabelt-blue to-sudabelt-navy rounded-full shadow-[0_0_14px_rgba(63,169,245,0.5)]"
                />

                {TIMELINE_MILESTONES.map((item, idx) => {
                  const isTop = idx % 2 === 0
                  const isRevealed = idx < revealedCount
                  const isVision = item.variant === 'vision'
                  const isMission = item.variant === 'mission'

                  return (
                    <div
                      key={item.id}
                      className="relative w-92.5 xl:w-102.5 h-135 shrink-0 flex flex-col justify-between"
                    >
                      {/* Center Node Pill on Spine */}
                      <motion.div
                        animate={
                          isRevealed
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0.72, opacity: 0.3 }
                        }
                        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 px-4 py-1.5 rounded-full font-mono text-xs font-extrabold tracking-wide shadow-md border-2 border-white ${
                          isVision
                            ? 'bg-sudabelt-navy text-white'
                            : isMission
                              ? 'bg-sudabelt-green text-white'
                              : isRevealed
                                ? 'bg-sudabelt-blue text-white'
                                : 'bg-slate-200 text-sudabelt-muted'
                        }`}
                      >
                        {item.tag}
                      </motion.div>

                      {/* Animated Vertical Stem */}
                      <motion.div
                        aria-hidden="true"
                        animate={isRevealed ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        style={{ originY: isTop ? 1 : 0 }}
                        className={`absolute left-1/2 -translate-x-1/2 w-0.5 bg-sudabelt-green/60 z-10 ${
                          isTop ? 'top-[calc(50%-48px)] h-8' : 'top-[calc(50%+16px)] h-8'
                        }`}
                      />

                      {/* Larger Alternating Card Above / Below Spine */}
                      <div className={isTop ? 'mt-0 mb-auto pb-14' : 'mt-auto mb-0 pt-14'}>
                        <motion.div
                          initial={false}
                          animate={
                            isRevealed
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0, y: isTop ? -36 : 36, scale: 0.92 }
                          }
                          transition={{ type: 'spring', stiffness: 105, damping: 18 }}
                          className={`rounded-2xl p-6 xl:p-7 border shadow-sm hover:shadow-card transition-shadow duration-300 ${
                            isVision
                              ? 'bg-sudabelt-navy text-white border-sudabelt-navy'
                              : isMission
                                ? 'bg-sudabelt-green text-white border-sudabelt-green'
                                : 'bg-sudabelt-surface text-sudabelt-navy border-sudabelt-border hover:border-sudabelt-green/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span
                              className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                                isVision || isMission ? 'text-sudabelt-blue' : 'text-sudabelt-green'
                              }`}
                            >
                              {item.eyebrow}
                            </span>
                            <span
                              className={`text-[10px] font-mono font-bold ${
                                isVision || isMission ? 'text-white/70' : 'text-sudabelt-muted'
                              }`}
                            >
                              {item.footerLabel}
                            </span>
                          </div>

                          <h3
                            className={`text-lg xl:text-xl font-extrabold leading-snug mb-2.5 ${
                              isVision || isMission ? 'text-white' : 'text-sudabelt-navy'
                            }`}
                          >
                            {item.title}
                          </h3>

                          <p
                            className={`text-xs xl:text-sm leading-relaxed ${
                              isVision || isMission ? 'text-white/90' : 'text-sudabelt-body'
                            }`}
                          >
                            {item.description}
                          </p>
                        </motion.div>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Clean Horizontal Swipe Cards */}
      <div className="lg:hidden py-14">
        <div className="sudabelt-container">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-7 h-0.75 bg-sudabelt-red rounded-xs" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-sudabelt-green">
                OUR STORY, VISION &amp; MISSION
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-sudabelt-navy tracking-tight">
              A Legacy of Healthcare Transformation.
            </h2>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar [&::-webkit-scrollbar]:hidden">
            {TIMELINE_MILESTONES.map((item) => {
              const isVision = item.variant === 'vision'
              const isMission = item.variant === 'mission'
              return (
                <div
                  key={item.id}
                  className={`w-[84vw] sm:w-90 shrink-0 snap-start rounded-2xl p-6 border shadow-xs ${
                    isVision
                      ? 'bg-sudabelt-navy text-white border-sudabelt-navy'
                      : isMission
                        ? 'bg-sudabelt-green text-white border-sudabelt-green'
                        : 'bg-sudabelt-surface text-sudabelt-navy border-sudabelt-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xl font-black font-mono ${
                        isVision || isMission ? 'text-sudabelt-blue' : 'text-sudabelt-green'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isVision || isMission ? 'text-white/80' : 'text-sudabelt-muted'
                      }`}
                    >
                      {item.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold mb-2">{item.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isVision || isMission ? 'text-white/90' : 'text-sudabelt-body'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStorySection
