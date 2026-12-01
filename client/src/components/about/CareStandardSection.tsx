import React, { useState } from 'react'
import { HeaderTextReveal, SectionReveal } from '../common/Reveal'

type CareCard = 'C' | 'A' | 'R' | 'E' | null

const CareStandardSection: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<CareCard>(null)

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-sudabelt-surface border-y border-sudabelt-border">
      <div className="sudabelt-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <SectionReveal direction="up" delay={0.1}>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.75 bg-sudabelt-red rounded-xs" />
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-sudabelt-green">
                Core Values
              </span>
            </div>
          </SectionReveal>

          <HeaderTextReveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-sudabelt-navy tracking-tight">
              The C.A.R.E. Standard.
            </h2>
          </HeaderTextReveal>
        </div>

        {/* Bento Grid: Pure flex-grow transitions (zero width/border conflict -> 60fps smooth) */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {/* Top Row: C & A */}
          <SectionReveal direction="up" delay={0.15}>
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch">
              {/* Card C */}
              <div
                onMouseEnter={() => setHoveredCard('C')}
                onMouseLeave={() => setHoveredCard(null)}
                className={`min-w-0 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-65 sm:min-h-72.5 border relative overflow-hidden transition-[flex-grow,background-color,color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-card sm:rounded-r-none sm:rounded-l-card cursor-pointer ${
                  hoveredCard === 'C'
                    ? 'sm:flex-[1.65] bg-sudabelt-green text-white border-sudabelt-green shadow-xl'
                    : hoveredCard === 'A'
                      ? 'sm:flex-[0.85] bg-white text-sudabelt-navy border-sudabelt-border shadow-xs'
                      : 'sm:flex-[1] bg-sudabelt-navy text-white border-sudabelt-navy shadow-sm'
                }`}
              >
                <div>
                  <div className="text-5xl sm:text-6xl font-black font-mono leading-none">
                    C
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-5 tracking-tight">
                    Commitment
                  </h3>
                </div>

                <p
                  className={`mt-4 text-base sm:text-[16.5px] leading-relaxed transition-colors duration-300 ${
                    hoveredCard === 'A' ? 'text-sudabelt-body' : 'text-white/90'
                  }`}
                >
                  We are dedicated to improving healthcare outcomes and delivering excellence in everything we do.
                </p>
              </div>

              {/* Card A */}
              <div
                onMouseEnter={() => setHoveredCard('A')}
                onMouseLeave={() => setHoveredCard(null)}
                className={`min-w-0 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-65 sm:min-h-72.5 border relative overflow-hidden transition-[flex-grow,background-color,color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-card sm:rounded-l-none sm:rounded-r-card cursor-pointer ${
                  hoveredCard === 'A'
                    ? 'sm:flex-[1.85] bg-[#0A6FC0] text-white border-[#0A6FC0] shadow-xl'
                    : hoveredCard === 'C'
                      ? 'sm:flex-[1] bg-sudabelt-navy text-white border-sudabelt-navy shadow-sm'
                      : 'sm:flex-[1.5] bg-white text-sudabelt-navy border-sudabelt-border shadow-xs'
                }`}
              >
                <div>
                  <div className="text-5xl sm:text-6xl font-black font-mono leading-none">
                    A
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-5 tracking-tight">
                    Accountability
                  </h3>
                </div>

                <p
                  className={`mt-4 text-base sm:text-[16.5px] leading-relaxed transition-colors duration-300 ${
                    hoveredCard === 'A' || hoveredCard === 'C'
                      ? 'text-white/90'
                      : 'text-sudabelt-body'
                  }`}
                >
                  We take ownership of our responsibilities and remain transparent in our actions.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Bottom Row: R & E */}
          <SectionReveal direction="up" delay={0.25}>
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-stretch">
              {/* Card R */}
              <div
                onMouseEnter={() => setHoveredCard('R')}
                onMouseLeave={() => setHoveredCard(null)}
                className={`min-w-0 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-65 sm:min-h-72.5 border relative overflow-hidden transition-[flex-grow,background-color,color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-card sm:rounded-r-none sm:rounded-l-card cursor-pointer ${
                  hoveredCard === 'R'
                    ? 'sm:flex-[1.85] bg-sudabelt-navy text-white border-sudabelt-navy shadow-xl'
                    : hoveredCard === 'E'
                      ? 'sm:flex-[1] bg-sudabelt-green text-white border-sudabelt-green shadow-sm'
                      : 'sm:flex-[1.5] bg-white text-sudabelt-navy border-sudabelt-border shadow-xs'
                }`}
              >
                <div>
                  <div className="text-5xl sm:text-6xl font-black font-mono leading-none">
                    R
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-5 tracking-tight">
                    Reliability
                  </h3>
                </div>

                <p
                  className={`mt-4 text-base sm:text-[16.5px] leading-relaxed transition-colors duration-300 ${
                    hoveredCard === 'R' || hoveredCard === 'E'
                      ? 'text-white/90'
                      : 'text-sudabelt-body'
                  }`}
                >
                  We build trust through consistency, quality service, and dependable partnerships.
                </p>
              </div>

              {/* Card E */}
              <div
                onMouseEnter={() => setHoveredCard('E')}
                onMouseLeave={() => setHoveredCard(null)}
                className={`min-w-0 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-65 sm:min-h-72.5 border relative overflow-hidden transition-[flex-grow,background-color,color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-card sm:rounded-l-none sm:rounded-r-card cursor-pointer ${
                  hoveredCard === 'E'
                    ? 'sm:flex-[1.65] bg-[#0A6FC0] text-white border-[#0A6FC0] shadow-xl'
                    : hoveredCard === 'R'
                      ? 'sm:flex-[0.85] bg-white text-sudabelt-navy border-sudabelt-border shadow-xs'
                      : 'sm:flex-[1] bg-sudabelt-green text-white border-sudabelt-green shadow-sm'
                }`}
              >
                <div>
                  <div className="text-5xl sm:text-6xl font-black font-mono leading-none">
                    E
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mt-5 tracking-tight">
                    Efficiency
                  </h3>
                </div>

                <p
                  className={`mt-4 text-base sm:text-[16.5px] leading-relaxed transition-colors duration-300 ${
                    hoveredCard === 'R' ? 'text-sudabelt-body' : 'text-white/90'
                  }`}
                >
                  We continuously optimize processes to deliver timely, cost-effective, and sustainable solutions.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

export default CareStandardSection
