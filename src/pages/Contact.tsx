import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/features/ScrollToTop';
import { toast } from 'sonner';

const contactInfo = [
  { icon: Mail, title: 'Email Us', desc: 'hello@impactor.io', sub: 'We\'ll respond within 24 hours' },
  { icon: Phone, title: 'Call Us', desc: '+1 (888) 467-2281', sub: 'Mon–Fri, 9am–6pm PST' },
  { icon: MapPin, title: 'Visit Us', desc: '340 Pine Street, Suite 800', sub: 'San Francisco, CA 94104' },
  { icon: Clock, title: 'Support Hours', desc: 'Mon–Fri: 9am–6pm PST', sub: 'Weekend: Emergency only' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      toast.success('Message sent! We\'ll be in touch shortly.');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-slate-950 to-blue-950 text-center">
        <div className="max-w-3xl mx-auto px-4 pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-medium mb-6">
            <MessageSquare className="w-3 h-3" />
            Get in touch
          </div>
          <h1 className="text-4xl lg:text-5xl font-display font-black text-white mb-4">
            We'd love to hear from you
          </h1>
          <p className="text-gray-300 text-lg">Have a question, need support, or want to explore enterprise options? We're here to help.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((c, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{c.title}</p>
                    <p className="text-gray-700 text-sm font-medium mt-0.5">{c.desc}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{c.sub}</p>
                  </div>
                </div>
              ))}

              <div className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl p-5 border border-blue-100">
                <h3 className="font-display font-semibold text-gray-900 mb-2">Enterprise Sales</h3>
                <p className="text-sm text-gray-600 mb-3">Need a custom solution for your organization? Talk to our enterprise team.</p>
                <a href="mailto:enterprise@impactor.io" className="inline-flex items-center gap-1.5 text-sm text-blue-600 font-semibold hover:text-blue-700">
                  Contact Enterprise Team <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-2">Message sent!</h3>
                  <p className="text-gray-500 text-sm max-w-sm">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 px-5 py-2.5 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                        <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="John Smith" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                        <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="you@company.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company (optional)</label>
                      <input type="text" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your company name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                      <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                        <option value="">Select a topic...</option>
                        <option>General Inquiry</option>
                        <option>Technical Support</option>
                        <option>Enterprise Sales</option>
                        <option>Billing Question</option>
                        <option>Partnership</option>
                        <option>Feature Request</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                      <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        placeholder="Tell us how we can help..." />
                    </div>
                    <button type="submit" className="w-full py-3 gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                      Send Message <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
