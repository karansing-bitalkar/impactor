import { Users, Globe, Target, Award, Zap, Heart, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';

const team = [
  { name: 'James Hartwell', title: 'CEO & Co-founder', bio: 'Previously VP Product at Notion. Obsessed with making work meaningful.', initials: 'JH', gradient: 'from-blue-500 to-blue-700' },
  { name: 'Aisha Patel', title: 'CTO & Co-founder', bio: 'Former Staff Engineer at Stripe. Passionate about building resilient systems.', initials: 'AP', gradient: 'from-violet-500 to-violet-700' },
  { name: 'Marcus Chen', title: 'Head of Product', bio: '10+ years in product management. Former PM at Linear and Figma.', initials: 'MC', gradient: 'from-emerald-500 to-emerald-700' },
  { name: 'Sofia Rodriguez', title: 'Head of Design', bio: 'Ex-Airbnb design lead. Champion of human-centered design thinking.', initials: 'SR', gradient: 'from-rose-500 to-rose-700' },
  { name: 'David Kim', title: 'Head of Engineering', bio: 'Building high-scale systems for over a decade. Led infra at Vercel.', initials: 'DK', gradient: 'from-amber-500 to-amber-700' },
  { name: 'Rachel Okonkwo', title: 'Head of Customer Success', bio: 'Former consulting partner. Dedicated to making every customer succeed.', initials: 'RO', gradient: 'from-cyan-500 to-cyan-700' },
];

const values = [
  { icon: Target, title: 'Impact First', desc: 'We measure everything by the real-world impact we create for our customers and teams.' },
  { icon: Heart, title: 'Customer Obsessed', desc: 'Every feature, every decision starts with a deep understanding of what our users truly need.' },
  { icon: TrendingUp, title: 'Continuous Improvement', desc: 'We believe in constant iteration, learning from data and from the people who trust us.' },
  { icon: Zap, title: 'Move Fast', desc: 'Speed matters. We ship quickly, learn rapidly, and aren\'t afraid to make bold decisions.' },
  { icon: Globe, title: 'Inclusive by Design', desc: 'We build for everyone — across cultures, company sizes, and all experience levels.' },
  { icon: Award, title: 'Excellence Always', desc: 'We hold ourselves to the highest standards in everything from code quality to customer care.' },
];

const milestones = [
  { year: '2021', event: 'Impactor founded by James and Aisha in San Francisco' },
  { year: '2022', event: 'Raised $8M seed round; reached 500 paying customers' },
  { year: '2023', event: 'Launched enterprise tier; grew team to 45 people globally' },
  { year: '2024', event: 'Reached 10,000+ teams; expanded to 150+ countries' },
  { year: '2025', event: 'Launched AI-powered impact scoring and mobile apps' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-medium mb-6">
            <Users className="w-3 h-3" />
            Our Story
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-black text-white mb-6">
            We believe every team<br />deserves to see their <span className="gradient-text">impact</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Impactor was born from a simple frustration: too many teams work incredibly hard but can't clearly measure or communicate what they've achieved. We're on a mission to change that.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We're building the world's most intuitive impact tracking platform — one that makes it effortless for any person, team, or organization to set meaningful goals, measure progress honestly, and share results clearly.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We believe that when people can clearly see the connection between their daily work and real-world outcomes, they become more motivated, more aligned, and ultimately more successful.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: '10K+', label: 'Teams' },
                  { value: '$2B+', label: 'Impact Tracked' },
                  { value: '150+', label: 'Countries' },
                ].map(s => (
                  <div key={s.label} className="text-center p-4 bg-gray-50 rounded-xl">
                    <p className="text-2xl font-display font-bold gradient-text">{s.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-3xl p-8 border border-blue-100">
              <h3 className="font-display font-bold text-gray-900 text-xl mb-6">Our Timeline</h3>
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-16 text-xs font-bold text-blue-600 flex-shrink-0 pt-0.5">{m.year}</div>
                    <div className="flex-1">
                      <div className="w-2 h-2 rounded-full gradient-bg mt-1.5 float-left mr-3" />
                      <p className="text-sm text-gray-600 leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">What we stand for</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Our values aren't just words on a wall — they guide every product decision, every hire, and every interaction.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Meet the team</h2>
            <p className="text-gray-500">A diverse team of builders, thinkers, and doers united by our mission.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${member.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-4`}>
                  {member.initials}
                </div>
                <h3 className="font-display font-semibold text-gray-900">{member.name}</h3>
                <p className="text-blue-600 text-xs font-medium mt-1 mb-3">{member.title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Join our journey</h2>
          <p className="text-gray-300 mb-8">Be part of the impact tracking revolution. We're hiring across all functions.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/careers" className="px-7 py-3.5 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xl">
              View open roles
            </Link>
            <Link to="/register" className="px-7 py-3.5 border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-colors">
              Start using Impactor <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
