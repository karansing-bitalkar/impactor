import { FileText } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing or using Impactor\'s services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time with notice provided to users.' },
  { title: '2. Description of Service', content: 'Impactor provides a cloud-based impact tracking, goal management, and analytics platform. We offer different subscription tiers with varying features. We reserve the right to modify, suspend, or discontinue any part of the service at any time.' },
  { title: '3. User Accounts', content: 'You must provide accurate and complete information when creating an account. You are responsible for maintaining the security of your account credentials. You must notify us immediately of any unauthorized use of your account. You may not share your account with others or create multiple accounts.' },
  { title: '4. Acceptable Use', content: 'You agree not to:\n\n• Use the service for any illegal purpose\n• Attempt to gain unauthorized access to our systems\n• Interfere with or disrupt the service\n• Transmit any viruses or malicious code\n• Scrape or harvest data without permission\n• Resell or commercially exploit the service without authorization' },
  { title: '5. Payment and Billing', content: 'Paid plans are billed in advance on a monthly or annual basis. All fees are non-refundable except as required by law. We reserve the right to change prices with 30 days notice. Failure to pay may result in service suspension.' },
  { title: '6. Intellectual Property', content: 'Impactor retains all intellectual property rights in the service, including software, design, trademarks, and content. You retain ownership of your data. By using our service, you grant us a limited license to use your data to provide and improve the service.' },
  { title: '7. Data and Privacy', content: 'Your use of our services is also governed by our Privacy Policy. We take data security seriously and implement industry-standard protections. In the event of a data breach, we will notify affected users as required by applicable law.' },
  { title: '8. Limitation of Liability', content: 'To the maximum extent permitted by law, Impactor shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability to you shall not exceed the amount paid by you in the 12 months preceding the claim.' },
  { title: '9. Termination', content: 'Either party may terminate this agreement at any time. Upon termination, your right to use the service ceases immediately. We may suspend your account for violation of these terms. You may export your data for 30 days following termination.' },
  { title: '10. Contact Information', content: 'For questions about these Terms, contact us at:\n\nlegal@impactor.io\n340 Pine Street, Suite 800\nSan Francisco, CA 94104' },
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-24 pb-12 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-3xl mx-auto px-4 pt-8">
          <FileText className="w-10 h-10 text-blue-400 mx-auto mb-4" />
          <h1 className="text-4xl font-display font-bold text-white mb-4">Terms & Conditions</h1>
          <p className="text-gray-300">Last updated: January 1, 2025</p>
          <p className="text-gray-400 mt-3 text-sm max-w-xl mx-auto">
            Please read these terms carefully before using our services. By using Impactor, you agree to these terms.
          </p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-6">
          {sections.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-display font-bold text-gray-900 mb-3">{s.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
