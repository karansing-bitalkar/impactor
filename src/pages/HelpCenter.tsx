import { useState } from 'react';
import { Search, Book, MessageCircle, Video, ChevronRight, HelpCircle, Zap, Users, BarChart3 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const categories = [
  { icon: Zap, title: 'Getting Started', count: 12, color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Users, title: 'Team Management', count: 8, color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: BarChart3, title: 'Analytics & Reports', count: 15, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Book, title: 'Goal Setting', count: 10, color: 'text-amber-600', bg: 'bg-amber-50' },
];

const articles = [
  { title: 'How to set your first SMART goal', category: 'Getting Started', time: '3 min read', popular: true },
  { title: 'Inviting team members to your workspace', category: 'Team Management', time: '2 min read', popular: true },
  { title: 'Understanding your impact score', category: 'Analytics & Reports', time: '4 min read', popular: true },
  { title: 'Setting up role-based permissions', category: 'Team Management', time: '5 min read', popular: false },
  { title: 'How to create custom dashboards', category: 'Analytics & Reports', time: '6 min read', popular: false },
  { title: 'Connecting your first integration', category: 'Getting Started', time: '4 min read', popular: false },
  { title: 'Exporting your data and reports', category: 'Analytics & Reports', time: '3 min read', popular: false },
  { title: 'Setting up goal milestones', category: 'Goal Setting', time: '4 min read', popular: true },
];

export default function HelpCenter() {
  const [query, setQuery] = useState('');
  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-3xl mx-auto px-4 pt-8">
          <HelpCircle className="w-10 h-10 text-blue-400 mx-auto mb-4" />
          <h1 className="text-4xl font-display font-bold text-white mb-4">How can we help?</h1>
          <p className="text-gray-300 mb-8">Search our knowledge base or browse popular topics below.</p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for articles..."
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-gray-900 text-sm focus:outline-none shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {categories.map((c, i) => (
              <div key={i} className={`${c.bg} rounded-2xl p-5 border border-gray-100 cursor-pointer hover:shadow-md transition-shadow text-center`}>
                <c.icon className={`w-8 h-8 ${c.color} mx-auto mb-3`} />
                <h3 className="font-semibold text-gray-900 text-sm">{c.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{c.count} articles</p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-display font-bold text-gray-900 mb-6">
            {query ? `Results for "${query}"` : 'Popular Articles'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(filtered.length > 0 ? filtered : articles).map((a, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
                <div className="flex items-start gap-3">
                  <Book className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{a.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">{a.category}</span>
                      <span className="text-xs text-gray-300">·</span>
                      <span className="text-xs text-gray-400">{a.time}</span>
                      {a.popular && <span className="text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">Popular</span>}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Still need help?</h2>
          <p className="text-gray-500 mb-8">Our support team is available Mon–Fri, 9am–6pm PST.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <MessageCircle className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Live Chat</h3>
              <p className="text-sm text-gray-500">Chat with us directly in the app</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <Video className="w-8 h-8 text-violet-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Video Tutorials</h3>
              <p className="text-sm text-gray-500">Watch step-by-step video guides</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
