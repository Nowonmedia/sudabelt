import React, { useEffect, useRef, useState } from 'react'
import { MapPin, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { HeaderTextReveal, SectionReveal } from '../common/Reveal'
import OemPartnerGlobe, { type GlobePartnerMarker } from './OemPartnerGlobe'

interface OemPartnerItem extends GlobePartnerMarker {
  description: string
}

const OEM_PARTNERS: OemPartnerItem[] = [
  {
    name: 'GE HealthCare',
    category: 'Imaging & Life Care',
    locationLabel: 'Chicago, United States',
    lat: 41.8781,
    lng: -87.6298,
    description: 'Medical imaging and life care solutions',
  },
  {
    name: 'Baxter',
    category: 'Renal & Critical Care',
    locationLabel: 'Deerfield, Illinois, USA',
    lat: 42.1711,
    lng: -87.8445,
    description: 'Renal therapy and critical care',
  },
  {
    name: 'Abbott',
    category: 'Laboratory & Diagnostics',
    locationLabel: 'Abbott Park, Illinois, USA',
    lat: 42.3036,
    lng: -87.8964,
    description: 'Diagnostics, devices, pharmaceuticals',
  },
  {
    name: 'Terumo BCT',
    category: 'Blood Management & Cell Technologies',
    locationLabel: 'Lakewood, Colorado, USA',
    lat: 39.7047,
    lng: -105.0814,
    description: 'Blood management, apheresis, cell therapy',
  },
  {
    name: 'Fisher & Paykel',
    category: 'Respiratory & Neonatal Care',
    locationLabel: 'Auckland, New Zealand',
    lat: -36.8485,
    lng: 174.7633,
    description: 'Respiratory care, surgery, sleep apnea',
  },
  {
    name: 'Maccura',
    category: 'Laboratory & Diagnostics',
    locationLabel: 'Chengdu, China',
    lat: 30.5728,
    lng: 104.0668,
    description: 'Diagnostics, clinical chemistry, immunoassay',
  },
  {
    name: 'SWS Medical',
    category: 'Renal & Critical Care',
    locationLabel: 'Chongqing, China',
    lat: 29.563,
    lng: 106.5516,
    description: 'Renal care, hemodialysis equipment',
  },
  {
    name: 'EziSurg Medical',
    category: 'Minimally Invasive Surgery',
    locationLabel: 'Suzhou, China',
    lat: 31.2989,
    lng: 120.5853,
    description: 'Minimally invasive surgery, surgical stapling',
  },
]

const ISO_POLICY_POINTS = [
  'Implementing a Quality Management System that ensures compliance with ISO 9001:2015 requirements.',
  'Continually improving the Quality Management System as a framework for establishing and reviewing quality objectives to ensure process efficiency and effectiveness.',
  'Creating and ensuring quality awareness within the organisation on the importance of meeting customer, statutory, and regulatory requirements.',
  'Providing a conducive work environment that fosters innovative ideas.',
  'Ensuring quality delivery of services through modern technology.',
  'Developing a competent and dedicated workforce through regular OEM engineering certifications.',
  'Conducting all work to a high professional standard with technical and commercial integrity.',
]

const PILLAR_DIRECTIONS = [
  { x: -55, y: 0, rotate: -2 },
  { x: 55, y: 0, rotate: 2 },
  { x: -40, y: 40, rotate: -1.5 },
  { x: 40, y: 40, rotate: 1.5 },
  { x: 0, y: -45, rotate: 0 },
  { x: -50, y: -25, rotate: -2 },
  { x: 0, y: 55, rotate: 0 },
]

const BrandMilestonesSection: React.FC = () => {
  const [activeCertModal, setActiveCertModal] = useState<string | null>(null)
  const [activePartnerIdx, setActivePartnerIdx] = useState(0)
  const globeScrollRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: globeScrollRef,
    offset: ['start start', 'end end'],
  })

  // Scroll drives partner index when scrolling through the globe section
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      OEM_PARTNERS.length - 1,
      Math.max(0, Math.floor(latest * OEM_PARTNERS.length))
    )
    if (idx !== activePartnerIdx) {
      setActivePartnerIdx(idx)
    }
  })

  // Auto-scroll/cycle partner locations every 3s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePartnerIdx((prev) => (prev + 1) % OEM_PARTNERS.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [])

  // Clicking a dot scrolls smoothly to that partner's position in the section and activates it
  const handleSelectPartnerDot = (idx: number) => {
    setActivePartnerIdx(idx)
    if (globeScrollRef.current) {
      const el = globeScrollRef.current
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable > 0) {
        const targetTop =
          el.getBoundingClientRect().top +
          window.scrollY +
          ((idx + 0.35) / OEM_PARTNERS.length) * scrollable
        window.scrollTo({ top: targetTop, behavior: 'smooth' })
      }
    }
  }

  const activePartner = OEM_PARTNERS[activePartnerIdx]

  return (
    <section className="bg-white">
      {/* =================================================================== */}
      {/* IMMERSIVE DEEP-SPACE 3D EARTH GLOBE + FLOATING PARTNER TYPOGRAPHY   */}
      {/* =================================================================== */}
      <div
        ref={globeScrollRef}
        className="relative h-[300vh] bg-[#020611] text-white"
      >
        <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between py-4 sm:py-6 overflow-hidden">
          {/* Top Section Title */}
          <div className="sudabelt-container relative z-20 shrink-0">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.22em] text-sudabelt-blue mb-1">
                  GLOBAL OEM PARTNERSHIPS
                </p>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  Representing 8 Global Partners.
                </h2>
              </div>
              <span className="text-[11px] font-mono text-white/80 tracking-wider">
                {String(activePartnerIdx + 1).padStart(2, '0')} / 08 · Auto-rotating (3s)
              </span>
            </div>
          </div>

          {/* Full-bleed Deep-Space Starfield + Complete Round 3D Earth Globe */}
          <div className="absolute inset-0 z-0">
            <OemPartnerGlobe partners={OEM_PARTNERS} activeIndex={activePartnerIdx} />
          </div>

          {/* Subtle bottom gradient for crisp text contrast over the Earth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(2,6,17,0.88) 0%, rgba(2,6,17,0.45) 55%, rgba(2,6,17,0) 100%)',
            }}
          />

          {/* Floating Partner Typography & Dots Overlaid On Top of the Globe */}
          <div className="pointer-events-none relative z-20 mt-auto text-center px-4 pb-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePartner.name}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-3xl mx-auto"
                >
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-[#38BDF8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] block mb-1">
                    {activePartner.category}
                  </span>

                  <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)]">
                    {activePartner.name}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-white/95 font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span>{activePartner.locationLabel}</span>
                    <span className="text-white/50">→</span>
                    <span className="text-emerald-400 font-bold">Sudabelt · Lagos, Nigeria</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Clickable Partner Dots (Scrolls you directly to that partner) */}
              <div className="pointer-events-auto mt-3.5 flex items-center justify-center gap-2">
                {OEM_PARTNERS.map((partner, idx) => {
                  const isActive = idx === activePartnerIdx
                  return (
                    <button
                      key={partner.name}
                      type="button"
                      onClick={() => handleSelectPartnerDot(idx)}
                      aria-label={`Jump to ${partner.name}`}
                      title={`${String(idx + 1).padStart(2, '0')} · ${partner.name}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-9 bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.85)]'
                          : 'w-2 bg-white/40 hover:bg-white/80'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* ISO 9001:2015 CERTIFICATIONS & 7 ANIMATED PILLARS        */}
      {/* ======================================================== */}
      <div className="sudabelt-container py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl mb-12">
          <SectionReveal direction="up" delay={0.1}>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.75 bg-sudabelt-green rounded-xs" />
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-sudabelt-green">
                OFFICIAL ACCREDITATION
              </span>
            </div>
          </SectionReveal>

          <HeaderTextReveal className="mb-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sudabelt-navy tracking-tight leading-tight">
              Our ISO 9001:2015 Certifications
            </h2>
          </HeaderTextReveal>

          <SectionReveal direction="up" delay={0.2}>
            <p className="text-sudabelt-body text-base sm:text-lg leading-relaxed">
              Sudabelt Medical operates under full ISO 9001:2015 Quality Management System accreditation, verified and audited by Cognicert for medical equipment procurement, turnkey delivery, and biomedical lifecycle engineering.
            </p>
          </SectionReveal>
        </div>

        {/* Actual Certificate Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <SectionReveal direction="up" delay={0.2}>
            <div className="group bg-white rounded-2xl border border-sudabelt-border p-4 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300">
              <div
                className="relative cursor-pointer overflow-hidden rounded-xl bg-sudabelt-surface border border-sudabelt-border aspect-3/4 flex items-center justify-center"
                onClick={() => setActiveCertModal('/images/about/iso-9001-certificate.png')}
              >
                <img
                  src="/images/about/iso-9001-certificate.png"
                  alt="ISO 9001:2015 Certificate of Registration - Sudabelt Medical Company Limited"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="mt-4 pt-3 border-t border-sudabelt-border text-center">
                <h4 className="text-sm sm:text-base font-bold text-sudabelt-navy">
                  ISO 9001:2015 Certificate of Registration
                </h4>
                <p className="text-xs text-sudabelt-muted mt-1">
                  Cognicert Accreditation · Quality Management System
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="up" delay={0.3}>
            <div className="group bg-white rounded-2xl border border-sudabelt-border p-4 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300">
              <div
                className="relative cursor-pointer overflow-hidden rounded-xl bg-sudabelt-surface border border-sudabelt-border aspect-3/4 flex items-center justify-center"
                onClick={() => setActiveCertModal('/images/about/iso-audit-confirmation.png')}
              >
                <img
                  src="/images/about/iso-audit-confirmation.png"
                  alt="ISO Continual Improvement & Surveillance Confirmation Letter - Sudabelt Medical"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="mt-4 pt-3 border-t border-sudabelt-border text-center">
                <h4 className="text-sm sm:text-base font-bold text-sudabelt-navy">
                  Surveillance Audit &amp; Continual Improvement Confirmation
                </h4>
                <p className="text-xs text-sudabelt-muted mt-1">
                  Cognicert Certification Board · Compliance Endorsement
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Quality Policy & The 7 Pillars (Persistent Multi-Directional Spring Animations) */}
        <div className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-sudabelt-green-tint border border-sudabelt-green/20 overflow-hidden">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sudabelt-green block mb-2">
            ISO 9001:2015 QUALITY POLICY
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-sudabelt-navy mb-4">
            Our Seven Pillars of Quality Assurance
          </h3>
          <p className="text-sudabelt-body text-base sm:text-lg leading-relaxed mb-8">
            Quality is at the core of Sudabelt Medical's operations. From inception, the company has built its processes on the foundation of excellence, achieving and maintaining the ISO 9001:2015 Quality Management System (QMS) certification. This is a clear endorsement of Sudabelt's continuous commitment to delivering high-quality healthcare products and services while embracing global best practices. As outlined in the ISO 9001:2015 quality policy, Sudabelt is dedicated to:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mb-8">
            {ISO_POLICY_POINTS.map((point, idx) => {
              const dir = PILLAR_DIRECTIONS[idx % PILLAR_DIRECTIONS.length]
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: dir.x, y: dir.y, rotate: dir.rotate, scale: 0.94 }}
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    type: 'spring',
                    stiffness: 115,
                    damping: 16,
                    delay: idx * 0.06,
                  }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  className={`flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-sudabelt-border shadow-xs hover:border-sudabelt-green/60 hover:shadow-md transition-shadow ${
                    idx === 6 ? 'md:col-span-2' : ''
                  }`}
                >
                  <span className="w-8 h-8 rounded-full bg-sudabelt-green text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-sudabelt-navy font-semibold leading-relaxed">
                    {point}
                  </p>
                </motion.div>
              )
            })}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-sudabelt-border text-sm sm:text-base text-sudabelt-body leading-relaxed space-y-4">
            <p>
              These priorities are backed by substantial investment in staff training and development. Our employees are encouraged to take ownership of quality in every task, ensuring that both service delivery and internal processes meet the highest standards.
            </p>
            <p>
              In an industry that evolves with technological advancements, our team remains ahead through regular training, exposure to the latest tools, and strict adherence to standard operating procedures for consistency. At Sudabelt Medical, we believe quality healthcare starts with quality solutions. By upholding these principles, we continue to play our part in building healthier communities and consistently meeting and often surpassing international expectations.
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Certificate Full View */}
      {activeCertModal && (
        <div
          className="fixed inset-0 z-50 bg-sudabelt-navy/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveCertModal(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-sudabelt-border bg-sudabelt-surface">
              <span className="text-xs font-bold uppercase tracking-wider text-sudabelt-navy">
                Official ISO 9001:2015 Accreditation Document
              </span>
              <button
                type="button"
                onClick={() => setActiveCertModal(null)}
                className="w-8 h-8 rounded-full bg-white border border-sudabelt-border flex items-center justify-center text-sudabelt-navy hover:bg-sudabelt-surface transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto p-4 flex items-center justify-center">
              <img
                src={activeCertModal}
                alt="Accreditation Certificate Full"
                className="max-h-[75vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default BrandMilestonesSection
