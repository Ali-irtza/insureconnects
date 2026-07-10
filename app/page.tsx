import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import HowItWorks from '@/components/how-it-works'
import StatsStrip from '@/components/stats-strip'
import InsuranceCards from '@/components/insurance-cards'
import Testimonials from '@/components/testimonials'
import FAQSection from '@/components/faq-section'
import FinalCTA from '@/components/final-cta'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="bg-white">
      <Header />
      <HeroSection />
      <HowItWorks />
      <StatsStrip />
      <InsuranceCards />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
      <ContactSection />
      <Footer />
    </main>
  )
}
