import { Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const sections = [
  { title: 'Information We Collect', content: 'We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support. This includes:\n\n• Account information (name, email, company, role)\n• Usage data and activity logs\n• Communications you send us\n• Payment information (processed securely by Stripe)\n• Device and browser information\n• IP addresses and geolocation data' },
  { title: 'How We Use Your Information', content: 'We use the information we collect to:\n\n• Provide, maintain, and improve our services\n• Process transactions and send related information\n• Send technical notices, updates, and support messages\n• Respond to your comments and questions\n• Monitor and analyze usage patterns and trends\n• Detect and prevent fraudulent transactions and abuse\n• Personalize your experience on the platform' },
  { title: 'Information Sharing', content: 'We do not sell, trade, or rent your personal information to third parties. We may share information with:\n\n• Service providers who assist in our operations\n• Business partners with your consent\n• Law enforcement when required by law\n• Other parties with your explicit consent\n\nAll third-party service providers are required to maintain the confidentiality of your information.' },
  { title: 'Data Security', content: 'We implement industry-standard security measures to protect your information:\n\n• AES-256 encryption for data at rest\n• TLS 1.3 for data in transit\n• SOC 2 Type II certified infrastructure\n• Regular third-party security audits\n• Two-factor authentication available\n• Role-based access controls' },
  { title: 'Data Retention', content: 'We retain your personal data for as long as your account is active or as needed to provide services. You can request deletion of your account and associated data at any time. After account deletion, we may retain certain information for up to 90 days for fraud prevention and legal compliance purposes.' },
  { title: 'Your Rights (GDPR)', content: 'If you are located in the European Economic Area, you have the right to:\n\n• Access your personal data\n• Correct inaccurate data\n• Request erasure of your data\n• Object to processing\n• Data portability\n• Withdraw consent at any time\n\nTo exercise these rights, contact us at privacy@impactor.io' },
  { title: 'Cookies', content: 'We use cookies and similar technologies to improve your experience. You can control cookies through your browser settings. We use:\n\n• Essential cookies (required for functionality)\n• Analytics cookies (to understand usage)\n• Preference cookies (to remember your settings)\n\nYou can opt out of non-essential cookies at any time.' },
  { title: 'Contact Us', content: 'If you have questions about this Privacy Policy or our privacy practices, please contact us:\n\nImpactor Privacy Team\nEmail: privacy@impactor.io\n340 Pine Street, Suite 800\nSan Francisco, CA 94104\n\nWe will respond to all privacy-related inquiries within 30 days.' },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-24 pb-12 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-3xl mx-auto px-4 pt-8">
          <Shield className="w-10 h-10 text-blue-400 mx-auto mb-4" />
          <h1 className="text-4xl font-display font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-300">Last updated: January 1, 2025</p>
          <p className="text-gray-400 mt-3 text-sm max-w-xl mx-auto">
            At Impactor, we take privacy seriously. This policy explains how we collect, use, and protect your personal information.
          </p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {sections.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-display font-bold text-gray-900 mb-4">{s.title}</h2>
              <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{s.content}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
