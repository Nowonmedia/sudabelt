import React, { useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
import { Package, Building2, GraduationCap, Wrench, CheckCircle2 } from 'lucide-react'
import { HeaderTextReveal, SectionReveal } from '../common/Reveal'
import TypewriterText from '../common/TypewriterText'

interface TurnkeyPillar {
  number: string
  icon: React.ElementType
  title: string
  description: string
  ctaLabel: string
  ctaPath: string
  deliverables: string[]
  metricLabel: string
  metricValue: string
}

const TURNKEY_PILLARS: TurnkeyPillar[] = [
  {
    number: '01',
    icon: Package,
    title: 'Healthcare Technology Solutions & Medical Consumables',
    description:
      'Specialized medical equipment and consumables sales, marketing, workshops, and live clinical demonstrations for hospitals, clinics, and laboratories.',
    ctaLabel: 'BROWSE PORTFOLIO →',
    ctaPath: '/products',
    deliverables: [
      'Direct OEM warranty & authenticity guarantee',
      '29 specialized hospital supply outlets nationwide',
      'Guaranteed local buffer stock for critical consumables',
    ],
    metricLabel: 'Global OEM Brands',
    metricValue: '8 Tier-1 Partners',
  },
  {
    number: '02',
    icon: Building2,
    title: 'Healthcare Infrastructure & Turnkey Projects',
    description:
      'End-to-end hospital design, equipment procurement, ICU, dialysis and diagnostic centre development, installation, integration, and commissioning.',
    ctaLabel: 'EXPLORE PROJECTS →',
    ctaPath: '/projects',
    deliverables: [
      'Pre-installation power, RO water & medical gas auditing',
      'Full architectural & clinical workflow layout',
      'Turnkey commissioning & formal hospital handover',
    ],
    metricLabel: 'Turnkey Delivery Rate',
    metricValue: '99.8% On-Spec',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Biomedical Engineering Solutions',
    description:
      'Preventive and corrective maintenance, calibration, lifecycle management, clinical applications support, and system optimization.',
    ctaLabel: 'AFTER-SALES SUPPORT →',
    ctaPath: '/support',
    deliverables: [
      'OEM-certified field biomedical engineers across Nigeria',
      'Scheduled preventive maintenance & ISO calibration',
      'Rapid spare-parts dispatch from Lagos, Abuja & Kano hubs',
    ],
    metricLabel: 'Emergency Response SLA',
    metricValue: '< 24 Hours',
  },
  {
    number: '04',
    icon: GraduationCap,
    title: 'Healthcare Education & Capacity Building',
    description:
      'Clinical training, CME programmes, biomedical engineering certifications, technical workshops, and community health outreach.',
    ctaLabel: 'TRAINING HUB →',
    ctaPath: '/training-hub',
    deliverables: [
      'Hands-on Clinical Applications Specialist training',
      'Biomedical Engineering preventive & troubleshooting tracks',
      'On-site hospital team certification upon commissioning',
    ],
    metricLabel: 'States Covered',
    metricValue: '36 States + FCT',
  },
]

const TurnkeyPillarsSection: React.FC = () => {
  const [activePillarIdx, setActivePillarIdx] = useState(0)
  const lingerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: lingerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      TURNKEY_PILLARS.length - 1,
      Math.max(0, Math.floor(latest * TURNKEY_PILLARS.length))
    )
    if (idx !== activePillarIdx) {
      setActivePillarIdx(idx)
    }
  })

  const activePillar = TURNKEY_PILLARS[activePillarIdx]

  return (
    <section ref={lingerRef} className="bg-white lg:h-[260vh] relative">
      <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-center py-16 lg:py-10 overflow-hidden">
      <div className="sudabelt-container">
        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <HeaderTextReveal className="lg:col-span-7">
            <div className="w-5.5 h-0.75 bg-sudabelt-red rounded-mark mb-3" />
            <span className="text-eyebrow text-sudabelt-green">THE TURNKEY MODEL</span>
            <h2 className="text-section-heading text-sudabelt-navy mt-2.5 max-w-135">
              <TypewriterText
                text="One Partner Across the Entire Equipment Lifecycle."
                speedMs={24}
                cursorClassName="text-sudabelt-green"
              />
            </h2>
          </HeaderTextReveal>

          <SectionReveal direction="left" delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="text-[15.5px] leading-[25.5px] text-sudabelt-body max-w-110">
              Scroll or select any lifecycle pillar below to inspect our live deliverables and clinical SLA benchmarks ({String(activePillarIdx + 1).padStart(2, '0')} / 04).
            </p>
          </SectionReveal>
        </div>

        {/* 4 Interactive Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {TURNKEY_PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon
            const isActive = idx === activePillarIdx
            return (
              <SectionReveal key={pillar.number} direction="up" delay={0.08 * (idx + 1)}>
                <div
                  onMouseEnter={() => setActivePillarIdx(idx)}
                  onClick={() => setActivePillarIdx(idx)}
                  className={`group h-full p-7 rounded-card border flex flex-col justify-between min-h-82 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-sudabelt-green bg-white text-sudabelt-navy -translate-y-1.5 shadow-xl ring-2 ring-sudabelt-green/20'
                      : 'border-sudabelt-navy bg-sudabelt-navy text-white hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10.5 h-10.5 rounded-badge inline-flex items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? 'bg-sudabelt-green text-white'
                            : 'bg-white/10 text-sudabelt-blue'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span
                        className={`font-mono text-[12.5px] font-semibold transition-colors duration-300 ${
                          isActive ? 'text-sudabelt-green' : 'text-sudabelt-blue'
                        }`}
                      >
                        {pillar.number}
                      </span>
                    </div>

                    <h3
                      className={`text-[20px] leading-6.75 font-bold mt-6 transition-colors duration-300 ${
                        isActive ? 'text-sudabelt-navy' : 'text-white'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-[14px] leading-5.75 mt-3 transition-colors duration-300 ${
                        isActive ? 'text-sudabelt-body' : 'text-white/80'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  <div
                    className={`mt-7 pt-4 border-t transition-colors duration-300 ${
                      isActive ? 'border-sudabelt-border' : 'border-white/15'
                    }`}
                  >
                    <Link
                      to={pillar.ctaPath}
                      className={`text-[12px] font-extrabold uppercase tracking-[0.06em] transition-colors duration-300 inline-flex items-center ${
                        isActive ? 'text-sudabelt-green' : 'text-sudabelt-blue'
                      }`}
                    >
                      {pillar.ctaLabel}
                    </Link>
                  </div>
                </div>
              </SectionReveal>
            )
          })}
        </div>

        {/* Interactive Lifecycle Deliverable Spotlight */}
        <div className="mt-6 rounded-2xl bg-sudabelt-surface border border-sudabelt-border p-6 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.number}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sudabelt-green block">
                  Stage {activePillar.number} Benchmark
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-sudabelt-navy mt-1">
                  {activePillar.metricValue}
                </div>
                <div className="text-xs text-sudabelt-muted font-medium mt-0.5">
                  {activePillar.metricLabel}
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {activePillar.deliverables.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-xl bg-white border border-sudabelt-border flex items-start gap-2.5 text-xs font-semibold text-sudabelt-navy leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sudabelt-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      </div>
    </section>
  )
}

export default TurnkeyPillarsSection
