import { Clock, ArrowRight, Tag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const posts = [
  { title: 'How High-Performing Teams Set Goals That Actually Get Done', category: 'Goal Setting', author: 'Sarah Chen', date: 'April 2, 2025', readTime: '8 min read', featured: true, excerpt: 'Most goal-setting frameworks fail because they focus on the what but ignore the how. Here\'s what the best teams do differently to achieve extraordinary results consistently.' },
  { title: 'The Science of Impact Measurement: A Complete Guide', category: 'Analytics', author: 'Marcus Kim', date: 'March 28, 2025', readTime: '12 min read', featured: true, excerpt: 'Measuring impact is more than tracking numbers. It\'s about creating a clear line of sight from daily actions to meaningful outcomes. This guide breaks it all down.' },
  { title: 'Why Most OKR Implementations Fail (And How to Fix Yours)', category: 'Strategy', author: 'Priya Sharma', date: 'March 21, 2025', readTime: '6 min read', featured: false, excerpt: 'OKRs are one of the most powerful goal-setting systems ever created. So why do 70% of organizations abandon them within a year?' },
  { title: 'Building a Culture of Accountability Without Micromanagement', category: 'Leadership', author: 'James Hartwell', date: 'March 15, 2025', readTime: '7 min read', featured: false, excerpt: 'Accountability doesn\'t require constant oversight. Great leaders create systems and cultures that enable teams to hold themselves responsible.' },
  { title: 'The Remote Team Playbook for Goal Alignment', category: 'Remote Work', author: 'Sofia Rodriguez', date: 'March 8, 2025', readTime: '9 min read', featured: false, excerpt: 'Keeping distributed teams aligned on goals requires more than weekly Zoom calls. Here\'s the complete system we\'ve seen work across 500+ remote teams.' },
  { title: 'From Activity to Impact: Rethinking How We Measure Work', category: 'Analytics', author: 'David Kim', date: 'March 1, 2025', readTime: '5 min read', featured: false, excerpt: 'There\'s a dangerous gap between being busy and being impactful. Learn how to measure what actually moves the needle for your organization.' },
];

export default function Blog() {
  const featured = posts.filter(p => p.featured);
  const regular = posts.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-3xl mx-auto px-4 pt-8">
          <h1 className="text-4xl lg:text-5xl font-display font-black text-white mb-4">Impactor Blog</h1>
          <p className="text-gray-300 text-lg">Insights on goal achievement, team performance, and impact measurement.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <h2 className="text-xl font-display font-bold text-gray-900 mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {featured.map((post, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer">
                <div className="h-40 gradient-bg flex items-center justify-center">
                  <span className="text-white/30 font-display font-black text-6xl">{post.category[0]}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{post.category}</span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {post.author[0]}
                      </div>
                      <span className="text-xs text-gray-500">{post.author}</span>
                    </div>
                    <span className="text-xs text-gray-400">{post.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* All Posts */}
          <h2 className="text-xl font-display font-bold text-gray-900 mb-6">All Articles</h2>
          <div className="space-y-4">
            {regular.map((post, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4 group cursor-pointer">
                <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {post.category[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded">{post.category}</span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">{post.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">{post.excerpt}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400 flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{post.date}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
