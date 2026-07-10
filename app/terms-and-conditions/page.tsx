import { Metadata } from 'next'
import Header from '@/components/header'
import PageHero from '@/components/page-hero'
import LegalLayout from '@/components/legal-layout'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Terms and Conditions | InsureConnects',
  description: 'Read our terms and conditions for using InsureConnects services.',
}

const sections = [
  {
    number: 1,
    title: 'Acceptance of Terms',
    content: 'By accessing and using the InsureConnects website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.',
  },
  {
    number: 2,
    title: 'License to Use Website',
    content: 'InsureConnects grants you a non-exclusive, non-transferable, revocable license to access and use the website and services for legitimate personal or business purposes. This license does not include the right to: (a) modify or copy materials; (b) use materials for commercial purposes; (c) transmit materials over any network; or (d) remove any copyright or proprietary notations.',
  },
  {
    number: 3,
    title: 'User Responsibilities',
    content: (
      <div className="space-y-4">
        <p>You agree that you will not use the InsureConnects website or services to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Transmit any unlawful, threatening, abusive, defamatory, obscene, or otherwise objectionable material</li>
          <li>Disrupt the normal flow of dialogue within our website</li>
          <li>Upload viruses or malicious code</li>
          <li>Collect or track personal information of others</li>
          <li>Spam or send unsolicited messages</li>
          <li>Violate any applicable laws or regulations</li>
        </ul>
      </div>
    ),
  },
  {
    number: 4,
    title: 'Insurance Information and Quotes',
    content: 'InsureConnects provides a platform to connect you with insurance agents. Insurance quotes are estimates only and are not binding unless formally accepted by an insurance company. Final policy terms, rates, and coverage depend on underwriting and company-specific requirements.',
  },
  {
    number: 5,
    title: 'No Professional Advice',
    content: 'InsureConnects does not provide insurance advice, recommendations, or guarantees regarding coverage or rates. Information on our website is for educational purposes only. You should consult with qualified insurance professionals to determine appropriate coverage for your specific situation.',
  },
  {
    number: 6,
    title: 'Third-Party Links and Content',
    content: 'InsureConnects may provide links to third-party websites for your convenience. We are not responsible for the accuracy, content, or practices of linked sites. Your use of third-party websites is subject to their terms and conditions.',
  },
  {
    number: 7,
    title: 'Limitation of Liability',
    content: 'To the fullest extent permitted by law, InsureConnects and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenue arising from your use of the website or services.',
  },
  {
    number: 8,
    title: 'Disclaimer of Warranties',
    content: 'The website and services are provided "as is" without warranties of any kind, either express or implied. InsureConnects disclaims all warranties, including merchantability, fitness for a particular purpose, and non-infringement.',
  },
  {
    number: 9,
    title: 'Indemnification',
    content: 'You agree to indemnify, defend, and hold harmless InsureConnects and its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including attorneys\' fees) arising from your use of the website or services, violation of these terms, or infringement of any intellectual property rights.',
  },
  {
    number: 10,
    title: 'Modification of Terms',
    content: 'InsureConnects reserves the right to modify these terms at any time. Changes will be effective when posted to the website. Your continued use of the website following the posting of revised terms means you accept and agree to the changes.',
  },
  {
    number: 11,
    title: 'Governing Law',
    content: 'These terms and conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts located in that state.',
  },
  {
    number: 12,
    title: 'Contact Information',
    content: 'For questions about these Terms and Conditions, please contact us at support@insureconnects.com or visit our Get in Touch section for additional contact options.',
  },
]

export default function TermsAndConditionsPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <PageHero
          title="Terms and Conditions"
          description="Please read these terms and conditions carefully before using InsureConnects services."
        />
        <LegalLayout sections={sections} />
      </main>
      <Footer />
    </>
  )
}
