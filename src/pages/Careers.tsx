import { Briefcase, MapPin, Clock, ArrowRight, Users, Zap, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const openRoles = [
  { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Remote / SF', type: 'Full-time', level: 'Senior' },
  { title: 'Product Designer', dept: 'Design', location: 'Remote', type: 'Full-time', level: 'Mid-Senior' },
  { title: 'Backend Engineer (Go)', dept: 'Engineering', location: 'Remote / SF', type: 'Full-time', level: 'Senior' },
  { title: 'Head of Marketing', dept: 'Marketing', location: 'San Francisco', type: 'Full-time', level: 'Leadership' },
  { title: 'Customer Success Manager', dept: 'Customer Success', location: 'Remote (US)', type: 'Full-time', level: 'Mid' },
  { title: 'Data Scientist', dept: 'Data', location: 'Remote', type: 'Full-time', level: 'Senior' },
  { title: 'Enterprise Account Executive', dept: 'Sales', location: 'New York / Remote', type: 'Full-time', level: 'Senior' },
  { title: 'DevOps / Platform Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time', level: 'Senior' },
];

const perks = [
  { icon: Zap, title: 'Competitive Salary', desc: 'Top-of-market comp with equity for all full-time employees.' },
  { icon: Heart, title: 'Health & Wellness', desc: 'Full medical, dental, vision coverage + $100/mo wellness budget.' },
  { icon: Users, title: 'Remote First', desc: 'Work from anywhere. We support 40+ countries.' },
  { icon: Briefcase, title: 'Learning Budget', desc: '$2,000/year for courses, conferences, and books.' },
  { icon: Clock, title: 'Flexible Hours', desc: 'Async-first culture. Work when you\'re most productive.' },
  { icon: MapPin, title: 'Office Hubs', desc: 'Access to co-working spaces in 20+ cities worldwide.' },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-medium mb-6">
            <Briefcase className="w-3 h-3" />
            We're hiring
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-black text-white mb-6">
            Join us in building<br /><span className="gradient-text">the future of work</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We're a team of passionate builders creating tools that help people achieve their most ambitious goals. Come build with us.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Why join Impactor?</h2>
            <p className="text-gray-500">We take care of our team so our team can take care of our customers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-gray-500">{openRoles.length} roles available across all departments</p>
          </div>
          <div className="space-y-3">
            {openRoles.map((role, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{role.dept}</span>
                    <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded">{role.level}</span>
                  </div>
                  <h3 className="font-display font-semibold text-gray-900">{role.title}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <MapPin className="w-3 h-3" />{role.location}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />{role.type}
                    </span>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity flex-shrink-0">
                  Apply Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm">Don't see the right role?</p>
            <Link to="/contact" className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm mt-2 hover:text-blue-700">
              Send us your resume anyway <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
