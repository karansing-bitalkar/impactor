import { Link } from 'react-router-dom';
import {
  ArrowRight, Target, TrendingUp, Users, BarChart3, CheckCircle, Star,
  Zap, Shield, Globe, Award, ChevronRight, Play, ArrowUpRight
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const stats = [
  { value: '10K+', label: 'Active Teams' },
  { value: '98%', label: 'Goal Achievement' },
  { value: '4.9★', label: 'User Rating' },
  { value: '150+', label: 'Countries' },
];

const features = [
  { icon: Target, title: 'Smart Goal Tracking', desc: 'Set SMART goals with real-time progress tracking, milestones, and intelligent notifications that keep your team aligned.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: BarChart3, title: 'Deep Analytics', desc: 'Comprehensive dashboards and reports that turn raw data into actionable insights for better decision-making.', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Users, title: 'Team Collaboration', desc: 'Unite your team around shared goals, track contributions, and celebrate milestones together in real-time.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Shield, title: 'Enterprise Security', desc: 'SOC 2 Type II certified, GDPR compliant with SSO, audit logs, and role-based access control built-in.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: TrendingUp, title: 'Impact Measurement', desc: 'Quantify and communicate your team\'s impact with customizable KPIs and automated impact scoring.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: Globe, title: 'Global Integrations', desc: 'Connect with 100+ tools including Slack, Salesforce, Jira, Notion, and your entire existing workflow.', color: 'text-cyan-600', bg: 'bg-cyan-50' },
];

const testimonials = [
  { name: 'Sarah Chen', title: 'VP of Product, Stripe', quote: 'Impactor transformed how we measure team success. We achieved 40% higher goal completion in just one quarter.', rating: 5, avatar: 'SC' },
  { name: 'Marcus Williams', title: 'CEO, GreenPath', quote: 'Finally a platform that connects individual contributions to company-wide impact. Absolutely game-changing.', rating: 5, avatar: 'MW' },
  { name: 'Priya Sharma', title: 'Head of Operations, Notion', quote: 'The analytics are incredible. We now have complete visibility into what\'s actually moving the needle.', rating: 5, avatar: 'PS' },
];

const logos = ['Stripe', 'Notion', 'Linear', 'Vercel', 'Figma', 'HubSpot'];

const howItWorks = [
  { step: '01', title: 'Set Your Goals', desc: 'Define SMART goals at individual, team, or company level with customizable categories and success metrics.' },
  { step: '02', title: 'Track Progress', desc: 'Update progress in real-time, log activities, and get intelligent nudges to keep momentum going.' },
  { step: '03', title: 'Measure Impact', desc: 'Analyze outcomes, generate reports, and share your impact story with stakeholders and leadership.' },
];

const benefits = [
  'Role-based dashboards for every team member',
  'Real-time progress tracking and alerts',
  'Automated impact reports and analytics',
  'Unlimited goals, projects, and tasks',
  'Team collaboration and contribution tracking',
  'Enterprise-grade security and compliance',
  'API access and 100+ integrations',
  '24/7 dedicated support',
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-violet-950" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 25% 50%, #3b82f6 0%, transparent 50%),
                            radial-gradient(circle at 75% 50%, #8b5cf6 0%, transparent 50%)`
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-medium mb-8 backdrop-blur-sm">
            <Zap className="w-3 h-3 text-amber-400" />
            Now with AI-powered impact scoring
            <ArrowRight className="w-3 h-3" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black text-white mb-6 leading-tight">
            Track Goals.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Measure Impact.
            </span>
            <br />
            Drive Results.
          </h1>

          <p className="text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Impactor is the all-in-one platform for goal achievement and impact tracking. 
            Built for individuals, teams, and organizations who demand measurable results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/register"
              className="flex items-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xl group"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/features"
              className="flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <Play className="w-4 h-4" />
              Watch Demo
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <p className="text-2xl font-display font-bold text-white">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-400 mb-8">TRUSTED BY TEAMS AT THE WORLD'S BEST COMPANIES</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos.map(logo => (
              <div key={logo} className="text-gray-300 font-display font-bold text-xl hover:text-gray-600 transition-colors cursor-default">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium mb-4">
              <Award className="w-3 h-3" />
              Everything you need
            </div>
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
              Built for high-performance teams
            </h2>
            <p className="text-gray-500 text-lg">
              Every feature is designed to help you measure what matters and achieve your most ambitious goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className={`w-11 h-11 ${f.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">How Impactor works</h2>
            <p className="text-gray-500">Get up and running in minutes. Start seeing results in days.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-transparent z-0" />
                )}
                <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm z-10">
                  <div className="text-4xl font-display font-black gradient-text mb-4">{step.step}</div>
                  <h3 className="font-display font-semibold text-gray-900 text-xl mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">Loved by teams worldwide</h2>
            <p className="text-gray-500">See what industry leaders are saying about Impactor.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-medium mb-6">
                <Award className="w-3 h-3" />
                Why choose Impactor?
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">
                Everything to take your impact to the next level
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Impactor brings together goal tracking, team collaboration, and deep analytics in one powerful platform. No more spreadsheets, no more guessing — just clear, measurable results.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Start for free <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            Ready to drive real impact?
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Join 10,000+ teams already using Impactor to achieve their goals. Free 14-day trial, no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="flex items-center gap-2 px-8 py-4 gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg text-lg"
            >
              Get started free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/pricing"
              className="px-8 py-4 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors text-lg"
            >
              View pricing
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">No credit card required · 14-day free trial · Cancel anytime</p>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
