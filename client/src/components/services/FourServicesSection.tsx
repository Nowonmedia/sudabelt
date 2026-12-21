import React, { useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'

interface ServiceItemData {
  number: string
  title: string
  image: string
  summary: string
  itemsHeading: string
  items: string[]
  actionLabel: string
  actionPath: string
  accentBg: string
}

const MILANOTE_SERVICES: ServiceItemData[] = [
  {
    number: '01',
    title: 'Healthcare Technology Solutions & Medical Consumables',
    image: '/images/services/service-1-tech.jpg',
    summary:
      'We provide specialized medical equipment and consumables sales, marketing, training, and support for hospitals, clinics, laboratories, and healthcare organizations. Our services include expert product training, practical workshops, and live equipment demonstrations to help healthcare professionals make informed decisions and use equipment effectively.',
    itemsHeading: 'Authorized Portfolios & Global OEM Partners:',
    items: [
      'Imaging & Life Care (GE HealthCare): Ultrasound, X-ray, CT, MRI, Patient Monitoring & Maternal-Infant Care.',
      'Renal & Critical Care (Baxter | SWS Medical): Hemodialysis, Peritoneal Dialysis, CRRT & Water Treatment.',
      'Blood Management & Cell Technologies (Terumo BCT): Apheresis, Pathogen Reduction & Transfusion Medicine.',
      'Laboratory & Diagnostics (Abbott Laboratories | Maccura): Clinical Chemistry, Immunoassays & Point of Care.',
      'Respiratory & Neonatal Care (Fisher & Paykel): High Flow Therapy, Humidification & Neonatal CPAP.',
      'Minimally Invasive Surgery (Ezisurg Medical): Laparoscopy, Surgical Stapling Systems & Energy Devices.',
    ],
    actionLabel: 'Browse Technology & Consumables',
    actionPath: '/products',
    accentBg: 'bg-white border-sudabelt-border',
  },
  {
    number: '02',
    title: 'Healthcare Infrastructure & Turnkey Projects',
    image: '/images/services/service-2-infra.jpg',
    summary:
      'We deliver end-to-end healthcare infrastructure solutions, from hospital design and medical equipment procurement to ICU, dialysis and diagnostic centre development. Our services also cover facility upgrades, project management, consultancy, installation, integration, and commissioning, helping healthcare organizations build efficient facilities that support better patient care.',
    itemsHeading: 'Turnkey Infrastructure Delivery Scope:',
    items: [
      'Hospital Design & Architecture Planning',
      'Medical Equipment Planning & Procurement',
      'Intensive Care Unit (ICU) Development',
      'Dialysis Centre Development & Water Loops',
      'Diagnostic & Imaging Centre Development',
      'Healthcare Facility Upgrades & Modernization',
      'Turnkey Project Management & Consultancy',
      'Installation, System Integration & Clinical Commissioning',
    ],
    actionLabel: 'Explore Projects',
    actionPath: '/projects',
    accentBg: 'bg-[#EAF3EC] border-sudabelt-sage/60',
  },
  {
    number: '03',
    title: 'Biomedical Engineering Solutions',
    image: '/images/services/service-3-biomed.jpg',
    summary:
      'Our biomedical engineering team ensures the reliability, performance, and longevity of healthcare equipment through preventive and corrective maintenance, technical support, equipment lifecycle management, calibration, clinical applications support, user training, and system optimization.',
    itemsHeading: 'Biomedical Engineering & Support Scope:',
    items: [
      'Preventive & Corrective Biomedical Maintenance',
      'Service Level Agreements (SLAs) & 24/7 Technical Support',
      'Comprehensive Equipment Lifecycle Management',
      'Precision Calibration & Performance Optimization',
      'Clinical Applications Support & Operator Workflow',
      'Biomedical User Training & System Safety Audits',
    ],
    actionLabel: 'Get After-Sales Support',
    actionPath: '/support',
    accentBg: 'bg-white border-sudabelt-border',
  },
  {
    number: '04',
    title: 'Healthcare Education & Capacity Building',
    image: '/images/services/service-4-training.jpg',
    summary:
      'We drive sustainable healthcare transformation through professional education, knowledge transfer, and community health initiatives. Our programmes include clinical training, CME programmes, biomedical engineering training, technical workshops, knowledge exchange, public health education, community outreach and screening, patient support, and strategic healthcare partnerships.',
    itemsHeading: 'Capacity Building & Education Initiatives:',
    items: [
      'Clinical Training Academies & Skill Simulation',
      'Continuous Medical Education (CME) Programmes',
      'Biomedical Engineering Technical Certifications',
      'Hands-on Masterclasses & Application Workshops',
      'Knowledge Exchange Platforms & Clinical Symposia',
      'Public Health Education & Community Health Outreach',
      'Healthcare Access, Advocacy & Patient Support Initiatives',
      'Strategic Collaborations with NGOs, Associations & Teaching Hospitals',
    ],
    actionLabel: 'Visit the Training Hub',
    actionPath: '/training-hub',
    accentBg: 'bg-[#EAF3EC] border-sudabelt-sage/60',
  },
]

// Distinct rolling & reveal animation choreography per service card (01 to 04)
const CARD_TRANSITIONS = [
  {
    // 01: 3D Horizontal Flip-Roll
    initial: { opacity: 0, rotateY: -42, x: -120, scale: 0.9 },
    animate: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
    exit: { opacity: 0, rotateY: 42, x: 140, scale: 0.88 },
  },
  {
    // 02: Vertical Vault-Roll
    initial: { opacity: 0, rotateX: 38, y: 110, scale: 0.9 },
    animate: { opacity: 1, rotateX: 0, y: 0, scale: 1 },
    exit: { opacity: 0, rotateX: -38, y: -110, scale: 0.88 },
  },
  {
    // 03: Diagonal Corkscrew-Roll
    initial: { opacity: 0, rotateZ: -8, x: 130, y: 60, scale: 0.9 },
    animate: { opacity: 1, rotateZ: 0, x: 0, y: 0, scale: 1 },
    exit: { opacity: 0, rotateZ: 8, x: -130, y: -60, scale: 0.88 },
  },
  {
    // 04: Orbital Zoom-Bloom
    initial: { opacity: 0, rotateY: 28, y: 70, scale: 0.78 },
    animate: { opacity: 1, rotateY: 0, y: 0, scale: 1 },
    exit: { opacity: 0, rotateY: -28, y: -70, scale: 0.85 },
  },
]

const FourServicesSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const activeIdxRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const rawTarget = Math.min(
      MILANOTE_SERVICES.length - 1,
      Math.max(0, Math.floor(latest * MILANOTE_SERVICES.length))
    )
    const current = activeIdxRef.current
    if (rawTarget !== current) {
      // Step sequentially by 1 so fast scroll never skips 01 -> 03
      const stepped = rawTarget > current ? current + 1 : current - 1
      activeIdxRef.current = stepped
      setActiveIdx(stepped)
    }
  })

  const jumpToService = (idx: number) => {
    const clamped = Math.min(MILANOTE_SERVICES.length - 1, Math.max(0, idx))
    activeIdxRef.current = clamped
    setActiveIdx(clamped)
    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable > 0) {
        const targetTop =
          el.getBoundingClientRect().top +
          window.scrollY +
          ((clamped + 0.35) / MILANOTE_SERVICES.length) * scrollable
        window.scrollTo({ top: targetTop, behavior: 'smooth' })
      }
    }
  }

  const service = MILANOTE_SERVICES[activeIdx]
  const anim = CARD_TRANSITIONS[activeIdx % CARD_TRANSITIONS.length]

  return (
    <section className="bg-sudabelt-surface border-y border-sudabelt-border">
      {/* Desktop: Sticky Scroll-Driven Single-Card Rolling Stage (520vh for generous per-card scroll) */}
      <div ref={scrollContainerRef} className="hidden lg:block relative h-[520vh]">
        <div
          className="sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-6"
          style={{ perspective: '1400px' }}
        >
          <div className="sudabelt-container">
            {/* Top Progress & Quick-Select Bar */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2">
                {MILANOTE_SERVICES.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => jumpToService(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold font-mono transition-all cursor-pointer border ${
                      idx === activeIdx
                        ? 'bg-sudabelt-navy text-white border-sudabelt-navy shadow-sm scale-105'
                        : 'bg-white text-sudabelt-muted border-sudabelt-border hover:text-sudabelt-navy'
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono font-bold text-sudabelt-green bg-white px-3.5 py-1.5 rounded-full border border-sudabelt-border">
                Service {service.number} / 04 · Scroll to roll next
              </span>
            </div>

            {/* Single Active Rolling Service Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={service.number}
                initial={anim.initial}
                animate={anim.animate}
                exit={anim.exit}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`rounded-card p-8 xl:p-10 border shadow-card ${service.accentBg}`}
              >
                <div className="grid grid-cols-12 gap-8 xl:gap-10 items-center">
                  {/* Left: Visual + Title */}
                  <div className="col-span-5 flex flex-col justify-between">
                    <div className="relative aspect-16/10 rounded-card overflow-hidden shadow-xs bg-sudabelt-surface mb-5">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 w-10 h-10 rounded-control bg-sudabelt-green text-white font-mono font-bold text-sm flex items-center justify-center shadow-md">
                        {service.number}
                      </div>
                    </div>

                    <h2 className="text-2xl xl:text-[26px] font-extrabold text-sudabelt-navy leading-tight tracking-tight">
                      {service.title}
                    </h2>
                    <div className="w-10 h-0.75 bg-sudabelt-red rounded-xs mt-3" />
                  </div>

                  {/* Right: Summary + Checklist + CTA */}
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <p className="text-sudabelt-body text-[15px] leading-relaxed">
                        {service.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-sudabelt-border/60">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-sudabelt-green mb-2.5">
                          {service.itemsHeading}
                        </h3>
                        <ul className="grid grid-cols-1 gap-1.5 text-[12.5px] text-sudabelt-navy/85">
                          {service.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-sudabelt-green shrink-0 mt-0.5" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-sudabelt-border/60">
                      <Link
                        to={service.actionPath}
                        className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wider text-sudabelt-green hover:text-sudabelt-navy transition-colors"
                      >
                        <span>{service.actionLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Interactive Single-Card Rolling Switcher */}
      <div className="lg:hidden py-14">
        <div className="sudabelt-container">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-1.5">
              {MILANOTE_SERVICES.map((s, idx) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold font-mono border cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-sudabelt-navy text-white border-sudabelt-navy'
                      : 'bg-white text-sudabelt-muted border-sudabelt-border'
                  }`}
                >
                  {s.number}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) => (prev - 1 + MILANOTE_SERVICES.length) % MILANOTE_SERVICES.length)
                }
                aria-label="Previous service"
                className="w-8 h-8 rounded-full bg-white border border-sudabelt-border flex items-center justify-center text-sudabelt-navy"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % MILANOTE_SERVICES.length)}
                aria-label="Next service"
                className="w-8 h-8 rounded-full bg-white border border-sudabelt-border flex items-center justify-center text-sudabelt-navy"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={service.number}
              initial={anim.initial}
              animate={anim.animate}
              exit={anim.exit}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-card p-6 border shadow-xs ${service.accentBg}`}
            >
              <div className="relative aspect-16/10 rounded-card overflow-hidden bg-sudabelt-surface mb-4">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-control bg-sudabelt-green text-white font-mono font-bold text-sm flex items-center justify-center shadow-md">
                  {service.number}
                </div>
              </div>
              <h2 className="text-xl font-extrabold text-sudabelt-navy leading-tight mb-3">
                {service.title}
              </h2>
              <p className="text-sm text-sudabelt-body leading-relaxed mb-4">{service.summary}</p>
              <ul className="space-y-1.5 text-xs text-sudabelt-navy/85 mb-5">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sudabelt-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={service.actionPath}
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sudabelt-green"
              >
                <span>{service.actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default FourServicesSection
