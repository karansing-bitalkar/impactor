import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Download, FileText, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const reports = [
  { title: 'Sprint Velocity Report — Q1 2025', period: 'Jan–Mar 2025', type: 'Sprint', status: 'Ready', size: '1.8 MB' },
  { title: 'Project Health Dashboard', period: 'April 2025', type: 'Monthly', status: 'Ready', size: '940 KB' },
  { title: 'Team Performance Analysis', period: 'Q1 2025', type: 'Quarterly', status: 'Ready', size: '2.1 MB' },
  { title: 'Risk & Blockers Summary', period: 'March 2025', type: 'Custom', status: 'Processing', size: '—' },
  { title: 'Milestone Completion Report', period: 'Q1 2025', type: 'Milestone', status: 'Ready', size: '1.4 MB' },
];

export default function ManagerReports() {
  return (
    <DashboardLayout>
      <PageHeader title="Project Reports" description="Delivery reports and performance analysis" action={
        <button onClick={() => toast.success('Generating report...')} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
          <FileText className="w-4 h-4" /> Generate Report
        </button>
      } />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[{ v: '89%', l: 'Delivery Rate' }, { v: '3.2d', l: 'Avg. Task Time' }, { v: '94%', l: 'On-Time Rate' }].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-display font-bold gradient-text">{s.v}</p>
            <p className="text-xs text-gray-500 mt-1">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-display font-semibold text-gray-900">Available Reports</h3></div>
        <div className="divide-y divide-gray-50">
          {reports.map((r, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-blue-600" />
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
