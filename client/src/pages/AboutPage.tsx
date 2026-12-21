import React, { useEffect } from 'react'
import AboutHeroSection from '../components/about/AboutHeroSection'
import OurStorySection from '../components/about/OurStorySection'
import CompanyProfileCtaBar from '../components/about/CompanyProfileCtaBar'
import BrandMilestonesSection from '../components/about/BrandMilestonesSection'
import CareStandardSection from '../components/about/CareStandardSection'
import AboutRecognitionSection from '../components/about/AboutRecognitionSection'
import TeamSection from '../components/about/TeamSection'
import PreFooterCTA from '../components/common/PreFooterCTA'

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    document.title = 'About Us | Sudabelt Medical'
  }, [])

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Section with Team Photo + Content Slider + Green Metric Bar */}
      <AboutHeroSection />

      {/* 2. Horizontal Timeline: Our Story, Vision, Mission & Milestones */}
      <OurStorySection />

      {/* 3. Company Profile Download CTA Bar */}
      <CompanyProfileCtaBar />

      {/* 4. Partnerships 3D Earth Globe (Scroll-Driven) + ISO Certifications & 7 Pillars */}
      <BrandMilestonesSection />

      {/* 5. The C.A.R.E. Standard Bento Grid (After Globe Section) */}
      <CareStandardSection />

      {/* 6. Awards & Government Recognition on Dark Navy Backdrop */}
      <AboutRecognitionSection />

      {/* 7. Leadership Team Behind Sudabelt with Circular Avatars & Bios */}
      <TeamSection />

      {/* 8. Pre-Footer Common CTA */}
      <PreFooterCTA />
    </div>
  )
}

export default AboutPage
