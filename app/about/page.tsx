import { Metadata } from 'next'
import Header from '@/components/header'
import PageHero from '@/components/page-hero'
import Footer from '@/components/footer'
import AboutContent from '@/components/about-content'

export const metadata: Metadata = {
  title: 'About Us | InsureConnects',
  description: 'Learn about InsureConnects and our mission to connect you with trusted insurance agents.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero
          eyebrow="Our Story"
          title="About InsureConnects"
          description="We believe everyone deserves access to quality insurance and expert guidance. InsureConnects bridges the gap between consumers and trusted insurance professionals."
        />
        <AboutContent />
      </main>
      <Footer />
    </>
  )
}
