import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import ProgressBar from '@/components/features/ProgressBar';
import Badge from '@/components/features/Badge';
import { SimpleBarChart, SimpleLineChart } from '@/components/features/SimpleChart';
import { mockGoals, analyticsData } from '@/lib/mockData';

export default function GoalsImpact() {
  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));
  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));

  return (
    <DashboardLayout>
      <PageHeader title="Goals & Impact" description="Organization-wide goal tracking and impact measurement" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SimpleBarChart data={barData} title="Goals: Completed vs Created" color1="#3b82f6" color2="#10b981" />
        <SimpleLineChart data={impactData} title="Organization Impact Score" color="#8b5cf6" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-display font-semibold text-gray-900">All Organization Goals</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {mockGoals.map(goal => (
            <div key={goal.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-sm font-semibold text-gray-900">{goal.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{goal.category} · Due {goal.dueDate}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge label={goal.priority} type="priority" />
                  <Badge label={goal.status} type="status" />
                </div>
              </div>
              <ProgressBar value={goal.progress} showLabel size="sm" color="gradient-bg" />
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
