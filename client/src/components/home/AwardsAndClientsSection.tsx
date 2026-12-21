import React, { useState } from 'react'
import { Link } from 'react-router'
import { HeaderTextReveal, SectionReveal, StaggerGrid, StaggerItem } from '../common/Reveal'

interface AwardItem {
  organization: string
  title: string
  imageUrl: string
}

const AWARDS_LIST: AwardItem[] = [
  {
    organization: 'Nigerian Healthcare Excellence Award',
    title: 'Healthcare Equipment Marketing Company of the Year (2019 Nominee).',
    imageUrl:
      'https://app.milanote.com/media/p/images/1X1qvB1Atzd936/rND/image.png?w=display',
  },
  {
    organization: 'The African Brands',
    title: "Africa's Best Medical Equipment Company Award 2023.",
    imageUrl:
      'https://app.milanote.com/media/p/images/1X1qKY1Atzd93c/Pny/image.png?w=400',
  },
  {
    organization: 'Nigerian Healthcare Excellence Award',
    title: 'Formal recognition from Gov. Babajide Sanwo-Olu of Lagos State.',
    imageUrl:
      'https://app.milanote.com/media/p/images/1X1re41Atzd93f/j2q/image.png?w=display',
  },
]

interface ClientLogoItem {
  name: string
  logoUrl: string
}

const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    name: 'Iwosan Lagoon Hospitals',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtD31curgbbB/YKr/image.png?w=400',
  },
  {
    name: 'Lagoon Hospitals Hygeia',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtEH1curgbbC/o3n/image.png?w=400',
  },
  {
    name: 'St. Charles Borromeo Hospital Onitsha',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtGW1curgbbD/oy8/image.png?w=400',
  },
  {
    name: 'St. Nicholas Hospital',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtI41curgbbE/sRF/image.png?w=400',
  },
  {
    name: 'Alliance Hospital Abuja',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtKW1curgbbF/JWD/image.png?w=display',
  },
  {
    name: 'Synlab Nigeria',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPu5X1curgbbR/lmN/image.png?w=400',
  },
  {
    name: 'Clina-Lancet Laboratories',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPu4Y1curgbbQ/C7e/image.png?w=400',
  },
  {
    name: 'Vcare Imaging & Diagnostics Centre',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPtXA1curgbbK/VIi/image.png?w=display',
  },
  {
    name: 'Body Affairs Diagnostics',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPu3T1curgbbP/TTp/image.png?w=display',
  },
  {
    name: 'Celltek Healthcare Medical Centre',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPu761curgbbS/pqM/image.png?w=400',
  },
  {
    name: 'Surjen Healthcare',
    logoUrl: 'https://app.milanote.com/media/p/images/1WPu8c1curgbbT/skd/image.png?w=display',
  },
]

const INNER_RING_LOGOS = CLIENT_LOGOS.slice(0, 4)
const OUTER_RING_LOGOS = CLIENT_LOGOS.slice(4)

