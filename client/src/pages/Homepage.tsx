import React from 'react'
import HeroSection from '../components/home/HeroSection'
import PartnerSlider from '../components/home/PartnerSlider'
import ExecutiveMessageSection from '../components/home/ExecutiveMessageSection'
import TurnkeyPillarsSection from '../components/home/TurnkeyPillarsSection'
import ProductsByCategorySection from '../components/home/ProductsByCategorySection'
import ComparisonTeaserSection from '../components/home/ComparisonTeaserSection'
import FeaturedProjectSection from '../components/home/FeaturedProjectSection'
import AwardsAndClientsSection from '../components/home/AwardsAndClientsSection'
import LatestNewslettersSection from '../components/home/LatestNewslettersSection'
import NigeriaDeliveryNetworkSection from '../components/home/NigeriaDeliveryNetworkSection'
import CircuitThreadConnector from '../components/home/CircuitThreadConnector'
import PreFooterCTA from '../components/common/PreFooterCTA'

const Homepage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <PartnerSlider />
      <CircuitThreadConnector
        label="Executive Vision"
        bgTopClass="bg-white"
        bgBottomClass="bg-sudabelt-surface"
      />
      <ExecutiveMessageSection />
      <CircuitThreadConnector
        label="Turnkey Model"
        bgTopClass="bg-sudabelt-surface"
        bgBottomClass="bg-white"
      />
      <TurnkeyPillarsSection />
      <CircuitThreadConnector
        label="Clinical Portfolio"
        bgTopClass="bg-white"
        bgBottomClass="bg-white"
        accentColor="blue"
      />
      <ProductsByCategorySection />
      <CircuitThreadConnector
        label="Quality Benchmark"
        bgTopClass="bg-white"
        bgBottomClass="bg-sudabelt-green-tint"
      />
      <ComparisonTeaserSection />
      <FeaturedProjectSection />
      <CircuitThreadConnector
        label="Recognition & Clients"
        bgTopClass="bg-sudabelt-navy"
        bgBottomClass="bg-sudabelt-surface"
        accentColor="blue"
      />
      <AwardsAndClientsSection />
      <CircuitThreadConnector
        label="Insights"
        bgTopClass="bg-sudabelt-surface"
        bgBottomClass="bg-white"
      />
      <LatestNewslettersSection />
      <CircuitThreadConnector
        label="National Reach"
        bgTopClass="bg-white"
        bgBottomClass="bg-[#F9FBFD]"
      />
      <NigeriaDeliveryNetworkSection />
      <PreFooterCTA />
    </div>
  )
}

export default Homepage
