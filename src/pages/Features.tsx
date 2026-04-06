import { Target, BarChart3, Users, Shield, Zap, TrendingUp, Bell, Globe, Lock, RefreshCw, Layers, Code2, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const featureGroups = [
  {
    category: 'Goal Management',
    icon: Target,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    features: [
      { name: 'SMART Goal Framework', desc: 'Set specific, measurable, achievable goals with our guided framework and AI suggestions.' },
      { name: 'Goal Hierarchies', desc: 'Connect individual goals to team and company objectives with visual alignment maps.' },
      { name: 'Progress Tracking', desc: 'Real-time progress updates with percentage tracking, check-ins, and milestones.' },
      { name: 'Goal Templates', desc: '50+ pre-built goal templates for every department and role type.' },
      { name: 'Priority Management', desc: 'Categorize goals by priority, category, and deadline with smart sorting.' },
      { name: 'Goal History', desc: 'Full audit trail and historical data for all goal changes and updates.' },
    ]
  },
  {
    category: 'Analytics & Reporting',
    icon: BarChart3,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    features: [
      { name: 'Impact Dashboard', desc: 'Beautiful real-time dashboards showing your team\'s most important metrics.' },
      { name: 'Custom Reports', desc: 'Build custom reports with drag-and-drop report builder, export to PDF/Excel.' },
      { name: 'Trend Analysis', desc: 'Spot patterns and trends with advanced time-series analytics and forecasting.' },
      { name: 'Benchmarking', desc: 'Compare performance against industry benchmarks and historical data.' },
      { name: 'Data Export', desc: 'Export all your data in CSV, Excel, JSON or connect via API.' },
      { name: 'Scheduled Reports', desc: 'Automatically email reports to stakeholders on daily, weekly, or monthly basis.' },
    ]
  },
  {
    category: 'Team Collaboration',
    icon: Users,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    features: [
      { name: 'Team Workspaces', desc: 'Dedicated workspaces for each team with shared goals, tasks, and resources.' },
      { name: 'Contribution Tracking', desc: 'See who contributed what and celebrate individual and team wins.' },
      { name: 'Comment & Mentions', desc: 'Rich text comments, @mentions, and threaded discussions on any goal or task.' },
      { name: 'Activity Feed', desc: 'Real-time activity stream showing all team actions and progress updates.' },
      { name: 'Team Meetings', desc: 'Built-in check-in meeting templates synced with your goal data.' },
      { name: 'Recognition System', desc: 'Celebrate milestones with automated kudos and team shoutouts.' },
    ]
  },
  {
    category: 'Security & Compliance',
    icon: Shield,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    features: [
      { name: 'SOC 2 Type II', desc: 'Fully certified with annual third-party audits and public trust report.' },
      { name: 'GDPR Compliance', desc: 'Full GDPR compliance with data residency options in EU, US, and APAC.' },
      { name: 'SSO / SAML', desc: 'Single sign-on with Okta, Azure AD, Google Workspace, and any SAML provider.' },
      { name: 'Role-Based Access', desc: 'Granular permissions with custom roles for every team structure.' },
      { name: 'Audit Logs', desc: 'Complete immutable audit trail of all actions for compliance and security.' },
      { name: '2FA & MFA', desc: 'Two-factor and multi-factor authentication for all user accounts.' },
    ]
  },
];

const integrations = ['Slack', 'Jira', 'Salesforce', 'HubSpot', 'Notion', 'GitHub', 'Asana', 'Zapier', 'Google Workspace', 'Microsoft Teams', 'Zoom', 'Trello'];

export default function Features() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-medium mb-6">
            <Zap className="w-3 h-3" />
            100+ features and growing
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-black text-white mb-6">
            Everything you need to<br /><span className="gradient-text">measure impact</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Impactor packs a comprehensive set of tools designed to help teams of all sizes track goals, measure progress, and deliver exceptional results.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xl">
            Start free trial <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quick Feature Highlights */}
      <section className="py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: TrendingUp, label: 'Impact Scoring', value: 'AI-powered' },
              { icon: Bell, label: 'Smart Alerts', value: 'Real-time' },
              { icon: Lock, label: 'Data Security', value: 'SOC 2 certified' },
              { icon: Globe, label: 'Integrations', value: '100+ apps' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
                <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs font-medium text-blue-600 mb-1">{item.value}</p>
                <p className="text-sm font-semibold text-gray-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Groups */}
      {featureGroups.map((group, gi) => (
        <section key={gi} className={`py-20 ${gi % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10">
              <div className={`w-10 h-10 ${group.bg} rounded-xl flex items-center justify-center`}>
                <group.icon className={`w-5 h-5 ${group.color}`} />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-900">{group.category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.features.map((f, i) => (
                <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 ${group.color} flex-shrink-0 mt-0.5`} />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">{f.name}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Integrations */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-display font-bold text-white">Integrates with your stack</h2>
          </div>
          <p className="text-gray-300 mb-10">Connect Impactor with 100+ tools your team already uses.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {integrations.map(app => (
              <div key={app} className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm font-medium hover:bg-white/20 transition-colors backdrop-blur-sm">
                {app}
              </div>
            ))}
          </div>
          <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xl mt-10">
            Get started free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