const AwardsAndClientsSection: React.FC = () => {
  const [hoveredClient, setHoveredClient] = useState<string | null>(null)

  return (
    <section className="bg-sudabelt-surface py-20 lg:py-24 border-b border-sudabelt-border">
      <div className="sudabelt-container">
        {/* Part 1: 3 Verbatim Milanote Awards */}
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <HeaderTextReveal>
              <div className="w-5.5 h-0.75 bg-sudabelt-red rounded-mark mb-3" />
              <span className="text-eyebrow text-sudabelt-green">AWARDS &amp; RECOGNITIONS</span>
              <h2 className="text-section-heading text-sudabelt-navy mt-2">
                Recognized Excellence in Healthcare Delivery
              </h2>
            </HeaderTextReveal>

            <Link
              to="/resources/newsletters#awards"
              className="h-11 px-5 rounded-control border border-sudabelt-border bg-white hover:border-sudabelt-navy text-sudabelt-navy font-bold text-[12px] tracking-[0.06em] uppercase inline-flex items-center justify-center self-start sm:self-auto transition-colors"
            >
              SEE ALL AWARDS
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AWARDS_LIST.map((award) => (
              <StaggerItem key={award.title}>
                <div className="h-full group rounded-card bg-white border border-sudabelt-sage hover:border-sudabelt-green hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col transition-all duration-300">
                  <div className="h-57.5 bg-sudabelt-navy/3 p-5 flex items-center justify-center border-b border-sudabelt-header-border overflow-hidden">
                    <img
                      src={award.imageUrl}
                      alt={award.title}
                      loading="lazy"
                      className="max-h-49 w-auto object-contain rounded-badge group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-sudabelt-green">
                        {award.organization}
                      </span>
                      <h3 className="text-[17px] leading-6 font-bold text-sudabelt-navy group-hover:text-sudabelt-green transition-colors mt-2">
                        {award.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </SectionReveal>

        {/* Part 2: Healthus-style Orbital Circular Client Showcase with Ultrasound Coupling Video Backdrop */}
        <SectionReveal className="mt-16 pt-12 border-t border-sudabelt-border relative overflow-hidden rounded-3xl px-4 sm:px-8 pb-10">
          {/* Subtle Looping Ultrasound Coupling/Decoupling Background Video */}
          <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
            <video
              src="/videos/ultrasound-coupling.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-22"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(244,246,249,0.58) 0%, rgba(244,246,249,0.92) 76%, rgba(244,246,249,1) 100%)',
              }}
            />
          </div>

          <HeaderTextReveal className="relative z-10 text-center mb-6">
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-sudabelt-green">
              {'{ OUR CLIENTS }'}
            </span>
            <h3 className="text-[24px] sm:text-[30px] font-extrabold text-sudabelt-navy mt-1.5">
              Trusted by leading healthcare institutions
            </h3>
            <p className="text-[14px] text-sudabelt-muted mt-1.5 max-w-xl mx-auto">
              Serving Nigeria&apos;s foremost private hospitals, tertiary medical centres, and diagnostic networks.
            </p>
          </HeaderTextReveal>

          {/* Desktop & Tablet Compact Orbital Constellation (fits cleanly in viewport) */}
          <div className="relative z-10 hidden md:flex flex-col items-center justify-center">
            <div className="orbit-container relative w-112 lg:w-124 h-112 lg:h-124 flex items-center justify-center">
              {/* Subtle radial spoke lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180
                  const x2 = 250 + Math.cos(rad) * 215
                  const y2 = 250 + Math.sin(rad) * 215
                  return (
                    <line
                      key={deg}
                      x1="250"
                      y1="250"
                      x2={x2}
                      y2={y2}
                      stroke="#DCE1EB"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  )
                })}
              </svg>

              {/* Outer Orbital Ring (7 Client Institutions) */}
              <div className="orbit-ring-slow absolute w-96 lg:w-108 h-96 lg:h-108 rounded-full border border-dashed border-sudabelt-sage/75">
                {OUTER_RING_LOGOS.map((client, idx) => {
                  const angle = (idx / OUTER_RING_LOGOS.length) * Math.PI * 2 - Math.PI / 2
                  const radiusPct = 50
                  const leftPct = 50 + Math.cos(angle) * radiusPct
                  const topPct = 50 + Math.sin(angle) * radiusPct
                  const isHovered = hoveredClient === client.name

                  return (
                    <div
                      key={client.name}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredClient(client.name)}
                        onMouseLeave={() => setHoveredClient(null)}
                        onFocus={() => setHoveredClient(client.name)}
                        onBlur={() => setHoveredClient(null)}
                        title={client.name}
                        aria-label={client.name}
                        className={`orbit-ring-reverse w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-white border p-2.5 flex items-center justify-center shadow-sm transition-all duration-300 cursor-pointer ${
                          isHovered
                            ? 'border-sudabelt-green scale-115 shadow-lg ring-4 ring-sudabelt-green/15 z-20'
                            : 'border-sudabelt-sage hover:border-sudabelt-green'
                        }`}
                      >
                        <img
                          src={client.logoUrl}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-11 lg:max-h-12 w-auto max-w-full object-contain"
                        />
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Inner Orbital Ring (4 Client Institutions) */}
              <div className="orbit-ring-reverse absolute w-56 lg:w-64 h-56 lg:h-64 rounded-full border border-sudabelt-border/90">
                {INNER_RING_LOGOS.map((client, idx) => {
                  const angle = (idx / INNER_RING_LOGOS.length) * Math.PI * 2 + Math.PI / 4
                  const radiusPct = 50
                  const leftPct = 50 + Math.cos(angle) * radiusPct
                  const topPct = 50 + Math.sin(angle) * radiusPct
                  const isHovered = hoveredClient === client.name

                  return (
                    <div
                      key={client.name}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredClient(client.name)}
                        onMouseLeave={() => setHoveredClient(null)}
                        onFocus={() => setHoveredClient(client.name)}
                        onBlur={() => setHoveredClient(null)}
                        title={client.name}
                        aria-label={client.name}
                        className={`orbit-ring-slow w-15 h-15 lg:w-17 lg:h-17 rounded-full bg-white border p-2 flex items-center justify-center shadow-sm transition-all duration-300 cursor-pointer ${
                          isHovered
                            ? 'border-sudabelt-green scale-115 shadow-lg ring-4 ring-sudabelt-green/15 z-20'
                            : 'border-sudabelt-sage hover:border-sudabelt-green'
                        }`}
                      >
                        <img
                          src={client.logoUrl}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-9 lg:max-h-10 w-auto max-w-full object-contain"
                        />
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Center Sudabelt Hub with Pulsing Ripples */}
              <div className="relative z-10 flex items-center justify-center">
                <span className="absolute w-30 h-30 rounded-full border border-sudabelt-green/30 animate-hub-ripple pointer-events-none" />
                <span className="absolute w-26 h-26 rounded-full border border-sudabelt-blue/30 animate-hub-wave pointer-events-none" />
                <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full bg-white border-2 border-sudabelt-green/35 shadow-md flex flex-col items-center justify-center p-3 text-center">
                  <img
                    src="/images/brand/sudabelt-logo-primary.webp"
                    alt="Sudabelt Medical"
                    className="w-18 lg:w-21 h-auto object-contain"
                  />
                  <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.12em] text-sudabelt-green mt-0.5">
                    11+ Flagships
                  </span>
                </div>
              </div>
            </div>

            {/* Active Hovered Institution Indicator Pill */}
            <div className="mt-3 h-8 flex items-center justify-center">
              <span className="font-mono text-[11px] font-bold tracking-[0.06em] px-4 py-1 rounded-full bg-white border border-sudabelt-border text-sudabelt-navy shadow-2xs transition-all duration-200">
                {hoveredClient ? hoveredClient : 'Hover any orbiting partner to inspect'}
              </span>
            </div>
          </div>

          {/* Mobile Circular Badge Cluster */}
          <div className="relative z-10 md:hidden flex flex-col items-center gap-6">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-28 h-28 rounded-full border border-sudabelt-green/30 animate-hub-ripple pointer-events-none" />
              <div className="w-24 h-24 rounded-full bg-white border-2 border-sudabelt-green/35 shadow-sm flex items-center justify-center p-3">
                <img
                  src="/images/brand/sudabelt-logo-primary.webp"
                  alt="Sudabelt Medical"
                  className="w-20 h-auto object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3.5 w-full">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.name}
                  title={client.name}
                  className="aspect-square rounded-full bg-white border border-sudabelt-sage p-3 flex items-center justify-center shadow-2xs"
                >
                  <img
                    src={client.logoUrl}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-12 w-auto max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

export default AwardsAndClientsSection
