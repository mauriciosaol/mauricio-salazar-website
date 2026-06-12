import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ServicesSection } from '@/components/services-section'
import { ContactSection } from '@/components/contact-section'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <WhatsAppButton />
      <SiteFooter />
    </main>
  )
}
