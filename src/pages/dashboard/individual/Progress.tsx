import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/features/PageHeader';
import StatsCard from '@/components/features/StatsCard';
import ProgressBar from '@/components/features/ProgressBar';
import { SimpleBarChart, SimpleLineChart, SimpleDonutChart } from '@/components/features/SimpleChart';
import { mockGoals, analyticsData } from '@/lib/mockData';
import { TrendingUp, Target, CheckCircle2, Award } from 'lucide-react';

export default function Progress() {
  const completed = mockGoals.filter(g => g.status === 'completed').length;
  const inProgress = mockGoals.filter(g => g.status === 'in_progress').length;
  const avgProgress = Math.round(mockGoals.reduce((s, g) => s + g.progress, 0) / mockGoals.length);

  const impactData = analyticsData.impactScore.map(d => ({ label: d.month, value: d.score }));
  const taskData = analyticsData.taskCompletion.map(d => ({ label: d.week, value: d.rate }));
  const donutData = [
    { name: 'Completed', value: 35, color: '#10b981' },
    { name: 'In Progress', value: 45, color: '#3b82f6' },
    { name: 'Not Started', value: 15, color: '#94a3b8' },
    { name: 'Paused', value: 5, color: '#f59e0b' },
  ];

  const barData = analyticsData.goalsOverTime.map(d => ({ label: d.month, value: d.completed, value2: d.created }));

  return (
    <DashboardLayout>
      <PageHeader title="Progress & Analytics" description="Track your growth and performance over time" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Avg. Progress" value={`${avgProgress}%`} change="+8% vs last month" trend="up" icon={TrendingUp} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Goals Completed" value={completed} change="This quarter" trend="up" icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatsCard title="In Progress" value={inProgress} change="Active goals" trend="neutral" icon={Target} iconColor="text-amber-600" iconBg="bg-amber-50" />
        <StatsCard title="Impact Score" value="88/100" change="+5 pts this month" trend="up" icon={Award} iconColor="text-violet-600" iconBg="bg-violet-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SimpleLineChart data={impactData} title="Impact Score — 7 Month Trend" color="#3b82f6" />
        </div>
        <SimpleDonutChart data={donutData} title="Goal Status Breakdown" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SimpleBarChart data={barData} title="Goals Created vs Completed (Monthly)" color1="#3b82f6" color2="#10b981" />
        <SimpleBarChart data={taskData} title="Weekly Task Completion Rate (%)" color1="#8b5cf6" />
      </div>

      {/* Category Progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-display font-semibold text-gray-900 mb-5">Progress by Goal Category</h3>
        <div className="space-y-4">
          {[
            { name: 'Financial', progress: 68, color: 'bg-blue-500' },
            { name: 'Product', progress: 45, color: 'bg-violet-500' },
            { name: 'Health', progress: 100, color: 'bg-emerald-500' },
            { name: 'Education', progress: 30, color: 'bg-amber-500' },
            { name: 'Security', progress: 55, color: 'bg-rose-500' },
          ].map(cat => (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                <span className="text-sm font-bold text-gray-900">{cat.progress}%</span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-2.5 ${cat.color} rounded-full transition-all duration-700`} style={{ width: `${cat.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
