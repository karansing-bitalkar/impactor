import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import { Download, FileText, BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const reports = [
  { title: 'Q1 2025 Impact Report', period: 'Jan–Mar 2025', status: 'Ready', type: 'Quarterly', size: '2.4 MB' },
  { title: 'Monthly Performance — March 2025', period: 'March 2025', status: 'Ready', type: 'Monthly', size: '980 KB' },
  { title: 'Goal Achievement Summary', period: 'Jan–Apr 2025', status: 'Ready', type: 'Custom', size: '1.2 MB' },
  { title: 'Activity & Productivity Report', period: 'Q1 2025', status: 'Processing', type: 'Quarterly', size: '—' },
  { title: 'Annual Review 2024', period: 'Full Year 2024', status: 'Ready', type: 'Annual', size: '8.1 MB' },
];

const metrics = [
  { label: 'Goals Achieved', value: '6/8', change: '+2 vs Q4', color: 'text-emerald-600' },
  { label: 'Impact Score', value: '88', change: '+12 vs Q4', color: 'text-blue-600' },
  { label: 'Activities Logged', value: '47', change: '+15 vs Q4', color: 'text-violet-600' },
  { label: 'Avg. Daily Focus', value: '4.2h', change: '+0.8h vs Q4', color: 'text-amber-600' },
];

export default function IndividualReports() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Reports"
        description="Download and review your performance reports"
        action={
          <button onClick={() => toast.success('Generating report...')} className="flex items-center gap-2 px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
            <BarChart3 className="w-4 h-4" /> Generate Report
          </button>
        }
      />

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <p className={`text-2xl font-display font-bold ${m.color}`}>{m.value}</p>
            <p className="text-sm text-gray-600 mt-1">{m.label}</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium">{m.change}</p>
          </div>
        ))}
      </div>

      {/* Report List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-display font-semibold text-gray-900">Available Reports</h3>
        </div>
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
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs text-gray-400">{r.type}</span>
                  {r.size !== '—' && <><span className="text-xs text-gray-300">·</span><span className="text-xs text-gray-400">{r.size}</span></>}
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${r.status === 'Ready' ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'}`}>
                {r.status}
              </span>
              {r.status === 'Ready' && (
                <button onClick={() => toast.success(`Downloading ${r.title}`)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Report */}
      <div className="mt-6 bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl border border-blue-100 p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-gray-900 mb-1">Schedule Automated Reports</h3>
            <p className="text-sm text-gray-600 mb-3">Get reports delivered to your inbox automatically on your schedule.</p>
            <button onClick={() => toast.success('Report scheduling enabled!')} className="px-4 py-2 gradient-bg text-white text-sm font-semibold rounded-xl hover:opacity-90">
              Set Up Scheduled Reports
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
