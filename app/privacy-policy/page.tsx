import { Metadata } from 'next'
import Header from '@/components/header'
import PageHero from '@/components/page-hero'
import LegalLayout from '@/components/legal-layout'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | InsureConnects',
  description: 'Read our privacy policy to understand how we protect and handle your personal information.',
}

const sections = [
  {
    number: 1,
    title: 'Introduction',
    content: 'InsureConnects ("we," "us," "our," or "Company") respects the privacy of our users ("user" or "you"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.',
  },
  {
    number: 2,
    title: 'Information We Collect',
    content: (
      <div className="space-y-4">
        <p>We collect information you provide directly to us, such as:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Name, email address, and phone number</li>
          <li>Home address and property information</li>
          <li>Vehicle information for auto insurance quotes</li>
          <li>Insurance preferences and coverage needs</li>
          <li>Payment and billing information</li>
        </ul>
      </div>
    ),
  },
  {
    number: 3,
    title: 'How We Use Your Information',
    content: (
      <div className="space-y-4">
        <p>We use the information we collect to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Connect you with appropriate insurance agents</li>
          <li>Generate insurance quotes tailored to your needs</li>
          <li>Improve and personalize your user experience</li>
          <li>Process transactions and send related information</li>
          <li>Provide customer support and respond to inquiries</li>
          <li>Send promotional communications (with your consent)</li>
          <li>Comply with legal obligations</li>
        </ul>
      </div>
    ),
  },
  {
    number: 4,
    title: 'Sharing Your Information',
    content: 'We share your information with insurance agents in our network to provide quotes and services you request. We do not sell your personal information to third parties for their marketing purposes. We may share information when required by law or to protect our rights and safety.',
  },
  {
    number: 5,
    title: 'Data Security',
    content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
  },
  {
    number: 6,
    title: 'Cookies and Tracking Technologies',
    content: 'We use cookies and similar tracking technologies to enhance your experience on our website. These tools help us understand how you use our site, remember your preferences, and provide targeted content. You can control cookie settings through your browser.',
  },
  {
    number: 7,
    title: 'Your Privacy Rights',
    content: 'Depending on your location, you may have rights including: the right to access your personal information, the right to correct inaccurate data, the right to request deletion of your information, and the right to opt-out of certain data processing activities.',
  },
  {
    number: 8,
    title: 'Third-Party Links',
    content: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites. We encourage you to review their privacy policies before sharing your information.',
  },
  {
    number: 9,
    title: 'Children\'s Privacy',
    content: 'Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal information, we will take steps to delete such information promptly.',
  },
  {
    number: 10,
    title: 'Changes to This Privacy Policy',
    content: 'We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of material changes by posting the updated policy on our website.',
  },
  {
    number: 11,
    title: 'Contact Us',
    content: 'If you have questions about this Privacy Policy or our privacy practices, please contact us at support@insureconnects.com or visit our Get in Touch section for other contact options.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero
          title="Privacy Policy"
          description="Learn how InsureConnects collects, uses, and protects your personal information."
        />
        <LegalLayout sections={sections} />
      </main>
      <Footer />
    </>
  )
}
