import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import HowItWorks from '@/components/how-it-works'
import InsuranceCards from '@/components/insurance-cards'
import TrustSection from '@/components/trust-section'
import FAQSection from '@/components/faq-section'
import FinalCTA from '@/components/final-cta'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="bg-white">
      <Header />
      <HeroSection />
      <HowItWorks />
      <InsuranceCards />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
