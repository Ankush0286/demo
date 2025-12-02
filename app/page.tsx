import BentoGrid from '@/components/BentoGrid'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'
import FooterSection from '@/components/FooterSection'
import HeroSection from '@/components/HeroSection'
import LogoCarousel from '@/components/LogoCarousel'
import NavBarSection from '@/components/NavBarSection'
import UseCaseSection from '@/components/UseCaseSection'
import React from 'react'

const page = () => {
  return (
    <div>
      <NavBarSection/>
      <HeroSection/>
      <LogoCarousel/>
      <BentoGrid/>
      <UseCaseSection/>
      <CTASection/>
      <FAQSection/>
      <FooterSection/>
    </div>
  )
}

export default page