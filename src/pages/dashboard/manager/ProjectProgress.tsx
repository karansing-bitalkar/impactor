import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import ProgressBar from '@/components/features/ProgressBar';
import Badge from '@/components/features/Badge';
import { SimpleBarChart, SimpleLineChart } from '@/components/features/SimpleChart';
import { mockProjects, mockMilestones, analyticsData } from '@/lib/mockData';

export default function ProjectProgress() {
  const taskData = analyticsData.taskCompletion.map(d => ({ label: d.week, value: d.rate }));
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));

  return (
    <DashboardLayout>
      <PageHeader title="Project Progress" description="Overall project health and delivery status" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SimpleBarChart data={taskData} title="Weekly Task Completion Rate" color1="#3b82f6" />
        <SimpleLineChart data={impactData} title="Project Velocity Trend" color="#10b981" />
      </div>

      {/* Projects Progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="font-display font-semibold text-gray-900 mb-5">Project Portfolio</h3>
        <div className="space-y-5">
          {mockProjects.map(p => (
            <div key={p.id} className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.members} members · {p.startDate} → {p.endDate}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge label={p.status} type="status" />
                  <span className="text-sm font-bold gradient-text">{p.progress}%</span>
                </div>
              </div>
              <ProgressBar value={p.progress} color={p.progress >= 75 ? 'bg-emerald-500' : p.progress >= 40 ? 'gradient-bg' : 'bg-amber-500'} />
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-display font-semibold text-gray-900 mb-4">Milestone Progress</h3>
        <div className="space-y-4">
          {mockMilestones.map(m => (
            <div key={m.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{m.title}</p>
                <p className="text-xs text-gray-400">Due {m.dueDate}</p>
              </div>
              <div className="w-32">
                <ProgressBar value={m.progress} size="sm" color={m.status === 'completed' ? 'bg-emerald-500' : 'gradient-bg'} />
                <p className="text-xs text-right text-gray-500 mt-0.5">{m.progress}%</p>
              </div>
              <Badge label={m.status} type="status" />
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
