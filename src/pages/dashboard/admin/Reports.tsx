import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Download, FileText, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const reports = [
  { title: 'Platform Performance Q1 2025', period: 'Jan–Mar 2025', type: 'Quarterly', status: 'Ready', size: '8.4 MB' },
  { title: 'User Growth & Engagement Report', period: 'April 2025', type: 'Monthly', status: 'Ready', size: '3.2 MB' },
  { title: 'Revenue & Subscription Analytics', period: 'Q1 2025', type: 'Financial', status: 'Ready', size: '2.8 MB' },
  { title: 'Security & Compliance Audit', period: 'Q1 2025', type: 'Security', status: 'Ready', size: '5.1 MB' },
  { title: 'Annual Platform Report 2024', period: 'Full Year 2024', type: 'Annual', status: 'Ready', size: '22.7 MB' },
  { title: 'Churn Analysis & Retention', period: 'Q1 2025', type: 'Custom', status: 'Processing', size: '—' },
];

export default function AdminReports() {
  return (
    <DashboardLayout>
      <PageHeader title="System Reports" description="Platform-wide reporting and analytics" action={
        <button onClick={() => toast.success('Generating platform report...')} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
          <FileText className="w-4 h-4" /> Generate Report
        </button>
      } />

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[{ v: '$2.4M', l: 'Revenue (Q1)' }, { v: '10,247', l: 'Active Users' }, { v: '99.8%', l: 'Platform Uptime' }, { v: '42', l: 'Reports Generated' }].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-display font-bold gradient-text">{s.v}</p>
            <p className="text-xs text-gray-500 mt-1">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-display font-semibold text-gray-900">System Reports</h3></div>
        <div className="divide-y divide-gray-50">
          {reports.map((r, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{r.title}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1 text-xs text-gray-400"><Calendar className="w-3 h-3" />{r.period}</span>
                  <span className="text-xs text-gray-400">{r.type}</span>
                  {r.size !== '—' && <span className="text-xs text-gray-400">{r.size}</span>}
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${r.status === 'Ready' ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'}`}>{r.status}</span>
              {r.status === 'Ready' && (
                <button onClick={() => toast.success(`Downloading ${r.title}`)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600">
                  <Download className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
