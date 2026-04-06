import { Check, Zap, Building2, Globe, ArrowRight, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    desc: 'Perfect for individuals just getting started with goal tracking.',
    icon: Zap,
    color: 'text-gray-700',
    border: 'border-gray-200',
    features: [
      'Up to 10 active goals',
      '1 workspace',
      'Basic analytics dashboard',
      'Email notifications',
      'Mobile app access',
      '5GB storage',
      'Community support',
    ],
    cta: 'Get started free',
    ctaStyle: 'border border-gray-200 text-gray-700 hover:bg-gray-50',
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per user/month',
    desc: 'For growing teams ready to scale their impact tracking.',
    icon: Building2,
    color: 'text-blue-600',
    border: 'border-blue-500',
    badge: 'Most Popular',
    features: [
      'Unlimited goals',
      'Up to 25 team members',
      'Advanced analytics & reports',
      'Custom dashboards',
      'Slack & Jira integration',
      'Priority notifications',
      '50GB storage',
      'Priority email support',
      'Goal templates library',
      'CSV/Excel export',
    ],
    cta: 'Start free trial',
    ctaStyle: 'gradient-bg text-white hover:opacity-90',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored for your team',
    desc: 'Enterprise-grade features for large organizations.',
    icon: Globe,
    color: 'text-violet-600',
    border: 'border-violet-200',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      'Custom integrations & API',
      'SSO / SAML authentication',
      'Advanced role management',
      'Dedicated success manager',
      'Unlimited storage',
      '24/7 phone & chat support',
      'Custom SLA',
      'On-premise deployment option',
      'Audit logs & compliance',
      'Custom contracts & billing',
    ],
    cta: 'Contact sales',
    ctaStyle: 'border border-violet-200 text-violet-700 hover:bg-violet-50',
  },
];

const faqs = [
  { q: 'Can I change plans at any time?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.' },
  { q: 'Is there a free trial?', a: 'All paid plans come with a 14-day free trial. No credit card required to start.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.' },
  { q: 'Can I export my data?', a: 'Yes, you can export all your data at any time in CSV, Excel, or JSON format.' },
  { q: 'Do you offer discounts for nonprofits or education?', a: 'Yes! We offer 50% discounts for verified nonprofits and educational institutions. Contact us to apply.' },
  { q: 'What happens when my trial ends?', a: 'You\'ll be prompted to choose a plan. If you don\'t, you\'ll be moved to the free Starter plan and your data is preserved.' },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium mb-6">
            Simple, transparent pricing
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-black text-gray-900 mb-4">
            Pricing that scales with you
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-8 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {plans.map((plan, i) => (
              <div key={i} className={`relative bg-white rounded-2xl border-2 ${plan.border} shadow-sm ${i === 1 ? 'shadow-xl scale-105' : ''} p-7 hover:shadow-lg transition-shadow`}>
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 gradient-bg text-white text-xs font-semibold rounded-full shadow-md">
                    {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <div className={`w-10 h-10 ${i === 1 ? 'gradient-bg' : 'bg-gray-100'} rounded-xl flex items-center justify-center mb-4`}>
                    <plan.icon className={`w-5 h-5 ${i === 1 ? 'text-white' : plan.color}`} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900">{plan.name}</h3>
                  <div className="mt-2 mb-1">
                    <span className={`text-4xl font-display font-black ${plan.color}`}>{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-gray-400 text-sm ml-1">/ month</span>}
                  </div>
                  <p className="text-xs text-gray-400">{plan.period}</p>
                  <p className="text-sm text-gray-500 mt-3">{plan.desc}</p>
                </div>

                <Link
                  to={plan.name === 'Enterprise' ? '/contact' : '/register'}
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${plan.ctaStyle}`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 ${i === 1 ? 'text-blue-600' : 'text-emerald-500'} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <h2 className="text-2xl font-display font-bold text-gray-900">Frequently Asked Questions</h2>
            </div>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Start tracking your impact today</h2>
          <p className="text-gray-300 mb-8">14-day free trial on all paid plans. Cancel anytime. No credit card required.</p>
          <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xl">
            Get started free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
