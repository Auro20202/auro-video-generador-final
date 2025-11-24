'use client'

import dynamicImport from 'next/dynamic'
import { CookieConsent } from '@/components/cookie-consent'

const Navbar = dynamicImport(() => import('@/components/navbar').then(mod => ({ default: mod.Navbar })), { ssr: false })
const HeroSection = dynamicImport(() => import('@/components/hero-section').then(mod => ({ default: mod.HeroSection })), { ssr: false })
const LogoMarquee = dynamicImport(() => import('@/components/logo-marquee').then(mod => ({ default: mod.LogoMarquee })), { ssr: false })
const HowItWorksSection = dynamicImport(() => import('@/components/how-it-works-section').then(mod => ({ default: mod.HowItWorksSection })), { ssr: false })
const BenefitsSection = dynamicImport(() => import('@/components/benefits-section').then(mod => ({ default: mod.BenefitsSection })), { ssr: false })
const PricingSection = dynamicImport(() => import('@/components/pricing-section').then(mod => ({ default: mod.PricingSection })), { ssr: false })
const TestimonialSection = dynamicImport(() => import('@/components/testimonial-section').then(mod => ({ default: mod.TestimonialSection })), { ssr: false })
const Footer = dynamicImport(() => import('@/components/footer').then(mod => ({ default: mod.Footer })), { ssr: false })

export const dynamic = 'force-dynamic'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-slate-50">
      <Navbar />
      <HeroSection />
      <LogoMarquee />
      <HowItWorksSection />
      <BenefitsSection />
      <PricingSection />
      <TestimonialSection />
      <Footer />
      <CookieConsent />
    </div>
  )
}
